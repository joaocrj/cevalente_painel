import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types/analytics'

const expectedUrl = 'https://eldmecwhpuenhdjyebfy.supabase.co'
const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
// Somente chave publicável moderna: chaves JWT/secretas não são aceitas.
export const configured = url === expectedUrl && !!key?.startsWith('sb_publishable_')

export async function readOnlyFetch(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  const requestUrl = new URL(input instanceof Request ? input.url : String(input))
  const method = (init?.method ?? (input instanceof Request ? input.method : 'GET')).toUpperCase()
  if (requestUrl.origin !== expectedUrl) throw new Error('Destino de consulta não autorizado.')
  if (requestUrl.pathname.startsWith('/rest/v1/')) {
    const allowed = ['/rest/v1/cev_analytics_pageviews', '/rest/v1/cev_analytics_events']
    if (!['GET', 'HEAD'].includes(method) || !allowed.includes(requestUrl.pathname))
      throw new Error('O painel permite apenas leitura dos dados analíticos autorizados.')
  } else if (!requestUrl.pathname.startsWith('/auth/v1/'))
    throw new Error('Recurso não autorizado pelo painel.')
  return fetch(input, init)
}

export const supabase = configured
  ? createClient<Database>(url!, key!, {
      global: { fetch: readOnlyFetch },
      auth: { persistSession: false, autoRefreshToken: true, detectSessionInUrl: false },
    })
  : null
