/**
 * Generates 5 mock restaurant CSV files in /mock-data.
 * Run: node scripts/generate-mock-data.js
 *
 * CSV format: date, customers, dishName, dishCount, dishRevenue
 *   - One row per dish per day.
 *   - `customers` is only populated on the first dish row for a given date.
 *   - Revenue = count × price (exact, no rounding variation).
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT_DIR = path.join(__dirname, '..', 'mock-data')

// ─── Helpers ──────────────────────────────────────────────────────────────────

function rand(min, max) {
  return Math.random() * (max - min) + min
}

function randInt(min, max) {
  return Math.floor(rand(min, max + 1))
}

/** Advance an ISO date string by one day (UTC-safe). */
function nextDate(d) {
  const dt = new Date(d + 'T12:00:00Z')
  dt.setUTCDate(dt.getUTCDate() + 1)
  return dt.toISOString().slice(0, 10)
}

/** 0 = Sunday … 6 = Saturday */
function dayOfWeek(d) {
  return new Date(d + 'T12:00:00Z').getUTCDay()
}

function isWeekend(d) {
  const day = dayOfWeek(d)
  return day === 0 || day === 6
}

/**
 * Orders for a dish on a given day.
 * weight 0.9 → ~30 % of customers order it; weight 0.35 → ~15 %.
 */
function calcCount(customers, weight) {
  const baseRate = 0.05 + weight * 0.28
  return Math.max(1, Math.round(customers * baseRate * rand(0.82, 1.18)))
}

// ─── Restaurant configs ────────────────────────────────────────────────────────
// Each config targets ~200 CSV data rows:
//   open_days × menu_items ≈ 200

