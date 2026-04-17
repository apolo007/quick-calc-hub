import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface SIPChartProps {
  monthly: number;
  rate: number;
  years: number;
}

export function SIPChart({ monthly, rate, years }: SIPChartProps) {
  if (!monthly || !rate || !years) return null;
  const r = rate / 12 / 100;
  const data: { year: number; invested: number; value: number }[] = [];
  for (let y = 1; y <= years; y++) {
    const n = y * 12;
    const fv = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    data.push({
      year: y,
      invested: Math.round(monthly * n),
      value: Math.round(fv),
    });
  }

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-5 mt-6">
      <h4 className="text-sm font-semibold mb-3">SIP Growth Projection</h4>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="invGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity={0.4} />
              <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="valGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={11} label={{ value: 'Years', position: 'insideBottom', offset: -2, fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickFormatter={v => v >= 10000000 ? `${(v / 10000000).toFixed(1)}Cr` : `${(v / 100000).toFixed(0)}L`} />
          <Tooltip formatter={(v: number) => `₹${v.toLocaleString('en-IN')}`} contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
          <Legend />
          <Area type="monotone" dataKey="invested" name="Invested" stroke="hsl(var(--secondary))" strokeWidth={2} fill="url(#invGrad)" />
          <Area type="monotone" dataKey="value" name="Future Value" stroke="hsl(var(--primary))" strokeWidth={2.5} fill="url(#valGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
