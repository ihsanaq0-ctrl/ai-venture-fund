import { ArrowUpRight, Award, Cpu, Mail, Phone, ShieldCheck } from "lucide-react";
import { COSTS, FOUNDER, money, type CampaignSettings, type Pledge } from "@/lib/fund";

export function Letter({
  pledges,
  campaign,
  confirmedTotal,
  pendingTotal,
  supporterCount,
}: {
  pledges: Pledge[];
  campaign: CampaignSettings;
  confirmedTotal: number;
  pendingTotal: number;
  supporterCount: number;
}) {
  const goal = campaign.goalAmount || 15000;
  const pct = Math.min(100, Math.round((confirmedTotal / goal) * 100));

  return (
    <>
      <section id="about" className="scroll-mt-20 border-t border-line px-5 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 rounded-panel border border-primary/35 bg-primary/5 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase">
                <Cpu className="size-3.5" />
                Urgent Seed Round · Live Progress
              </span>
              <span className="text-xs text-muted">
                {supporterCount} {supporterCount === 1 ? "backer" : "backers"} · Bank, Crypto, Binance &amp; Bitget
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-fg/90 md:text-base">{campaign.urgencyNote}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs text-muted">Confirmed Capital</p>
                <p className="mt-1 font-serif text-3xl text-fg">{money(confirmedTotal)}</p>
              </div>
              <div>
                <p className="text-xs text-muted">Pending Verification</p>
                <p className="mt-1 font-serif text-3xl text-fg/80">{money(pendingTotal)}</p>
              </div>
              <div>
                <p className="text-xs text-muted">Target Seed Runway</p>
                <p className="mt-1 font-serif text-3xl text-primary">{money(goal)}</p>
              </div>
            </div>
            <div className="mt-5">
              <div className="h-2 w-full overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-500"
                  style={{ width: `${Math.max(pct, confirmedTotal > 0 ? 3 : 0)}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-muted">
                <span>{pct}% funded</span>
                <span>{money(Math.max(0, goal - confirmedTotal))} still needed urgently</span>
              </div>
            </div>
          </div>

          <div className="grid gap-12 md:grid-cols-[220px_1fr] md:gap-16">
            <div className="md:sticky md:top-28 md:self-start">
              <div className="glass grid size-32 place-items-center rounded-full">
                <span className="font-serif text-4xl text-primary">{FOUNDER.initials}</span>
              </div>
              <p className="mt-4 font-serif text-xl text-fg">{FOUNDER.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{FOUNDER.role}</p>
              <p className="mt-1 text-xs text-muted">{FOUNDER.location}</p>

              <div className="mt-5 space-y-2 border-t border-line pt-4 text-xs">
                <a
                  href={`mailto:${FOUNDER.email}`}
                  className="flex items-center gap-2 text-muted transition-colors hover:text-fg"
                >
                  <Mail className="size-3.5 text-primary" />
                  <span className="truncate">{FOUNDER.email}</span>
                </a>
                <a
                  href={`tel:${FOUNDER.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 text-muted transition-colors hover:text-fg"
                >
                  <Phone className="size-3.5 text-primary" />
                  <span>{FOUNDER.phone}</span>
                </a>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={FOUNDER.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    GitHub <ArrowUpRight className="size-3" />
                  </a>
                  <a
                    href={FOUNDER.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    LinkedIn <ArrowUpRight className="size-3" />
                  </a>
                </div>
              </div>
            </div>

            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-widest text-primary uppercase">
                About The Founder &amp; Startup
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-fg md:text-5xl">
                I’ve already built the multi-agent AI systems. Now I urgently need capital to launch the company.
              </h2>
              <div className="mt-6 h-px w-16 bg-primary" />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-fg/90">
                <p>
                  I’m <strong className="font-medium text-fg">Ihsan Ullah</strong> — an AI Engineer,
                  Multi-Agent Systems Architect, and EC-Council Certified Ethical Hacker (CEH &amp; CAISR)
                  building next-generation autonomous AI products from Peshawar. While others write pitch
                  decks about what AI might do someday, I design, train, secure, and ship unmocked,
                  production-grade agentic platforms end to end.
                </p>
                <p>
                  On zero external funding, I architected <strong className="font-medium text-fg">GhostForge AI</strong>{" "}
                  (an autonomous Meta-Controller / Executor / Critic security platform spanning 13 tools),{" "}
                  <strong className="font-medium text-fg">Agentic OS</strong> (a self-hosted AI cockpit with
                  99.5% multi-provider failover reliability engineered to run at $0/month inference cost), and{" "}
                  <strong className="font-medium text-fg">YTForge</strong> (an 8-stage multimodal pipeline
                  cutting 10 hours of production into 10 minutes). Beyond shipping AI products, I serve as
                  an AI &amp; ML Lab Engineer at Abasyn University mentoring 70+ developers, ran SOC security
                  operations at Ultra Secure, and built 20+ SQL/BI analytics systems for a US enterprise.
                </p>
                <p className="rounded-2xl border border-primary/30 bg-primary/5 p-4 text-fg">
                  <strong className="font-medium text-primary">Why I need investment urgently right now:</strong>{" "}
                  You cannot scale frontier multi-agent AI and enterprise security platforms on borrowed
                  laptop power and free-tier API rate limits forever. Right now, I am at a make-or-break
                  inflection point: I have working, battle-tested AI technology ready for commercialization,
                  but I urgently need <strong className="font-medium">{money(goal)}</strong> in seed backing
                  for dedicated GPU compute, cloud LLM inference, Qdrant vector infrastructure, and 6 months
                  of uninterrupted founder runway. Backing me today means fueling a proven builder before
                  this momentum stalls.
                </p>
              </div>

              <div className="mt-8 grid gap-2 sm:grid-cols-2">
                {FOUNDER.certifications.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-line px-4 py-3 text-xs leading-relaxed text-fg/90"
                  >
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <dl className="mt-10">
                {COSTS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-6 border-b border-line py-3"
                  >
                    <dt className="text-sm text-muted">{row.label}</dt>
                    <dd className="font-serif text-xl text-fg">{money(row.amount)}</dd>
                  </div>
                ))}
                <div className="flex items-baseline justify-between gap-6 py-3">
                  <dt className="text-sm text-fg">Immediate Startup Seed Target</dt>
                  <dd className="font-serif text-xl text-primary">{money(goal)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="systems" className="scroll-mt-20 border-t border-line px-5 py-20 md:py-28">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-primary uppercase">
            Proof of Execution
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-fg">
            Three production AI systems already built — ready to scale with your backing.
          </h2>
          <ol className="mt-12">
            {FOUNDER.systems.map((sys) => (
              <li key={sys.n} className="border-t border-line py-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-serif text-sm text-muted">{sys.n}</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-primary">
                    <Award className="size-3" />
                    {sys.tag}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl text-fg">{sys.title}</h3>
                <p className="mt-2 text-xs font-medium tracking-wide text-primary/90 uppercase">
                  {sys.metrics}
                </p>
                <p className="mt-4 text-base leading-relaxed text-fg/90">{sys.body}</p>
              </li>
            ))}
          </ol>

          {pledges.length > 0 ? (
            <div className="border-t border-line pt-10">
              <h3 className="font-serif text-2xl text-fg">Recent Backers &amp; Commitments</h3>
              <ul className="mt-4">
                {pledges.map((pledge) => (
                  <li key={pledge.id} className="border-b border-line py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-medium text-fg">
                        {pledge.name} · {money(pledge.amount)}
                      </p>
                      <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] uppercase text-muted">
                        {pledge.exchange ?? pledge.coin ?? pledge.method} · {pledge.status}
                      </span>
                    </div>
                    {pledge.note ? (
                      <p className="mt-1 text-sm leading-relaxed text-muted">{pledge.note}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
