import { useMemo } from 'react'
import type { RestaurantRow, MetricsSummary } from '../types/restaurant'

export function useDataSummary(rows: RestaurantRow[]): MetricsSummary {
  return useMemo(() => {
    const sorted = [...rows].sort((a, b) => a.date.localeCompare(b.date))

    const revenueByDate = sorted.map((r) => ({ date: r.date, revenue: r.revenue }))
    const customersByDate = sorted.map((r) => ({ date: r.date, customers: r.customers }))

    const dishMap = new Map<string, { count: number; revenue: number }>()
    for (const r of rows) {
      for (const d of r.dishes) {
        const prev = dishMap.get(d.name) ?? { count: 0, revenue: 0 }
        dishMap.set(d.name, { count: prev.count + d.count, revenue: prev.revenue + d.revenue })
      }
    }
    const dishStats = Array.from(dishMap.entries())
      .map(([dish, s]) => ({ dish, count: s.count, revenue: s.revenue }))
      .sort((a, b) => b.count - a.count)

    const totalRevenue = rows.reduce((sum, r) => sum + r.revenue, 0)
    const averageDailyCustomers = rows.length > 0 ? rows.reduce((sum, r) => sum + r.customers, 0) / rows.length : 0

    return { revenueByDate, customersByDate, dishStats, totalRevenue, averageDailyCustomers }
  }, [rows])
}
