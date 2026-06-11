import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { GradientCursor } from './GradientCursor'
import type { MetricsSummary } from '../../types/restaurant'

interface Props {
  data: MetricsSummary['dishStats']
}

export function PopularDishesChart({ data }: Props) {
  const top = data.slice(0, 8)

  return (
    <div
      className="card animate-fade-up rounded-2xl border p-6"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
    >
      <h3 className="chart-title text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>
        Popular Dishes
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={top} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="cursorGradDishes" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.24} />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity={0.04} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--muted)' }} tickLine={false} axisLine={false} />
          <YAxis type="category" dataKey="dish" tick={{ fontSize: 11, fill: 'var(--muted)' }} tickLine={false} width={90} />
          <Tooltip
            contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)', borderRadius: '8px' }}
            formatter={(v) => [v, 'Orders']}
            cursor={<GradientCursor direction="sweep" gradientId="cursorGradDishes" />}
          />
          <Bar
            dataKey="count"
            fill="var(--accent)"
            radius={[0, 4, 4, 0]}
            isAnimationActive
            animationDuration={1600}
            animationEasing="ease-out"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
