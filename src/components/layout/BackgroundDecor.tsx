export function BackgroundDecor() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    >
      <div
        className="bg-orb animate-drift"
        style={{
          top: '-12%', left: '-8%', width: '50vw', height: '50vw',
          background: 'radial-gradient(circle, var(--glow-1) 0%, transparent 70%)',
        }}
      />
      <div
        className="bg-orb animate-drift-slow"
        style={{
          top: '15%', right: '-12%', width: '45vw', height: '45vw',
          background: 'radial-gradient(circle, var(--glow-2) 0%, transparent 70%)',
        }}
      />
      <div
        className="bg-orb animate-drift"
        style={{
          bottom: '-18%', left: '20%', width: '40vw', height: '40vw',
          background: 'radial-gradient(circle, var(--glow-1) 0%, transparent 70%)',
          animationDelay: '-9s',
        }}
      />
    </div>
  )
}
