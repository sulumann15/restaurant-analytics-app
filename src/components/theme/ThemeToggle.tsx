import { useTheme } from '../../contexts/ThemeContext'
import type { Theme } from '../../types/restaurant'

const themes: { value: Theme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'sepia', label: 'Sepia' },
  { value: 'dark', label: 'Dark' },
]

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <div
      className="flex rounded-full border p-0.5 gap-0.5"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
    >
      {themes.map((t) => (
        <button
          key={t.value}
          onClick={() => setTheme(t.value)}
          className={`theme-tab ${theme === t.value ? 'theme-tab-active' : ''} px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer`}
          style={{
            backgroundColor: theme === t.value ? 'var(--accent)' : 'transparent',
            color: theme === t.value ? 'var(--accent-fg)' : 'var(--muted)',
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
