import { useEffect, useState } from "react";
import type { Rails } from "@/lib/fund";

const GROUPS: {
  title: string;
  fields: { key: keyof Rails; label: string; placeholder: string }[];
}[] = [
  {
    title: "Bank Account",
    fields: [
      { key: "bankHolder", label: "Account holder name", placeholder: "Ihsan Ullah" },
      { key: "bankName", label: "Bank name", placeholder: "Meezan Bank / Wise / Mercury" },
      { key: "routing", label: "Routing / SWIFT / BIC", placeholder: "021000021" },
      { key: "account", label: "Account number", placeholder: "••••" },
      { key: "iban", label: "IBAN (optional)", placeholder: "PK36 MEZN 0000 ..." },
    ],
  },
  {
    title: "Crypto Wallets (On-Chain)",
    fields: [
      { key: "btc", label: "Bitcoin (BTC) address", placeholder: "bc1…" },
      { key: "eth", label: "Ethereum (ETH) address", placeholder: "0x…" },
      { key: "sol", label: "Solana (SOL) address", placeholder: "So1…" },
      { key: "usdt", label: "USDT address (ERC-20 / BEP-20)", placeholder: "0x…" },
      { key: "usdtTrc20", label: "USDT address (TRC-20)", placeholder: "T…" },
    ],
  },
  {
    title: "Crypto Exchanges (Pay ID / UID)",
    fields: [
      { key: "binance", label: "Binance Pay ID / UID", placeholder: "Binance Pay ID or UID" },
      { key: "bitget", label: "Bitget UID / Pay", placeholder: "Bitget UID" },
      { key: "okx", label: "OKX UID / Pay", placeholder: "OKX UID" },
      { key: "bybit", label: "Bybit UID / Pay", placeholder: "Bybit UID" },
    ],
  },
];

export function RailsForm({
  rails,
  onSave,
}: {
  rails: Rails;
  onSave: (next: Rails) => Promise<void> | void;
}) {
  const [draft, setDraft] = useState<Rails>(rails);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setDraft(rails);
  }, [rails]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      await onSave(draft);
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save payment accounts.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {GROUPS.map((group) => (
        <div key={group.title} className="rounded-panel border border-line p-5 md:p-6">
          <h3 className="font-serif text-2xl text-fg">{group.title}</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {group.fields.map((field) => (
              <label key={field.key} className="block">
                <span className="mb-2 block text-xs text-muted">{field.label}</span>
                <input
                  value={draft[field.key]}
                  placeholder={field.placeholder}
                  autoComplete="off"
                  spellCheck={false}
                  onChange={(event) => {
                    setSaved(false);
                    setDraft((current) => ({ ...current, [field.key]: event.target.value }));
                  }}
                  className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                />
              </label>
            ))}
          </div>
        </div>
      ))}
      {error ? <p className="text-sm text-primary">{error}</p> : null}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="press min-h-12 rounded-full bg-primary px-6 text-sm font-medium text-primary-fg disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save payment accounts"}
        </button>
        {saved ? (
          <p className="text-sm text-muted">
            Saved to database. Visitors now see these Bank, Crypto, and Exchange details.
          </p>
        ) : null}
      </div>
    </form>
  );
}
