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

export type ProjectRepoId = "ghostforge" | "conclude" | "cooper" | "trade";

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
      "Back GhostForge AI and the broader multi-agent product suite via a standard post-money SAFE or convertible note upon global entity incorporation, with monthly founder memos and pro-rata rights.",
  },
  {
    id: "pilot" as const,
    badge: "Commercial Revenue",
    title: "Founding Design Partner",
    ticket: "$1,000 – $5,000",
    cta: "Book Pilot Deployment",
    action: "deal-room" as const,
    summary:
      "Deploy GhostForge AI purple-team workflows, Conclude AI meeting intelligence, or Agentic OS automation inside your organization for 90 days — measurable ROI from day one.",
  },
  {
    id: "grant" as const,
    badge: "Non-Dilutive",
    title: "AI Grant & Compute Sponsor",
    ticket: "$500 – $15,000",
    cta: "Sponsor Research / GPU",
    action: "deal-room" as const,
    summary:
      "Accelerate open-security benchmarks, multimodal RAG research, and resilient LLM failover tooling through grants, fellowships, or cloud GPU credit sponsorships.",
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
      "Deploy GhostForge AI & Conclude AI on dedicated GPU + Qdrant vector infrastructure with interactive investor and CISO evaluation sandboxes.",
  },
  {
    phase: "Days 31 – 90",
    allocation: "$4,200",
    title: "Enterprise Audit Logging & First 3–5 Paid Pilots",
    detail:
      "Ship metered API keys, executive security/meeting briefs, and onboard founding B2B design partners at $1,500–$3,000/mo pilot contracts.",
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
    q: "Which commercial products am I backing?",
    a: "Our primary commercial wedge is GhostForge AI (enterprise purple-team security operations platform built with Python 3.12, FastAPI, Next.js 14, and Qdrant RAG), backed by three additional open-code systems on GitHub: Conclude AI (WebRTC + Gemini multimodal meeting intelligence), Agentic OS Cooper (voice + MediaPipe hand-gesture + Three.js cockpit), and Trade-AI (FastAPI + MT5 multi-agent execution engine).",
  },
  {
    q: "Do I get equity/SAFE terms, a commercial pilot, or direct backing?",
    a: "All paths are supported cleanly. Angels writing $2,500+ can request a standard post-money SAFE or convertible memo via the Deal Room; B2B teams can fund a 90-day pilot of GhostForge AI or Conclude AI; and grantors or micro-backers can settle instantly via Bank, Crypto, Binance, or Bitget.",
  },
  {
    q: "Why does the portal accept direct Bank, Crypto, Binance, and Bitget instead of Stripe/PayPal?",
    a: "PayPal is unavailable in Pakistan and international card rails lock up cross-border pre-seed transfers with 4–7% fees. Direct Bank/SWIFT/Raast, On-Chain Crypto (with network QR verification), and Exchange Pay settle 100% of your capital straight into infrastructure with TXID audit logging.",
  },
  {
    q: "Can I inspect the GitHub repositories and interactive interfaces before committing?",
    a: "Yes. Every flagship system on this page links straight to its public repository under github.com/ihsanaq0-ctrl and has an interactive architecture & UI preview right above. You can also request a 15-minute live technical walkthrough in the Deal Room.",
  },
] as const;

