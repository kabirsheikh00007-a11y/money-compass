import { Sparkles } from "lucide-react";

export function InsightsPanel({ insights }: { insights: string[] }) {
  return (
    <div className="rounded-3xl bg-card p-5 shadow-soft">
      <div className="mb-3 flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand text-primary-foreground">
          <Sparkles className="h-4.5 w-4.5" />
        </div>
        <div>
          <h3 className="text-base font-semibold">AI insights</h3>
          <p className="text-xs text-muted-foreground">Personalized for you</p>
        </div>
      </div>
      <ul className="space-y-2.5">
        {insights.map((i, idx) => (
          <li key={idx} className="rounded-2xl bg-muted/60 px-4 py-3 text-sm leading-relaxed">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
