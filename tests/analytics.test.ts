import { describe, expect, it } from 'vitest'
import { aggregate, percentageChange } from '../src/utils/analytics'
import { getPeriod } from '../src/utils/dates'
import { row } from './fixtures'

describe('integridade semântica dos indicadores', () => {
  const period = getPeriod('custom', new Date('2026-12-10T12:00:00Z'), {
    start: '2026-12-08',
    end: '2026-12-09',
  })
  const metadata = {
    firstAvailable: '2026-12-01T12:00:00Z',
    lastAvailable: '2026-12-09T12:00:00Z',
    sourceUpdatedAt: null,
    queriedAt: '2026-12-10T12:00:00Z',
    visibility: 'verified' as const,
  }
  it('deduplica visitantes no período, inclusive entre dias, e respeita as fronteiras', () => {
    const result = aggregate(
      [
        row('1', period.start),
        row('2', '2026-12-09T13:00:00Z'),
        row('3', '2026-12-09T15:00:00Z', 'visitor-b', 'session-b', '/other-fixture/'),
        row('4', period.end),
        { ...row('5', period.start), pageview_received: false },
      ],
      period,
      metadata,
    )
    expect(result.totals).toEqual({ views: 3, visitors: 2, sessions: 2, perVisitor: 1.5, pages: 2 })
    expect(result.daily.map((day) => day.visitors)).toEqual([1, 2])
    expect(result.ranking[0].views).toBe(2)
    expect(result.ranking.reduce((sum, page) => sum + page.share, 0)).toBeCloseTo(100)
  })
  it('não preenche dias sem registros e não calcula razões sem denominador', () => {
    const result = aggregate([], period, metadata)
    expect(result.totals.views).toBe(0)
    expect(result.totals.perVisitor).toBeNull()
    expect(result.daily).toEqual([])
  })
  it('inclui todos os caminhos confirmados sem catálogo fixo ou corte no ranking', () => {
    const paths = [
      '/',
      '/politica-de-privacidade/',
      '/venda-seu-terreno/',
      '/oria-stay/',
      '/gloria-delart/',
      '/pagina-futura-fixture/',
      '/outra-pagina-fixture/',
    ]
    const result = aggregate(
      paths.map((path, index) => row(String(index), period.start, 'visitor-a', 'session-a', path)),
      period,
      metadata,
    )
    expect(result.totals.pages).toBe(paths.length)
    expect(result.ranking.map((page) => page.path).sort()).toEqual([...paths].sort())
    expect(result.ranking.reduce((sum, page) => sum + page.views, 0)).toBe(result.totals.views)
  })
  it('não trata histórico insuficiente ou período corrente como comparação válida', () => {
    expect(
      aggregate([], period, { ...metadata, firstAvailable: period.start }).comparisonValid,
    ).toBe(false)
    expect(
      aggregate([], getPeriod('7d', new Date(metadata.queriedAt)), metadata).comparisonValid,
    ).toBe(false)
    expect(aggregate([], period, metadata).comparisonValid).toBe(true)
  })
  it('não inventa crescimento quando a base é zero ou não é válida', () => {
    expect(percentageChange(12, 0, true)).toBeNull()
    expect(percentageChange(12, 8, false)).toBeNull()
    expect(percentageChange(12, 8, true)).toBe(50)
    expect(percentageChange(0, 8, true)).toBe(-100)
  })
})
