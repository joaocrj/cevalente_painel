import type { Analytics, Pageview, Period, Totals } from '../types/analytics'
import { localDate } from './dates'
import { aggregateDimensions } from './dimensions'

function totals(rows: Pageview[]): Totals {
  const visitors = new Set(rows.map((row) => row.visitor_id)).size
  return {
    views: rows.length,
    visitors,
    sessions: new Set(rows.map((row) => row.session_id)).size,
    perVisitor: visitors ? rows.length / visitors : null,
    pages: new Set(rows.map((row) => row.path)).size,
  }
}

export function percentageChange(current: number, previous: number, valid: boolean): number | null {
  return valid && previous > 0 ? ((current - previous) / previous) * 100 : null
}

export function aggregate(
  rows: Pageview[],
  period: Period,
  metadata: Pick<
    Analytics,
    'firstAvailable' | 'lastAvailable' | 'sourceUpdatedAt' | 'queriedAt' | 'visibility'
  >,
): Analytics {
  const validRows = rows.filter((row) => row.pageview_received)
  const inRange = (row: Pageview, start: string, end: string) =>
    Date.parse(row.page_started_at) >= Date.parse(start) &&
    Date.parse(row.page_started_at) < Date.parse(end)
  const current = validRows.filter((row) => inRange(row, period.start, period.end))
  const previous = validRows.filter((row) =>
    inRange(row, period.previous.start, period.previous.end),
  )
  const days = new Map<string, Pageview[]>()
  const pages = new Map<string, number>()
  for (const row of current) {
    const day = localDate(row.page_started_at)
    const bucket = days.get(day) ?? []
    bucket.push(row)
    days.set(day, bucket)
    pages.set(row.path, (pages.get(row.path) ?? 0) + 1)
  }
  const comparisonValid =
    metadata.firstAvailable !== null &&
    metadata.firstAvailable <= period.previous.start &&
    period.end <= metadata.queriedAt
  return {
    ...metadata,
    dimensions: aggregateDimensions(current),
    totals: totals(current),
    previous: totals(previous),
    comparisonValid,
    daily: [...days]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, rows]) => ({ date, ...totals(rows) })),
    ranking: [...pages]
      .map(([path, views]) => ({ path, views, share: (views / current.length) * 100 }))
      .sort((a, b) => b.views - a.views || a.path.localeCompare(b.path)),
  }
}
