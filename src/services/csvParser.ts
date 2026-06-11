import Papa from 'papaparse'
import type { RestaurantRow, DishRecord } from '../types/restaurant'

interface CsvDishRow {
  date: string
  customers: number | null
  dishName: string
  dishCount: number
  dishRevenue: number
}

export function parseCsvFile(file: File): Promise<RestaurantRow[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<CsvDishRow>(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        const valid = results.data.filter(
          (r) =>
            r.date &&
            r.dishName &&
            typeof r.dishCount === 'number' &&
            typeof r.dishRevenue === 'number',
        )

        const dateMap = new Map<string, { customers: number; dishes: DishRecord[] }>()
        for (const r of valid) {
          if (!dateMap.has(r.date)) {
            dateMap.set(r.date, { customers: typeof r.customers === 'number' ? r.customers : 0, dishes: [] })
          }
          dateMap.get(r.date)!.dishes.push({ name: r.dishName, count: r.dishCount, revenue: r.dishRevenue })
        }

        const rows: RestaurantRow[] = Array.from(dateMap.entries()).map(([date, d]) => ({
          date,
          customers: d.customers,
          dishes: d.dishes,
          revenue: d.dishes.reduce((s, dish) => s + dish.revenue, 0),
        }))

        resolve(rows)
      },
      error: (err) => reject(new Error(err.message)),
    })
  })
}
