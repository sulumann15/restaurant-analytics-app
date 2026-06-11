export function Hero() {
  const scrollToDashboard = () => {
    document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="min-h-[calc(100vh-65px)] relative overflow-hidden">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 min-h-[calc(100vh-65px)] flex flex-col items-center justify-center text-center px-6">
        <p
          className="animate-fade-up text-xs font-semibold uppercase tracking-[0.3em] mb-6"
          style={{ color: 'var(--accent)' }}
        >
          Data-driven dining
        </p>
        <h1
          className="animate-fade-up text-5xl sm:text-7xl font-bold tracking-tight mb-6"
          style={{ color: 'var(--text)', animationDelay: '150ms' }}
        >
          Restaurant Analytics
        </h1>
        <p
          className="animate-fade-up text-lg max-w-2xl leading-relaxed"
          style={{ color: 'var(--muted)', animationDelay: '300ms' }}
        >
          Upload your sales data or log it by hand — get interactive charts and AI-powered
          insights on revenue, customers, and your best-selling dishes.
        </p>
        <button
          onClick={scrollToDashboard}
          className="animate-fade-up mt-10 flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold shadow-sm transition-transform hover:scale-[1.03] active:scale-[0.97]"
          style={{
            background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))',
            color: 'var(--accent-fg)',
            animationDelay: '450ms',
          }}
        >
          Get Started
        </button>

        <div className="absolute bottom-10 animate-bounce-soft" aria-hidden="true">
          <svg
            width="22" height="22" viewBox="0 0 24 24" fill="none"
            stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </section>
  )
}
