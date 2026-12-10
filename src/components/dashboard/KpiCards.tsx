import {
  ArrowDownRight,
  ArrowUpRight,
  Eye,
  Files,
  Info as InfoIcon,
  Minus,
  MousePointer2,
  UsersRound,
} from 'lucide-react'
import type { Analytics } from '../../types/analytics'
import { percentageChange } from '../../utils/analytics'
import { formatNumber } from '../../utils/dates'
import { Info } from '../ui/Info'

const metrics = [
  {
    key: 'views',
    label: 'Visualizações',
    icon: Eye,
    detail: 'Páginas iniciadas no período com recebimento de pageview confirmado no Supabase.',
    footnote: 'Acessos às páginas do site',
  },
  {
    key: 'visitors',
    label: 'Visitantes únicos',
    icon: UsersRound,
    detail:
      'Identificadores distintos de visitantes nas visualizações do período. Não representa pessoas identificadas.',
    footnote: 'Visitantes distintos no período',
  },
  {
    key: 'sessions',
    label: 'Sessões',
    icon: MousePointer2,
    detail:
      'Sessões distintas com pelo menos uma visualização iniciada no período. Não é a contagem de sessões iniciadas no período.',
    footnote: 'Sessões com páginas no período',
  },
  {
    key: 'perVisitor',
    label: 'Páginas por visitante',
    icon: Files,
    detail:
      'Visualizações divididas pelos visitantes distintos do período. Sem visitantes, a razão é indefinida.',
    footnote: 'Média de visualizações por visitante',
  },
] as const

export function KpiCards({
  data,
  loading,
  authenticated,
}: {
  data: Analytics | null
  loading: boolean
  authenticated: boolean
}) {
  const readable = data?.visibility === 'verified'
  return (
    <div className="kpi-grid" aria-label="Indicadores do período">
      {metrics.map(({ key, label, icon: Icon, detail, footnote }) => {
        const value = readable ? data.totals[key] : null
        const previous = readable ? data.previous[key] : null
        const change =
          value !== null && previous !== null
            ? percentageChange(value, previous, !!data?.comparisonValid)
            : null
        return (
          <article className="kpi-card" key={key}>
            <div className="kpi-top">
              <span>
                {label} <Info text={detail} />
              </span>
              <span className={`metric-icon ${key}`}>
                <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
              </span>
            </div>
            {loading && !data ? (
              <div
                className="skeleton kpi-skeleton"
                role="status"
                aria-label="Carregando indicador"
              />
            ) : (
              <div className="kpi-value">
                {value === null ? (
                  <span role="img" aria-label="Indicador indisponível">
                    —
                  </span>
                ) : (
                  formatNumber(value, key === 'perVisitor' ? 2 : 0)
                )}
                {change !== null && (
                  <span
                    className={`change ${change > 0 ? 'positive' : change < 0 ? 'negative' : 'neutral'}`}
                  >
                    {change > 0 ? (
                      <ArrowUpRight size={13} />
                    ) : change < 0 ? (
                      <ArrowDownRight size={13} />
                    ) : (
                      <Minus size={13} />
                    )}
                    {formatNumber(Math.abs(change), 1)}%
                  </span>
                )}
              </div>
            )}
            <p>
              {value === null ? (
                <>
                  <InfoIcon size={12} aria-hidden="true" />
                  {!authenticated
                    ? 'Acesso autenticado necessário'
                    : readable
                      ? 'Sem base para calcular'
                      : 'Sem dados visíveis'}
                </>
              ) : change === null ? (
                footnote
              ) : (
                'em relação ao período anterior'
              )}
            </p>
          </article>
        )
      })}
    </div>
  )
}
