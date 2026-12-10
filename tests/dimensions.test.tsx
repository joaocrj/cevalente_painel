import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { aggregate } from '../src/utils/analytics'
import { getPeriod } from '../src/utils/dates'
import { AudienceDetails } from '../src/components/dashboard/AudienceDetails'
import { DataAvailability } from '../src/components/dashboard/DataAvailability'
import { row } from './fixtures'

afterEach(cleanup)
const period = getPeriod('7d', new Date('2026-12-10T15:00:00Z'))
const metadata = {
  firstAvailable: '2026-12-01T12:00:00Z',
  lastAvailable: '2026-12-10T12:00:00Z',
  sourceUpdatedAt: null,
  queriedAt: '2026-12-10T15:00:00Z',
  visibility: 'verified' as const,
}
const modern = {
  ...row('1', '2026-12-10T12:00:00Z'),
  referrer_host: 'example.invalid',
  utm_source: 'busca-teste',
  utm_medium: 'cpc',
  utm_campaign: 'campanha-teste',
  utm_term: 'termo',
  utm_content: 'conteudo',
  device_type: 'mobile',
  device_source: 'client_hint',
  country: 'BR',
  region: 'Região A',
  city: 'Cidade compartilhada',
  geo_source: 'cloudflare',
}

describe('dimensões registradas, sem estimativas', () => {
  it('usa apenas visualizações confirmadas do recorte e inclui os antigos na base percentual', () => {
    const data = aggregate(
      [
        modern,
        row('old', '2026-12-09T12:00:00Z'),
        { ...modern, pageview_id: 'outside', page_started_at: period.previous.start },
        { ...modern, pageview_id: 'unconfirmed', pageview_received: false },
      ],
      period,
      metadata,
    )
    expect(data.dimensions.trafficKnown).toBe(1)
    expect(data.dimensions.devices).toMatchObject({
      known: 1,
      missing: 1,
      rows: [{ views: 1, share: 50 }],
    })
    expect(data.dimensions.cities.rows[0].values).toEqual([
      'Cidade compartilhada',
      'Região A',
      'BR',
    ])
    expect(data.totals.views).toBe(2)
  })
  it('agrupa campanhas por todos os cinco campos e separa cidades homônimas', () => {
    const data = aggregate(
      [modern, { ...modern, pageview_id: '2', region: 'Região B', utm_content: 'outra-peca' }],
      period,
      metadata,
    )
    expect(data.dimensions.campaigns.rows).toHaveLength(2)
    expect(data.dimensions.cities.rows).toHaveLength(2)
    expect(data.dimensions.countries.rows[0].views).toBe(2)
  })
  it('não transforma ausência em tráfego direto, computador ou cidade inventada', () => {
    const data = aggregate([row('old', '2026-12-09T12:00:00Z')], period, metadata)
    expect(data.dimensions.trafficKnown).toBe(0)
    expect(data.dimensions.devices.rows).toEqual([])
    expect(data.dimensions.cities.rows).toEqual([])
    render(<AudienceDetails data={data} loading={false} page="devices" />)
    expect(screen.getByRole('rowheader', { name: 'Sem informação' })).toBeInTheDocument()
    expect(screen.queryByText('Computador')).not.toBeInTheDocument()
  })
  it('distingue cobertura parcial de cidade de país presente', () => {
    const data = aggregate([{ ...modern, city: null, region: null }], period, metadata)
    expect(data.dimensions.locationKnown).toBe(1)
    expect(data.dimensions.countries.known).toBe(1)
    expect(data.dimensions.cities.missing).toBe(1)
    expect(data.dimensions.regions.missing).toBe(1)
  })
  it('atualiza a disponibilidade com contagem e links reais de navegação', () => {
    const data = aggregate([modern, row('old', '2026-12-09T12:00:00Z')], period, metadata)
    render(<DataAvailability data={data} />)
    expect(screen.getAllByText('Parcial')).toHaveLength(3)
    expect(screen.getAllByText('1 de 2 visualizações com informação')).toHaveLength(3)
    expect(screen.getByRole('link', { name: 'Localização' })).toHaveAttribute('href', '#location')
  })
  it('não revela contagens sem acesso comprovado, mesmo com objeto de dados', () => {
    const data = aggregate([modern], period, { ...metadata, visibility: 'unverified' })
    render(<AudienceDetails data={data} loading={false} page="sources" />)
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    expect(screen.queryByText('example.invalid')).not.toBeInTheDocument()
  })
  it('período vazio mostra ausência de visualizações sem classificar tráfego', () => {
    render(
      <AudienceDetails data={aggregate([], period, metadata)} loading={false} page="sources" />,
    )
    expect(screen.getAllByText('Não há visualizações confirmadas neste período.')).toHaveLength(2)
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })
})