const RESTAURANTS = [
  // ── 1. Luigi's Bistro — casual Italian, closed Mondays
  // Jan 2–31 2024: 30 calendar days − 4 Mondays (8,15,22,29) = 26 open days × 8 items = 208 rows
  {
    filename: 'luigis-bistro.csv',
    label: "Luigi's Bistro (Italian)",
    startDate: '2024-01-02',
    endDate: '2024-01-31',
    closedOn: [1],                    // 1 = Monday
    weekdayRange: [60, 100],
    weekendRange: [120, 185],
    menu: [
      { name: 'Margherita Pizza',    price: 12.99, weight: 0.90 },
      { name: 'Pepperoni Pizza',     price: 14.99, weight: 0.85 },
      { name: 'Garlic Bread',        price:  5.99, weight: 0.75 },
      { name: 'Pasta Carbonara',     price: 15.99, weight: 0.70 },
      { name: 'Caesar Salad',        price:  9.99, weight: 0.60 },
      { name: 'Tiramisu',            price:  7.99, weight: 0.50 },
      { name: 'Chicken Parmigiana',  price: 18.99, weight: 0.45 },
      { name: 'Mushroom Risotto',    price: 16.99, weight: 0.35 },
    ],
  },

  // ── 2. Morning Glory Café — breakfast/brunch, open every day
  // Mar 1–25 2024: 25 days × 8 items = 200 rows
  {
    filename: 'morning-glory-cafe.csv',
    label: 'Morning Glory Café (Breakfast)',
    startDate: '2024-03-01',
    endDate: '2024-03-25',
    closedOn: [],
    weekdayRange: [50, 80],
    weekendRange: [100, 155],         // big weekend brunch crowd
    menu: [
      { name: 'Pancake Stack',        price:  9.99, weight: 0.90 },
      { name: 'Avocado Toast',        price: 12.99, weight: 0.80 },
      { name: 'Eggs Benedict',        price: 13.99, weight: 0.75 },
      { name: 'French Toast',         price: 10.99, weight: 0.70 },
      { name: 'Breakfast Burrito',    price: 11.99, weight: 0.65 },
      { name: 'Granola Bowl',         price:  8.99, weight: 0.55 },
      { name: 'Croissant',            price:  4.99, weight: 0.50 },
      { name: 'Fresh Orange Juice',   price:  3.99, weight: 0.45 },
    ],
  },

  // ── 3. Seoul Kitchen — Korean, closed Sundays
  // May 1–30 2024: 30 calendar days − 4 Sundays (5,12,19,26) = 26 open days × 8 items = 208 rows
  {
    filename: 'seoul-kitchen.csv',
    label: 'Seoul Kitchen (Korean)',
    startDate: '2024-05-01',
    endDate: '2024-05-30',
    closedOn: [0],                    // 0 = Sunday
    weekdayRange: [45, 75],
    weekendRange: [90, 145],
    menu: [
      { name: 'Bibimbap',              price: 14.99, weight: 0.90 },
      { name: 'Bulgogi',               price: 17.99, weight: 0.80 },
      { name: 'Kimchi Fried Rice',     price: 12.99, weight: 0.75 },
      { name: 'Pan-Fried Dumplings',   price:  9.99, weight: 0.70 },
      { name: 'Glass Noodles',         price: 13.99, weight: 0.60 },
      { name: 'Vegetable Spring Rolls',price:  8.99, weight: 0.50 },
      { name: 'Miso Soup',             price:  3.99, weight: 0.45 },
      { name: 'Green Tea',             price:  2.99, weight: 0.40 },
    ],
  },

  // ── 4. Burger Republic — American, open every day, high volume
  // Jun 1–22 2024: 22 days × 9 items = 198 rows
  {
    filename: 'burger-republic.csv',
    label: 'Burger Republic (American)',
    startDate: '2024-06-01',
    endDate: '2024-06-22',
    closedOn: [],
    weekdayRange: [80, 135],
    weekendRange: [165, 225],         // very busy weekends
    menu: [
      { name: 'Classic Cheeseburger', price: 12.99, weight: 0.90 },
      { name: 'Bacon Cheeseburger',   price: 14.99, weight: 0.85 },
      { name: 'Loaded Fries',         price:  6.99, weight: 0.80 },
      { name: 'Chicken Tenders',      price: 11.99, weight: 0.70 },
      { name: 'Onion Rings',          price:  5.99, weight: 0.65 },
      { name: 'Chocolate Milkshake',  price:  5.99, weight: 0.55 },
      { name: 'Veggie Burger',        price: 13.99, weight: 0.50 },
      { name: 'Hot Dog',              price:  8.99, weight: 0.45 },
      { name: 'Apple Pie Slice',      price:  4.99, weight: 0.40 },
    ],
  },

  // ── 5. The Spice Route — Indian, closed Mondays
  // Aug 1–30 2024: 30 calendar days − 4 Mondays (5,12,19,26) = 26 open days × 8 items = 208 rows
  {
    filename: 'spice-route.csv',
    label: 'The Spice Route (Indian)',
    startDate: '2024-08-01',
    endDate: '2024-08-30',
    closedOn: [1],                    // 1 = Monday
    weekdayRange: [55, 90],
    weekendRange: [110, 175],
    menu: [
      { name: 'Chicken Tikka Masala', price: 17.99, weight: 0.90 },
      { name: 'Garlic Naan',          price:  3.99, weight: 0.85 },
      { name: 'Samosas',              price:  6.99, weight: 0.75 },
      { name: 'Vegetable Biryani',    price: 14.99, weight: 0.65 },
      { name: 'Lamb Rogan Josh',      price: 19.99, weight: 0.60 },
      { name: 'Dal Makhani',          price: 12.99, weight: 0.55 },
      { name: 'Mango Lassi',          price:  4.99, weight: 0.50 },
      { name: 'Gulab Jamun',          price:  5.99, weight: 0.40 },
    ],
  },
]

// ─── Generator ────────────────────────────────────────────────────────────────

function generateCsv(restaurant) {
  const lines = ['date,customers,dishName,dishCount,dishRevenue']
  let date = restaurant.startDate

  while (date <= restaurant.endDate) {
    if (!restaurant.closedOn.includes(dayOfWeek(date))) {
      const weekend = isWeekend(date)
      const [lo, hi] = weekend ? restaurant.weekendRange : restaurant.weekdayRange
      const customers = randInt(lo, hi)

      restaurant.menu.forEach((dish, i) => {
        const count = calcCount(customers, dish.weight)
        const revenue = (count * dish.price).toFixed(2)
        // Only first dish row per day carries the customer count
        const custCell = i === 0 ? customers : ''
        lines.push(`${date},${custCell},${dish.name},${count},${revenue}`)
      })
    }

    date = nextDate(date)
  }

  return lines.join('\n') + '\n'
}

// ─── Write files ──────────────────────────────────────────────────────────────

fs.mkdirSync(OUT_DIR, { recursive: true })

for (const restaurant of RESTAURANTS) {
  const content = generateCsv(restaurant)
  const filePath = path.join(OUT_DIR, restaurant.filename)
  fs.writeFileSync(filePath, content, 'utf-8')
  const dataRows = content.split('\n').filter(Boolean).length - 1 // exclude header
  console.log(`✓  ${restaurant.filename.padEnd(30)} ${dataRows} rows  (${restaurant.label})`)
}

console.log(`\nFiles written to: ${OUT_DIR}`)
