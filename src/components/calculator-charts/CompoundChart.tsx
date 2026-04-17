import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface CompoundChartProps {
  principal: number;
  rate: number;
  years: number;
  frequency?: number; // compounding per year
}

export function CompoundChart({ principal, rate, years, frequency = 1 }: CompoundChartProps) {
  if (!principal || !rate || !years) return null;
  const data: { year: number; simple: number; compound: number }[] = [];
  for (let y = 1; y <= years; y++) {
    const simple = principal + (principal * rate * y) / 100;
    const compound = principal * Math.pow(1 + rate / (100 * frequency), frequency * y);
    data.push({ year: y, simple: Math.round(simple), compound: Math.round(compound) });
  }

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-5 mt-6">
      <h4 className="text-sm font-semibold mb-3">Simple vs Compound Interest Growth</h4>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={11} />
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickFormatter={v => v >= 100000 ? `${(v / 100000).toFixed(1)}L` : `${(v / 1000).toFixed(0)}K`} />
          <Tooltip formatter={(v: number) => `₹${v.toLocaleString('en-IN')}`} contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
          <Legend />
          <Line type="monotone" dataKey="simple" name="Simple Interest" stroke="hsl(var(--secondary))" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="compound" name="Compound Interest" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
