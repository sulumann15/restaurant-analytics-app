interface GradientCursorProps {
  // x/y/width/height are injected by Recharts when it clones the cursor element
  x?: number
  y?: number
  width?: number
  height?: number
  direction: 'rise' | 'sweep'
  gradientId: string
}

// The rect deliberately has no key: it persists across hovered bars so the
// CSS transition can glide it between bands. The entrance animation plays
// once per hover-in (the cursor unmounts when the pointer leaves the chart).
export function GradientCursor({ x = 0, y = 0, width = 0, height = 0, direction, gradientId }: GradientCursorProps) {
  return (
    <rect
      className={direction === 'rise' ? 'bar-cursor-rise' : 'bar-cursor-sweep'}
      x={x}
      y={y}
      width={width}
      height={height}
      rx={6}
      fill={`url(#${gradientId})`}
      pointerEvents="none"
    />
  )
}

interface SmoothCursorProps {
  // points are injected by Recharts: [top of plot area, bottom of plot area]
  points?: { x: number; y: number }[]
}

// Vertical cursor line for line/area charts, drawn as a thin rect because
// rect geometry (unlike line x1/x2) can be transitioned with CSS.
export function SmoothCursor({ points = [] }: SmoothCursorProps) {
  if (points.length < 2) return null
  const [a, b] = points
  return (
    <rect
      className="line-cursor"
      x={a.x - 0.75}
      y={Math.min(a.y, b.y)}
      width={1.5}
      height={Math.abs(b.y - a.y)}
      fill="var(--accent)"
      opacity={0.45}
      pointerEvents="none"
    />
  )
}
