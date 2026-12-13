import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Letter } from "@/components/lumen/letter";
import { Stage } from "@/components/lumen/stage";
import { FOUNDER, type LeadTrack } from "@/lib/fund";
import {
  getPublicFundData,
  submitContribution,
  submitInvestorInquiry,
} from "@/lib/fund-actions";

export const Route = createFileRoute("/")({
  loader: () => getPublicFundData(),
  staleTime: 0,
  gcTime: 0,
  component: Home,
});

function Home() {
  const initial = Route.useLoaderData();
  const [data, setData] = useState(initial);
  const [preferredTrack, setPreferredTrack] = useState<LeadTrack>("safe");
  const [openOrbSignal, setOpenOrbSignal] = useState(0);

  useEffect(() => {
    setData(initial);
  }, [initial]);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      void getPublicFundData().then((fresh) => {
        if (active) setData(fresh);
      });
    };
    refresh();
    window.addEventListener("focus", refresh);
    return () => {
      active = false;
      window.removeEventListener("focus", refresh);
    };
  }, []);

  return (
    <main className="bg-bg text-fg">
      <header className="topbar fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-5">
        <a
          href="#give"
          className="flex shrink-0 items-center gap-2 font-serif text-base whitespace-nowrap text-fg sm:gap-2.5 sm:text-xl"
        >
          <img
            src={FOUNDER.avatar}
            alt={FOUNDER.name}
            width={32}
            height={32}
            className="size-7 shrink-0 rounded-full border border-primary/40 object-cover object-[50%_18%] sm:size-8"
          />
          <span>{FOUNDER.name}</span>
        </a>
        <nav aria-label="Primary navigation" className="flex items-center gap-0.5 text-xs sm:gap-1 sm:text-sm">
          <a
            href="#interfaces"
            className="inline-flex min-h-11 items-center px-2 whitespace-nowrap text-muted hover:text-fg sm:px-3"
          >
            Interfaces
          </a>
          <a
            href="#invest-paths"
            className="hidden min-h-11 items-center px-3 whitespace-nowrap text-muted hover:text-fg sm:inline-flex"
          >
            Terms
          </a>
          <a
            href="#about"
            className="inline-flex min-h-11 items-center px-2 whitespace-nowrap text-muted hover:text-fg sm:px-3"
          >
            Pitch
          </a>
          <a
            href="#deal-room"
            className="inline-flex min-h-11 items-center rounded-full border border-line px-2.5 whitespace-nowrap text-primary hover:border-primary sm:px-3"
          >
            Deal Room
          </a>
        </nav>
      </header>
      <Stage
        rails={data.rails}
        goalAmount={data.campaign.goalAmount}
        confirmedTotal={data.confirmedTotal}
        openOrbSignal={openOrbSignal}
        onPledge={async (draft) => {
          const created = await submitContribution({ data: draft });
          setData((current) => ({
            ...current,
            pendingTotal: current.pendingTotal + created.amount,
            supporterCount: current.supporterCount + 1,
            recentNotes: [created, ...current.recentNotes].slice(0, 12),
          }));
          return created;
        }}
      />
      <Letter
        pledges={data.recentNotes}
        campaign={data.campaign}
        confirmedTotal={data.confirmedTotal}
        pendingTotal={data.pendingTotal}
        supporterCount={data.supporterCount}
        preferredTrack={preferredTrack}
        onSelectTrack={(track) => setPreferredTrack(track)}
        onOpenOrb={() => setOpenOrbSignal((n) => n + 1)}
        onSubmitInquiry={async (draft) => submitInvestorInquiry({ data: draft })}
      />
      <footer className="border-t border-line px-5 py-8 text-center text-xs leading-relaxed text-muted">
        <p>
          {FOUNDER.name} · {FOUNDER.brand} · {FOUNDER.email} · {FOUNDER.phone}
        </p>
      </footer>
    </main>
  );
}
