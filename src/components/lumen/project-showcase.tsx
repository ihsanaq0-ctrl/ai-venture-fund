import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CandlestickChart,
  Cpu,
  Globe,
  Hand,
  Mic,
  Play,
  Terminal,
  Video,
} from "lucide-react";
import { cn } from "@/lib/cn";
import {
  EXTRA_REPOS,
  GITHUB_PORTFOLIO,
  type LeadTrack,
  type ProjectRepoId,
} from "@/lib/fund";

export function ProjectShowcase({
  onRequestDemo,
}: {
  onRequestDemo: (track: LeadTrack) => void;
}) {
  const [activeRepo, setActiveRepo] = useState<ProjectRepoId>("ghostforge");
  const current =
    GITHUB_PORTFOLIO.find((item) => item.id === activeRepo) ?? GITHUB_PORTFOLIO[0];

  return (
    <section id="interfaces" className="scroll-mt-20 border-t border-line px-5 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-primary uppercase">
              Verified GitHub Portfolio &amp; Interactive Interfaces
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-fg md:text-4xl">
              Four shipped AI platforms — explore their live interfaces before you invest.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
              Every system below lives publicly under{" "}
              <a
                href="https://github.com/ihsanaq0-ctrl"
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:underline"
              >
                github.com/ihsanaq0-ctrl
              </a>
              . Switch tabs to inspect the real UI workflows and module architectures built on zero external capital.
            </p>
          </div>
          <a
            href="https://github.com/ihsanaq0-ctrl?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="press inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-xs font-medium text-fg hover:border-primary hover:text-primary"
          >
            All 8 GitHub Repos
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        {/* Project Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Flagship GitHub Projects"
          className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
        >
          {GITHUB_PORTFOLIO.map((project) => {
            const selected = activeRepo === project.id;
            return (
              <button
                key={project.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveRepo(project.id)}
                className={cn(
                  "press flex min-h-14 flex-col items-start justify-between rounded-2xl border px-4 py-3 text-left transition-colors",
                  selected
                    ? "border-primary bg-primary/15 text-fg"
                    : "border-line bg-bg text-muted hover:border-primary/50 hover:text-fg",
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-serif text-xs text-primary">{project.n}</span>
                  <span className="truncate text-[10px] tracking-wider uppercase opacity-80">
                    {project.repoName}
                  </span>
                </div>
                <span className="mt-1 line-clamp-1 font-serif text-base text-fg">
                  {project.title.split(" — ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Project Detail + Interactive UI Simulator */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.45fr]">
          <div className="flex flex-col justify-between rounded-panel border border-line bg-primary/5 p-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-[11px] font-medium tracking-wider text-primary uppercase">
                {current.tag}
              </span>
              <h3 className="mt-4 font-serif text-2xl leading-snug text-fg">{current.title}</h3>
              <p className="mt-2 text-xs font-medium tracking-wide text-primary/90 uppercase">
                {current.metrics}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-fg/90">{current.summary}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {current.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-line pt-5">
              <a
                href={current.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="press inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-4 text-xs font-medium text-fg hover:border-primary hover:text-primary"
              >
                Inspect Code on GitHub
                <ArrowUpRight className="size-3.5" />
              </a>
              <a
                href="#deal-room"
                onClick={() => onRequestDemo("pilot")}
                className="press inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-medium text-primary-fg"
              >
                Request Live Demo / Pilot
              </a>
            </div>
          </div>

          <div className="glass overflow-hidden rounded-panel p-4 md:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="size-4 text-primary" />
                <span className="text-xs font-medium text-fg">
                  Interactive UI Walkthrough · {current.repoName}
                </span>
              </div>
              <span className="rounded-full border border-line px-2.5 py-0.5 text-[10px] tracking-wider text-muted uppercase">
                Simulated Preview
              </span>
            </div>

            {activeRepo === "ghostforge" ? (
              <GhostForgeInterface />
            ) : activeRepo === "conclude" ? (
              <ConcludeInterface />
            ) : activeRepo === "cooper" ? (
              <CooperInterface />
            ) : (
              <TradeAiInterface />
            )}
          </div>
        </div>

        {/* Additional Repositories */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {EXTRA_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start justify-between gap-4 rounded-2xl border border-line px-5 py-4 transition-colors hover:border-primary/60"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-serif text-lg text-fg group-hover:text-primary">{repo.name}</p>
                  <span className="rounded-full border border-line px-2 py-0.5 text-[10px] text-muted">
                    GitHub
                  </span>
                </div>
                <p className="mt-1 text-xs text-primary/90">{repo.stack}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{repo.note}</p>
              </div>
              <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted group-hover:text-primary" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function GhostForgeInterface() {
  const [view, setView] = useState<"dashboard" | "chat" | "approvals" | "iocs">("dashboard");
  const [approved, setApproved] = useState<Record<string, "pending" | "approved" | "held">>({});
  const [prompt, setPrompt] = useState("Investigate IOC 185.220.101.4 across Qdrant & SIEM");
  const [runs, setRuns] = useState([
    {
      query: "Validate purple-team lateral movement detection on staging-api",
      trace:
        "Meta-Controller dispatched Recon + Log Critic -> Verified Sigma rule #42 caught token replay in 1.8s.",
    },
  ]);

  function runCopilot(sample?: string) {
    const q = (sample ?? prompt).trim();
    if (!q) return;
    const response = q.toLowerCase().includes("ioc")
      ? "Qdrant RAG matched 3 prior cases -> Triggered enrichment across AbuseIPDB + VirusTotal + Sandbox -> Recommended containment policy #17 (Awaiting Human Approval)."
      : "Orchestrator invoked 4 purple-team validators -> Confirmed WAF + JWT replay guardrails active; logged audit trail to Case #GF-109.";
    setRuns((prev) => [{ query: q, trace: response }, ...prev.slice(0, 2)]);
    if (!sample) setPrompt("");
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: "dashboard", label: "SOC Dashboard" },
            { id: "chat", label: "AI Security Chat" },
            { id: "approvals", label: "Human Approvals" },
            { id: "iocs", label: "IOC Intel" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setView(tab.id)}
            className={cn(
              "min-h-9 rounded-full px-3 text-xs font-medium",
              view === tab.id ? "bg-primary text-primary-fg" : "border border-line text-muted hover:text-fg",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {view === "dashboard" ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { label: "Triaged Alerts", val: "142", sub: "94% auto-enriched" },
              { label: "Active Cases", val: "6", sub: "Qdrant linked" },
              { label: "IOC Correlations", val: "38", sub: "13 tools active" },
              { label: "Approval Gate", val: "2", sub: "Human-in-loop" },
            ].map((card) => (
              <div key={card.label} className="rounded-2xl border border-line bg-bg/70 p-3">
                <p className="text-[11px] text-muted">{card.label}</p>
                <p className="mt-1 font-serif text-2xl text-fg">{card.val}</p>
                <p className="text-[10px] text-primary">{card.sub}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-line bg-bg/70 p-3.5 text-xs">
            <p className="font-medium text-fg">Purple-Team Agent Loop (Meta-Controller → Executor → Critic)</p>
            <p className="mt-1.5 leading-relaxed text-muted">
              1. Executor probes authorized staging surface · 2. Critic verifies detection telemetry · 3. High-risk actions pause at the Human Approval Gate before execution.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setView("approvals")}
                className="min-h-9 rounded-full border border-line px-3 text-[11px] text-primary hover:border-primary"
              >
                Inspect Approval Gate →
              </button>
              <button
                type="button"
                onClick={() => setView("chat")}
                className="min-h-9 rounded-full border border-line px-3 text-[11px] text-fg hover:border-primary"
              >
                Try AI Copilot →
              </button>
            </div>
          </div>
        </div>
      ) : view === "chat" ? (
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask GhostForge AI…"
              className="min-h-10 flex-1 rounded-full border border-line bg-bg px-3.5 text-xs text-fg placeholder:text-muted"
            />
            <button
              type="button"
              onClick={() => runCopilot()}
              className="min-h-10 rounded-full bg-primary px-4 text-xs font-medium text-primary-fg"
            >
              Run Agent
            </button>
          </div>
          <div className="space-y-2">
            {runs.map((r, i) => (
              <div key={i} className="rounded-2xl border border-line bg-bg/70 p-3 text-xs">
                <p className="font-medium text-primary">&gt; {r.query}</p>
                <p className="mt-1 text-fg/85">{r.trace}</p>
              </div>
            ))}
          </div>
        </div>
      ) : view === "approvals" ? (
        <div className="space-y-2.5">
          {[
            { id: "ap1", action: "Isolate staging pod + rotate service token", risk: "High Governance Gate" },
            { id: "ap2", action: "Replay authorized SQLi check on /api/search", risk: "Purple-Team Validation" },
          ].map((item) => {
            const state = approved[item.id] ?? "pending";
            return (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-bg/70 p-3 text-xs"
              >
                <div>
                  <p className="font-medium text-fg">{item.action}</p>
                  <p className="text-[11px] text-muted">
                    {item.risk} · Status: <span className="text-primary uppercase">{state}</span>
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setApproved((p) => ({ ...p, [item.id]: "approved" }))}
                    className="min-h-8 rounded-full bg-primary px-3 text-[11px] font-medium text-primary-fg"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => setApproved((p) => ({ ...p, [item.id]: "held" }))}
                    className="min-h-8 rounded-full border border-line px-3 text-[11px] text-muted hover:text-fg"
                  >
                    Hold
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2 text-xs">
          {[
            { ioc: "185.220.101.4", type: "Exit Node IP", score: "92/100 Risk", action: "Rate-limit rule staged" },
            { ioc: "auth-sync-cdn[.]example", type: "Lookalike Domain", score: "84/100 Risk", action: "SIEM watch active" },
            { ioc: "sha256:9f82a…4c1e", type: "Unsigned Binary", score: "76/100 Risk", action: "Sandboxed + Qdrant indexed" },
          ].map((row) => (
            <div
              key={row.ioc}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-bg/70 px-3.5 py-2.5"
            >
              <div>
                <p className="font-medium text-fg">{row.ioc}</p>
                <p className="text-[11px] text-muted">{row.type}</p>
              </div>
              <div className="text-right">
                <p className="text-primary">{row.score}</p>
                <p className="text-[11px] text-muted">{row.action}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ConcludeInterface() {
  const [tab, setTab] = useState<"notes" | "rag" | "conflicts">("notes");
  const [seekTime, setSeekTime] = useState("00:00");
  const [quote, setQuote] = useState(
    "Click any [MM:SS] citation pill to seek the synchronized meeting recording and inspect the grounded quote.",
  );
  const [ragQuestion, setRagQuestion] = useState("What GPU budget and deadline were agreed?");
  const [ragAnswer, setRagAnswer] = useState(
    "Engineering approved $6,000 for dedicated GPU + Qdrant staging [Architecture Sync @ 02:14] with a 30-day multi-tenant rollout [Seed Prep @ 08:42].",
  );

  function jumpTo(time: string, text: string) {
    setSeekTime(time);
    setQuote(text);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "notes", label: "Verifiable Notes" },
              { id: "rag", label: "Hybrid BM25 RAG" },
              { id: "conflicts", label: "Conflict Engine" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "min-h-9 rounded-full px-3 text-xs font-medium",
                tab === item.id ? "bg-primary text-primary-fg" : "border border-line text-muted hover:text-fg",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-primary">
          <Video className="size-3.5" />
          WebRTC Mesh · Player @ {seekTime}
        </span>
      </div>

      <div className="rounded-2xl border border-line bg-bg/70 p-3 text-xs">
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span>Composite IndexedDB Recording · 960×540 WebM</span>
          <span className="text-primary">Synced Timestamp: {seekTime}</span>
        </div>
        <p className="mt-2 rounded-xl border border-line px-3 py-2 text-fg/90">{quote}</p>
      </div>

      {tab === "notes" ? (
        <div className="space-y-2 text-xs">
          {[
            {
              time: "02:14",
              owner: "Security Lead",
              item: "Ship SOC audit export to Jira & Slack webhooks",
              quote: "“Let's wire CORS-safe webhook dispatch to Slack and Jira before onboarding pilot #2.”",
            },
            {
              time: "08:42",
              owner: "Infra",
              item: "Route >12 MB video uploads via Gemini Files API",
              quote: "“Keep 2 MB chunked assembly so zero HTTP 413 payload errors occur in production.”",
            },
          ].map((row) => (
            <div
              key={row.time}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-bg/70 p-3"
            >
              <div className="min-w-0 flex-1">
                <p className="font-medium text-fg">{row.item}</p>
                <p className="text-[11px] text-muted">Owner: {row.owner}</p>
              </div>
              <button
                type="button"
                onClick={() => jumpTo(row.time, row.quote)}
                className="inline-flex min-h-8 items-center gap-1 rounded-full bg-primary/15 px-3 text-[11px] font-medium text-primary hover:bg-primary hover:text-primary-fg"
              >
                <Play className="size-3" />
                Jump {row.time}
              </button>
            </div>
          ))}
        </div>
      ) : tab === "rag" ? (
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-2">
            <input
              value={ragQuestion}
              onChange={(e) => setRagQuestion(e.target.value)}
              className="min-h-10 flex-1 rounded-full border border-line bg-bg px-3.5 text-xs text-fg"
            />
            <button
              type="button"
              onClick={() =>
                setRagAnswer(
                  `BM25 + Semantic match across IndexedDB meetings: Verified answer for "${ragQuestion}" [Architecture Sync @ 02:14].`,
                )
              }
              className="min-h-10 rounded-full bg-primary px-4 text-xs font-medium text-primary-fg"
            >
              Query Memory
            </button>
          </div>
          <div className="rounded-2xl border border-line bg-bg/70 p-3 leading-relaxed text-fg/90">
            <p>{ragAnswer}</p>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-primary/40 bg-primary/5 p-3.5 text-xs">
          <div className="flex items-center gap-2 font-medium text-primary">
            <AlertTriangle className="size-4" />
            Cross-Meeting Contradiction Detected
          </div>
          <p className="mt-2 text-fg/90">
            <strong>Nov 28 Sprint:</strong> “Hold self-hosted turnaround at 14 days.” vs{" "}
            <strong>Dec 05 Sync:</strong> “Ship webhook export to Design Partner within 7 days.”
          </p>
        </div>
      )}
    </div>
  );
}

function CooperInterface() {
  const [gesture, setGesture] = useState("Peace Sign (✌️) — Voice Wake Triggered");
  const [lang, setLang] = useState<"en" | "ur">("en");
  const [provider, setProvider] = useState("Gemini 2.5 Flash (Primary)");

  const gestures = [
    { label: "Air Mouse", state: "Index raycast active · EMA jitter filter smooth" },
    { label: "Pinch Click", state: "Thumb-index pinch -> Executed UI click" },
    { label: "Peace ✌️", state: "Peace Sign (✌️) — Voice Wake Triggered" },
    { label: "Thumbs 👍", state: "Thumbs Up (👍) — Approved System Command" },
    { label: "Fist ✊", state: "Closed Fist (✊) — Emergency Audio Mute & Kill Switch" },
  ];

  return (
    <div className="space-y-4 text-xs">
      <div className="grid gap-2.5 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-bg/70 p-3">
          <p className="flex items-center gap-1.5 text-[11px] text-muted">
            <Mic className="size-3.5 text-primary" /> Voice Engine
          </p>
          <p className="mt-1 font-medium text-fg">Whisper + OmniVoice</p>
          <div className="mt-2 flex gap-1.5">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={cn(
                "rounded-full px-2.5 py-1 text-[10px]",
                lang === "en" ? "bg-primary text-primary-fg" : "border border-line text-muted",
              )}
            >
              English Lock
            </button>
            <button
              type="button"
              onClick={() => setLang("ur")}
              className={cn(
                "rounded-full px-2.5 py-1 text-[10px]",
                lang === "ur" ? "bg-primary text-primary-fg" : "border border-line text-muted",
              )}
            >
              Urdu Lock
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-bg/70 p-3">
          <p className="flex items-center gap-1.5 text-[11px] text-muted">
            <Cpu className="size-3.5 text-primary" /> Active LLM Router
          </p>
          <p className="mt-1 font-medium text-fg">{provider}</p>
          <button
            type="button"
            onClick={() =>
              setProvider((p) =>
                p.includes("Gemini")
                  ? "Groq Llama 3.3 (429 Failover Active)"
                  : p.includes("Groq")
                    ? "Local Ollama (Offline Sovereign)"
                    : "Gemini 2.5 Flash (Primary)",
              )
            }
            className="mt-2 rounded-full border border-line px-2.5 py-1 text-[10px] text-primary hover:border-primary"
          >
            Simulate 429 Failover ↻
          </button>
        </div>

        <div className="rounded-2xl border border-line bg-bg/70 p-3">
          <p className="flex items-center gap-1.5 text-[11px] text-muted">
            <Globe className="size-3.5 text-primary" /> Cognitive Store
          </p>
          <p className="mt-1 font-medium text-fg">SQLite WASM + 3D HUD</p>
          <p className="mt-2 text-[10px] text-muted">Zero native C++ build · 60 FPS MediaPipe</p>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-bg/70 p-3.5">
        <p className="flex items-center gap-1.5 font-medium text-fg">
          <Hand className="size-3.5 text-primary" /> Test BareHands / IronHands Gesture Signals
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {gestures.map((g) => (
            <button
              key={g.label}
              type="button"
              onClick={() => setGesture(g.state)}
              className={cn(
                "min-h-8 rounded-full px-3 text-[11px]",
                gesture === g.state
                  ? "bg-primary text-primary-fg"
                  : "border border-line text-muted hover:text-fg",
              )}
            >
              {g.label}
            </button>
          ))}
        </div>
        <p className="mt-3 rounded-xl border border-line px-3 py-2 text-fg/90">
          <span className="text-primary">HUD Output:</span>{" "}
          {lang === "ur"
            ? `${gesture} · [Conversational Language Locked: Urdu / اردو]`
            : gesture}
        </p>
      </div>
    </div>
  );
}

function TradeAiInterface() {
  const [strategy, setStrategy] = useState<"smc" | "fvg" | "committee" | "hedge">("smc");
  const [tf, setTf] = useState<"M5" | "M15" | "H1">("M5");

  const meta = {
    smc: {
      name: "Smart Money Concepts (BOS / CHOCH)",
      pair: "XAUUSD",
      signal: "BULLISH BOS CONFIRMED",
      metrics: "Simulated Backtest · 90d · MT5 Direct",
    },
    fvg: {
      name: "Fair Value Gap (FVG) Scalper",
      pair: "EURUSD",
      signal: "IMBALANCE MITIGATION ZONE",
      metrics: "Session Kill-Zone Filter · IOC Routing",
    },
    committee: {
      name: "Multi-Agent LLM Committee",
      pair: "XAUUSD",
      signal: "3/3 TREND + RISK CONSENSUS",
      metrics: "FastAPI + Multi-Timeframe Alignment",
    },
    hedge: {
      name: "Signal Strength Hedge Grid",
      pair: "GBPUSD",
      signal: "DYNAMIC RECOVERY ARMED",
      metrics: "Max Daily Risk Guardrail Active",
    },
  }[strategy];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "smc", label: "SMC" },
              { id: "fvg", label: "FVG Scalper" },
              { id: "committee", label: "Multi-Agent" },
              { id: "hedge", label: "Strength Hedge" },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStrategy(s.id)}
              className={cn(
                "min-h-8 rounded-full px-3 text-[11px] font-medium",
                strategy === s.id
                  ? "bg-primary text-primary-fg"
                  : "border border-line text-muted hover:text-fg",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          {(["M5", "M15", "H1"] as const).map((frame) => (
            <button
              key={frame}
              type="button"
              onClick={() => setTf(frame)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[10px]",
                tf === frame ? "bg-primary/20 text-primary" : "border border-line text-muted",
              )}
            >
              {frame}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-bg/70 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="flex items-center gap-1.5 font-medium text-fg">
              <CandlestickChart className="size-4 text-primary" />
              {meta.pair} · {tf} · {meta.name}
            </p>
            <p className="mt-0.5 text-[11px] text-muted">{meta.metrics}</p>
          </div>
          <span className="rounded-full bg-primary/15 px-2.5 py-1 text-[10px] font-medium text-primary">
            {meta.signal}
          </span>
        </div>

        {/* Clean SVG Sparkline Preview */}
        <svg viewBox="0 0 360 72" className="mt-3 h-16 w-full" aria-hidden="true">
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-primary"
            points={
              strategy === "smc"
                ? "0,58 35,50 70,54 105,38 140,42 180,26 220,30 265,16 310,20 360,8"
                : strategy === "fvg"
                  ? "0,50 40,44 80,32 120,38 160,24 200,29 240,18 280,22 320,12 360,10"
                  : strategy === "committee"
                    ? "0,60 45,52 90,46 135,34 180,36 225,22 270,18 315,14 360,6"
                    : "0,48 45,56 90,40 135,44 180,28 225,34 270,22 315,16 360,12"
            }
          />
        </svg>

        <div className="mt-2 grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-[11px]">
          <div>
            <p className="text-muted">Execution Bridge</p>
            <p className="text-fg">Local MT5 Terminal</p>
          </div>
          <div>
            <p className="text-muted">Endpoints</p>
            <p className="text-fg">FastAPI :8002</p>
          </div>
          <div>
            <p className="text-muted">Backtester</p>
            <p className="text-primary">multi_backtest.py</p>
          </div>
        </div>
      </div>
    </div>
  );
}
