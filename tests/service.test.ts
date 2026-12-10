import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getPeriod } from '../src/utils/dates'
import { row } from './fixtures'

const fixture = vi.hoisted(() => ({
  responses: [] as unknown[],
  calls: [] as { method: string; args: unknown[] }[],
}))
vi.mock('../src/lib/supabase', () => ({
  supabase: {
    from: (table: string) => {
      fixture.calls.push({ method: 'from', args: [table] })
      const builder: Record<string, unknown> = {}
      for (const method of ['select', 'eq', 'gte', 'lt', 'order', 'range', 'limit'])
        builder[method] = (...args: unknown[]) => {
          fixture.calls.push({ method, args })
          return builder
        }
      builder.abortSignal = () => Promise.resolve(fixture.responses.shift())
      return builder
    },
  },
}))
import { loadAnalytics } from '../src/services/analytics'

describe('leitura completa e segura', () => {
  const period = getPeriod('7d', new Date('2026-12-10T12:00:00Z'))
  beforeEach(() => {
    fixture.calls = []
    fixture.responses = [
      { data: [{ page_started_at: '2026-12-09T12:00:00Z' }], error: null },
      { data: [{ page_started_at: '2026-12-09T12:00:00Z' }], error: null },
      { data: [{ ingested_at: '2026-12-09T12:01:00Z' }], error: null },
    ]
  })
  it('lê além de uma página e confirma a contagem exata', async () => {
    const rows = Array.from({ length: 502 }, (_, i) =>
      row(
        String(i),
        '2026-12-09T12:00:00Z',
        'visitor-a',
        'session-a',
        i === 500 ? '/oria-stay/' : i === 501 ? '/gloria-delart/' : '/fixture/',
      ),
    )
    fixture.responses.push(
      { data: rows.slice(0, 500), count: 502, error: null },
      { data: rows.slice(500), count: 502, error: null },
    )
    const result = await loadAnalytics(period, new AbortController().signal)
    expect(result.totals.views).toBe(502)
    expect(result.ranking.map((page) => page.path)).toEqual(
      expect.arrayContaining(['/fixture/', '/oria-stay/', '/gloria-delart/']),
    )
    expect(fixture.calls.filter((call) => call.method === 'eq').map((call) => call.args)).toEqual([
      ['pageview_received', true],
      ['pageview_received', true],
      ['pageview_received', true],
      ['pageview_received', true],
    ])
    expect(
      fixture.calls.filter((call) => call.method === 'range').map((call) => call.args),
    ).toEqual([
      [0, 499],
      [500, 999],
    ])
    expect(
      fixture.calls
        .filter((call) => call.method === 'from')
        .every((call) =>
          ['cev_analytics_pageviews', 'cev_analytics_events'].includes(String(call.args[0])),
        ),
    ).toBe(true)
  })
  it('rejeita resposta truncada em vez de publicar totais parciais', async () => {
    fixture.responses.push({ data: [row('1', '2026-12-09T12:00:00Z')], count: 2, error: null })
    await expect(loadAnalytics(period, new AbortController().signal)).rejects.toThrow(
      'dados incompletos',
    )
  })
  it('rejeita alteração de contagem durante a paginação', async () => {
    fixture.responses.push(
      {
        data: Array.from({ length: 500 }, (_, i) => row(String(i), '2026-12-09T12:00:00Z')),
        count: 501,
        error: null,
      },
      { data: [], count: 502, error: null },
    )
    await expect(loadAnalytics(period, new AbortController().signal)).rejects.toThrow(
      'mudaram durante',
    )
  })
  it('preserva a ambiguidade de resposta vazia sob RLS', async () => {
    fixture.responses = [
      { data: [], error: null },
      { data: [], error: null },
      { data: [], error: null },
      { data: [], error: null, count: 0 },
    ]
    expect((await loadAnalytics(period, new AbortController().signal)).visibility).toBe(
      'unverified',
    )
  })
  it('distingue erro de permissão de falha de conexão', async () => {
    fixture.responses[0] = { data: null, error: { code: '42501' } }
    await expect(loadAnalytics(period, new AbortController().signal)).rejects.toMatchObject({
      kind: 'access',
    })
    fixture.responses = [
      { data: null, error: { message: 'Failed to fetch' } },
      { data: [], error: null },
      { data: [], error: null },
    ]
    await expect(loadAnalytics(period, new AbortController().signal)).rejects.toMatchObject({
      kind: 'connection',
    })
  })
})
