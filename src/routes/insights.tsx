import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { BottomNav } from "@/components/BottomNav";
import { InsightsPanel } from "@/components/dashboard/InsightsPanel";
import { SubscriptionsCard } from "@/components/dashboard/SubscriptionsCard";
import { loadAnalysis, loadUser } from "@/lib/storage";
import type { Analysis } from "@/lib/analyzeCsv";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/insights")({
  component: InsightsPage,
  head: () => ({ meta: [{ title: "Insights — Money Compass" }] }),
});

function InsightsPage() {
  const navigate = useNavigate();
  const [a, setA] = useState<Analysis | null>(null);
  useEffect(() => {
    if (!loadUser()) {
      navigate({ to: "/login" });
      return;
    }
    setA(loadAnalysis());
  }, [navigate]);

  return (
    <main className="min-h-screen bg-background pb-28 md:pb-10">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />
        </div>
      </header>
      <div className="mx-auto max-w-3xl space-y-4 px-4 pt-5 sm:px-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h1 className="text-2xl font-bold">Your Money Mind</h1>
        </div>
        {!a ? (
          <div className="rounded-3xl bg-card p-8 text-center shadow-soft">
            <p className="text-muted-foreground">No analysis yet.</p>
            <Link
              to="/upload"
              className="mt-4 inline-block rounded-2xl bg-gradient-brand px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow"
            >
              Upload a statement
            </Link>
          </div>
        ) : (
          <>
            <InsightsPanel insights={a.insights} />
            <SubscriptionsCard subs={a.subscriptions} />
            <div className="rounded-3xl bg-card p-5 shadow-soft">
              <h3 className="text-base font-semibold">Recommendations</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {a.byCategory.slice(0, 3).map((c) => (
                  <li key={c.name} className="rounded-2xl bg-muted/60 px-4 py-3">
                    Try cutting <b>{c.name}</b> by 10% to save ~${(c.value * 0.1).toFixed(0)} next month.
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
      <BottomNav />
    </main>
  );
}
