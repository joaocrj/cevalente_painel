import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { KpiCards } from '../src/components/dashboard/KpiCards'
import { aggregate } from '../src/utils/analytics'
import { getPeriod } from '../src/utils/dates'

afterEach(cleanup)
describe('zero e indisponibilidade', () => {
  const period = getPeriod('7d', new Date('2026-12-10T12:00:00Z'))
  const metadata = {
    firstAvailable: '2026-12-01T12:00:00Z',
    lastAvailable: '2026-12-02T12:00:00Z',
    sourceUpdatedAt: null,
    queriedAt: '2026-12-10T12:00:00Z',
    visibility: 'verified' as const,
  }
  it('exibe traços, sem zeros, antes do login', () => {
    render(<KpiCards data={null} loading={false} authenticated={false} />)
    expect(screen.getAllByLabelText('Indicador indisponível')).toHaveLength(4)
    expect(screen.queryByText('0')).not.toBeInTheDocument()
  })
  it('não expõe totais quando RLS não comprova acesso', () => {
    render(
      <KpiCards
        data={aggregate([], period, {
          ...metadata,
          visibility: 'unverified',
          firstAvailable: null,
        })}
        loading={false}
        authenticated
      />,
    )
    expect(screen.getAllByLabelText('Indicador indisponível')).toHaveLength(4)
  })
  it('exibe zero real em período vazio com acesso comprovado, e razão indefinida', () => {
    render(<KpiCards data={aggregate([], period, metadata)} loading={false} authenticated />)
    expect(screen.getAllByText('0')).toHaveLength(3)
    expect(screen.getAllByLabelText('Indicador indisponível')).toHaveLength(1)
  })
})
