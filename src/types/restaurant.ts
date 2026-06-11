export type Theme = 'light' | 'sepia' | 'dark'

export interface DishRecord {
  name: string
  count: number
  revenue: number
}

export interface DishEntryField {
  name: string
  count: string
  revenue: string
}

export interface RestaurantRow {
  date: string
  revenue: number
  customers: number
  dishes: DishRecord[]
}

export interface DailyEntry {
  date: string
  customers: string
  dishes: DishEntryField[]
}

export interface MetricsSummary {
  revenueByDate: { date: string; revenue: number }[]
  customersByDate: { date: string; customers: number }[]
  dishStats: { dish: string; count: number; revenue: number }[]
  totalRevenue: number
  averageDailyCustomers: number
}

export interface DataState {
  rows: RestaurantRow[]
  isLoading: boolean
  error: string | null
}

export type DataAction =
  | { type: 'ADD_ROWS'; payload: RestaurantRow[] }
  | { type: 'ADD_ROW'; payload: RestaurantRow }
  | { type: 'CLEAR_DATA' }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
