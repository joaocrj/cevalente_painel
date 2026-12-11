import type { DimensionBreakdown } from '../../types/analytics'
import { formatNumber } from '../../utils/dates'

export function DimensionTable({
  title,
  columns,
  breakdown,
  status,
}: {
  title: string
  columns: string[]
  breakdown?: DimensionBreakdown
  status?: string
}) {
  const total = breakdown ? breakdown.known + breakdown.missing : 0
  return (
    <section className="panel dimension-panel" aria-label={title}>
      <div className="panel-heading">
        <div>
          <h2>{title}</h2>
          <p>Visualizações confirmadas no período selecionado</p>
        </div>
      </div>
      {!breakdown ? (
        <p className="dimension-empty" role="status">
          {status}
        </p>
      ) : total > 0 ? (
        <>
          <div className="dimension-coverage">
            <span>
              {formatNumber(breakdown.known)} de {formatNumber(total)} com informação
            </span>
            <span>{formatNumber(breakdown.missing)} sem informação</span>
          </div>
          {columns.length > 1 && (
            <p className="dimension-scroll-hint">Deslize a tabela para ver todas as colunas.</p>
          )}
          <div
            className="table-scroll dimension-table-scroll"
            tabIndex={0}
            role="region"
            aria-label={`Tabela: ${title}`}
          >
            <table>
              <caption className="sr-only">
                {title}. Participação sobre todas as visualizações do período, incluindo as sem
                informação.
              </caption>
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th scope="col" key={column}>
                      {column}
                    </th>
                  ))}
                  <th scope="col">Visualizações</th>
                  <th scope="col">Participação</th>
                </tr>
              </thead>
              <tbody>
                {breakdown.rows.map((row) => (
                  <tr key={row.key}>
                    {row.values.map((entry, index) => (
                      <td key={index}>{entry}</td>
                    ))}
                    <td>{formatNumber(row.views)}</td>
                    <td>{formatNumber(row.share, 1)}%</td>
                  </tr>
                ))}
                {breakdown.missing > 0 && (
                  <tr className="dimension-missing">
                    <th scope="row" colSpan={columns.length}>
                      Sem informação
                    </th>
                    <td>{formatNumber(breakdown.missing)}</td>
                    <td>{formatNumber((breakdown.missing / total) * 100, 1)}%</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="panel-footnote">
            A participação usa todas as visualizações do período, incluindo as sem informação.
          </p>
        </>
      ) : (
        <p className="dimension-empty">Não há visualizações confirmadas neste período.</p>
      )}
    </section>
  )
}
