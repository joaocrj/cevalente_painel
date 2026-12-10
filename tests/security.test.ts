import { describe, expect, it, vi } from 'vitest'
import { readOnlyFetch } from '../src/lib/supabase'

describe('limites do cliente de consulta', () => {
  it.each(['POST', 'PATCH', 'DELETE', 'PUT'])('bloqueia %s em tabelas', async (method) => {
    await expect(
      readOnlyFetch('https://eldmecwhpuenhdjyebfy.supabase.co/rest/v1/cev_analytics_pageviews', {
        method,
      }),
    ).rejects.toThrow('apenas leitura')
  })
  it('bloqueia RPC de ingestão, IPs e destinos externos', async () => {
    await expect(
      readOnlyFetch(
        'https://eldmecwhpuenhdjyebfy.supabase.co/rest/v1/rpc/cev_analytics_ingest_event',
      ),
    ).rejects.toThrow()
    await expect(
      readOnlyFetch('https://eldmecwhpuenhdjyebfy.supabase.co/rest/v1/cev_analytics_event_ips'),
    ).rejects.toThrow()
    await expect(readOnlyFetch('https://example.com/')).rejects.toThrow('Destino')
  })
  it('permite GET de leitura sem modificar a requisição', async () => {
    const mock = vi.fn().mockResolvedValue(new Response('[]'))
    vi.stubGlobal('fetch', mock)
    const url = 'https://eldmecwhpuenhdjyebfy.supabase.co/rest/v1/cev_analytics_pageviews'
    await readOnlyFetch(url, { method: 'GET' })
    expect(mock).toHaveBeenCalledWith(url, { method: 'GET' })
    vi.unstubAllGlobals()
  })
})
