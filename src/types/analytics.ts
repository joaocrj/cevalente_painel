export type Pageview = {
  pageview_id: string
  visitor_id: string
  session_id: string
  path: string
  page_started_at: string
  pageview_received: boolean
}

// Subconjunto de leitura, espelhado nas colunas reais inspecionadas.
export interface Database {
  public: {
    Tables: {
      cev_analytics_pageviews: {
        Row: Pageview & {
          first_occurred_at: string
          last_occurred_at: string
          max_visible_ms: number
        }
        Insert: never
        Update: never
        Relationships: []
      }
      cev_analytics_events: {
        Row: { event_id: string; ingested_at: string }
        Insert: never
        Update: never
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
  }
}

export type PeriodKey =
  'today' | 'yesterday' | '7d' | '14d' | '30d' | '90d' | 'month' | 'last-month' | 'custom'
export interface DateRange {
  start: string
  end: string
}
export interface Period extends DateRange {
  label: string
  previous: DateRange
  days: number
}
export interface Totals {
  views: number
  visitors: number
  sessions: number
  perVisitor: number | null
  pages: number
}
export interface DailyPoint {
  date: string
  views: number
  visitors: number
  sessions: number
}
export interface RankedPage {
  path: string
  views: number
  share: number
}
export interface Analytics {
  totals: Totals
  previous: Totals
  daily: DailyPoint[]
  ranking: RankedPage[]
  firstAvailable: string | null
  lastAvailable: string | null
  sourceUpdatedAt: string | null
  queriedAt: string
  comparisonValid: boolean
  visibility: 'verified' | 'unverified'
}
