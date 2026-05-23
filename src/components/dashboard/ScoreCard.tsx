import { motion } from "motion/react";

export function ScoreCard({ score }: { score: number }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;
  const label = score >= 80 ? "Excellent" : score >= 60 ? "Healthy" : score >= 40 ? "Fair" : "Needs work";

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-6 text-primary-foreground shadow-glow">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
      <p className="text-sm/none opacity-80">Financial Health Score</p>
      <div className="mt-4 flex items-center gap-6">
        <div className="relative h-40 w-40 shrink-0">
          <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
            <circle cx="80" cy="80" r={r} stroke="white" strokeOpacity="0.25" strokeWidth="12" fill="none" />
            <motion.circle
              cx="80"
              cy="80"
              r={r}
              stroke="white"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={c}
              initial={{ strokeDashoffset: c }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <motion.div
                className="text-5xl font-bold leading-none"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {score}
              </motion.div>
              <div className="mt-1 text-[11px] uppercase tracking-wider opacity-80">/ 100</div>
            </div>
          </div>
        </div>
        <div className="min-w-0">
          <div className="text-2xl font-semibold">{label}</div>
          <p className="mt-1 text-sm opacity-85">
            Based on your savings rate, subscription load, and spending balance.
          </p>
        </div>
      </div>
    </div>
  );
}
