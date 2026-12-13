export const DEFAULT_GOAL = 15000;

export const AMOUNTS = [100, 250, 500, 1000] as const;

export const COSTS = [
  { label: "Dedicated GPU Compute & Cloud LLM Inference Clusters", amount: 6000 },
  { label: "Multi-Tenant Vector DB, Security Audits & API Metering", amount: 4200 },
  { label: "Global Entity Incorporation & 6-Month Founder Runway", amount: 4800 },
] as const;

export type MethodId = "bank" | "crypto" | "binance" | "bitget";
export type CoinId = "btc" | "eth" | "usdtTrc20" | "usdtBep20" | "usdt" | "sol";
export type ExchangeId = "binance" | "bitget" | "okx" | "bybit";
export type BitgetPanelExchangeId = "bitget" | "okx" | "bybit";
export type PledgeStatus = "pending" | "confirmed" | "rejected";

export type LeadTrack = "safe" | "pilot" | "grant" | "compute";
export type LeadStatus = "new" | "contacted" | "diligence" | "committed" | "archived";

export const LEAD_TRACKS: { id: LeadTrack; label: string }[] = [
  { id: "safe", label: "Angel / Pre-Seed SAFE" },
  { id: "pilot", label: "Design Partner Pilot (B2B)" },
  { id: "grant", label: "Non-Dilutive Grant / Fellowship" },
  { id: "compute", label: "Cloud GPU / Strategic Credits" },
];

export const LEAD_STATUSES: LeadStatus[] = [
  "new",
  "contacted",
  "diligence",
  "committed",
  "archived",
];

export const TICKET_SIZES = [
  "$500 – $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+ (Lead / Syndicate)",
  "Cloud Credits / Advisory",
] as const;

export const INVEST_TRACKS = [
  {
    id: "safe" as const,
    badge: "Equity / Convertible",
    title: "Angel & Pre-Seed SAFE",
    ticket: "$2,500 – $15,000+",
    cta: "Request SAFE & Data Room",
    action: "deal-room" as const,
    summary:
      "Back GhostForge AI and Agentic OS via a standard post-money SAFE or convertible note upon global entity incorporation, with monthly founder memos and pro-rata rights.",
  },
  {
    id: "pilot" as const,
    badge: "Commercial Revenue",
    title: "Founding Design Partner",
    ticket: "$1,000 – $5,000",
    cta: "Book Pilot Deployment",
    action: "deal-room" as const,
    summary:
      "Deploy GhostForge AI autonomous security testing or Agentic OS workflows inside your organization for 90 days — measurable engineering ROI from day one.",
  },
  {
    id: "grant" as const,
    badge: "Non-Dilutive",
    title: "AI Grant & Compute Sponsor",
    ticket: "$500 – $15,000",
    cta: "Sponsor Research / GPU",
    action: "deal-room" as const,
    summary:
      "Accelerate open-security benchmarks, inference routing, and defensive AI tooling through research grants, fellowships, or cloud GPU credit sponsorships.",
  },
  {
    id: "direct" as const,
    badge: "Zero Intermediary",
    title: "Direct Capital Rails",
    ticket: "$100 – $250,000",
    cta: "Open Direct Payment Orb",
    action: "orb" as const,
    summary:
      "Instant cross-border settlement with zero PayPal/card friction via Bank/SWIFT/Raast, On-Chain Crypto (6 networks), Binance Pay, or Bitget/OKX/Bybit.",
  },
] as const;

export const MILESTONES = [
  {
    phase: "Days 1 – 30",
    allocation: "$6,000",
    title: "Hardened Cloud GPU & Live Multi-Tenant Sandbox",
    detail:
      "Deploy GhostForge AI v2 on dedicated GPU + Qdrant vector infrastructure with an interactive investor & CISO evaluation sandbox.",
  },
  {
    phase: "Days 31 – 90",
    allocation: "$4,200",
    title: "Enterprise Audit Logging & First 3–5 Paid Pilots",
    detail:
      "Ship metered API keys, executive vulnerability briefs, and onboard founding security teams at $1,500–$3,000/mo pilot contracts.",
  },
  {
    phase: "Days 91 – 180",
    allocation: "$4,800",
    title: "Global Entity Incorporation & Institutional Seed Path",
    detail:
      "Form Delaware C-Corp / US LLC with global banking, convert pilots to recurring ARR, and reach $5K+ MRR for institutional Seed.",
  },
] as const;

