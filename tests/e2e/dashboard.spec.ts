import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('login visível na primeira tela e em todas as rotas, sem consultas antes de entrar', async ({
  page,
}, testInfo) => {
  const errors: string[] = []
  const tableRequests: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('request', (request) => {
    if (request.url().includes('/rest/v1/')) tableRequests.push(request.url())
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Entrar no painel' })).toBeVisible()
  await expect(page.getByLabel('E-mail', { exact: true })).toBeVisible()
  await expect(page.getByLabel('Senha', { exact: true })).toHaveAttribute('type', 'password')
  const submit = page.getByRole('button', { name: 'Entrar no painel', exact: true })
  await expect(submit).toBeVisible()
  expect(
    await submit.evaluate((element) => {
      const rect = element.getBoundingClientRect()
      return rect.top >= 0 && rect.bottom <= innerHeight
    }),
  ).toBe(true)
  await expect(page.locator('.kpi-card')).toHaveCount(0)
  await page.screenshot({ path: `artifacts/login-${testInfo.project.name}.png`, fullPage: true })
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    .toBe(true)
  await page.getByRole('button', { name: 'Entrar', exact: true }).click()
  await expect(page.getByLabel('E-mail', { exact: true })).toBeFocused()
  for (const route of ['contents', 'sources', 'settings']) {
    await page.goto(`/#${route}`)
    await expect(page.getByLabel('E-mail', { exact: true })).toBeVisible()
    await expect(submit).toBeVisible()
  }
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Abrir menu de navegação' }).click()
    await expect(page.getByRole('button', { name: 'Fechar menu', exact: true })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', { name: 'Abrir menu de navegação' })).toBeFocused()
  }
  expect(tableRequests).toEqual([])
  expect(errors).toEqual([])
})

test('login informa falha de autenticação sem expor dados', async ({ page }) => {
  // Erro isolado no teste; nenhuma fixture de métricas alimenta o painel.
  await page.route('**/auth/v1/token?grant_type=password', (route) =>
    route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({ error_code: 'invalid_credentials', msg: 'Invalid login credentials' }),
    }),
  )
  await page.goto('/')
  await page.getByLabel('E-mail', { exact: true }).fill('test@example.invalid')
  await page.getByLabel('Senha', { exact: true }).fill('invalid-test-password')
  await page.getByRole('button', { name: 'Entrar no painel', exact: true }).click()
  await expect(page.getByRole('alert')).toHaveText(
    'E-mail ou senha incorretos. Confira seus dados e tente novamente.',
  )
  await expect(page.locator('.kpi-card')).toHaveCount(0)
})

test('acessibilidade da tela de login', async ({ page }) => {
  await page.goto('/')
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(
    audit.violations.map((issue) => ({
      id: issue.id,
      targets: issue.nodes.map((node) => node.target),
    })),
  ).toEqual([])
})
