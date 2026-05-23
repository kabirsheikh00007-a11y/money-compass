import { Repeat, AlertCircle } from "lucide-react";
import type { Subscription } from "@/lib/analyzeCsv";

export function SubscriptionsCard({ subs }: { subs: Subscription[] }) {
  const total = subs.reduce((s, x) => s + x.amount, 0);
  return (
    <div className="rounded-3xl bg-card p-5 shadow-soft">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-warning/15 text-warning-foreground">
            <Repeat className="h-4.5 w-4.5 text-[oklch(0.6_0.18_75)]" />
          </div>
          <div>
            <h3 className="text-base font-semibold">Recurring subscriptions</h3>
            <p className="text-xs text-muted-foreground">{subs.length} detected</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Per cycle</p>
          <p className="text-lg font-bold">${total.toFixed(2)}</p>
        </div>
      </div>
      {subs.length === 0 ? (
        <div className="flex items-center gap-2 rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">
          <AlertCircle className="h-4 w-4" /> No recurring charges detected.
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {subs.map((s) => (
            <li key={s.merchant} className="flex items-center justify-between py-2.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium capitalize">{s.merchant}</p>
                <p className="text-xs text-muted-foreground">{s.occurrences}× detected</p>
              </div>
              <p className="text-sm font-semibold tabular-nums">${s.amount.toFixed(2)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
