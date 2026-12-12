export const DEFAULT_GOAL = 15000;

export const AMOUNTS = [100, 250, 500, 1000] as const;

export const COSTS = [
  { label: "GPU Compute & Cloud LLM Inference Clusters", amount: 6000 },
  { label: "Vector DBs, Security Audits & Production API Scale", amount: 4200 },
  { label: "Startup Incorporation & 6-Month Founder Runway", amount: 4800 },
] as const;

export type MethodId = "bank" | "crypto" | "binance" | "bitget";
export type CoinId = "btc" | "eth" | "usdtTrc20" | "usdtBep20" | "usdt" | "sol";
export type ExchangeId = "binance" | "bitget" | "okx" | "bybit";
export type BitgetPanelExchangeId = "bitget" | "okx" | "bybit";
export type PledgeStatus = "pending" | "confirmed" | "rejected";

export const METHODS: { id: MethodId; label: string; hint: string }[] = [
  { id: "bank", label: "Bank", hint: "Bank Transfer, IBAN, SWIFT, or Raast / Easypaisa" },
  { id: "crypto", label: "Crypto", hint: "BTC, ETH, USDT (TRC20 / BEP20 / ERC20), SOL" },
  { id: "binance", label: "Binance", hint: "Binance Pay ID / UID (Zero-fee transfer)" },
  { id: "bitget", label: "Bitget", hint: "Bitget, OKX, or Bybit Pay / UID" },
];

export const COINS: {
  id: CoinId;
  short: string;
  label: string;
  network: string;
  warning: string;
}[] = [
  {
    id: "btc",
    short: "BTC",
    label: "Bitcoin",
    network: "Bitcoin Network (BTC)",
    warning: "Send only via Bitcoin network. Minimum deposit >0.000005 BTC.",
  },
  {
    id: "eth",
    short: "ETH",
    label: "Ethereum",
    network: "Ethereum (ERC-20)",
    warning: "Send only via Ethereum (ERC-20) network.",
  },
  {
    id: "usdtTrc20",
    short: "TRC20",
    label: "USDT (TRC-20)",
    network: "Tron (TRC-20)",
    warning: "Send USDT only via Tron (TRC-20). Low fee, ~1 min arrival.",
  },
  {
    id: "usdtBep20",
    short: "BEP20",
    label: "USDT / BNB (BEP-20)",
    network: "BNB Smart Chain (BEP-20)",
    warning: "Send only via BNB Smart Chain (BEP-20).",
  },
  {
    id: "usdt",
    short: "ERC20",
    label: "USDT (ERC-20)",
    network: "Ethereum (ERC-20)",
    warning: "Send USDT only via Ethereum (ERC-20).",
  },
  {
    id: "sol",
    short: "SOL",
    label: "Solana",
    network: "Solana Network (SOL)",
    warning: "Send only via Solana network.",
  },
];

export const BITGET_EXCHANGES: { id: BitgetPanelExchangeId; label: string; hint: string }[] = [
  { id: "bitget", label: "Bitget", hint: "Bitget UID / Bitget Pay (Zero-fee internal transfer)" },
  { id: "okx", label: "OKX", hint: "OKX UID / Pay" },
  { id: "bybit", label: "Bybit", hint: "Bybit UID / Pay" },
];

export const EXCHANGES: { id: ExchangeId; label: string; hint: string }[] = [
  { id: "binance", label: "Binance", hint: "Binance Pay ID / UID (Zero-fee internal transfer)" },
  ...BITGET_EXCHANGES,
];

export type Rails = {
  bankName: string;
  bankHolder: string;
  routing: string;
  account: string;
  iban: string;
  raast: string;
  btc: string;
  eth: string;
  sol: string;
  usdt: string;
  usdtTrc20: string;
  usdtBep20: string;
  binance: string;
  bitget: string;
  okx: string;
  bybit: string;
};

export const EMPTY_RAILS: Rails = {
  bankName: "",
  bankHolder: "",
  routing: "",
  account: "",
  iban: "",
  raast: "",
  btc: "",
  eth: "",
  sol: "",
  usdt: "",
  usdtTrc20: "",
  usdtBep20: "",
  binance: "",
  bitget: "",
  okx: "",
  bybit: "",
};

