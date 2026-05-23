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
import { Bell, TrendingUp, TrendingDown, Wallet, FileText, Share2, Plus } from "lucide-react";
import { motion } from "motion/react";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "Dashboard — Money Compass" }] }),
});

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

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
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-muted-foreground">Welcome back,</p>
            <h1 className="text-2xl font-bold tracking-tight">{name} 👋</h1>
          </div>
          <div className="flex gap-2">
            <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-accent active:scale-95">
              <Bell className="h-4.5 w-4.5" />
            </button>
          </div>
        </motion.div>

        {!analysis ? (
          <EmptyState />
        ) : (
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-4"
          >
            <motion.div variants={item}>
              <ScoreCard score={analysis.score} />
            </motion.div>

            <motion.div variants={item} className="grid grid-cols-3 gap-3">
              <Stat icon={<Wallet className="h-4 w-4" />} label="Net" value={analysis.net} positive={analysis.net >= 0} />
              <Stat icon={<TrendingUp className="h-4 w-4 text-success" />} label="Income" value={analysis.totalIncome} positive />
              <Stat icon={<TrendingDown className="h-4 w-4 text-primary" />} label="Spend" value={-analysis.totalSpend} />
            </motion.div>

            <motion.div variants={item} className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card py-3 text-sm font-medium transition-colors hover:bg-accent active:scale-95">
                <FileText className="h-4 w-4 text-muted-foreground" /> Export Report
              </button>
              <button className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card py-3 text-sm font-medium transition-colors hover:bg-accent active:scale-95">
                <Share2 className="h-4 w-4 text-muted-foreground" /> Share Insights
              </button>
            </motion.div>

            <motion.div variants={item}>
              <SpendingPie data={analysis.byCategory} />
            </motion.div>

            <motion.div variants={item}>
              <TrendChart data={analysis.byMonth} />
            </motion.div>

            <motion.div variants={item}>
              <SubscriptionsCard subs={analysis.subscriptions} />
            </motion.div>

            <motion.div variants={item}>
              <InsightsPanel insights={analysis.insights} />
            </motion.div>

            <motion.div variants={item} className="rounded-3xl bg-card p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">Top merchants</h3>
                <span className="text-xs text-muted-foreground">Highest spend</span>
              </div>
              <ul className="mt-4 space-y-4">
                {analysis.topMerchants.map((m, idx) => {
                  const maxVal = Math.max(...analysis.topMerchants.map(tm => tm.value));
                  const percent = (m.value / maxVal) * 100;
                  return (
                    <li key={m.name} className="group relative space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="truncate font-medium capitalize">{m.name.toLowerCase()}</span>
                        <span className="font-bold tabular-nums">${m.value.toLocaleString()}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${percent}%` }}
                          transition={{ duration: 1, delay: 0.5 + (idx * 0.1) }}
                          className="h-full bg-gradient-brand rounded-full" 
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </motion.div>

            <motion.div variants={item}>
              <Link
                to="/upload"
                className="flex items-center justify-center gap-2 rounded-3xl border border-dashed border-border bg-card p-5 text-sm font-semibold text-primary transition-all hover:bg-accent hover:border-primary/50"
              >
                <Plus className="h-4 w-4" /> Upload a new statement
              </Link>
            </motion.div>
          </motion.div>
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
    <div className="group rounded-2xl bg-card p-3 shadow-soft transition-all hover:shadow-glow hover:-translate-y-0.5 active:scale-95 cursor-default">
      <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground transition-colors group-hover:text-primary">
        {icon} {label}
      </div>
      <div className={`mt-1 text-base font-bold tabular-nums tracking-tight ${positive ? "text-success" : value < 0 ? "text-foreground" : ""}`}>
        {value < 0 ? "-" : ""}${Math.abs(value).toLocaleString(undefined, { maximumFractionDigits: 0 })}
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