export const GITHUB_PORTFOLIO = [
  {
    id: "ghostforge" as const,
    n: "01",
    repoName: "GhostForge_AI",
    repoUrl: "https://github.com/ihsanaq0-ctrl/GhostForge_AI",
    tag: "Flagship Wedge · Enterprise AI Security",
    title: "GhostForge AI — Purple-Team Security Operations Platform",
    stack: ["Python 3.12", "FastAPI", "Next.js 14", "Qdrant RAG", "Docker", "Apache-2.0"],
    metrics: "SOC Dashboard · Alerts · IOC Intel · Cases · Human Approvals · Knowledge Graph",
    summary:
      "Enterprise-grade autonomous purple-team AI cybersecurity operations platform combining defensive SOC triage, controlled adversary simulation, DFIR automation, IOC enrichment, browser automation, and human-in-the-loop approval governance.",
  },
  {
    id: "conclude" as const,
    n: "02",
    repoName: "Conclude-AI",
    repoUrl: "https://github.com/ihsanaq0-ctrl/Conclude-AI",
    tag: "B2B SaaS · WebRTC + Gemini Multimodal",
    title: "Conclude AI — Verifiable Meeting Intelligence & Live WebRTC Workspace",
    stack: ["Next.js 15", "React 19", "TypeScript", "Gemini Multimodal", "WebRTC", "IndexedDB BM25"],
    metrics: "Live WebRTC Room · 2 MB Chunked Upload · Cross-Meeting Conflicts · [Title @ MM:SS] RAG",
    summary:
      "Privacy-first meeting workspace combining Google Meet-style mesh WebRTC rooms and composite recording with chunked Gemini multimodal analysis, timestamped transcript citations, cross-meeting contradiction detection, and Slack/Jira/Linear webhook dispatch.",
  },
  {
    id: "cooper" as const,
    n: "03",
    repoName: "Agentic-OS-Cooper",
    repoUrl: "https://github.com/ihsanaq0-ctrl/Agentic-OS-Cooper",
    tag: "Autonomous OS · Voice + Gesture + 3D HUD",
    title: "Agentic OS — Cooper (Stark Butler Edition)",
    stack: ["Node.js ESM", "Express 4.21", "MediaPipe Hands 60 FPS", "Three.js", "Whisper STT", "SQLite WASM"],
    metrics: "Tri-Modal Voice/Text/Vision · English/Urdu/Arabic Lock · Multi-LLM Failover",
    summary:
      "Self-hosted AI personal operating system bridging real-time Whisper voice, 60 FPS MediaPipe BareHands/IronHands gesture controls (Air Mouse, Pinch-to-Click, Kill Switch), Three.js geospatial telemetry HUD, and multi-provider LLM routing across Gemini, Claude, GPT-4o, Groq, and Ollama.",
  },
  {
    id: "trade" as const,
    n: "04",
    repoName: "Trade-AI",
    repoUrl: "https://github.com/ihsanaq0-ctrl/Trade-AI",
    tag: "FinTech AI · 1★ & 1 Fork on GitHub",
    title: "Trade-AI — Algorithmic Execution & Multi-Agent Quant Terminal",
    stack: ["Python FastAPI", "React 19", "TradingView Charts v5", "MetaTrader 5", "Supabase"],
    metrics: "6 Strategy Bots · Multi-Agent LLM Committee · Sub-ms MT5 Routing · Quantitative Backtester",
    summary:
      "Algorithmic trading engine and manual market terminal interfacing directly with MetaTrader 5 for multi-asset execution, running concurrent strategy bots (SMC, FVG Scalper, Signal Strength Hedge, Scalp Pyramid, MMC Mirror) alongside historical multi-symbol backtesting.",
  },
] as const;

export const EXTRA_REPOS = [
  {
    name: "Experium-LMS",
    url: "https://github.com/ihsanaq0-ctrl/Experium-LMS",
    stack: "TypeScript · React/Vite · Express · Firebase/Firestore Rules",
    note: "Full-stack student Learning Management System with dedicated security specification and Firestore rules.",
  },
  {
    name: "Fake-Reviews-Detection-System",
    url: "https://github.com/ihsanaq0-ctrl/Fake-Reviews-Detection-System",
    stack: "Python · BERT NLP · GUI & Web Server",
    note: "Applied NLP classifier detecting deceptive e-commerce reviews with both desktop GUI and web server endpoints.",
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
    "Pre-Seed & Commercial Pilot Round Open — $15,000 Launch Tranche funding dedicated GPU compute, multi-tenant GhostForge AI & Conclude AI infrastructure, and first enterprise design partners.",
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
  avatar: "/ihsan-profile.jpg",
  brand: "GhostForge AI · Conclude AI · Agentic OS · Trade-AI",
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
