import { useMemo, useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CircleHelp,
  Database,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react'
import type { Session } from '@supabase/supabase-js'
import type { DateRange, PeriodKey } from '../types/analytics'
import { formatDateTime, getPeriod, rangeLabel, shiftDay, localDate } from '../utils/dates'
import { useAnalytics } from '../hooks/useAnalytics'
import { useAutoRefresh } from '../hooks/useAutoRefresh'
import { KpiCards } from '../components/dashboard/KpiCards'
import { TrafficChart } from '../components/dashboard/TrafficChart'
import { ContentRanking } from '../components/dashboard/ContentRanking'
import { AudienceDetails } from '../components/dashboard/AudienceDetails'
import { PeriodFilter } from '../components/dashboard/PeriodFilter'
import type { Page } from '../layouts/DashboardLayout'
import { pageTitles } from '../layouts/DashboardLayout'
import { Settings } from './Settings'

export function Dashboard({ session, page }: { session: Session | null; page: Page }) {
  const [selection, setSelection] = useState<{ key: PeriodKey; custom?: DateRange; now: Date }>({
    key: '7d',
    now: new Date(),
  })
  const [about, setAbout] = useState(false)
  const period = useMemo(
    () => getPeriod(selection.key, selection.now, selection.custom),
    [selection],
  )
  const { data, loading, error, refresh } = useAnalytics(period, session?.user.id ?? null)
  const authenticated = !!session
  function refreshDashboard() {
    setSelection((previous) => ({ ...previous, now: new Date() }))
    refresh()
  }
  useAutoRefresh(authenticated && page !== 'settings', loading, refreshDashboard)
  const hasData = data?.visibility === 'verified'
  function movePeriod(direction: -1 | 1) {
    const firstDay = localDate(period.start)
    const lastDay = shiftDay(localDate(period.end), -1)
    setSelection({
      key: 'custom',
      now: new Date(),
      custom: {
        start: shiftDay(firstDay, direction * period.days),
        end: shiftDay(lastDay, direction * period.days),
      },
    })
  }
  const canGoForward =
    shiftDay(shiftDay(localDate(period.end), -1), period.days) <= localDate(new Date())
  const canGoBack = shiftDay(localDate(period.start), -period.days) >= '2000-01-01'
  return (
    <div className="dashboard-content">
      <div className="page-heading">
        <div>
          <h1>{pageTitles[page === 'settings' ? 'settings' : 'overview']}</h1>
          <p>
            {page === 'settings'
              ? 'Tudo o que você precisa saber sobre este ambiente.'
              : 'Uma visão clara do desempenho do seu site.'}
          </p>
        </div>
        <div className="page-actions">
          {page !== 'settings' && (
            <>
              <PeriodFilter
                value={selection.key}
                custom={selection.custom}
                onChange={(key, custom) => setSelection({ key, custom, now: new Date() })}
              />
              <button
                className="button secondary refresh-button"
                type="button"
                disabled={!authenticated || loading}
                onClick={refreshDashboard}
              >
                <RefreshCw size={15} className={loading ? 'animate-spin' : ''} aria-hidden="true" />
                <span>Atualizar</span>
              </button>
            </>
          )}
        </div>
      </div>
      {page === 'settings' ? (
        <Settings />
      ) : (
        <>
          <div className="status-strip">
            <div>
              <span className={`status-indicator ${hasData ? 'ready' : ''}`} />
              <span>
                {loading
                  ? 'Consultando dados…'
                  : data
                    ? `Última consulta: ${formatDateTime(data.queriedAt)}`
                    : 'Aguardando consulta autenticada'}
              </span>
              <span>Atualização automática a cada 60 s com a aba visível.</span>
              {data?.sourceUpdatedAt && (
                <span className="source-updated">
                  Última ingestão na fonte: {formatDateTime(data.sourceUpdatedAt)}
                </span>
              )}
            </div>
            <span>
              <ShieldCheck size={13} aria-hidden="true" />
              Somente leitura
            </span>
          </div>
          {!authenticated && (
            <div className="access-banner">
              <span className="banner-icon">
                <ShieldCheck size={19} aria-hidden="true" />
              </span>
              <p>
                <strong>Seu painel está pronto para conectar.</strong> Acesse com uma conta
                autorizada para visualizar os dados reais.
              </p>
              <span className="access-badge">Acesso protegido</span>
            </div>
          )}
          {error && (
            <div className="error-banner" role="alert">
              <AlertCircle size={19} aria-hidden="true" />
              <div>
                <strong>
                  {error.kind === 'connection'
                    ? 'Falha de conexão'
                    : error.kind === 'access'
                      ? 'Acesso restrito'
                      : 'Consulta não concluída'}
                </strong>
                <p>
                  {error.message}
                  {data
                    ? ' Os dados abaixo estão desatualizados e correspondem à última consulta bem-sucedida.'
                    : ''}
                </p>
              </div>
              <button
                className="button secondary"
                type="button"
                disabled={loading}
                onClick={refreshDashboard}
              >
                Tentar novamente
              </button>
            </div>
          )}
          {data?.visibility === 'unverified' && (
            <div className="error-banner" role="status">
              <AlertCircle size={19} />
              <div>
                <strong>Nenhum registro visível para esta conta</strong>
                <p>
                  Uma resposta vazia não comprova acesso. Verifique a lista de autorização com o
                  administrador; nenhum total foi presumido.
                </p>
              </div>
            </div>
          )}
          <section
            id="overview"
            className="dashboard-section"
            tabIndex={-1}
            aria-label="Resumo do período"
          >
            <div className="section-heading">
              <h2>
                Resumo do período <span>{rangeLabel(period)}</span>
              </h2>
              <div className="period-arrows">
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Ir ao período anterior equivalente"
                  disabled={!canGoBack}
                  onClick={() => movePeriod(-1)}
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Ir ao período seguinte equivalente"
                  disabled={!canGoForward}
                  onClick={() => movePeriod(1)}
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <KpiCards data={data} loading={loading} authenticated={authenticated} />
            {data && !data.comparisonValid && (
              <p className="comparison-note">
                <CircleHelp size={13} aria-hidden="true" />
                Comparação indisponível: o período está em andamento ou o histórico não oferece base
                anterior completa.
              </p>
            )}
            <TrafficChart data={data} loading={loading} authenticated={authenticated} />
          </section>
          <div className="bottom-grid">
            <section
              id="contents"
              className="dashboard-section"
              tabIndex={-1}
              aria-label="Conteúdos"
            >
              <ContentRanking data={data} authenticated={authenticated} showAll />
            </section>
            <section
              id="devices"
              className="dashboard-section"
              tabIndex={-1}
              aria-label="Dispositivos"
            >
              <AudienceDetails data={data} loading={loading} page="devices" />
            </section>
          </div>
          <section
            id="sources"
            className="dashboard-section audience-section"
            tabIndex={-1}
            aria-label="Origens de tráfego"
          >
            <AudienceDetails data={data} loading={loading} page="sources" />
          </section>
          <section
            id="location"
            className="dashboard-section audience-section"
            tabIndex={-1}
            aria-label="Localização"
          >
            <AudienceDetails data={data} loading={loading} page="location" />
          </section>
          <div className="data-provenance">
            <span>
              <Database size={14} aria-hidden="true" />
              {hasData
                ? 'Indicadores calculados a partir de registros reais do Supabase.'
                : 'Nenhum dado de exemplo. Nenhuma estimativa.'}
            </span>
            <button
              className="text-button"
              type="button"
              aria-expanded={about}
              onClick={() => setAbout(!about)}
            >
              Sobre os dados <CircleHelp size={14} aria-hidden="true" />
            </button>
          </div>
          {about && (
            <section className="about-data" aria-label="Sobre os dados">
              <h2>Como os indicadores são calculados</h2>
              <p>
                Visualizações são páginas com recebimento confirmado. Visitantes e sessões são
                identificadores distintos entre essas páginas no período selecionado. A média divide
                visualizações por visitantes. O ranking usa os caminhos registrados na fonte.
              </p>
              <p>
                Datas seguem America/Sao_Paulo. O gráfico exibe apenas dias com registros. O horário
                da consulta e a última ingestão da fonte são informações diferentes. Comparações só
                aparecem para períodos encerrados e com histórico anterior suficiente; isso não
                garante completude da coleta original.
              </p>
              <p>
                O acesso é controlado pelo Supabase. IPs não são consultados e não há operações de
                escrita nas tabelas. Atualizações são manuais; a sessão termina ao recarregar a
                página.
              </p>
            </section>
          )}
        </>
      )}
    </div>
  )
}
