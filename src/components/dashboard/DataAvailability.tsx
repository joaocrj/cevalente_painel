import { Globe2, Link2, MonitorSmartphone, ShieldCheck } from 'lucide-react'
import type { Analytics } from '../../types/analytics'
import { formatDateTime } from '../../utils/dates'

export function DataAvailability({ data }: { data: Analytics | null }) {
  return (
    <section id="origens" className="panel availability-panel" aria-labelledby="availability-title">
      <div className="panel-heading">
        <div>
          <h2 id="availability-title">Disponibilidade dos dados</h2>
          <p>Transparência em cada indicador</p>
        </div>
        <ShieldCheck size={19} className="heading-icon" aria-hidden="true" />
      </div>
      <div className="availability-list">
        {[
          {
            icon: Link2,
            name: 'Origens de tráfego',
            detail: 'Sem referenciadores ou UTMs na fonte',
          },
          {
            icon: MonitorSmartphone,
            name: 'Dispositivos',
            detail: 'Sem classificação de dispositivo',
          },
          { icon: Globe2, name: 'Localização', detail: 'Sem país, região ou cidade' },
        ].map(({ icon: Icon, name, detail }) => (
          <div className="availability-row" key={name}>
            <span className="availability-icon">
              <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <h3>{name}</h3>
              <p>{detail}</p>
            </div>
            <span className="unavailable-badge">Indisponível</span>
          </div>
        ))}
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
