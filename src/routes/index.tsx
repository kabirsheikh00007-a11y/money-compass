import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Upload, ShieldCheck, PieChart, Repeat, Gauge, Mail, Brain, AlertTriangle, CheckCircle2, TrendingDown } from "lucide-react";
import { Logo } from "@/components/Logo";
import { motion } from "motion/react";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "Money Compass — From Transactions to Insights in Seconds" },
      { name: "description", content: "Upload your bank statement and instantly get AI-powered financial analysis, spending insights, and personalized savings recommendations." },
    ],
  }),
});

function Landing() {
  return (
    <main className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#problem" className="hover:text-foreground">Problem</a>
            <a href="#solution" className="hover:text-foreground">Solution</a>
            <a href="#features" className="hover:text-foreground">Features</a>
          </nav>
          <Link
            to="/login"
            className="rounded-full bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition active:scale-95"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-primary shadow-soft backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> Unlock Your Money Mind in 30 Seconds
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              From Transactions to{" "}
              <span className="text-gradient-brand">Insights</span> in Seconds
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Upload your bank statement and instantly get AI-powered financial analysis,
              spending insights, and personalized savings recommendations.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-brand px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-glow transition active:scale-95"
              >
                Get Started Free <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-2xl border border-border bg-card px-6 py-3.5 text-base font-semibold transition hover:bg-accent"
              >
                See what you get
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-success" /> Your data stays on device</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-success" /> CSV only — no bank login</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative mx-auto w-full max-w-2xl lg:max-w-none min-h-[500px] flex items-center justify-center"
          >
            {/* Minimalist Floating Dashboard Variant */}
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Background abstract shape */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-brand opacity-[0.01] blur-[100px] rounded-full" />
              
              {/* Main Card: Central Branding & Compass */}
              <motion.div 
                animate={{ scale: [1, 1.005, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="relative z-10 mx-auto w-96 rounded-[3rem] bg-white p-12 shadow-xl ring-1 ring-black/[0.01] text-center flex flex-col items-center"
              >
                {/* Animated Compass Illustration */}
                <div className="relative mb-8 flex h-40 w-40 items-center justify-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-2 border-dashed border-primary/10" 
                  />
                  <div className="absolute inset-4 rounded-full border border-primary/5" />
                  <motion.div 
                    animate={{ rotate: [0, 45, -45, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="relative z-10"
                  >
                    <svg viewBox="0 0 100 100" className="h-24 w-24 drop-shadow-md">
                      <defs>
                        <linearGradient id="needleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="oklch(0.52 0.22 277)" />
                          <stop offset="100%" stopColor="oklch(0.7 0.15 215)" />
                        </linearGradient>
                      </defs>
                      {/* Compass Needle */}
                      <path d="M50,10 L60,50 L50,90 L40,50 Z" fill="url(#needleGradient)" />
                      <circle cx="50" cy="50" r="4" fill="white" />
                    </svg>
                  </motion.div>
                </div>

                <Logo className="items-center" size="md" />
                <div className="mt-10 w-full">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-3 rounded-2xl bg-slate-900 text-white text-xs font-bold tracking-widest uppercase shadow-lg transition-all"
                  >
                    View Demo
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">The problem</span>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Managing money feels harder than it should</h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "Confusing statements", d: "Bank exports are walls of cryptic merchant codes." },
            { t: "No spending clarity", d: "You can't tell where the money actually goes." },
            { t: "Hidden subscriptions", d: "Recurring charges quietly bleed your account." },
            { t: "No budget system", d: "Spreadsheets break the moment life happens." },
            { t: "No savings tracking", d: "Goals slip without a number to chase." },
            { t: "Decision fatigue", d: "Too many apps, none of them actually help." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-destructive/10 text-destructive">
                <AlertTriangle className="h-4.5 w-4.5" />
              </div>
              <h3 className="font-semibold">{x.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Solution */}
      <section id="solution" className="bg-gradient-soft py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">The solution</span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              One upload. <span className="text-gradient-brand">A whole money mind.</span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              Money Compass turns raw transactions into a clear picture of your finances.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { i: Upload, t: "1. Upload", d: "Drop in any bank CSV — no logins, no APIs." },
              { i: Brain, t: "2. AI Analyzes", d: "We categorize, detect patterns, score health." },
              { i: PieChart, t: "3. Insights", d: "Get a dashboard built for fast decisions." },
            ].map((x) => (
              <div key={x.t} className="rounded-3xl bg-card p-6 shadow-soft">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow">
                  <x.i className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{x.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Your money mind report</span>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Everything you need, nothing you don't</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            { i: Gauge, t: "Financial Health Score", d: "A 0–100 grade based on savings rate, subscriptions, and balance." },
            { i: PieChart, t: "Category Breakdown", d: "See exactly where every dollar went, sorted by impact." },
            { i: Repeat, t: "Subscription Detection", d: "Automatically surface recurring charges you forgot about." },
            { i: Sparkles, t: "AI Savings Tips", d: "Personalized recommendations based on your real behavior." },
            { i: Mail, t: "Monthly Email Reports", d: "A clean recap delivered every month so you stay on track." },
            { i: ShieldCheck, t: "Private by Default", d: "CSVs are parsed in your browser — your data stays yours." },
          ].map((x) => (
            <div key={x.t} className="group flex gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground">
                <x.i className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">{x.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{x.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-gradient-brand p-8 text-primary-foreground shadow-glow sm:p-12">
          <div className="relative z-10 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Unlock Your Money Mind in 30 seconds</h2>
            <p className="mx-auto mt-3 max-w-xl opacity-90">
              Free during the hackathon. No credit card. No bank login.
            </p>
            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-base font-semibold text-primary shadow-soft transition active:scale-95"
            >
              Get Started Free <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Money Compass — From Transactions to Insights in Seconds.
      </footer>
    </main>
  );
}
