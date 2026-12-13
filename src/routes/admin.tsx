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
  Trash2,
} from "lucide-react";
import { RailsForm } from "@/components/lumen/rails-form";
import { cn } from "@/lib/cn";
import {
  addManualIncomeFn,
  deleteDonationFn,
  deleteInvestorLeadFn,
  getAdminDashboardData,
  saveCampaignSettingsFn,
  savePaymentRailsFn,
  updateAdminCredentialsFn,
  updateDonationStatusFn,
  updateInvestorLeadStatusFn,
} from "@/lib/fund-actions";
import {
  BITGET_EXCHANGES,
  COINS,
  DEFAULT_CAMPAIGN,
  EMPTY_RAILS,
  FOUNDER,
  LEAD_STATUSES,
  LEAD_TRACKS,
  METHODS,
  money,
  type BitgetPanelExchangeId,
  type CampaignSettings,
  type CoinId,
  type InvestorLead,
  type LeadStatus,
  type MethodId,
  type Pledge,
  type PledgeStatus,
  type Rails,
} from "@/lib/fund";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin · Ihsan Ullah AI Venture Fund" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

const SESSION_AUTH_KEY = "ihsan.admin.auth";

type AdminAuth = { username: string; password: string };

function readSessionAuth(): AdminAuth | null {
  try {
    const raw = sessionStorage.getItem(SESSION_AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdminAuth>;
    if (typeof parsed.username === "string" && typeof parsed.password === "string") {
      return { username: parsed.username, password: parsed.password };
    }
    return null;
  } catch {
    return null;
  }
}

function AdminPage() {
  const [auth, setAuth] = useState<AdminAuth | null>(null);
  const [userInput, setUserInput] = useState("");
  const [passInput, setPassInput] = useState("");
  const [locked, setLocked] = useState(true);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  const [rails, setRails] = useState<Rails>(EMPTY_RAILS);
  const [campaign, setCampaign] = useState<CampaignSettings>(DEFAULT_CAMPAIGN);
  const [pledges, setPledges] = useState<Pledge[]>([]);
  const [leads, setLeads] = useState<InvestorLead[]>([]);
  const [tab, setTab] = useState<"income" | "leads" | "accounts" | "settings">("income");

  const [statusFilter, setStatusFilter] = useState<"all" | PledgeStatus>("all");
  const [leadFilter, setLeadFilter] = useState<"all" | LeadStatus>("all");
  const [query, setQuery] = useState("");
  const [leadQuery, setLeadQuery] = useState("");

  const [donorName, setDonorName] = useState("");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<MethodId>("bank");
  const [coin, setCoin] = useState<CoinId>("usdtTrc20");
  const [bitgetExchange, setBitgetExchange] = useState<BitgetPanelExchangeId>("bitget");
  const [txRef, setTxRef] = useState("");
  const [note, setNote] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [addingIncome, setAddingIncome] = useState(false);

  const [goalDraft, setGoalDraft] = useState(String(DEFAULT_CAMPAIGN.goalAmount));
  const [urgencyDraft, setUrgencyDraft] = useState(DEFAULT_CAMPAIGN.urgencyNote);
  const [settingsMsg, setSettingsMsg] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [credMsg, setCredMsg] = useState("");

  async function loadDashboard(creds: AdminAuth | null) {
    if (!creds) {
      setLocked(true);
      setLoading(false);
      return;
    }
    setLoading(true);
    setAuthError("");
    try {
      const res = await getAdminDashboardData({ data: creds });
      if (res.locked) {
        setLocked(true);
        setAuth(null);
        if (res.error) setAuthError(res.error);
        sessionStorage.removeItem(SESSION_AUTH_KEY);
      } else {
        setLocked(false);
        setAuth(creds);
        setNewUsername(res.adminUsername);
        setRails(res.rails);
        setCampaign(res.campaign);
        setGoalDraft(String(res.campaign.goalAmount));
        setUrgencyDraft(res.campaign.urgencyNote);
        setPledges(res.donations);
        setLeads(res.leads);
        sessionStorage.setItem(SESSION_AUTH_KEY, JSON.stringify(creds));
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Failed to load Admin dashboard.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const saved = readSessionAuth();
    void loadDashboard(saved);
  }, []);

  async function handleUnlock(event: FormEvent) {
    event.preventDefault();
    const creds = { username: userInput.trim(), password: passInput };
    if (!creds.username || !creds.password) {
      setAuthError("Enter both username and password.");
      return;
    }
    await loadDashboard(creds);
  }

  function handleLock() {
    sessionStorage.removeItem(SESSION_AUTH_KEY);
    setAuth(null);
    setPassInput("");
    setLocked(true);
  }

  async function addIncome(event: FormEvent) {
    event.preventDefault();
    if (!auth || addingIncome) return;
    const parsed = Number(amount);
    if (!Number.isFinite(parsed) || parsed <= 0 || donorName.trim().length < 1) return;
    setAddingIncome(true);
    try {
      const created = await addManualIncomeFn({
        data: {
          ...auth,
          name: donorName.trim(),
          amount: Math.round(parsed * 100) / 100,
          method,
          coin: method === "crypto" ? coin : undefined,
          exchange:
            method === "binance"
              ? "binance"
              : method === "bitget"
                ? bitgetExchange
                : undefined,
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
    if (!auth) return;
    setBusyId(id);
    try {
      const updated = await updateDonationStatusFn({
        data: { ...auth, id, status },
      });
      setPledges((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } finally {
      setBusyId(null);
    }
  }

  async function removePledge(id: string) {
    if (!auth) return;
    setBusyId(id);
    try {
      await deleteDonationFn({ data: { ...auth, id } });
      setPledges((prev) => prev.filter((item) => item.id !== id));
    } finally {
      setBusyId(null);
    }
  }

  async function setLeadStatus(id: string, status: LeadStatus) {
    if (!auth) return;
    setBusyId(id);
    try {
      const updated = await updateInvestorLeadStatusFn({
        data: { ...auth, id, status },
      });
      setLeads((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } finally {
      setBusyId(null);
    }
  }

  async function removeLead(id: string) {
    if (!auth) return;
    setBusyId(id);
    try {
      await deleteInvestorLeadFn({ data: { ...auth, id } });
      setLeads((prev) => prev.filter((item) => item.id !== id));
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveSettings(event: FormEvent) {
    event.preventDefault();
    if (!auth) return;
    setSettingsMsg("");
    const parsedGoal = Number(goalDraft);
    if (!Number.isFinite(parsedGoal) || parsedGoal < 100) {
      setSettingsMsg("Enter a valid goal amount of at least $100.");
      return;
    }
    const updated = await saveCampaignSettingsFn({
      data: {
        ...auth,
        goalAmount: parsedGoal,
        urgencyNote: urgencyDraft.trim(),
      },
    });
    setCampaign(updated);
    setSettingsMsg("Campaign goal and urgency banner updated.");
  }

  async function handleUpdateCredentials(event: FormEvent) {
    event.preventDefault();
    if (!auth) return;
    setCredMsg("");
    if (newUsername.trim().length < 3) {
      setCredMsg("Username must be at least 3 characters.");
      return;
    }
    if (newPassword.length < 6) {
      setCredMsg("Password must be at least 6 characters.");
      return;
    }
    try {
      const res = await updateAdminCredentialsFn({
        data: {
          currentUsername: auth.username,
          currentPassword: auth.password,
          newUsername: newUsername.trim(),
          newPassword,
        },
      });
      const nextAuth = { username: res.adminUsername, password: newPassword };
      setAuth(nextAuth);
      sessionStorage.setItem(SESSION_AUTH_KEY, JSON.stringify(nextAuth));
      setNewPassword("");
      setCredMsg("Admin username and password updated.");
    } catch (err) {
      setCredMsg(err instanceof Error ? err.message : "Could not update credentials.");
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
    binance: pledges
      .filter((p) => p.status === "confirmed" && p.method === "binance")
      .reduce((s, p) => s + p.amount, 0),
    bitget: pledges
      .filter((p) => p.status === "confirmed" && p.method === "bitget")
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

  const filteredLeads = leads.filter((item) => {
    if (leadFilter !== "all" && item.status !== leadFilter) return false;
    if (!leadQuery.trim()) return true;
    const q = leadQuery.trim().toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.organization.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <main className="grid min-h-svh place-items-center bg-bg px-5 text-fg">
        <p className="text-sm text-muted">Loading Admin Command Center…</p>
      </main>
    );
  }

  if (locked || !auth) {
    return (
      <main className="grid min-h-svh place-items-center bg-bg px-5 text-fg">
        <form onSubmit={handleUnlock} className="glass w-full max-w-sm rounded-panel p-6 md:p-8">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-full bg-primary/15 text-primary">
              <Lock className="size-5" />
            </div>
            <div>
              <p className="text-xs tracking-widest text-primary uppercase">Protected</p>
              <h1 className="font-serif text-2xl text-fg">Admin Sign In</h1>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Sign in with your admin username and password to manage payment accounts and startup income.
          </p>
          <label className="mt-5 block">
            <span className="mb-1.5 block text-xs text-muted">Username</span>
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Admin username"
              autoComplete="username"
              autoFocus
              className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
            />
          </label>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-xs text-muted">Password</span>
            <input
              type="password"
              value={passInput}
              onChange={(e) => setPassInput(e.target.value)}
              placeholder="Admin password"
              autoComplete="current-password"
              className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
            />
          </label>
          {authError ? <p className="mt-3 text-sm text-primary">{authError}</p> : null}
          <button
            type="submit"
            className="press mt-5 min-h-11 w-full rounded-full bg-primary text-sm font-medium text-primary-fg"
          >
            Sign In
          </button>
          <Link to="/" className="mt-4 block text-center text-xs text-muted hover:text-fg">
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
            onClick={() => void loadDashboard(auth)}
            className="press inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3 text-xs text-muted hover:text-fg"
          >
            <RefreshCw className="size-3.5" />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleLock}
            className="press inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3 text-xs text-muted hover:text-fg"
          >
            <Lock className="size-3.5" />
            Lock
          </button>
          <Link to="/" className="inline-flex min-h-10 items-center px-3 text-sm text-primary hover:underline">
            Public page
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 md:py-12">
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
              onClick={() => setTab("leads")}
              className={cn(
                "press min-h-11 rounded-full px-5 text-sm font-medium",
                tab === "leads" ? "bg-primary text-primary-fg" : "border border-line text-fg",
              )}
            >
              Investor Leads ({leads.length})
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
            <p className="text-xs text-muted">Bank &amp; On-Chain Crypto</p>
            <p className="mt-2 font-serif text-2xl text-fg">
              {money(byMethod.bank)} <span className="text-sm text-muted">/ {money(byMethod.crypto)}</span>
            </p>
            <p className="mt-1 text-xs text-muted">Bank · BTC / ETH / USDT / SOL</p>
          </div>
          <div className="rounded-panel border border-line p-5">
            <p className="text-xs text-muted">Binance &amp; Bitget</p>
            <p className="mt-2 font-serif text-2xl text-fg">
              {money(byMethod.binance + byMethod.bitget)}
            </p>
            <p className="mt-1 text-xs text-muted">
              Binance {money(byMethod.binance)} · Bitget+ {money(byMethod.bitget)}
            </p>
          </div>
        </div>

        {tab === "income" ? (
          <div className="mt-10 space-y-8">
            <form onSubmit={addIncome} className="rounded-panel border border-line p-5 md:p-6">
              <h2 className="font-serif text-2xl text-fg">Log confirmed income</h2>
              <p className="mt-1 text-xs text-muted">
                Record investments or donations received directly through Bank, Crypto, Binance, or Bitget.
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
                ) : method === "bitget" ? (
                  <select
                    value={bitgetExchange}
                    onChange={(e) => setBitgetExchange(e.target.value as BitgetPanelExchangeId)}
                    className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm text-fg"
                  >
                    {BITGET_EXCHANGES.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {ex.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    value={txRef}
                    onChange={(e) => setTxRef(e.target.value)}
                    placeholder="Bank Ref / Binance Order ID"
                    className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                  />
                )}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                {(method === "crypto" || method === "bitget") ? (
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
                    method !== "crypto" && method !== "bitget" ? "sm:col-span-2" : "",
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
                <h2 className="font-serif text-2xl text-fg">Incoming Transfers &amp; Verification</h2>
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
        ) : tab === "leads" ? (
          <div className="mt-10 rounded-panel border border-line">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4">
              <div>
                <h2 className="font-serif text-2xl text-fg">Inbound Investor &amp; Pilot Leads</h2>
                <p className="mt-0.5 text-xs text-muted">
                  Requests submitted via the public Deal Room form (`SAFE`, `Pilot`, `Grant`, `Compute`).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(["all", ...LEAD_STATUSES] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setLeadFilter(status)}
                    className={cn(
                      "min-h-8 rounded-full px-3 text-xs capitalize",
                      leadFilter === status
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
                    value={leadQuery}
                    onChange={(e) => setLeadQuery(e.target.value)}
                    placeholder="Search lead or fund…"
                    className="min-h-8 rounded-full border border-line bg-bg pl-8 pr-3 text-xs text-fg placeholder:text-muted"
                  />
                </div>
              </div>
            </div>

            {filteredLeads.length === 0 ? (
              <p className="px-5 py-10 text-center text-sm text-muted">
                No matching investor leads yet.
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {filteredLeads.map((lead) => {
                  const trackLabel =
                    LEAD_TRACKS.find((t) => t.id === lead.track)?.label ?? lead.track;
                  return (
                    <li
                      key={lead.id}
                      className="flex flex-wrap items-start justify-between gap-4 px-5 py-4"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium text-fg">{lead.name}</span>
                          {lead.organization ? (
                            <span className="text-xs text-muted">· {lead.organization}</span>
                          ) : null}
                          <span className="rounded-full border border-line px-2 py-0.5 text-[11px] text-primary">
                            {trackLabel}
                          </span>
                          {lead.ticketSize ? (
                            <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-medium text-primary">
                              {lead.ticketSize}
                            </span>
                          ) : null}
                          <span className="rounded-full border border-line px-2 py-0.5 text-[11px] capitalize text-muted">
                            {lead.status}
                          </span>
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-3 text-xs">
                          <a
                            href={`mailto:${lead.email}`}
                            className="text-primary hover:underline"
                          >
                            {lead.email}
                          </a>
                          {lead.socialUrl ? (
                            <span className="text-muted">{lead.socialUrl}</span>
                          ) : null}
                        </div>
                        {lead.message ? (
                          <p className="mt-2 text-sm text-fg/85">{lead.message}</p>
                        ) : null}
                        <p className="mt-1 text-xs text-muted">
                          {new Date(lead.at).toLocaleString()}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          aria-label={`Status for ${lead.name}`}
                          value={lead.status}
                          disabled={busyId === lead.id}
                          onChange={(e) =>
                            void setLeadStatus(lead.id, e.target.value as LeadStatus)
                          }
                          className="min-h-9 rounded-full border border-line bg-bg px-3 text-xs capitalize text-fg"
                        >
                          {LEAD_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          disabled={busyId === lead.id}
                          aria-label="Delete lead"
                          onClick={() => void removeLead(lead.id)}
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
        ) : tab === "accounts" ? (
          <div className="mt-10">
            <RailsForm
              rails={rails}
              onSave={async (next) => {
                const saved = await savePaymentRailsFn({
                  data: { ...auth, rails: next },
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
              onSubmit={handleUpdateCredentials}
              className="rounded-panel border border-line p-5 md:p-6"
            >
              <div className="flex items-center gap-2">
                <Lock className="size-4 text-primary" />
                <h2 className="font-serif text-2xl text-fg">Admin Login Credentials</h2>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Change the username and password required to access `/admin`.
              </p>
              <label className="mt-5 block">
                <span className="mb-2 block text-xs text-muted">New Username</span>
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="ihsan_admin"
                  className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                />
              </label>
              <label className="mt-4 block">
                <span className="mb-2 block text-xs text-muted">New Password (min 6 chars)</span>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                />
              </label>
              {credMsg ? <p className="mt-3 text-xs text-primary">{credMsg}</p> : null}
              <button
                type="submit"
                className="press mt-5 min-h-11 rounded-full border border-line px-6 text-sm font-medium text-fg hover:border-primary hover:text-primary"
              >
                Update Credentials
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
