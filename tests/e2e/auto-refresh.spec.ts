import { test, expect } from '@playwright/test'
import { row } from '../fixtures'

test('nova leitura automática atualiza indicadores e dimensões sem clique manual', async ({
  page,
}, testInfo) => {
  const now = '2026-12-10T20:00:00Z'
  await page.clock.install({ time: new Date(now) })
  const rows = [{ ...row('initial', '2026-12-10T19:00:00Z'), device_type: 'desktop' }]
  let loads = 0
  const methods: string[] = []
  await page.route('https://eldmecwhpuenhdjyebfy.supabase.co/**', async (route) => {
    const url = new URL(route.request().url())
    let body: unknown
    const headers: Record<string, string> = { 'access-control-expose-headers': 'content-range' }
    if (url.pathname === '/auth/v1/token')
      body = {
        access_token: 'isolated-test-session',
        refresh_token: 'isolated-test-refresh',
        token_type: 'bearer',
        expires_in: 3600,
        user: { id: 'isolated-test-user', aud: 'authenticated', email: 'test@example.invalid' },
      }
    else if (url.pathname === '/auth/v1/logout') body = {}
    else if (url.pathname === '/rest/v1/cev_analytics_events') body = [{ ingested_at: now }]
    else if (url.pathname === '/rest/v1/cev_analytics_pageviews') {
      if (url.searchParams.get('select') === 'page_started_at')
        body = [{ page_started_at: '2026-12-10T19:00:00Z' }]
      else {
        loads++
        const bounds = url.searchParams.getAll('page_started_at')
        const start = bounds.find((v) => v.startsWith('gte.'))?.slice(4) ?? ''
        const end = bounds.find((v) => v.startsWith('lt.'))?.slice(3) ?? ''
        body = rows.filter((r) => r.page_started_at >= start && r.page_started_at < end)
        headers['content-range'] = `0-${rows.length - 1}/${rows.length}`
      }
    } else throw new Error('Unexpected isolated request')
    if (url.pathname.startsWith('/rest/v1/')) methods.push(route.request().method())
    await route.fulfill({ contentType: 'application/json', headers, body: JSON.stringify(body) })
  })
  await page.goto('/#overview')
  await page.getByLabel('E-mail', { exact: true }).fill('test@example.invalid')
  await page.getByLabel('Senha', { exact: true }).fill('isolated-test-password')
  await page.getByRole('button', { name: 'Entrar no painel', exact: true }).click()
  await expect(page.locator('.kpi-card').first()).toContainText('1')
  await expect(page.getByRole('button', { name: 'Atualizar', exact: true })).toBeEnabled()
  expect(loads).toBe(1)
  rows.push({
    ...row('arrived-later', '2026-12-10T20:00:10Z', 'visitor-b', 'session-b'),
    device_type: 'mobile',
  })
  await page.clock.fastForward(60_000)
  await expect(page.locator('.kpi-card').first()).toContainText('2')
  await expect(page.getByRole('button', { name: 'Atualizar', exact: true })).toBeEnabled()
  expect(loads).toBe(2)
  if (testInfo.project.name === 'mobile')
    await page.getByRole('button', { name: 'Abrir menu de navegação', exact: true }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Dispositivos', exact: true }).click()
  await expect(page.getByRole('cell', { name: 'Computador', exact: true })).toBeVisible()
  await expect(page.getByRole('cell', { name: 'Celular', exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Sair do painel', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Entrar no painel', exact: true })).toBeVisible()
  await page.clock.fastForward(120_000)
  expect(loads).toBe(2)
  expect(methods.every((method) => method === 'GET')).toBe(true)
})
