import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';

interface EMIChartProps {
  principal: number;
  rate: number;
  tenure: number; // years
}

export function EMIChart({ principal, rate, tenure }: EMIChartProps) {
  const r = rate / 12 / 100;
  const n = tenure * 12;
  if (!principal || !rate || !tenure || r <= 0) return null;

  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - principal;

  const pieData = [
    { name: 'Principal', value: Math.round(principal) },
    { name: 'Interest', value: Math.round(totalInterest) },
  ];
  const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))'];

  // Year-wise outstanding balance
  const lineData: { year: number; balance: number; paid: number }[] = [];
  let balance = principal;
  for (let year = 0; year <= tenure; year++) {
    lineData.push({
      year,
      balance: Math.max(0, Math.round(balance)),
      paid: Math.round(principal - Math.max(0, balance) + (year === 0 ? 0 : 0)),
    });
    // simulate 12 months
    for (let m = 0; m < 12 && year < tenure; m++) {
      const interest = balance * r;
      const principalPaid = emi - interest;
      balance -= principalPaid;
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 mt-6">
      <div className="rounded-2xl border border-border/60 bg-card p-5">
        <h4 className="text-sm font-semibold mb-3">Principal vs Interest</h4>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
              {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
            </Pie>
            <Tooltip formatter={(v: number) => `₹${v.toLocaleString('en-IN')}`} contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="rounded-2xl border border-border/60 bg-card p-5">
        <h4 className="text-sm font-semibold mb-3">Outstanding Balance Over Time</h4>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={11} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickFormatter={v => `${(v / 100000).toFixed(0)}L`} />
            <Tooltip formatter={(v: number) => `₹${v.toLocaleString('en-IN')}`} contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
            <Line type="monotone" dataKey="balance" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
