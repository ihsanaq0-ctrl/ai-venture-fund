import { ArrowUpRight, CalendarClock, Cpu, Mail, Phone, ShieldCheck } from "lucide-react";
import {
  COSTS,
  FOUNDER,
  INVEST_TRACKS,
  INVESTOR_FAQ,
  MILESTONES,
  money,
  type CampaignSettings,
  type InvestorLead,
  type LeadTrack,
  type Pledge,
} from "@/lib/fund";
import { DealRoom, type InvestorInquiryDraft } from "./deal-room";
import { ProjectShowcase } from "./project-showcase";

export function Letter({
  pledges,
  campaign,
  confirmedTotal,
  pendingTotal,
  supporterCount,
  preferredTrack,
  onSelectTrack,
  onOpenOrb,
  onSubmitInquiry,
}: {
  pledges: Pledge[];
  campaign: CampaignSettings;
  confirmedTotal: number;
  pendingTotal: number;
  supporterCount: number;
  preferredTrack: LeadTrack;
  onSelectTrack: (track: LeadTrack) => void;
  onOpenOrb: () => void;
  onSubmitInquiry: (draft: InvestorInquiryDraft) => Promise<InvestorLead>;
}) {
  const goal = campaign.goalAmount || 15000;
  const pct = Math.min(100, Math.round((confirmedTotal / goal) * 100));

  return (
    <>
      <ProjectShowcase onRequestDemo={onSelectTrack} />

      <section id="invest-paths" className="scroll-mt-20 border-t border-line px-5 py-20 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-primary uppercase">
              Deal Structures &amp; Participation
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-fg md:text-4xl">
              Four ways angels, VCs, grants, and pilot buyers can participate.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
              Pick the instrument that fits your mandate — formal SAFE equity, paid B2B pilot deployment, non-dilutive research sponsorship, or direct zero-fee transfer.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {INVEST_TRACKS.map((track) => (
              <div
                key={track.id}
                className="flex flex-col justify-between rounded-panel border border-line bg-primary/5 p-6 transition-colors hover:border-primary/50"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-primary/15 px-3 py-1 text-[11px] font-medium tracking-wider text-primary uppercase">
                      {track.badge}
                    </span>
                    <span className="font-serif text-lg text-fg">{track.ticket}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl text-fg">{track.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{track.summary}</p>
                </div>

                <div className="mt-6">
                  {track.action === "orb" ? (
                    <a
                      href="#give"
                      onClick={() => onOpenOrb()}
                      className="press inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-fg"
                    >
                      {track.cta}
                      <ArrowUpRight className="size-4" />
                    </a>
                  ) : (
                    <a
                      href="#deal-room"
                      onClick={() => onSelectTrack(track.id)}
                      className="press inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm text-fg hover:border-primary hover:text-primary"
                    >
                      {track.cta}
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 border-t border-line px-5 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 rounded-panel border border-primary/35 bg-primary/5 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase">
                <Cpu className="size-3.5" />
                Pre-Seed Launch Tranche · Live Capital Tracker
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
                <p className="text-xs text-muted">Target Launch Tranche</p>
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
                <span>{money(Math.max(0, goal - confirmedTotal))} remaining in this tranche</span>
              </div>
            </div>
          </div>

          <div className="grid gap-12 md:grid-cols-[220px_1fr] md:gap-16">
            <div className="md:sticky md:top-28 md:self-start">
              <div className="w-44 overflow-hidden rounded-panel border border-primary/35 bg-bg-elevated shadow-[0_16px_44px_-16px_rgba(229,169,92,0.28)]">
                <img
                  src={FOUNDER.avatar}
                  alt={`${FOUNDER.name} — ${FOUNDER.role}`}
                  width={352}
                  height={440}
                  className="aspect-[4/5] w-full object-cover object-[50%_15%]"
                />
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
                <a
                  href="#deal-room"
                  className="press mt-3 inline-flex min-h-10 w-full items-center justify-center rounded-full border border-line px-3 text-xs font-medium text-fg hover:border-primary hover:text-primary"
                >
                  Request Data Room →
                </a>
              </div>
            </div>

            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-widest text-primary uppercase">
                Investment Thesis &amp; Founder Execution
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-fg md:text-5xl">
                Most teams raise money to build an MVP. I shipped four AI platforms on zero funding.
              </h2>
              <div className="mt-6 h-px w-16 bg-primary" />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-fg/90">
                <p>
                  I’m <strong className="font-medium text-fg">Ihsan Ullah</strong> — an AI Engineer,
                  Multi-Agent Systems Architect, and EC-Council Certified Ethical Hacker (CEH &amp; CAISR).
                  Enterprise security teams spend $5,000–$25,000 per manual penetration test while AI-accelerated
                  software ships daily.
                </p>
                <p>
                  With zero outside funding, I engineered and published{" "}
                  <strong className="font-medium text-fg">GhostForge AI</strong> (purple-team AI security ops),{" "}
                  <strong className="font-medium text-fg">Conclude AI</strong> (WebRTC + Gemini verifiable meeting intelligence),{" "}
                  <strong className="font-medium text-fg">Agentic OS Cooper</strong> (voice + 60 FPS gesture + Three.js cockpit), and{" "}
                  <strong className="font-medium text-fg">Trade-AI</strong> (FastAPI + MT5 algorithmic engine) — all inspectable on GitHub. Beyond building products, I serve as AI &amp; ML Lab Engineer at Abasyn University mentoring 70+ developers, operated SOC security at Ultra Secure, and built 20+ BI systems for a US enterprise.
                </p>
                <p className="rounded-2xl border border-primary/30 bg-primary/5 p-4 text-fg">
                  <strong className="font-medium text-primary">What this {money(goal)} tranche unlocks:</strong>{" "}
                  This round moves shipped engineering into recurring B2B revenue — provisioning dedicated cloud GPU
                  clusters, multi-tenant Qdrant security sandboxes, US/global incorporation, and our first 3–5
                  paying design partners within 90 days.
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

              <div className="mt-10">
                <p className="text-xs font-medium tracking-widest text-primary uppercase">
                  180-Day Capital Deployment Roadmap
                </p>
                <div className="mt-4 space-y-3">
                  {MILESTONES.map((step) => (
                    <div key={step.phase} className="rounded-2xl border border-line p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                          <CalendarClock className="size-3.5" />
                          {step.phase}
                        </span>
                        <span className="font-serif text-lg text-fg">{step.allocation}</span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-xl text-fg">{step.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{step.detail}</p>
                    </div>
                  ))}
                </div>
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
                  <dt className="text-sm text-fg">Commercial Launch Tranche Target</dt>
                  <dd className="font-serif text-xl text-primary">{money(goal)}</dd>
                </div>
              </dl>

              {pledges.length > 0 ? (
                <div id="systems" className="mt-12 border-t border-line pt-10">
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
          </div>
        </div>
      </section>

      <DealRoom preferredTrack={preferredTrack} onSubmitInquiry={onSubmitInquiry} />

      <section id="faq" className="scroll-mt-20 border-t border-line px-5 py-20 md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-medium tracking-widest text-primary uppercase">
            Investor Diligence &amp; FAQ
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-fg md:text-4xl">
            Key questions answered upfront.
          </h2>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {INVESTOR_FAQ.map((item) => (
              <div key={item.q} className="py-6">
                <dt className="font-serif text-xl text-fg">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted md:text-base">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
