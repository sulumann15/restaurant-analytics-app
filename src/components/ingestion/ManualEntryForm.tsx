import { useState } from 'react'
import { useData } from '../../contexts/DataContext'
import type { DailyEntry, DishEntryField } from '../../types/restaurant'

const emptyDish = (): DishEntryField => ({ name: '', count: '', revenue: '' })
const emptyEntry = (): DailyEntry => ({ date: '', customers: '', dishes: [emptyDish()] })

export function ManualEntryForm() {
  const { dispatch } = useData()
  const [form, setForm] = useState<DailyEntry>(emptyEntry)

  const handleTopField = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleDishField = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => {
      const dishes = prev.dishes.map((d, i) => i === index ? { ...d, [e.target.name]: e.target.value } : d)
      return { ...prev, dishes }
    })
  }

  const addDish = () => setForm((prev) => ({ ...prev, dishes: [...prev.dishes, emptyDish()] }))

  const removeDish = (index: number) =>
    setForm((prev) => ({ ...prev, dishes: prev.dishes.filter((_, i) => i !== index) }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const customers = parseInt(form.customers, 10)
    if (!form.date || isNaN(customers)) {
      dispatch({ type: 'SET_ERROR', payload: 'Date and Customers are required.' })
      return
    }

    const dishes = form.dishes.map((d) => ({
      name: d.name.trim(),
      count: parseInt(d.count, 10),
      revenue: parseFloat(d.revenue),
    }))

    if (dishes.some((d) => !d.name || isNaN(d.count) || isNaN(d.revenue))) {
      dispatch({ type: 'SET_ERROR', payload: 'Each dish needs a name, count, and revenue.' })
      return
    }

    dispatch({
      type: 'ADD_ROW',
      payload: {
        date: form.date,
        customers,
        dishes,
        revenue: dishes.reduce((s, d) => s + d.revenue, 0),
      },
    })
    setForm(emptyEntry())
  }

  const inputStyle = {
    borderColor: 'var(--border)',
    backgroundColor: 'var(--bg)',
    color: 'var(--text)',
    outlineColor: 'var(--accent)',
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card animate-fade-up rounded-xl border p-6 space-y-5"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
    >
      <h3 className="text-base font-semibold" style={{ color: 'var(--text)' }}>
        Add Daily Entry
      </h3>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Date</label>
          <input
            name="date" type="date" value={form.date} onChange={handleTopField}
            className="rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
            style={inputStyle}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium" style={{ color: 'var(--muted)' }}>Customers</label>
          <input
            name="customers" type="number" placeholder="0" value={form.customers} onChange={handleTopField}
            className="rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
            style={inputStyle}
          />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--muted)' }}>Dishes</p>
        {form.dishes.map((dish, i) => (
          <div
            key={i}
            className="flex gap-2 items-center rounded-lg p-2"
            style={{ backgroundColor: 'color-mix(in srgb, var(--bg) 70%, var(--border))' }}
          >
            <input
              name="name" placeholder="Dish name" value={dish.name}
              onChange={(e) => handleDishField(i, e)}
              className="flex-1 rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
              style={inputStyle}
            />
            <input
              name="count" type="number" placeholder="Qty" value={dish.count}
              onChange={(e) => handleDishField(i, e)}
              className="w-20 rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
              style={inputStyle}
            />
            <input
              name="revenue" type="number" placeholder="Revenue" value={dish.revenue}
              onChange={(e) => handleDishField(i, e)}
              className="w-24 rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
              style={inputStyle}
            />
            <button
              type="button"
              onClick={() => removeDish(i)}
              disabled={form.dishes.length === 1}
              className="text-sm px-2.5 py-2 rounded-lg border transition-colors disabled:opacity-30 hover:opacity-70"
              style={{ borderColor: 'var(--border)', color: 'var(--muted)', backgroundColor: 'var(--surface)' }}
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addDish}
          className="text-xs px-3 py-1.5 rounded-lg border transition-colors hover:opacity-80"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)', backgroundColor: 'var(--surface)' }}
        >
          + Add Dish
        </button>
      </div>

      <button
        type="submit"
        className="px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
        style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))', color: 'var(--accent-fg)' }}
      >
        Add Entry
      </button>
    </form>
  )
}