export const INVESTOR_FAQ = [
  {
    q: "What commercial product am I backing?",
    a: "You are backing GhostForge AI (autonomous purple-team security operations spanning 13 integrated tools) and Agentic OS (a 99.5% failover multi-LLM orchestration engine). Together, they replace slow manual pentesting and brittle single-model automation with persistent, verifiable AI security workflows.",
  },
  {
    q: "Do I get equity/SAFE terms, a commercial pilot, or just direct backing?",
    a: "All paths are supported cleanly. Angels writing $2,500+ can request a standard post-money SAFE or convertible memo via the Deal Room below; B2B teams can fund a 90-day GhostForge AI pilot; and grantors or micro-backers can settle instantly via Bank, Crypto, Binance, or Bitget.",
  },
  {
    q: "Why does the portal accept direct Bank, Crypto, Binance, and Bitget instead of Stripe/PayPal?",
    a: "PayPal is unavailable in Pakistan and international card rails lock up cross-border pre-seed transfers with 4–7% fees. Direct Bank/SWIFT/Raast, On-Chain Crypto (with network QR verification), and Exchange Pay settle 100% of your capital straight into infrastructure with TXID audit logging.",
  },
  {
    q: "Can I review the codebase, architecture, or book a live technical walkthrough first?",
    a: "Yes. Submit the Deal Room inquiry form below or email ihsanaq0@gmail.com to receive repository access, architecture diagrams, and a 15-minute live technical demo of GhostForge AI and Agentic OS before transferring funds.",
  },
] as const;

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

export type InvestorLead = {
  id: string;
  name: string;
  email: string;
  organization: string;
  socialUrl: string;
  track: LeadTrack;
  ticketSize: string;
  message: string;
  at: string;
  status: LeadStatus;
};

export type CampaignSettings = {
  goalAmount: number;
  urgencyNote: string;
  hasAdminPin: boolean;
};

export const DEFAULT_CAMPAIGN: CampaignSettings = {
  goalAmount: DEFAULT_GOAL,
  urgencyNote:
    "Pre-Seed & Commercial Pilot Round Open — $15,000 Launch Tranche funding dedicated GPU compute, multi-tenant GhostForge AI v2 security infrastructure, and first enterprise design partners.",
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
  brand: "GhostForge AI · Agentic OS",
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
      tag: "Primary Commercial Wedge",
      title: "GhostForge AI — Autonomous Purple-Team Security Platform",
      metrics: "13 integrated security tools · 70% multi-step autonomous completion",
      body: "Architected a Meta Controller / Executor / Critic multi-agent system with FastAPI, Qdrant RAG memory, and an autonomous Tool Manager. Designed to cut enterprise pentesting and continuous attack-surface verification from weeks of manual consulting to automated, auditable runs.",
    },
    {
      n: "02",
      tag: "Core Infrastructure Layer",
      title: "Agentic OS — Resilient Multi-LLM Orchestration Cockpit",
      metrics: "35+ weekly workflows · 99.5% failover reliability · $0/mo inference architecture",
      body: "Built a self-hosted autonomous operating layer with intelligent multi-provider LLM failover across Gemini, Groq, and OpenRouter (surviving 429/503 outages automatically), Gmail + PDF financial bookkeeping into SQLite, and a Three.js 3D telemetry HUD with Kokoro-82M TTS and Whisper voice control.",
    },
    {
      n: "03",
      tag: "Applied Multimodal & ML Proof",
      title: "YTForge Pipeline, BERT NLP & Vision Diagnostics",
      metrics: "10 hrs → 10 mins production · 98% BERT F1 · 96% CNN validation accuracy",
      body: "Orchestrated an 8-stage multimodal agent pipeline validated against unmocked model outputs, alongside a 98% F1 BERT fake-review classifier and 96% accuracy skin-disease CNN. Proven execution across Abasyn University AI/ML Lab (mentoring 70+ developers), Ultra Secure SOC, and 20+ US enterprise BI systems.",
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
