import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type ReactNode, type RefObject } from "react";
import { ArrowLeftRight, Bitcoin, Coins, CreditCard, Landmark, X } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  AMOUNTS,
  COINS,
  EXCHANGES,
  METHODS,
  money,
  railForCoin,
  railForExchange,
  type CoinId,
  type ExchangeId,
  type MethodId,
  type Pledge,
  type Rails,
} from "@/lib/fund";

const ANGLES = [-48, 42, 138, 222];

export type ContributionDraft = {
  name: string;
  amount: number;
  method: MethodId;
  coin?: CoinId;
  exchange?: ExchangeId;
  txRef: string;
  note: string;
};

export function Stage({
  rails,
  goalAmount,
  confirmedTotal,
  onPledge,
}: {
  rails: Rails;
  goalAmount: number;
  confirmedTotal: number;
  onPledge: (draft: ContributionDraft) => Promise<Pledge>;
}) {
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState<MethodId | null>(null);
  const clusterRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = clusterRef.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const px = (x - rect.left) / rect.width - 0.5;
      const py = (y - rect.top) / rect.height - 0.5;
      el.style.setProperty("--ry", `${(px * 8).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-py * 7).toFixed(2)}deg`);
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--rx", "0deg");
    };
    window.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!method) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMethod(null);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    const focusFrame = requestAnimationFrame(() => headingRef.current?.focus());
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(focusFrame);
    };
  }, [method]);

  function toggle() {
    setOpen((value) => {
      if (value) setMethod(null);
      return !value;
    });
  }

  function choose(next: MethodId) {
    setMethod((current) => (current === next ? null : next));
  }

  return (
    <section id="give" className="field relative flex min-h-svh flex-col items-center justify-center px-4 pb-16 pt-24">
      <div className="space">
        <div ref={clusterRef} className="cluster relative size-stage md:size-112">
          <div className="ring ring-c" />
          <div className="ring ring-b" />
          <div className="ring ring-a" />
          <div className="floor" />
          {METHODS.map((item, index) => {
            const Icon = ICONS[item.id];
            const selected = method === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className="sat glass flex size-sat flex-col items-center justify-center gap-1 rounded-full text-fg md:size-20"
                style={{ "--a": `${ANGLES[index]}deg`, "--i": index } as CSSProperties}
                data-open={open ? "true" : "false"}
                data-selected={selected}
                tabIndex={open ? 0 : -1}
                aria-hidden={!open}
                aria-pressed={selected}
                onClick={() => choose(item.id)}
              >
                <Icon />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
          <div className="orb-slot">
            <button
              type="button"
              className="orb press grid size-orb place-items-center rounded-full"
              aria-expanded={open}
              aria-label={open ? "Close payment options" : "Invest or Donate. Open payment options."}
              onClick={toggle}
            >
              <span className="grid place-items-center">
                <span
                  className={cn(
                    "col-start-1 row-start-1 flex flex-col items-center transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
                    open ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-none",
                  )}
                >
                  <span className="font-serif text-2xl leading-none">Invest</span>
                </span>
                <X
                  className={cn(
                    "col-start-1 row-start-1 size-7 transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
                    open ? "scale-100 opacity-100 blur-none" : "scale-[0.25] opacity-0 blur-[4px]",
                  )}
                  strokeWidth={1.75}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-8 max-w-md text-center">
        <p className="text-xs font-medium tracking-widest text-primary uppercase">
          AI Engineer · Seed Investment Needed
        </p>
        <h1 className="mt-2 font-serif text-3xl leading-tight text-fg md:text-4xl">
          Back Ihsan Ullah’s AI Startup.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Multi-agent AI &amp; cybersecurity systems already shipped.{" "}
          <span className="text-fg">{money(confirmedTotal)}</span> raised of{" "}
          <span className="text-primary">{money(goalAmount)}</span> urgent seed runway via Bank,
          Crypto, Binance &amp; Bitget.
        </p>
        <a href="#about" className="mt-4 inline-flex min-h-11 items-center text-sm text-primary hover:underline">
          Read the startup pitch &amp; proof
        </a>
      </div>

      <p className="sr-only" aria-live="polite">
        {open ? "Payment options are open. Choose bank, crypto, exchanges, or pledge." : ""}
      </p>

      {method ? (
        <div className="fixed inset-0 z-30 flex items-end justify-center px-3 pb-3 md:items-center md:px-4 md:pb-0">
          <button
            type="button"
            className="absolute inset-0 bg-bg/60"
            aria-label="Close payment details"
            onClick={() => setMethod(null)}
          />
          <div className="panel-in glass relative z-10 max-h-[78svh] w-full max-w-md overflow-y-auto rounded-panel p-5 md:p-6">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line md:hidden" />
            <Checkout
              key={method}
              method={method}
              rails={rails}
              headingRef={headingRef}
              onClose={() => setMethod(null)}
              onPledge={onPledge}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}

function DiamondMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path fill="currentColor" d="M12 2.2 4.8 12 12 15.4 19.2 12 12 2.2Zm0 15L4.8 13.2 12 21.8l7.2-8.6L12 17.2Z" />
    </svg>
  );
}

function SolMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path fill="currentColor" d="M4 6h16v2.2H4V6Zm0 4.9h16v2.2H4v-2.2Zm0 4.9h16V18H4v-2.2Z" />
    </svg>
  );
}

function UsdtMark() {
  return (
    <span className="grid size-5 place-items-center text-sm font-semibold leading-none" aria-hidden>
      T
    </span>
  );
}

const ICONS: Record<MethodId, () => ReactNode> = {
  card: () => <CreditCard className="size-5" strokeWidth={1.75} aria-hidden />,
  exchange: () => <ArrowLeftRight className="size-5" strokeWidth={1.75} aria-hidden />,
  bank: () => <Landmark className="size-5" strokeWidth={1.75} aria-hidden />,
  crypto: () => <Coins className="size-5" strokeWidth={1.75} aria-hidden />,
};

const COIN_MARK: Record<CoinId, () => ReactNode> = {
  btc: () => <Bitcoin className="size-5" strokeWidth={1.75} aria-hidden />,
  eth: DiamondMark,
  sol: SolMark,
  usdt: UsdtMark,
  usdtTrc20: UsdtMark,
};

function Checkout({
  method,
  rails,
  headingRef,
  onClose,
  onPledge,
}: {
  method: MethodId;
  rails: Rails;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onClose: () => void;
  onPledge: (draft: ContributionDraft) => Promise<Pledge>;
}) {
  const meta = METHODS.find((item) => item.id === method) ?? METHODS[0];
  const [preset, setPreset] = useState<number>(250);
  const [customOn, setCustomOn] = useState(false);
  const [custom, setCustom] = useState("");
  const [coin, setCoin] = useState<CoinId>("usdtTrc20");
  const [exchange, setExchange] = useState<ExchangeId>("binance");
  const [name, setName] = useState("");
  const [txRef, setTxRef] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState("");
  const [done, setDone] = useState<Pledge | null>(null);
  const amountId = useId();

  const chosen = customOn ? Number(custom) : preset;
  const validAmount = Number.isFinite(chosen) && chosen >= 1 && chosen <= 250000;

  async function copy(value: string, id: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      setError("");
    } catch {
      setError("Couldn’t copy from this browser. Select the text instead.");
    }
  }

  async function record(event: FormEvent) {
    event.preventDefault();
    if (submitting) return;
    if (!validAmount) {
      setError("Enter an amount between $1 and $250,000.");
      return;
    }
    if (name.trim().length < 2) {
      setError("Leave your name — even a first name or firm.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const pledge = await onPledge({
        name: name.trim(),
        amount: Math.round(chosen * 100) / 100,
        method,
        coin: method === "crypto" ? coin : undefined,
        exchange: method === "exchange" ? exchange : undefined,
        txRef: txRef.trim(),
        note: note.trim(),
      });
      setDone(pledge);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not record submission. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    const first = done.name.split(" ")[0];
    return (
      <div>
        <p className="text-xs font-medium tracking-widest text-muted uppercase">
          {done.method === "card" ? "Commitment recorded" : "Submitted for verification"}
        </p>
        <p className="mt-3 font-serif text-5xl text-fg">{money(done.amount)}</p>
        <h2 ref={headingRef} tabIndex={-1} className="mt-4 font-serif text-3xl text-fg outline-none">
          Thank you, {first}.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {done.method === "card"
            ? "Your startup backing commitment is saved to Ihsan’s dashboard. Reach out anytime to finalize transfer."
            : "Your transfer notice is saved to Ihsan’s Admin dashboard for confirmation against the account you used."}
        </p>
        <button type="button" className="press mt-6 min-h-11 w-full rounded-full bg-primary text-sm font-medium text-primary-fg" onClick={onClose}>
          Close
        </button>
      </div>
    );
  }

  const exchangeId = railForExchange(rails, exchange);
  const address = railForCoin(rails, coin);
  const bankReady = Boolean(rails.bankHolder && rails.account);

  return (
    <form onSubmit={record}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-widest text-muted uppercase">{meta.hint}</p>
          <h2 ref={headingRef} tabIndex={-1} className="mt-1 font-serif text-3xl text-fg outline-none">
            {meta.label}
          </h2>
        </div>
        <button type="button" className="press grid size-11 place-items-center rounded-full text-fg" aria-label="Close" onClick={onClose}>
          <X className="size-5" strokeWidth={1.75} />
        </button>
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm text-muted">Amount</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {AMOUNTS.map((value) => {
            const selected = !customOn && preset === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={selected}
                className={cn(
                  "press min-h-11 rounded-full px-4 text-sm",
                  selected ? "bg-primary text-primary-fg" : "border border-line text-fg",
                )}
                onClick={() => {
                  setCustomOn(false);
                  setPreset(value);
                }}
              >
                {money(value)}
              </button>
            );
          })}
          <button
            type="button"
            aria-pressed={customOn}
            className={cn(
              "press min-h-11 rounded-full px-4 text-sm",
              customOn ? "bg-primary text-primary-fg" : "border border-line text-fg",
            )}
            onClick={() => setCustomOn(true)}
          >
            Other
          </button>
        </div>
        {customOn ? (
          <label className="mt-3 block" htmlFor={amountId}>
            <span className="sr-only">Custom amount in dollars</span>
            <input
              id={amountId}
              inputMode="decimal"
              value={custom}
              placeholder="80"
              onChange={(event) => setCustom(event.target.value.replace(/[^\d.]/g, "").slice(0, 8))}
              className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-fg placeholder:text-muted"
            />
          </label>
        ) : null}
      </fieldset>

      {method === "crypto" ? (
        <div className="mt-5">
          <p className="text-sm text-muted">Network</p>
          <div className="mt-3 grid grid-cols-5 gap-1.5">
            {COINS.map((item) => {
              const Mark = COIN_MARK[item.id];
              const selected = coin === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  className={cn(
                    "press flex min-h-16 flex-col items-center justify-center gap-1 rounded-2xl text-[11px]",
                    selected ? "bg-primary text-primary-fg" : "border border-line text-fg",
                  )}
                  onClick={() => setCoin(item.id)}
                >
                  <Mark />
                  {item.short}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-muted">{COINS.find((item) => item.id === coin)?.network}</p>
          {address ? (
            <div className="mt-3 rounded-2xl border border-line px-4 py-3">
              <p className="text-xs text-muted">Send any amount, then copy the wallet address</p>
              <p className="mt-2 text-sm break-all text-fg">{address}</p>
              <button type="button" className="press mt-3 min-h-11 text-sm text-primary" onClick={() => copy(address, "addr")}>
                {copied === "addr" ? "Copied" : "Copy address"}
              </button>
            </div>
          ) : (
            <p className="mt-3 rounded-2xl border border-line px-4 py-4 text-sm leading-relaxed text-muted">
              This wallet isn’t published yet. Add it in the Admin panel.
            </p>
          )}
        </div>
      ) : null}

      {method === "exchange" ? (
        <div className="mt-5">
          <p className="text-sm text-muted">Exchange</p>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {EXCHANGES.map((item) => {
              const selected = exchange === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  className={cn(
                    "press flex min-h-12 flex-col items-center justify-center rounded-2xl text-xs font-medium",
                    selected ? "bg-primary text-primary-fg" : "border border-line text-fg",
                  )}
                  onClick={() => setExchange(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-muted">{EXCHANGES.find((item) => item.id === exchange)?.hint}</p>
          {exchangeId ? (
            <div className="mt-3 rounded-2xl border border-line px-4 py-3">
              <p className="text-xs text-muted">Send via {EXCHANGES.find((item) => item.id === exchange)?.label} Pay / UID</p>
              <p className="mt-2 text-sm break-all text-fg">{exchangeId}</p>
              <button type="button" className="press mt-3 min-h-11 text-sm text-primary" onClick={() => copy(exchangeId, "exch")}>
                {copied === "exch" ? "Copied" : "Copy ID"}
              </button>
            </div>
          ) : (
            <p className="mt-3 rounded-2xl border border-line px-4 py-4 text-sm leading-relaxed text-muted">
              This exchange ID isn’t published yet. Add it in the Admin panel.
            </p>
          )}
        </div>
      ) : null}

      {method === "bank" ? (
        <div className="mt-5">
          {bankReady ? (
            <div className="rounded-2xl border border-line px-4">
              <Detail label="Name" value={rails.bankHolder} copied={copied} onCopy={copy} />
              <Detail label="Bank" value={rails.bankName} copied={copied} onCopy={copy} />
              <Detail label="Routing" value={rails.routing} copied={copied} onCopy={copy} />
              <Detail label="Account" value={rails.account} copied={copied} onCopy={copy} />
              {rails.iban ? <Detail label="IBAN" value={rails.iban} copied={copied} onCopy={copy} /> : null}
            </div>
          ) : (
            <p className="rounded-2xl border border-line px-4 py-4 text-sm leading-relaxed text-muted">
              Bank details aren’t published yet. Add them in the Admin panel.
            </p>
          )}
        </div>
      ) : null}

      <label className="mt-5 block">
        <span className="text-sm text-muted">Your name or organization</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={80}
          autoComplete="name"
          placeholder="Ali / Venture Partner"
          className="mt-2 min-h-11 w-full rounded-full border border-line bg-bg px-4 text-fg placeholder:text-muted"
        />
      </label>
      {method !== "card" ? (
        <label className="mt-4 block">
          <span className="text-sm text-muted">Transaction ID / Hash / Bank Reference (optional)</span>
          <input
            value={txRef}
            onChange={(event) => setTxRef(event.target.value)}
            maxLength={120}
            placeholder="TXID, Binance Order ID, or Bank Ref #"
            className="mt-2 min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
          />
        </label>
      ) : null}
      <label className="mt-4 block">
        <span className="text-sm text-muted">A note for Ihsan, if you want</span>
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          maxLength={280}
          rows={3}
          className="mt-2 w-full resize-none rounded-2xl border border-line bg-bg px-4 py-3 text-sm text-fg placeholder:text-muted"
          placeholder="For GPU compute & Agentic OS scaling."
        />
      </label>

      {error ? <p className="mt-3 text-sm text-primary">{error}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="press mt-5 min-h-12 w-full rounded-full bg-primary text-sm font-medium text-primary-fg disabled:opacity-60"
      >
        {submitting
          ? "Recording…"
          : method === "card"
            ? `Pledge ${validAmount ? money(chosen) : ""}`.trim()
            : `I sent ${validAmount ? money(chosen) : "this"}`}
      </button>
      <p className="mt-3 text-center text-xs leading-relaxed text-muted">
        {method === "card"
          ? "No card number is collected. Your commitment is logged for Ihsan to follow up."
          : "Submit after sending via your bank, wallet, Binance, or Bitget so Ihsan can verify it."}
      </p>
    </form>
  );
}

function Detail({
  label,
  value,
  copied,
  onCopy,
}: {
  label: string;
  value: string;
  copied: string;
  onCopy: (value: string, id: string) => void;
}) {
  if (!value.trim()) return null;
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-b-0">
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className="truncate text-sm text-fg">{value}</p>
      </div>
      <button type="button" className="press min-h-11 shrink-0 text-sm text-primary" onClick={() => onCopy(value, label)}>
        {copied === label ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
