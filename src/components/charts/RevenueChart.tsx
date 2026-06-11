import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { SmoothCursor } from './GradientCursor'
import type { MetricsSummary } from '../../types/restaurant'

interface Props {
  data: MetricsSummary['revenueByDate']
}

export function RevenueChart({ data }: Props) {
  return (
    <div
      className="card animate-fade-up rounded-2xl border p-6"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
    >
      <h3 className="chart-title text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>
        Revenue Over Time
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--muted)' }} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} tickLine={false} axisLine={false} tickFormatter={(v: number) => `$${v.toLocaleString('en-US')}`} />
          <Tooltip
            contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)', borderRadius: '8px' }}
            formatter={(v) => [`$${typeof v === 'number' ? v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : v}`, 'Revenue']}
            cursor={<SmoothCursor />}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="var(--accent)"
            fill="url(#revenueGrad)"
            strokeWidth={2}
            dot={false}
            isAnimationActive
            animationDuration={1800}
            animationEasing="ease-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
