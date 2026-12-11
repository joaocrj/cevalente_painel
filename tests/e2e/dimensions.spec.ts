import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { row } from '../fixtures'

test.use({ reducedMotion: 'reduce' })

test('origens, dispositivos e localização usam o período e preservam ausência', async ({
  page,
}, testInfo) => {
  const now = new Date(Date.now() - 1000).toISOString()
  const yesterday = new Date(Date.now() - 86400000).toISOString()
  const modern = {
    ...row('new-a', now),
    referrer_host: 'example.invalid',
    utm_source: 'busca-teste',
    utm_medium: 'cpc',
    utm_campaign: 'campanha-teste',
    utm_term: 'termo-teste',
    utm_content: 'peca-teste',
    device_type: 'mobile',
    device_source: 'client_hint',
    country: 'BR',
    region: 'Região de teste',
    city: 'Cidade de teste',
    geo_source: 'cloudflare',
  }
  const rows = [
    modern,
    {
      ...modern,
      pageview_id: 'new-b',
      device_type: 'desktop',
      country: 'PT',
      region: 'Outra região',
      city: 'Outra cidade',
      utm_content: 'outra-peca',
    },
    row('legacy', yesterday),
  ]
  const errors: string[] = [],
    requests: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.route('https://eldmecwhpuenhdjyebfy.supabase.co/**', async (route) => {
    const url = new URL(route.request().url())
    requests.push(`${route.request().method()} ${url.pathname}`)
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
    else if (url.pathname === '/rest/v1/cev_analytics_events') body = [{ ingested_at: now }]
    else if (url.pathname === '/rest/v1/cev_analytics_pageviews') {
      if (url.searchParams.get('select') === 'page_started_at')
        body = [{ page_started_at: yesterday }]
      else {
        expect(url.searchParams.get('select')).toContain('referrer_host,utm_source')
        expect(url.searchParams.get('select')).toContain(
          'device_type,device_source,country,region,city,geo_source',
        )
        const bounds = url.searchParams.getAll('page_started_at')
        const start = bounds.find((v) => v.startsWith('gte.'))?.slice(4) ?? ''
        const end = bounds.find((v) => v.startsWith('lt.'))?.slice(3) ?? ''
        const selected = rows.filter((r) => r.page_started_at >= start && r.page_started_at < end)
        body = selected
        headers['content-range'] = `0-${Math.max(0, selected.length - 1)}/${selected.length}`
      }
    } else throw new Error('Unexpected isolated request')
    await route.fulfill({ contentType: 'application/json', headers, body: JSON.stringify(body) })
  })
  await page.goto('/#overview')
  await page.getByLabel('E-mail', { exact: true }).fill('test@example.invalid')
  await page.getByLabel('Senha', { exact: true }).fill('isolated-test-password')
  await page.getByRole('button', { name: 'Entrar no painel', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Disponibilidade dos dados' })).toHaveCount(0)
  for (const title of [
    'Tipos de dispositivo',
    'Domínios de origem',
    'Campanhas UTM',
    'Países',
    'Regiões',
    'Cidades',
  ])
    await expect(page.getByRole('heading', { name: title, exact: true })).toHaveCount(1)
  await expect(page.getByText('2 de 3 com informação')).toHaveCount(6)
  for (const [first, second] of [
    ['Domínios de origem', 'Campanhas UTM'],
    ['Países', 'Regiões'],
  ]) {
    const a = await page.getByRole('region', { name: first, exact: true }).boundingBox()
    const b = await page.getByRole('region', { name: second, exact: true }).boundingBox()
    expect(a).not.toBeNull()
    expect(b).not.toBeNull()
    if (testInfo.project.name === 'desktop') {
      expect(Math.abs(a!.y - b!.y)).toBeLessThan(2)
      expect(b!.x).toBeGreaterThan(a!.x + a!.width)
    } else {
      expect(b!.y).toBeGreaterThan(a!.y)
      expect(b!.x).toBe(a!.x)
    }
  }
  const loadsBeforeNavigation = requests.filter((r) => r.includes('/rest/v1/')).length
  for (const [name, heading] of [
    ['Origens de tráfego', 'Domínios de origem'],
    ['Dispositivos', 'Tipos de dispositivo'],
    ['Localização', 'Países'],
  ]) {
    if (testInfo.project.name === 'mobile')
      await page.getByRole('button', { name: 'Abrir menu de navegação' }).click()
    await page.getByRole('navigation').getByRole('link', { name, exact: true }).click()
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible()
    const section = page.locator(
      name === 'Origens de tráfego'
        ? '#sources'
        : name === 'Dispositivos'
          ? '#devices'
          : '#location',
    )
    await expect(section).toBeFocused()
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeInViewport()
    await expect(page.locator('.kpi-card')).toHaveCount(4)
    await expect(page.getByRole('heading', { level: 1, name: 'Visão geral' })).toHaveCount(1)
    if (name === 'Origens de tráfego') {
      await expect(page.getByRole('cell', { name: 'example.invalid', exact: true })).toBeVisible()
      await expect(page.getByRole('cell', { name: 'campanha-teste', exact: true })).toHaveCount(2)
      await expect(page.getByRole('cell', { name: 'peca-teste', exact: true })).toHaveCount(1)
      if (testInfo.project.name === 'mobile') {
        await expect(
          page
            .getByRole('region', { name: 'Campanhas UTM', exact: true })
            .getByText('Deslize a tabela para ver todas as colunas.'),
        ).toBeVisible()
        const table = page.getByRole('region', { name: 'Tabela: Campanhas UTM', exact: true })
        expect(await table.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(
          true,
        )
        await table.evaluate((element) => {
          element.scrollLeft = element.scrollWidth
        })
        expect(await table.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0)
        await table.evaluate((element) => {
          element.scrollLeft = 0
        })
      }
    }
    if (name === 'Dispositivos') {
      await expect(page.getByRole('cell', { name: 'Celular', exact: true })).toBeVisible()
      await expect(page.getByRole('cell', { name: 'Computador', exact: true })).toBeVisible()
    }
    if (name === 'Localização')
      await expect(page.getByRole('cell', { name: 'Cidade de teste', exact: true })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze()
    expect(audit.violations.map((issue) => issue.id)).toEqual([])
    await page.screenshot({
      path: `artifacts/dimensions-${heading}-${testInfo.project.name}.png`,
      fullPage: true,
    })
  }
  expect(requests.filter((r) => r.includes('/rest/v1/')).length).toBe(loadsBeforeNavigation)
  if (testInfo.project.name === 'mobile')
    await page.getByRole('button', { name: 'Abrir menu de navegação' }).click()
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Configurações', exact: true })
    .click()
  await expect(page.getByRole('heading', { level: 1, name: 'Configurações' })).toBeVisible()
  await page.goBack()
  await expect(page.locator('#location')).toBeFocused()
  await expect(page.getByRole('heading', { name: 'Países', exact: true })).toBeInViewport()
  for (const [name, id] of [
    ['Conteúdos', 'contents'],
    ['Visão geral', 'overview'],
    ['Visão geral', 'overview'],
  ]) {
    if (testInfo.project.name === 'mobile')
      await page.getByRole('button', { name: 'Abrir menu de navegação' }).click()
    await page.getByRole('navigation').getByRole('link', { name, exact: true }).click()
    await expect(page.locator(`#${id}`)).toBeFocused()
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
  await page.getByLabel('Período de análise').selectOption('yesterday')
  await expect(page.getByRole('rowheader', { name: 'Sem informação', exact: true })).toHaveCount(6)
  await expect(page.getByRole('cell', { name: 'Cidade de teste', exact: true })).toHaveCount(0)
  expect(errors).toEqual([])
  expect(requests.filter((r) => r.includes('/rest/v1/')).every((r) => r.startsWith('GET '))).toBe(
    true,
  )
})
