import { useState } from 'react'
import { useData } from '../../contexts/DataContext'
import { useDataSummary } from '../../hooks/useDataSummary'
import { RevenueChart } from '../charts/RevenueChart'
import { CustomersChart } from '../charts/CustomersChart'
import { PopularDishesChart } from '../charts/PopularDishesChart'
import { DishRevenueChart } from '../charts/DishRevenueChart'
import { InsightPanel } from '../analytics/InsightPanel'
import { AnalyzeButton } from '../analytics/AnalyzeButton'
import { CsvUploader } from '../ingestion/CsvUploader'
import { ManualEntryForm } from '../ingestion/ManualEntryForm'
import { Reveal } from '../layout/Reveal'

const statIcons = [
  // Dollar sign
  <svg key="rev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>,
  // People
  <svg key="cust" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>,
  // Calendar
  <svg key="days" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>,
]

const sectionLabel = (text: string) => (
  <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
    {text}
  </p>
)

export function Dashboard() {
  const { state, dispatch } = useData()
  const summary = useDataSummary(state.rows)

  const [insight, setInsight] = useState<string | null>(null)
  const [isFetching, setIsFetching] = useState(false)
  const [groqError, setGroqError] = useState<string | null>(null)

  const hasData = state.rows.length > 0

  const stats = [
    { label: 'Total Revenue', value: `$${summary.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` },
    { label: 'Avg Daily Customers', value: `${summary.averageDailyCustomers.toFixed(0)} customers` },
    { label: 'Data Points', value: `${state.rows.length} days` },
  ]

  return (
    <div id="dashboard" className="px-6 lg:px-12 py-16 space-y-16">
      {/* Error banner */}
      {state.error && (
        <div
          className="rounded-lg border px-4 py-3 text-sm flex items-center justify-between animate-fade-in"
          style={{ borderColor: '#f87171', backgroundColor: 'var(--surface)', color: '#ef4444' }}
        >
          <span>{state.error}</span>
          <button onClick={() => dispatch({ type: 'SET_ERROR', payload: '' })} className="ml-4 font-bold">✕</button>
        </div>
      )}

      {/* Data ingestion — fades in on scroll */}
      <Reveal className="space-y-4">
        {sectionLabel('Data Entry')}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CsvUploader />
          <ManualEntryForm />
        </div>
      </Reveal>

      {hasData ? (
        <>
          {/* Stats bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="card animate-fade-up rounded-2xl border p-6"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  animationDelay: `${i * 130}ms`,
                }}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  {statIcons[i]}
                  <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>{s.label}</p>
                </div>
                <p className="text-3xl font-bold tracking-tight" style={{ color: 'var(--text)' }}>{s.value}</p>
              </div>
            ))}
          </div>

          {/* Overview charts */}
          <Reveal className="space-y-4">
            {sectionLabel('Overview')}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <RevenueChart data={summary.revenueByDate} />
              <CustomersChart data={summary.customersByDate} />
            </div>
          </Reveal>

          {/* Dish charts */}
          <Reveal className="space-y-4">
            {sectionLabel('Dishes')}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <PopularDishesChart data={summary.dishStats} />
              <DishRevenueChart data={summary.dishStats} />
            </div>
          </Reveal>

          {/* AI Analysis */}
          <Reveal className="space-y-4">
            {sectionLabel('AI Analysis')}
            <div className="flex items-center gap-3">
              <AnalyzeButton
                summary={summary}
                disabled={!hasData}
                isFetching={isFetching}
                onStart={() => { setIsFetching(true); setGroqError(null) }}
                onResult={(text) => { setInsight(text); setIsFetching(false) }}
                onError={(msg) => { setGroqError(msg); setIsFetching(false) }}
              />
              <button
                onClick={() => dispatch({ type: 'CLEAR_DATA' })}
                className="px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors hover:opacity-80"
                style={{ borderColor: 'var(--border)', color: 'var(--muted)', backgroundColor: 'var(--surface)' }}
              >
                Clear Data
              </button>
            </div>
            <InsightPanel insight={insight} isFetching={isFetching} error={groqError} />
          </Reveal>
        </>
      ) : (
        <Reveal>
          <div
            className="card rounded-2xl border p-16 text-center space-y-3"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <svg
              className="mx-auto"
              width="44" height="44" viewBox="0 0 24 24" fill="none"
              stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" />
              <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
            </svg>
            <p className="text-base font-semibold" style={{ color: 'var(--text)' }}>No data yet</p>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              Upload a CSV or add entries manually to see your charts.
            </p>
          </div>
        </Reveal>
      )}
    </div>
  )
}
