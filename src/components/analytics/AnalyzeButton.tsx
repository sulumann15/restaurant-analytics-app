import { fetchInsights } from '../../services/groqService'
import type { MetricsSummary } from '../../types/restaurant'

interface Props {
  summary: MetricsSummary
  disabled: boolean
  isFetching: boolean
  onStart: () => void
  onResult: (insight: string) => void
  onError: (msg: string) => void
}

export function AnalyzeButton({ summary, disabled, isFetching, onStart, onResult, onError }: Props) {
  const handleClick = async () => {
    onStart()
    try {
      const insight = await fetchInsights(summary)
      onResult(insight)
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Groq request failed')
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isFetching}
      className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      style={{
        background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))',
        color: 'var(--accent-fg)',
      }}
    >
      {isFetching ? (
        <>
          <div
            className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin flex-shrink-0"
            style={{ borderColor: 'var(--accent-fg)', borderTopColor: 'transparent' }}
          />
          <span>Analyzing…</span>
        </>
      ) : (
        <>
          <svg
            width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
          <span>Analyze with AI</span>
        </>
      )}
    </button>
  )
}
