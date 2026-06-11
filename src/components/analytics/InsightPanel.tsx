interface Props {
  insight: string | null
  isFetching: boolean
  error: string | null
}

export function InsightPanel({ insight, isFetching, error }: Props) {
  if (isFetching) {
    return (
      <div
        className="card rounded-xl border p-6 space-y-3"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>
          Analyzing…
        </p>
        {[100, 75, 55].map((w, i) => (
          <div
            key={i}
            className="h-3 rounded-full animate-pulse"
            style={{ width: `${w}%`, backgroundColor: 'var(--border)', animationDelay: `${i * 120}ms` }}
          />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div
        className="rounded-xl border p-4 text-sm"
        style={{ borderColor: '#f87171', backgroundColor: 'var(--surface)', color: '#ef4444' }}
      >
        {error}
      </div>
    )
  }

  if (!insight) {
    return (
      <div
        className="card rounded-xl border p-6 text-sm text-center"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--muted)' }}
      >
        Click "Analyze with AI" to generate insights from your data.
      </div>
    )
  }

  return (
    <div
      className="card animate-fade-up rounded-2xl border-l-4 p-6"
      style={{
        borderColor: 'var(--accent)',
        backgroundColor: 'var(--surface)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z" />
        </svg>
        <h3 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
          AI Insights
        </h3>
      </div>
      <div className="space-y-1">
        {insight.split('\n').map((line, i) => (
          <p
            key={i}
            className="animate-fade-up text-base leading-relaxed min-h-[0.5rem]"
            style={{ color: 'var(--text)', animationDelay: `${i * 130}ms` }}
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  )
}
