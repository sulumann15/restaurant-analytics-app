import type { MetricsSummary } from './restaurant'

export interface GroqInsightRequest {
  summary: MetricsSummary
  prompt?: string
}

export interface GroqInsightResponse {
  insight: string
  generatedAt: string
}
