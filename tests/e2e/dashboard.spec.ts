import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('navegação, filtros, segurança e responsividade sem dados artificiais', async ({
  page,
}, testInfo) => {
  const errors: string[] = []
  const tableRequests: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('request', (request) => {
    if (request.url().includes('/rest/v1/')) tableRequests.push(request.url())
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Visão geral' })).toBeVisible()
  await expect(page.getByLabel('Indicador indisponível')).toHaveCount(4)
  await expect(page.getByRole('button', { name: 'Atualizar', exact: true })).toBeDisabled()
  await page.screenshot({ path: `artifacts/${testInfo.project.name}.png`, fullPage: true })
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    .toBe(true)

  await page.getByRole('combobox', { name: 'Período de análise' }).selectOption('30d')
  await expect(page.getByRole('combobox')).toHaveValue('30d')
  await page.getByRole('combobox').selectOption('custom')
  await expect(page.getByLabel('De', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Cancelar', exact: true }).click()
  await page.getByRole('button', { name: 'Ir ao período anterior equivalente' }).click()
  await page.getByRole('button', { name: 'Editar período personalizado' }).click()
  const customStart = await page.getByLabel('De', { exact: true }).inputValue()
  expect(customStart).not.toBe('')
  await page.getByRole('button', { name: 'Aplicar período', exact: true }).click()
  await page.getByRole('button', { name: 'Editar período personalizado' }).click()
  await expect(page.getByLabel('De', { exact: true })).toHaveValue(customStart)
  await page.getByRole('button', { name: 'Cancelar', exact: true }).click()
  await page.getByRole('button', { name: 'Sobre os dados' }).click()
  await expect(
    page.getByRole('heading', { name: 'Como os indicadores são calculados' }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Referenciadores', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Origens ainda não disponíveis' })).toBeVisible()

  await page.getByRole('button', { name: 'Acessar o painel', exact: true }).click()
  await expect(page.getByLabel('E-mail', { exact: true })).toBeFocused()
  await expect(page.getByLabel('Senha', { exact: true })).toHaveAttribute('type', 'password')
  await expect(page.getByRole('button', { name: 'Entrar com segurança' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Entrar com segurança' })).toHaveAttribute(
    'type',
    'submit',
  )
  await page.getByRole('button', { name: 'Voltar', exact: true }).click()

  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Abrir menu de navegação' }).click()
    await expect(page.getByRole('button', { name: 'Fechar menu', exact: true })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', { name: 'Abrir menu de navegação' })).toBeFocused()
    await page.getByRole('button', { name: 'Abrir menu de navegação' }).click()
  }
  await page.getByRole('link', { name: 'Configurações', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Configurações' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Supabase configurado' })).toBeVisible()
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    .toBe(true)
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1, name: 'Visão geral' })).toBeVisible()
  expect(tableRequests).toEqual([])
  expect(errors).toEqual([])
})

test('acessibilidade da visão geral', async ({ page }) => {
  await page.goto('/')
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(
    audit.violations.map((issue) => ({
      id: issue.id,
      nodes: issue.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })),
    })),
  ).toEqual([])
})
