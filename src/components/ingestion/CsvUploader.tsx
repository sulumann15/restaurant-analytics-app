import { useRef, useState } from 'react'
import { useData } from '../../contexts/DataContext'
import { parseCsvFile } from '../../services/csvParser'

export function CsvUploader() {
  const { dispatch } = useData()
  const inputRef = useRef<HTMLInputElement>(null)
  const [hovered, setHovered] = useState(false)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const rows = await parseCsvFile(file)
      if (rows.length === 0) {
        dispatch({ type: 'SET_ERROR', payload: 'No valid rows found. Check CSV column names.' })
      } else {
        dispatch({ type: 'ADD_ROWS', payload: rows })
      }
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err instanceof Error ? err.message : 'Parse error' })
    }
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div
      className="card animate-fade-up rounded-xl border-2 border-dashed p-8 text-center transition-colors"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderColor: hovered ? 'var(--accent)' : 'var(--border)',
        backgroundColor: hovered
          ? 'color-mix(in srgb, var(--accent) 5%, var(--surface))'
          : 'var(--surface)',
      }}
    >
      <svg
        className="mx-auto mb-3"
        width="32" height="32" viewBox="0 0 24 24" fill="none"
        stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="16 16 12 12 8 16" />
        <line x1="12" y1="12" x2="12" y2="21" />
        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
      </svg>
      <p className="text-sm font-medium mb-1" style={{ color: 'var(--text)' }}>
        Upload a CSV file
      </p>
      <p className="text-xs mb-4" style={{ color: 'var(--muted)' }}>
        Columns: <code className="font-mono">date, customers, dishName, dishCount, dishRevenue</code>
      </p>
      <label
        className="inline-block px-6 py-2.5 rounded-lg text-sm font-semibold cursor-pointer shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
        style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
      >
        Choose File
        <input ref={inputRef} type="file" accept=".csv" className="hidden" onChange={handleFile} />
      </label>
    </div>
  )
}
