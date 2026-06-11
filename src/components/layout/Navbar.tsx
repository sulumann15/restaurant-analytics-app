import { ThemeToggle } from '../theme/ThemeToggle'

export function Navbar() {
  return (
    <header
      className="sticky top-0 z-10 border-b px-6 py-4 flex items-center justify-between shadow-sm"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'color-mix(in srgb, var(--surface) 85%, transparent)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <div className="flex items-center gap-2.5">
        <svg
          width="22" height="22" viewBox="0 0 24 24" fill="none"
          stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
        <span className="text-xl font-bold tracking-tight" style={{ color: 'var(--text)' }}>
          Restaurant Analytics
        </span>
      </div>
      <ThemeToggle />
    </header>
  )
}
