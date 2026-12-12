export const DEFAULT_GOAL = 15000;

export const AMOUNTS = [100, 250, 500, 1000] as const;

export const COSTS = [
  { label: "GPU Compute & Cloud LLM Inference Clusters", amount: 6000 },
  { label: "Vector DBs, Security Audits & Production API Scale", amount: 4200 },
  { label: "Startup Incorporation & 6-Month Founder Runway", amount: 4800 },
] as const;

export type MethodId = "bank" | "crypto" | "exchange" | "card";
export type CoinId = "btc" | "eth" | "sol" | "usdt" | "usdtTrc20";
export type ExchangeId = "binance" | "bitget" | "okx" | "bybit";
export type PledgeStatus = "pending" | "confirmed" | "rejected";

export const METHODS: { id: MethodId; label: string; hint: string }[] = [
  { id: "bank", label: "Bank", hint: "Direct bank transfer, wire, or IBAN" },
  { id: "crypto", label: "Crypto", hint: "BTC, ETH, SOL, USDT (ERC-20 / TRC-20)" },
  { id: "exchange", label: "Exchanges", hint: "Binance, Bitget, OKX, Bybit" },
  { id: "card", label: "Pledge", hint: "Commit startup backing & send a note" },
];

export const COINS: { id: CoinId; short: string; label: string; network: string }[] = [
  { id: "btc", short: "BTC", label: "Bitcoin", network: "Bitcoin Network" },
  { id: "eth", short: "ETH", label: "Ethereum", network: "Ethereum (ERC-20)" },
  { id: "sol", short: "SOL", label: "Solana", network: "Solana Network" },
  { id: "usdt", short: "USDT", label: "USDT (ERC)", network: "Ethereum / BEP-20" },
  { id: "usdtTrc20", short: "TRC20", label: "USDT (TRC)", network: "Tron (TRC-20)" },
];

export const EXCHANGES: { id: ExchangeId; label: string; hint: string }[] = [
  { id: "binance", label: "Binance", hint: "Binance Pay ID / UID (Zero-fee internal transfer)" },
  { id: "bitget", label: "Bitget", hint: "Bitget UID / Pay ID" },
  { id: "okx", label: "OKX", hint: "OKX UID / Pay" },
  { id: "bybit", label: "Bybit", hint: "Bybit UID / Pay" },
];

export type Rails = {
  bankName: string;
  bankHolder: string;
  routing: string;
  account: string;
  iban: string;
  btc: string;
  eth: string;
  sol: string;
  usdt: string;
  usdtTrc20: string;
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
  btc: "",
  eth: "",
  sol: "",
  usdt: "",
  usdtTrc20: "",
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
