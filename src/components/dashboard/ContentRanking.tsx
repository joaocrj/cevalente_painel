import { useState } from 'react'
import { ArrowDown, ArrowUpRight, FileText, Link2 } from 'lucide-react'
import type { Analytics } from '../../types/analytics'
import { formatNumber } from '../../utils/dates'
import { EmptyState } from '../ui/EmptyState'
import { Info } from '../ui/Info'

export function ContentRanking({
  data,
  authenticated,
  showAll = false,
}: {
  data: Analytics | null
  authenticated: boolean
  showAll?: boolean
}) {
  const [tab, setTab] = useState<'pages' | 'sources'>('pages')
  const [expanded, setExpanded] = useState(false)
  const ranking = data?.ranking ?? []
  return (
    <section id="conteudos" className="panel ranking-panel" aria-labelledby="ranking-title">
      <div className="panel-heading">
        <div>
          <h2 id="ranking-title">
            {showAll ? 'Todas as páginas' : 'Conteúdos em destaque'}{' '}
            <Info text="Ranking de caminhos registrados no Supabase, ordenado por visualizações confirmadas. Títulos editoriais não estão disponíveis." />
          </h2>
          <p>
            {showAll
              ? 'Páginas com acessos registrados no período selecionado'
              : 'O que está atraindo a atenção do seu público'}
          </p>
        </div>
        <FileText className="heading-icon" size={19} aria-hidden="true" />
      </div>
      <div className="ranking-tabs">
        <button
          type="button"
          aria-pressed={tab === 'pages'}
          className={tab === 'pages' ? 'active' : ''}
          onClick={() => setTab('pages')}
        >
          Páginas mais acessadas
        </button>
        <button
          type="button"
          aria-pressed={tab === 'sources'}
          className={tab === 'sources' ? 'active' : ''}
          onClick={() => setTab('sources')}
        >
          Referenciadores
        </button>
      </div>
      {tab === 'sources' ? (
        <div className="dimension-empty">
          <Link2 size={22} aria-hidden="true" />
          <p>Consulte os domínios de origem e as campanhas registrados no período.</p>
          <a className="text-button" href="#sources">
            Ver origens de tráfego
          </a>
        </div>
      ) : ranking.length > 0 ? (
        <div className="ranking-list">
          <div className="ranking-labels">
            <span>Página</span>
            <span>Visualizações</span>
          </div>
          {ranking.slice(0, showAll || expanded ? undefined : 5).map((page, index) => (
            <div className="ranking-row" key={page.path}>
              <span className="ranking-position">{String(index + 1).padStart(2, '0')}</span>
              <div className="ranking-content">
                <div className="ranking-row-top">
                  <span className="path-label" title={page.path}>
                    {page.path}
                  </span>
                  <div>
                    <strong>{formatNumber(page.views)}</strong>
                    <span>{formatNumber(page.share, 1)}%</span>
                  </div>
                </div>
                <div className="ranking-track">
                  <div style={{ width: `${page.share}%` }} />
                </div>
              </div>
            </div>
          ))}
          {!showAll && ranking.length > 5 && (
            <button
              type="button"
              className="text-button rank-more"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? 'Ver menos' : 'Ver todas as páginas'}
              <ArrowDown size={14} className={expanded ? 'rotate-180' : ''} />
            </button>
          )}
        </div>
      ) : (
        <EmptyState
          icon={FileText}
          title={
            authenticated ? 'Nenhuma página para exibir' : 'Conheça seus conteúdos mais acessados'
          }
          description={
            authenticated
              ? 'Os caminhos serão listados quando houver registros visíveis no período.'
              : 'O ranking será preenchido com os caminhos reais registrados no Supabase.'
          }
        />
      )}
      <div className="panel-footnote">
        {data?.visibility === 'verified'
          ? `${formatNumber(data.totals.pages)} caminhos distintos no período`
          : 'Títulos e métricas não são preenchidos com dados de exemplo'}
        <ArrowUpRight size={14} aria-hidden="true" />
      </div>
    </section>
  )
}
