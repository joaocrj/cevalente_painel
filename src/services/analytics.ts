import { supabase } from '../lib/supabase'
import { aggregate } from '../utils/analytics'
import type { Analytics, Pageview, Period } from '../types/analytics'

export class AnalyticsError extends Error {
  constructor(
    public kind: 'connection' | 'query' | 'access' | 'limit',
    message: string,
  ) {
    super(message)
  }
}

export function queryError(error: { code?: string; message?: string }): AnalyticsError {
  if (['42501', 'PGRST301', 'PGRST302', 'PGRST303'].includes(error.code ?? ''))
    return new AnalyticsError(
      'access',
      'Sua sessão não tem acesso a esta consulta. Verifique a autorização com o administrador.',
    )
  if (/fetch|network|timeout|abort|failed to|conex/i.test(error.message ?? ''))
    return new AnalyticsError(
      'connection',
      'Não foi possível conectar ao Supabase. Verifique sua conexão e tente novamente.',
    )
  return new AnalyticsError(
    'query',
    'Não foi possível concluir a consulta. Tente novamente; se persistir, contate o administrador.',
  )
}

export async function loadAnalytics(period: Period, signal: AbortSignal): Promise<Analytics> {
  if (!supabase)
    throw new AnalyticsError('connection', 'Configure a conexão com o Supabase antes de consultar.')
  const client = supabase
  const queriedAt = new Date().toISOString()
  const upper = period.end < queriedAt ? period.end : queriedAt
  const fields =
    'pageview_id,visitor_id,session_id,path,page_started_at,pageview_received,referrer_host,utm_source,utm_medium,utm_campaign,utm_term,utm_content,device_type,device_source,country,region,city,geo_source' as const
  const [first, last, update] = await Promise.all([
    client
      .from('cev_analytics_pageviews')
      .select('page_started_at')
      .eq('pageview_received', true)
      .order('page_started_at')
      .limit(1)
      .abortSignal(signal),
    client
      .from('cev_analytics_pageviews')
      .select('page_started_at')
      .eq('pageview_received', true)
      .order('page_started_at', { ascending: false })
      .limit(1)
      .abortSignal(signal),
    client
      .from('cev_analytics_events')
      .select('ingested_at')
      .order('ingested_at', { ascending: false })
      .limit(1)
      .abortSignal(signal),
  ])
  if (first.error) throw queryError(first.error)
  if (last.error) throw queryError(last.error)
  // Horário da fonte é opcional: ausência/erro jamais é substituído por horário da consulta.
  const metadata = {
    firstAvailable: first.data[0]?.page_started_at ?? null,
    lastAvailable: last.data[0]?.page_started_at ?? null,
    sourceUpdatedAt: update.error ? null : (update.data[0]?.ingested_at ?? null),
    queriedAt,
    visibility: first.data.length ? ('verified' as const) : ('unverified' as const),
  }
  const rows: Pageview[] = []
  const pageSize = 500
  const maxRows = 100000
  let expectedCount: number | null = null
  for (let offset = 0; ; offset += pageSize) {
    const { data, error, count } = await client
      .from('cev_analytics_pageviews')
      .select(fields, { count: 'exact' })
      .eq('pageview_received', true)
      .gte('page_started_at', period.previous.start)
      .lt('page_started_at', upper)
      .order('page_started_at')
      .order('pageview_id')
      .range(offset, offset + pageSize - 1)
      .abortSignal(signal)
    if (error) throw queryError(error)
    if (count === null)
      throw new AnalyticsError(
        'query',
        'O Supabase não confirmou a contagem completa. Atualize a consulta.',
      )
    if (expectedCount !== null && count !== expectedCount)
      throw new AnalyticsError(
        'query',
        'Os registros mudaram durante a consulta. Atualize para consultar novamente.',
      )
    expectedCount = count
    if (count > maxRows)
      throw new AnalyticsError(
        'limit',
        'O período excede o limite seguro de leitura. Selecione um intervalo menor.',
      )
    rows.push(...data)
    if (rows.length === count) break
    if (data.length < pageSize || rows.length > count)
      throw new AnalyticsError(
        'query',
        'A consulta retornou dados incompletos. Nenhum total parcial será exibido.',
      )
  }
  if (new Set(rows.map((row) => row.pageview_id)).size !== rows.length)
    throw new AnalyticsError(
      'query',
      'Foram identificadas páginas duplicadas na consulta. Atualize os dados.',
    )
  return aggregate(rows, period, { ...metadata, queriedAt: new Date().toISOString() })
}
