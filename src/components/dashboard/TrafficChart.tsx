import { lazy, Suspense, useState } from 'react'
import { BarChart3, ChartNoAxesCombined, LockKeyhole, Table2 } from 'lucide-react'
import type { Analytics } from '../../types/analytics'
import { formatDay, formatNumber } from '../../utils/dates'
import { EmptyState } from '../ui/EmptyState'
import { Info } from '../ui/Info'

const ChartCanvas = lazy(() => import('./ChartCanvas'))

export function TrafficChart({
  data,
  loading,
  authenticated,
}: {
  data: Analytics | null
  loading: boolean
  authenticated: boolean
}) {
  const [series, setSeries] = useState({ views: true, visitors: true })
  const [table, setTable] = useState(false)
  return (
    <section className="panel traffic-panel" aria-labelledby="traffic-title">
      <div className="panel-heading">
        <div>
          <h2 id="traffic-title">
            Evolução do tráfego{' '}
            <Info text="Visualizações confirmadas e visitantes distintos por dia, no fuso de São Paulo. Dias sem registros não são preenchidos artificialmente." />
          </h2>
          <p>Acompanhe os acessos ao longo do período</p>
        </div>
        <div className="chart-switch" aria-label="Visualização do histórico">
          <button
            type="button"
            className={!table ? 'selected' : ''}
            aria-pressed={!table}
            aria-label="Exibir gráfico de barras"
            onClick={() => setTable(false)}
          >
            <BarChart3 size={17} />
          </button>
          <button
            type="button"
            className={table ? 'selected' : ''}
            aria-pressed={table}
            aria-label="Exibir tabela acessível"
            onClick={() => setTable(true)}
          >
            <Table2 size={17} />
          </button>
        </div>
      </div>
      {authenticated && data && data.daily.length > 0 && (
        <div className="chart-toolbar">
          <div className="series-toggles">
            {(['views', 'visitors'] as const).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={series[key]}
                onClick={() => setSeries((previous) => ({ ...previous, [key]: !previous[key] }))}
              >
                <span className={`series-dot ${key} ${!series[key] ? 'muted' : ''}`} />
                {key === 'views' ? 'Visualizações' : 'Visitantes únicos'}
              </button>
            ))}
          </div>
          <span>Por dia</span>
        </div>
      )}
      <div className="chart-body">
        {!authenticated ? (
          <EmptyState
            icon={LockKeyhole}
            title="Acesso autenticado necessário"
            description="Entre no painel para consultar as estatísticas do site."
          />
        ) : loading && !data ? (
          <div className="chart-loading" role="status">
            <div className="skeleton" />
            <span>Consultando dados do Supabase…</span>
          </div>
        ) : data?.daily.length ? (
          table ? (
            <div className="table-scroll">
              <table>
                <caption>Histórico diário · America/Sao_Paulo</caption>
                <thead>
                  <tr>
                    <th scope="col">Dia</th>
                    <th scope="col">Visualizações</th>
                    <th scope="col">Visitantes únicos</th>
                  </tr>
                </thead>
                <tbody>
                  {data.daily.map((day) => (
                    <tr key={day.date}>
                      <th scope="row">{formatDay(day.date)}</th>
                      <td>{formatNumber(day.views)}</td>
                      <td>{formatNumber(day.visitors)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Suspense fallback={<div className="skeleton chart-skeleton" />}>
              <ChartCanvas data={data.daily} series={series} />
            </Suspense>
          )
        ) : (
          <EmptyState
            icon={ChartNoAxesCombined}
            title={
              data?.visibility === 'verified'
                ? 'Nenhum acesso neste período'
                : 'Nenhum dado disponível para consulta'
            }
            description={
              data?.visibility === 'verified'
                ? 'Selecione outro período para explorar o histórico disponível.'
                : 'Confira a autorização da sua conta. Uma consulta sem linhas pode indicar restrição de acesso.'
            }
          />
        )}
      </div>
      <div className="panel-footnote">
        <span className="small-dot" />
        {authenticated && data
          ? 'Histórico com registros disponíveis · Horário de Brasília'
          : 'As estatísticas serão exibidas após a autenticação'}
        <span className="footnote-right">America/Sao_Paulo</span>
      </div>
    </section>
  )
}
