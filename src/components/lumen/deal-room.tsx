import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  FOUNDER,
  LEAD_TRACKS,
  TICKET_SIZES,
  type InvestorLead,
  type LeadTrack,
} from "@/lib/fund";

export type InvestorInquiryDraft = {
  name: string;
  email: string;
  organization: string;
  socialUrl: string;
  track: LeadTrack;
  ticketSize: string;
  message: string;
};

export function DealRoom({
  preferredTrack,
  onSubmitInquiry,
}: {
  preferredTrack: LeadTrack;
  onSubmitInquiry: (draft: InvestorInquiryDraft) => Promise<InvestorLead>;
}) {
  const [track, setTrack] = useState<LeadTrack>(preferredTrack);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [socialUrl, setSocialUrl] = useState("");
  const [ticketSize, setTicketSize] = useState<string>(TICKET_SIZES[1]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<InvestorLead | null>(null);

  useEffect(() => {
    setTrack(preferredTrack);
  }, [preferredTrack]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (submitting) return;
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work or personal email address.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const created = await onSubmitInquiry({
        name: name.trim(),
        email: email.trim(),
        organization: organization.trim(),
        socialUrl: socialUrl.trim(),
        track,
        ticketSize,
        message: message.trim(),
      });
      setSubmitted(created);
      setName("");
      setEmail("");
      setOrganization("");
      setSocialUrl("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send inquiry. Email ihsanaq0@gmail.com directly.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappHref = `https://wa.me/${FOUNDER.phone.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
    "Hi Ihsan — I reviewed GhostForge AI & Agentic OS and would like to discuss pre-seed / pilot terms.",
  )}`;

  return (
    <section id="deal-room" className="scroll-mt-20 border-t border-line px-5 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-widest text-primary uppercase">
              Investor &amp; Partner Deal Room
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-fg">
              Request SAFE terms, technical demo, or a 90-day pilot.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
              Serious angels, micro-VCs, grant reviewers, and enterprise engineering leaders rarely transfer capital before reviewing the architecture. Leave your coordinates to receive the GhostForge AI technical brief, live walkthrough link, and SAFE or pilot terms within 24 hours.
            </p>

            <div className="mt-8 space-y-3 rounded-panel border border-line bg-primary/5 p-5">
              <div className="flex items-center gap-3 border-b border-line pb-3">
                <img
                  src={FOUNDER.avatar}
                  alt={FOUNDER.name}
                  width={44}
                  height={44}
                  className="size-11 shrink-0 rounded-full border border-primary/40 object-cover object-[50%_18%]"
                />
                <div className="min-w-0">
                  <p className="font-serif text-base text-fg">{FOUNDER.name}</p>
                  <p className="truncate text-xs text-muted">{FOUNDER.role}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-fg/90">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  <strong className="font-medium text-fg">Diligence-ready materials:</strong>{" "}
                  Full repository walkthrough (GhostForge AI &amp; Agentic OS), IEEE publication, and milestone-gated $15,000 deployment budget.
                </span>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`mailto:${FOUNDER.email}?subject=${encodeURIComponent("Pre-Seed / Pilot Inquiry — GhostForge AI")}`}
                  className="press inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-xs font-medium text-fg hover:border-primary hover:text-primary"
                >
                  <Mail className="size-3.5 text-primary" />
                  {FOUNDER.email}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="press inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-xs font-medium text-fg hover:border-primary hover:text-primary"
                >
                  <MessageSquare className="size-3.5 text-primary" />
                  WhatsApp Founder
                  <ArrowUpRight className="size-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="glass min-w-0 rounded-panel p-6 md:p-8">
            {submitted ? (
              <div className="space-y-4 py-4">
                <div className="inline-flex size-12 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <CheckCircle2 className="size-6" />
                </div>
                <h3 className="font-serif text-3xl text-fg">
                  Brief request received, {submitted.name.split(" ")[0]}.
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  Your inquiry ({LEAD_TRACKS.find((t) => t.id === submitted.track)?.label} ·{" "}
                  {submitted.ticketSize || "Custom"}) is logged directly in Ihsan’s founder pipeline. Expect a reply at{" "}
                  <span className="text-fg">{submitted.email}</span> with architecture access and call slots.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="press min-h-11 rounded-full border border-line px-5 text-sm text-fg hover:border-primary"
                  >
                    Submit another request
                  </button>
                  <a
                    href="#give"
                    className="press inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-fg"
                  >
                    Open Direct Payment Orb
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <p className="text-xs font-medium tracking-wider text-muted uppercase">
                    Select Backing or Partnership Track
                  </p>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {LEAD_TRACKS.map((item) => {
                      const active = track === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTrack(item.id)}
                          className={cn(
                            "press min-h-11 rounded-2xl px-3.5 py-2 text-left text-xs font-medium transition-colors",
                            active
                              ? "bg-primary text-primary-fg"
                              : "border border-line text-fg hover:border-primary/60",
                          )}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs text-muted">Your Name *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={80}
                      placeholder="Sarah Khan / Partner"
                      className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs text-muted">Work Email *</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      maxLength={120}
                      placeholder="partner@fund.vc"
                      className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs text-muted">Fund / Company (optional)</span>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      maxLength={120}
                      placeholder="Angel Syndicate / MSSP"
                      className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs text-muted">Target Check / Scope</span>
                    <select
                      value={ticketSize}
                      onChange={(e) => setTicketSize(e.target.value)}
                      className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg"
                    >
                      {TICKET_SIZES.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-xs text-muted">
                    LinkedIn or X Handle (optional)
                  </span>
                  <input
                    type="text"
                    value={socialUrl}
                    onChange={(e) => setSocialUrl(e.target.value)}
                    maxLength={200}
                    placeholder="https://x.com/handle or linkedin.com/in/..."
                    className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-sm text-fg placeholder:text-muted"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs text-muted">
                    What would you like to review first? (optional)
                  </span>
                  <textarea
                    rows={3}
                    maxLength={600}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Send SAFE memo, GhostForge AI live security demo, and 15-min call slots."
                    className="w-full resize-none rounded-2xl border border-line bg-bg px-4 py-3 text-sm text-fg placeholder:text-muted"
                  />
                </label>

                {error ? <p className="text-sm text-primary">{error}</p> : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="press min-h-12 w-full rounded-full bg-primary text-sm font-medium text-primary-fg disabled:opacity-60"
                >
                  {submitting ? "Sending to Founder…" : "Request Data Room & Founder Intro"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
