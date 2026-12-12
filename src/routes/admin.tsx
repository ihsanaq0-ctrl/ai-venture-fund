import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Ban,
  Check,
  Clock,
  Lock,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
  Unlock,
} from "lucide-react";
import { RailsForm } from "@/components/lumen/rails-form";
import { cn } from "@/lib/cn";
import {
  COINS,
  DEFAULT_CAMPAIGN,
  EMPTY_RAILS,
  EXCHANGES,
  FOUNDER,
  METHODS,
  money,
  type CampaignSettings,
  type CoinId,
  type ExchangeId,
  type MethodId,
  type Pledge,
  type PledgeStatus,
  type Rails,
} from "@/lib/fund";
import {
  addManualIncomeFn,
  deleteDonationFn,
  getAdminDashboardData,
  saveCampaignSettingsFn,
  savePaymentRailsFn,
  updateAdminPinFn,
  updateDonationStatusFn,
} from "@/lib/fund-actions";

export const Route = createFileRoute("/admin")({ component: AdminPage });

const SESSION_PIN_KEY = "ihsan.admin.pin";

function AdminPage() {
  const [pin, setPin] = useState("");
  const [pinInput, setPinInput] = useState("");
  const [locked, setLocked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  const [rails, setRails] = useState<Rails>(EMPTY_RAILS);
  const [campaign, setCampaign] = useState<CampaignSettings>(DEFAULT_CAMPAIGN);
  const [pledges, setPledges] = useState<Pledge[]>([]);
  const [tab, setTab] = useState<"income" | "accounts" | "settings">("income");

  // Filter & search
  const [statusFilter, setStatusFilter] = useState<"all" | PledgeStatus>("all");
  const [query, setQuery] = useState("");

  // Manual income form
  const [donorName, setDonorName] = useState("");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<MethodId>("bank");
  const [coin, setCoin] = useState<CoinId>("usdtTrc20");
  const [exchange, setExchange] = useState<ExchangeId>("binance");
  const [txRef, setTxRef] = useState("");
  const [note, setNote] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [addingIncome, setAddingIncome] = useState(false);

  // Settings form
  const [goalDraft, setGoalDraft] = useState(String(DEFAULT_CAMPAIGN.goalAmount));
  const [urgencyDraft, setUrgencyDraft] = useState(DEFAULT_CAMPAIGN.urgencyNote);
  const [settingsMsg, setSettingsMsg] = useState("");
  const [newPin, setNewPin] = useState("");
  const [pinMsg, setPinMsg] = useState("");

  async function loadDashboard(activePin: string) {
    setLoading(true);
    setAuthError("");
    try {
      const res = await getAdminDashboardData({ data: { pin: activePin || undefined } });
      if (res.locked) {
        setLocked(true);
        if (res.error) setAuthError(res.error);
        sessionStorage.removeItem(SESSION_PIN_KEY);
      } else {
        setLocked(false);
        setRails(res.rails);
        setCampaign(res.campaign);
        setGoalDraft(String(res.campaign.goalAmount));
        setUrgencyDraft(res.campaign.urgencyNote);
        setPledges(res.donations);
        if (activePin) sessionStorage.setItem(SESSION_PIN_KEY, activePin);
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Failed to load Admin dashboard.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_PIN_KEY) ?? "";
    setPin(saved);
    void loadDashboard(saved);
  }, []);

  async function handleUnlock(event: FormEvent) {
    event.preventDefault();
    setPin(pinInput);
    await loadDashboard(pinInput);
  }

  function handleLock() {
    sessionStorage.removeItem(SESSION_PIN_KEY);
    setPin("");
    setPinInput("");
    setLocked(true);
  }

  async function addIncome(event: FormEvent) {
    event.preventDefault();
    if (addingIncome) return;
    const parsed = Number(amount);
    if (!Number.isFinite(parsed) || parsed <= 0 || donorName.trim().length < 1) return;
    setAddingIncome(true);
    try {
      const created = await addManualIncomeFn({
        data: {
          pin: pin || undefined,
          name: donorName.trim(),
          amount: Math.round(parsed * 100) / 100,
          method,
          coin: method === "crypto" ? coin : undefined,
          exchange: method === "exchange" ? exchange : undefined,
          txRef: txRef.trim(),
          note: note.trim(),
        },
      });
      setPledges((prev) => [created, ...prev]);
      setDonorName("");
      setAmount("");
      setTxRef("");
      setNote("");
    } finally {
      setAddingIncome(false);
    }
  }

  async function setStatus(id: string, status: PledgeStatus) {
    setBusyId(id);
    try {
      const updated = await updateDonationStatusFn({
        data: { pin: pin || undefined, id, status },
      });
      setPledges((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } finally {
      setBusyId(null);
    }
  }

  async function removePledge(id: string) {
    setBusyId(id);
    try {
      await deleteDonationFn({ data: { pin: pin || undefined, id } });
      setPledges((prev) => prev.filter((item) => item.id !== id));
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveSettings(event: FormEvent) {
    event.preventDefault();
    setSettingsMsg("");
    const parsedGoal = Number(goalDraft);
    if (!Number.isFinite(parsedGoal) || parsedGoal < 100) {
      setSettingsMsg("Enter a valid goal amount of at least $100.");
      return;
    }
    const updated = await saveCampaignSettingsFn({
      data: {
        pin: pin || undefined,
        goalAmount: parsedGoal,
        urgencyNote: urgencyDraft.trim(),
      },
    });
    setCampaign(updated);
    setSettingsMsg("Campaign goal and urgency banner updated.");
  }

  async function handleUpdatePin(event: FormEvent) {
    event.preventDefault();
    setPinMsg("");
    try {
      const res = await updateAdminPinFn({
        data: { currentPin: pin || undefined, newPin: newPin.trim() },
      });
      if (res.hasAdminPin) {
        const nextPin = newPin.trim();
        setPin(nextPin);
        sessionStorage.setItem(SESSION_PIN_KEY, nextPin);
        setPinMsg("Admin PIN is active. Your dashboard is now protected.");
      } else {
        setPin("");
        sessionStorage.removeItem(SESSION_PIN_KEY);
        setPinMsg("Admin PIN removed.");
      }
      setCampaign((c) => ({ ...c, hasAdminPin: res.hasAdminPin }));
      setNewPin("");
    } catch (err) {
      setPinMsg(err instanceof Error ? err.message : "Could not update PIN.");
    }
  }

  const confirmedTotal = pledges
    .filter((p) => p.status === "confirmed")
    .reduce((sum, p) => sum + p.amount, 0);
  const pendingTotal = pledges
    .filter((p) => p.status === "pending")
    .reduce((sum, p) => sum + p.amount, 0);
  const progressPct = Math.min(100, Math.round((confirmedTotal / (campaign.goalAmount || 1)) * 100));

  const byMethod = {
    bank: pledges
      .filter((p) => p.status === "confirmed" && p.method === "bank")
      .reduce((s, p) => s + p.amount, 0),
    crypto: pledges
      .filter((p) => p.status === "confirmed" && p.method === "crypto")
      .reduce((s, p) => s + p.amount, 0),
    exchange: pledges
      .filter((p) => p.status === "confirmed" && p.method === "exchange")
      .reduce((s, p) => s + p.amount, 0),
    card: pledges
      .filter((p) => p.status === "confirmed" && p.method === "card")
      .reduce((s, p) => s + p.amount, 0),
  };

  const filteredPledges = pledges.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.txRef.toLowerCase().includes(q) ||
      item.note.toLowerCase().includes(q) ||
      (item.exchange ?? item.coin ?? item.method).toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <main className="grid min-h-svh place-items-center bg-bg px-5 text-fg">
        <p className="text-sm text-muted">Loading Admin Command Center…</p>
      </main>
    );
  }

  if (locked) {
    return (
      <main className="grid min-h-svh place-items-center bg-bg px-5 text-fg">
        <form
          onSubmit={handleUnlock}
          className="glass w-full max-w-sm rounded-panel p-6 md:p-8"
        >
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-full bg-primary/15 text-primary">
              <Lock className="size-5" />
            </div>
            <div>
              <p className="text-xs tracking-widest text-primary uppercase">Protected</p>
              <h1 className="font-serif text-2xl text-fg">Admin Unlock</h1>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Enter your Admin PIN to manage payment accounts, verify transfers, and track startup income.
          </p>
          <input
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="Enter Admin PIN"
            autoFocus
            className="mt-5 min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
          />
          {authError ? <p className="mt-3 text-sm text-primary">{authError}</p> : null}
          <button
            type="submit"
            className="press mt-5 min-h-11 w-full rounded-full bg-primary text-sm font-medium text-primary-fg"
          >
            Unlock Dashboard
          </button>
          <Link
            to="/"
            className="mt-4 block text-center text-xs text-muted hover:text-fg"
          >
            ← Back to public page
          </Link>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-svh bg-bg text-fg">
      <header className="topbar sticky top-0 z-20 flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-3">
          <Link to="/" className="font-serif text-xl text-fg">
            {FOUNDER.name}
          </Link>
          <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
            Admin
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadDashboard(pin)}
            className="press inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3 text-xs text-muted hover:text-fg"
          >
            <RefreshCw className="size-3.5" />
            Refresh
          </button>
          {campaign.hasAdminPin ? (
            <button
              type="button"
              onClick={handleLock}
              className="press inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3 text-xs text-muted hover:text-fg"
            >
              <Lock className="size-3.5" />
              Lock
            </button>
          ) : null}
          <Link to="/" className="inline-flex min-h-10 items-center px-3 text-sm text-primary hover:underline">
            Public page
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 md:py-12">
        {!campaign.hasAdminPin ? (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3 text-xs text-fg">
            <span className="flex items-center gap-2">
              <ShieldAlert className="size-4 shrink-0 text-primary" />
              Admin PIN is not set yet. Anyone with the `/admin` URL can view or edit accounts until you set one.
            </span>
            <button
              type="button"
              onClick={() => setTab("settings")}
              className="font-medium text-primary underline"
            >
              Set PIN now →
            </button>
          </div>
        ) : null}

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-widest text-primary uppercase">
              Startup Venture Control
            </p>
            <h1 className="mt-2 font-serif text-4xl text-fg">Accounts &amp; Income</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab("income")}
              className={cn(
                "press min-h-11 rounded-full px-5 text-sm font-medium",
                tab === "income" ? "bg-primary text-primary-fg" : "border border-line text-fg",
              )}
            >
              Income ({pledges.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("accounts")}
              className={cn(
                "press min-h-11 rounded-full px-5 text-sm font-medium",
                tab === "accounts" ? "bg-primary text-primary-fg" : "border border-line text-fg",
              )}
            >
              Payment Accounts
            </button>
            <button
              type="button"
              onClick={() => setTab("settings")}
              className={cn(
                "press min-h-11 rounded-full px-5 text-sm font-medium",
                tab === "settings" ? "bg-primary text-primary-fg" : "border border-line text-fg",
              )}
            >
              Pitch &amp; Security
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-panel border border-line p-5">
            <p className="text-xs text-muted">Confirmed income</p>
            <p className="mt-2 font-serif text-3xl text-fg">{money(confirmedTotal)}</p>
            <p className="mt-1 text-xs text-primary">
              {progressPct}% of {money(campaign.goalAmount)} goal
            </p>
          </div>
          <div className="rounded-panel border border-line p-5">
            <p className="text-xs text-muted">Pending verification</p>
            <p className="mt-2 font-serif text-3xl text-fg">{money(pendingTotal)}</p>
            <p className="mt-1 text-xs text-muted">
              {pledges.filter((p) => p.status === "pending").length} awaiting review
            </p>
          </div>
          <div className="rounded-panel border border-line p-5">
            <p className="text-xs text-muted">Bank &amp; Pledges</p>
            <p className="mt-2 font-serif text-2xl text-fg">
              {money(byMethod.bank)} <span className="text-sm text-muted">/ {money(byMethod.card)}</span>
            </p>
            <p className="mt-1 text-xs text-muted">Direct bank / commitments</p>
          </div>
          <div className="rounded-panel border border-line p-5">
            <p className="text-xs text-muted">Crypto &amp; Exchanges</p>
            <p className="mt-2 font-serif text-2xl text-fg">
              {money(byMethod.crypto + byMethod.exchange)}
            </p>
            <p className="mt-1 text-xs text-muted">
              On-chain {money(byMethod.crypto)} · Binance/Bitget {money(byMethod.exchange)}
            </p>
          </div>
        </div>

        {tab === "income" ? (
          <div className="mt-10 space-y-8">
            <form onSubmit={addIncome} className="rounded-panel border border-line p-5 md:p-6">
              <h2 className="font-serif text-2xl text-fg">Log confirmed income</h2>
              <p className="mt-1 text-xs text-muted">
                Record investments or donations received directly through Bank, Binance, Bitget, or Crypto.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <input
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Investor / sender name"
                  className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                />
                <input
                  value={amount}
                  inputMode="decimal"
                  onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))}
                  placeholder="Amount ($)"
                  className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                />
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value as MethodId)}
                  className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm text-fg"
                >
                  {METHODS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
                {method === "crypto" ? (
                  <select
                    value={coin}
                    onChange={(e) => setCoin(e.target.value as CoinId)}
                    className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm text-fg"
                  >
                    {COINS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                ) : method === "exchange" ? (
                  <select
                    value={exchange}
                    onChange={(e) => setExchange(e.target.value as ExchangeId)}
                    className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm text-fg"
                  >
                    {EXCHANGES.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {ex.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    value={txRef}
                    onChange={(e) => setTxRef(e.target.value)}
                    placeholder="Bank Ref / TXID (optional)"
                    className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                  />
                )}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                {(method === "crypto" || method === "exchange") ? (
                  <input
                    value={txRef}
                    onChange={(e) => setTxRef(e.target.value)}
                    placeholder="Transaction ID / Hash (optional)"
                    className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                  />
                ) : null}
                <input
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Note (optional)"
                  className={cn(
                    "min-h-11 rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted",
                    method !== "crypto" && method !== "exchange" ? "sm:col-span-2" : "",
                  )}
                />
                <button
                  type="submit"
                  disabled={addingIncome}
                  className="press inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-fg disabled:opacity-60"
                >
                  <Plus className="size-4" />
                  {addingIncome ? "Adding…" : "Add income"}
                </button>
              </div>
            </form>

            <div className="rounded-panel border border-line">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4">
                <h2 className="font-serif text-2xl text-fg">Incoming Transfers &amp; Pledges</h2>
                <div className="flex flex-wrap items-center gap-2">
                  {(["all", "pending", "confirmed", "rejected"] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={cn(
                        "min-h-8 rounded-full px-3 text-xs capitalize",
                        statusFilter === status
                          ? "bg-primary text-primary-fg"
                          : "border border-line text-muted hover:text-fg",
                      )}
                    >
                      {status}
                    </button>
                  ))}
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search name or TXID…"
                      className="min-h-8 rounded-full border border-line bg-bg pl-8 pr-3 text-xs text-fg placeholder:text-muted"
                    />
                  </div>
                </div>
              </div>

              {filteredPledges.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-muted">
                  No matching entries found.
                </p>
              ) : (
                <ul className="divide-y divide-line">
                  {filteredPledges.map((item) => {
                    const isConfirmed = item.status === "confirmed";
                    const isRejected = item.status === "rejected";
                    const methodLabel =
                      item.exchange
                        ? item.exchange.toUpperCase()
                        : item.coin
                          ? item.coin.toUpperCase()
                          : item.method;
                    return (
                      <li
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium text-fg">{item.name}</span>
                            <span className="rounded-full border border-line px-2 py-0.5 text-[11px] uppercase text-muted">
                              {methodLabel}
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
                                isConfirmed
                                  ? "bg-primary/15 text-primary"
                                  : isRejected
                                    ? "bg-white/5 text-muted line-through"
                                    : "border border-line text-fg/80",
                              )}
                            >
                              {item.status}
                            </span>
                          </div>
                          {item.txRef ? (
                            <p className="mt-1 text-xs break-all text-primary/90">
                              Ref / TXID: {item.txRef}
                            </p>
                          ) : null}
                          {item.note ? (
                            <p className="mt-1 text-sm text-muted">{item.note}</p>
                          ) : null}
                          <p className="mt-1 text-xs text-muted">
                            {new Date(item.at).toLocaleString()}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="mr-2 font-serif text-xl text-fg">
                            {money(item.amount)}
                          </span>
                          <button
                            type="button"
                            disabled={busyId === item.id || isConfirmed}
                            onClick={() => void setStatus(item.id, "confirmed")}
                            title="Confirm received"
                            className="press inline-flex min-h-9 items-center gap-1 rounded-full bg-primary/15 px-3 text-xs font-medium text-primary disabled:opacity-40"
                          >
                            <Check className="size-3.5" />
                            Confirm
                          </button>
                          <button
                            type="button"
                            disabled={busyId === item.id || item.status === "pending"}
                            onClick={() => void setStatus(item.id, "pending")}
                            title="Mark pending"
                            className="press inline-flex min-h-9 items-center gap-1 rounded-full border border-line px-3 text-xs text-muted hover:text-fg disabled:opacity-40"
                          >
                            <Clock className="size-3.5" />
                            Pending
                          </button>
                          <button
                            type="button"
                            disabled={busyId === item.id || isRejected}
                            onClick={() => void setStatus(item.id, "rejected")}
                            title="Reject"
                            className="press inline-flex min-h-9 items-center gap-1 rounded-full border border-line px-3 text-xs text-muted hover:text-fg disabled:opacity-40"
                          >
                            <Ban className="size-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            aria-label="Delete entry"
                            onClick={() => void removePledge(item.id)}
                            className="press grid size-9 place-items-center rounded-full border border-line text-muted hover:text-fg disabled:opacity-40"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        ) : tab === "accounts" ? (
          <div className="mt-10">
            <RailsForm
              rails={rails}
              onSave={async (next) => {
                const saved = await savePaymentRailsFn({
                  data: { pin: pin || undefined, rails: next },
                });
                setRails(saved);
              }}
            />
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <form
              onSubmit={handleSaveSettings}
              className="rounded-panel border border-line p-5 md:p-6"
            >
              <h2 className="font-serif text-2xl text-fg">Funding Goal &amp; Urgency Banner</h2>
              <p className="mt-1 text-xs text-muted">
                Update your target seed amount and urgent pitch callout shown on the homepage.
              </p>
              <label className="mt-5 block">
                <span className="mb-2 block text-xs text-muted">Target Seed Goal (USD)</span>
                <input
                  value={goalDraft}
                  inputMode="decimal"
                  onChange={(e) => setGoalDraft(e.target.value.replace(/[^\d.]/g, ""))}
                  className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg"
                />
              </label>
              <label className="mt-4 block">
                <span className="mb-2 block text-xs text-muted">Urgency Callout Banner</span>
                <textarea
                  rows={4}
                  maxLength={320}
                  value={urgencyDraft}
                  onChange={(e) => setUrgencyDraft(e.target.value)}
                  className="w-full resize-none rounded-2xl border border-line bg-bg px-4 py-3 text-sm text-fg"
                />
              </label>
              {settingsMsg ? <p className="mt-3 text-xs text-primary">{settingsMsg}</p> : null}
              <button
                type="submit"
                className="press mt-5 min-h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-fg"
              >
                Save campaign settings
              </button>
            </form>

            <form
              onSubmit={handleUpdatePin}
              className="rounded-panel border border-line p-5 md:p-6"
            >
              <div className="flex items-center gap-2">
                {campaign.hasAdminPin ? (
                  <Lock className="size-4 text-primary" />
                ) : (
                  <Unlock className="size-4 text-muted" />
                )}
                <h2 className="font-serif text-2xl text-fg">Admin Security PIN</h2>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {campaign.hasAdminPin
                  ? "A PIN is currently active. Enter a new PIN to change it, or leave empty and save to remove the lock."
                  : "Set a secret PIN so only you can edit Bank/Crypto/Exchange accounts or confirm incoming donations."}
              </p>
              <label className="mt-5 block">
                <span className="mb-2 block text-xs text-muted">
                  {campaign.hasAdminPin ? "New PIN (leave blank to remove)" : "Create Admin PIN"}
                </span>
                <input
                  type="password"
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  placeholder="e.g. 6+ characters"
                  className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                />
              </label>
              {pinMsg ? <p className="mt-3 text-xs text-primary">{pinMsg}</p> : null}
              <button
                type="submit"
                className="press mt-5 min-h-11 rounded-full border border-line px-6 text-sm font-medium text-fg hover:border-primary hover:text-primary"
              >
                {campaign.hasAdminPin ? "Update / Remove PIN" : "Enable Admin PIN"}
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
