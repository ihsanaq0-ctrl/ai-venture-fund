import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Letter } from "@/components/lumen/letter";
import { Stage } from "@/components/lumen/stage";
import { FOUNDER } from "@/lib/fund";
import { getPublicFundData, submitContribution } from "@/lib/fund-actions";

export const Route = createFileRoute("/")({
  loader: () => getPublicFundData(),
  staleTime: 0,
  gcTime: 0,
  component: Home,
});

function Home() {
  const initial = Route.useLoaderData();
  const [data, setData] = useState(initial);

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
      <header className="topbar fixed inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-3">
        <a href="#give" className="font-serif text-xl text-fg">
          {FOUNDER.name}
        </a>
        <nav className="flex items-center gap-1 text-sm">
          <a href="#about" className="inline-flex min-h-11 items-center px-3 text-muted hover:text-fg">
            About
          </a>
          <a href="#systems" className="inline-flex min-h-11 items-center px-3 text-muted hover:text-fg">
            Systems
          </a>
        </nav>
      </header>
      <Stage
        rails={data.rails}
        goalAmount={data.campaign.goalAmount}
        confirmedTotal={data.confirmedTotal}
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
      />
      <footer className="border-t border-line px-5 py-8 text-center text-xs leading-relaxed text-muted">
        <p>
          {FOUNDER.name} · AI Engineer &amp; Multi-Agent Systems Architect · {FOUNDER.email} · {FOUNDER.phone}
        </p>
      </footer>
    </main>
  );
}
