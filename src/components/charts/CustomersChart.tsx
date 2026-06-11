import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { GradientCursor } from './GradientCursor'
import type { MetricsSummary } from '../../types/restaurant'

interface Props {
  data: MetricsSummary['customersByDate']
}

export function CustomersChart({ data }: Props) {
  return (
    <div
      className="card animate-fade-up rounded-2xl border p-6"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
    >
      <h3 className="chart-title text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>
        Customers
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="cursorGradCustomers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.04} />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity={0.24} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--muted)' }} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)', borderRadius: '8px' }}
            formatter={(v) => [v, 'Customers']}
            cursor={<GradientCursor direction="rise" gradientId="cursorGradCustomers" />}
          />
          <Bar
            dataKey="customers"
            fill="var(--accent)"
            radius={[4, 4, 0, 0]}
            isAnimationActive
            animationDuration={1600}
            animationEasing="ease-out"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
