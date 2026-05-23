import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#4F46E5", "#06B6D4", "#22C55E", "#F59E0B", "#A855F7", "#EC4899", "#0EA5E9", "#10B981"];

export function SpendingPie({ data }: { data: { name: string; value: number }[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="rounded-3xl bg-card p-5 shadow-soft">
      <div className="mb-2 flex items-end justify-between">
        <div>
          <h3 className="text-base font-semibold">Spending breakdown</h3>
          <p className="text-xs text-muted-foreground">By category</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="text-lg font-bold">${total.toFixed(0)}</p>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <div className="h-48 w-full sm:w-1/2">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="value" innerRadius={48} outerRadius={80} paddingAngle={2}>
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                formatter={(v: number) => `$${v.toFixed(0)}`}
                contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="w-full space-y-1.5 sm:w-1/2">
          {data.slice(0, 6).map((d, i) => (
            <li key={d.name} className="flex items-center justify-between text-sm">
              <span className="flex min-w-0 items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                <span className="truncate">{d.name}</span>
              </span>
              <span className="font-medium tabular-nums">${d.value.toFixed(0)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
