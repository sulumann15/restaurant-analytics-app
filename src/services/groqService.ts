import Groq from 'groq-sdk'
import type { MetricsSummary } from '../types/restaurant'

const client = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY as string,
  dangerouslyAllowBrowser: true,
})

export async function fetchInsights(summary: MetricsSummary): Promise<string> {
  const topDishes = summary.dishStats
    .slice(0, 5)
    .map((d) => `${d.dish} (${d.count} orders, $${d.revenue.toFixed(2)})`)
    .join(', ')

  const prompt = `You are a restaurant analytics advisor. Analyze the following metrics and provide concise, actionable insights in 3-4 bullet points.

Total Revenue: $${summary.totalRevenue.toFixed(2)}
Average Daily Customers: ${summary.averageDailyCustomers.toFixed(0)} customers
Top Dishes: ${topDishes}
Data Points: ${summary.revenueByDate.length} days

Focus on trends, opportunities, and specific recommendations.`

  const completion = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 512,
  })

  return completion.choices[0]?.message?.content ?? 'No insight returned.'
}
