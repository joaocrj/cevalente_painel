import { Globe2, Link2, MonitorSmartphone, ShieldCheck } from 'lucide-react'
import type { Analytics } from '../../types/analytics'
import { formatDateTime, formatNumber } from '../../utils/dates'

export function DataAvailability({
  data,
  loading = false,
}: {
  data: Analytics | null
  loading?: boolean
}) {
  const verified = data?.visibility === 'verified'
  const total = verified ? data.totals.views : 0
  const indicators = [
    {
      icon: Link2,
      name: 'Origens de tráfego',
      page: 'sources',
      known: data?.dimensions.trafficKnown ?? 0,
    },
    {
      icon: MonitorSmartphone,
      name: 'Dispositivos',
      page: 'devices',
      known: data?.dimensions.devices.known ?? 0,
    },
    {
      icon: Globe2,
      name: 'Localização',
      page: 'location',
      known: data?.dimensions.locationKnown ?? 0,
    },
  ]
  return (
    <section id="origens" className="panel availability-panel" aria-labelledby="availability-title">
      <div className="panel-heading">
        <div>
          <h2 id="availability-title">Disponibilidade dos dados</h2>
          <p>Informações registradas no período</p>
        </div>
        <ShieldCheck size={19} className="heading-icon" aria-hidden="true" />
      </div>
      <div className="availability-list">
        {indicators.map(({ icon: Icon, name, page, known }) => {
          const state = !verified
            ? loading
              ? 'Consultando'
              : 'Não verificado'
            : !total
              ? 'Sem registros'
              : !known
                ? 'Sem informação'
                : known < total
                  ? 'Parcial'
                  : 'Disponível'
          return (
            <div className="availability-row" key={page}>
              <span className="availability-icon">
                <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div className="availability-description">
                <h3>
                  <a href={`#${page}`}>{name}</a>
                </h3>
                <p>
                  {verified && total > 0
                    ? `${formatNumber(known)} de ${formatNumber(total)} visualizações com informação`
                    : verified
                      ? 'Nenhuma visualização confirmada no período'
                      : 'Aguardando consulta com acesso confirmado'}
                </p>
              </div>
              <span className={`availability-badge ${verified && known > 0 ? 'available' : ''}`}>
                {state}
              </span>
            </div>
          )
        })}
      </div>
      <div className="source-note">
        <ShieldCheck size={17} aria-hidden="true" />
        <p>
          <strong>Uma única fonte de verdade.</strong> Todos os indicadores vêm do Supabase.
          Informações ausentes nunca são estimadas.
        </p>
      </div>
      {data?.firstAvailable && (
        <p className="history-note">
          Primeiro registro visível: {formatDateTime(data.firstAvailable)}.
        </p>
      )}
    </section>
  )
}
