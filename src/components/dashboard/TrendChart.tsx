import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export function TrendChart({ data }: { data: { month: string; spend: number; income: number }[] }) {
  return (
    <div className="rounded-3xl bg-card p-5 shadow-soft">
      <h3 className="text-base font-semibold">Monthly trend</h3>
      <p className="mb-3 text-xs text-muted-foreground">Income vs spending</p>
      <div className="h-52 w-full">
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
            <defs>
              <linearGradient id="gIncome" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#22C55E" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gSpend" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#4F46E5" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#4F46E5" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              formatter={(v: number) => `$${v.toFixed(0)}`}
              contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))" }}
            />
            <Area type="monotone" dataKey="income" stroke="#22C55E" fill="url(#gIncome)" strokeWidth={2} />
            <Area type="monotone" dataKey="spend" stroke="#4F46E5" fill="url(#gSpend)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
