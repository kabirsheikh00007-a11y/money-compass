import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { BottomNav } from "@/components/BottomNav";
import { UploadZone } from "@/components/UploadZone";
import { ScoreCard } from "@/components/dashboard/ScoreCard";
import { SpendingPie } from "@/components/dashboard/SpendingPie";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { SubscriptionsCard } from "@/components/dashboard/SubscriptionsCard";
import { InsightsPanel } from "@/components/dashboard/InsightsPanel";
import { loadAnalysis, loadUser } from "@/lib/storage";
import type { Analysis } from "@/lib/analyzeCsv";
import { Bell, TrendingUp, TrendingDown, Wallet } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "Dashboard — Money Compass" }] }),
});

function Dashboard() {
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [name, setName] = useState("there");

  useEffect(() => {
    const u = loadUser();
    if (!u) {
      navigate({ to: "/login" });
      return;
    }
    setName(u.name.split(" ")[0]);
    setAnalysis(loadAnalysis());
  }, [navigate]);

  return (
    <main className="min-h-screen bg-background pb-28 md:pb-10">
      <TopBar />

      <div className="mx-auto max-w-3xl px-4 pt-4 sm:px-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Welcome back,</p>
            <h1 className="text-2xl font-bold">{name} 👋</h1>
          </div>
          <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
            <Bell className="h-4.5 w-4.5" />
          </button>
        </div>

        {!analysis ? (
          <EmptyState />
        ) : (
          <div className="space-y-4">
            <ScoreCard score={analysis.score} />
            <div className="grid grid-cols-3 gap-3">
              <Stat icon={<Wallet className="h-4 w-4" />} label="Net" value={analysis.net} positive={analysis.net >= 0} />
              <Stat icon={<TrendingUp className="h-4 w-4 text-success" />} label="Income" value={analysis.totalIncome} positive />
              <Stat icon={<TrendingDown className="h-4 w-4 text-primary" />} label="Spend" value={-analysis.totalSpend} />
            </div>
            <SpendingPie data={analysis.byCategory} />
            <TrendChart data={analysis.byMonth} />
            <SubscriptionsCard subs={analysis.subscriptions} />
            <InsightsPanel insights={analysis.insights} />
            <div className="rounded-3xl bg-card p-5 shadow-soft">
              <h3 className="text-base font-semibold">Top merchants</h3>
              <ul className="mt-3 space-y-2">
                {analysis.topMerchants.map((m) => (
                  <li key={m.name} className="flex items-center justify-between text-sm">
                    <span className="truncate pr-3 capitalize">{m.name.toLowerCase()}</span>
                    <span className="font-semibold tabular-nums">${m.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to="/upload"
              className="block rounded-3xl border border-dashed border-border bg-card p-5 text-center text-sm font-medium text-primary hover:bg-accent"
            >
              + Upload a new statement
            </Link>
          </div>
        )}
      </div>

      <BottomNav />
    </main>
  );
}

function TopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
        <Logo />
        <Link
          to="/account"
          className="hidden text-sm font-medium text-muted-foreground hover:text-foreground md:block"
        >
          Account
        </Link>
      </div>
    </header>
  );
}

function Stat({ icon, label, value, positive }: { icon: React.ReactNode; label: string; value: number; positive?: boolean }) {
  return (
    <div className="rounded-2xl bg-card p-3 shadow-soft">
      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
        {icon} {label}
      </div>
      <div className={`mt-1 text-base font-bold tabular-nums ${positive ? "text-success" : value < 0 ? "text-foreground" : ""}`}>
        {value < 0 ? "-" : ""}${Math.abs(value).toFixed(0)}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-3xl bg-gradient-brand p-6 text-primary-foreground shadow-glow">
        <h2 className="text-xl font-bold">Unlock Your Money Mind in 30 seconds</h2>
        <p className="mt-1 text-sm opacity-90">
          Upload a bank statement CSV to generate your first report.
        </p>
      </div>
      <UploadZone />
    </div>
  );
}
