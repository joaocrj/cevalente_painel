import type { DimensionBreakdown, DimensionRow, Pageview } from '../types/analytics'

const value = (text: string | null) => text?.trim() || null
const trafficKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const

function group(rows: Pageview[], fields: (row: Pageview) => (string | null)[]): DimensionBreakdown {
  const buckets = new Map<string, DimensionRow>()
  let known = 0
  for (const row of rows) {
    const values = fields(row).map(value)
    if (values.every((entry) => entry === null)) continue
    known++
    const key = JSON.stringify(values)
    const bucket = buckets.get(key)
    if (bucket) bucket.views++
    else
      buckets.set(key, {
        key,
        values: values.map((entry) => entry ?? 'Não informado'),
        views: 1,
        share: 0,
      })
  }
  return {
    known,
    missing: rows.length - known,
    rows: [...buckets.values()]
      .map((entry) => ({ ...entry, share: (entry.views / rows.length) * 100 }))
      .sort((a, b) => b.views - a.views || a.key.localeCompare(b.key, 'pt-BR')),
  }
}

export function aggregateDimensions(rows: Pageview[]) {
  return {
    trafficKnown: rows.filter((row) =>
      [row.referrer_host, ...trafficKeys.map((key) => row[key])].some(value),
    ).length,
    locationKnown: rows.filter((row) => [row.country, row.region, row.city].some(value)).length,
    referrers: group(rows, (row) => [row.referrer_host]),
    campaigns: group(rows, (row) => trafficKeys.map((key) => row[key])),
    devices: group(rows, (row) => [row.device_type]),
    countries: group(rows, (row) => [row.country]),
    regions: group(rows, (row) => (value(row.region) ? [row.region, row.country] : [null, null])),
    cities: group(rows, (row) =>
      value(row.city) ? [row.city, row.region, row.country] : [null, null, null],
    ),
  }
}