export type Pledge = {
  id: string;
  name: string;
  amount: number;
  method: MethodId;
  coin?: CoinId;
  exchange?: ExchangeId;
  txRef: string;
  note: string;
  at: string;
  status: PledgeStatus;
};

export type CampaignSettings = {
  goalAmount: number;
  urgencyNote: string;
  hasAdminPin: boolean;
};

export const DEFAULT_CAMPAIGN: CampaignSettings = {
  goalAmount: DEFAULT_GOAL,
  urgencyNote:
    "Urgent Seed Round Open — Backing GPU compute, cloud inference clusters, and 6 months of full-time runway to scale GhostForge AI & Agentic OS.",
  hasAdminPin: false,
};

export type PublicFundData = {
  rails: Rails;
  campaign: CampaignSettings;
  confirmedTotal: number;
  pendingTotal: number;
  supporterCount: number;
  recentNotes: Pledge[];
};

export const FOUNDER = {
  name: "Ihsan Ullah",
  initials: "IU",
  role: "AI Engineer · Multi-Agent Systems & AI Security Architect",
  location: "Peshawar, Pakistan · Building Globally",
  email: "ihsanaq0@gmail.com",
  phone: "+92 318 9432474",
  linkedin: "https://linkedin.com/in/ihsan-ullah-9ab3b0234",
  github: "https://github.com/ihsanaq0-ctrl",
  education: "BS Computer Science (GPA 3.34 / 4.0) · SUIT Peshawar",
  certifications: [
    "Certified Ethical Hacker (CEH) — EC-Council",
    "Certified AI Security & Risk (CAISR)",
    "Published IEEE 802.15.4 Researcher",
    "2nd Place — NASCON Software Quiz (FAST)",
  ],
  systems: [
    {
      n: "01",
      tag: "Autonomous Purple-Team AI",
      title: "GhostForge AI — Multi-Agent Security Platform",
      metrics: "13 integrated security tools · 70% multi-step autonomous completion",
      body: "Architected a Meta Controller / Executor / Critic multi-agent system with FastAPI, Qdrant RAG memory, and an autonomous Tool Manager. Instead of manual pentesting bottlenecks, agents retain cross-session context and execute real security reasoning end to end.",
    },
    {
      n: "02",
      tag: "Self-Hosted AI Operating Layer",
      title: "Agentic OS — Autonomous Assistant & 3D Telemetry Cockpit",
      metrics: "35+ weekly workflows · 99.5% failover reliability · $0/mo inference hack",
      body: "Built a self-hosted autonomous platform with multi-tier LLM routing across Gemini, Groq, and OpenRouter (with automatic 429/503 failover), Gmail + PDF bookkeeping into SQLite, and a real-time Three.js 3D HUD with Kokoro-82M TTS and Whisper voice control.",
    },
    {
      n: "03",
      tag: "Multimodal AI & Applied ML",
      title: "YTForge Pipeline, BERT NLP & Vision Diagnostics",
      metrics: "10 hrs → 10 mins production · 98% BERT F1 · 96% CNN accuracy",
      body: "Orchestrated an 8-stage multimodal agent pipeline validated against unmocked model outputs, alongside a 98% F1 BERT fake-review detector and 96% validation accuracy skin-disease CNN. Proven engineering execution across Abasyn University (mentoring 70+ devs) and Ultra Secure SOC.",
    },
  ],
} as const;

export function money(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

export function railForCoin(rails: Rails, coin: CoinId) {
  return rails[coin].trim();
}

export function railForExchange(rails: Rails, exchange: ExchangeId) {
  return rails[exchange].trim();
}

export function isBankConfigured(rails: Rails) {
  return Boolean(
    rails.bankHolder.trim() ||
      rails.bankName.trim() ||
      rails.routing.trim() ||
      rails.account.trim() ||
      rails.iban.trim() ||
      rails.raast.trim(),
  );
}
