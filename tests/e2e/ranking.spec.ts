import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { row } from '../fixtures'

test('Conteúdos mostra todos os caminhos, inclusive após a quinta posição', async ({
  page,
}, testInfo) => {
  // Respostas sintéticas interceptadas somente neste teste, sem acesso à fonte real.
  const paths = [
    '/fixture-a/',
    '/fixture-b/',
    '/fixture-c/',
    '/fixture-d/',
    '/fixture-e/',
    '/gloria-delart/',
    '/oria-stay/',
  ]
  const now = new Date().toISOString()
  const rows = paths.map((path, index) => row(String(index), now, 'visitor-a', 'session-a', path))
  const errors: string[] = []
  const requests: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.route('https://eldmecwhpuenhdjyebfy.supabase.co/**', async (route) => {
    const url = new URL(route.request().url())
    requests.push(`${route.request().method()} ${url.pathname}`)
    let body: unknown
    const headers: Record<string, string> = {
      'access-control-expose-headers': 'content-range',
    }
    if (url.pathname === '/auth/v1/token') {
      body = {
        access_token: 'isolated-test-session',
        refresh_token: 'isolated-test-refresh',
        token_type: 'bearer',
        expires_in: 3600,
        user: { id: 'isolated-test-user', aud: 'authenticated', email: 'test@example.invalid' },
      }
    } else if (url.pathname === '/rest/v1/cev_analytics_events') {
      body = [{ ingested_at: now }]
    } else if (url.pathname === '/rest/v1/cev_analytics_pageviews') {
      if (url.searchParams.get('select') === 'page_started_at') {
        body = [{ page_started_at: now }]
      } else {
        body = rows
        headers['content-range'] = `0-${rows.length - 1}/${rows.length}`
      }
    } else {
      throw new Error(`Requisição inesperada no teste isolado: ${url.pathname}`)
    }
    await route.fulfill({ contentType: 'application/json', headers, body: JSON.stringify(body) })
  })
  await page.goto('/#contents')
  await page.getByLabel('E-mail', { exact: true }).fill('test@example.invalid')
  await page.getByLabel('Senha', { exact: true }).fill('isolated-test-password')
  await page.getByRole('button', { name: 'Entrar no painel', exact: true }).click()
  await expect(page.getByRole('heading', { name: /Todas as páginas/ })).toBeVisible()
  for (const path of paths) await expect(page.getByText(path, { exact: true })).toBeVisible()
  await expect(page.locator('.ranking-row')).toHaveCount(paths.length)
  await expect(page.getByRole('button', { name: 'Ver todas as páginas' })).toHaveCount(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(audit.violations.map((issue) => issue.id)).toEqual([])
  await page.screenshot({
    path: `artifacts/ranking-isolated-${testInfo.project.name}.png`,
    fullPage: true,
  })
  expect(errors).toEqual([])
  expect(
    requests
      .filter((request) => request.includes('/rest/v1/'))
      .every((request) => request.startsWith('GET ')),
  ).toBe(true)
})
