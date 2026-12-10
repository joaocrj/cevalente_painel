import type { Analytics } from '../../types/analytics'
import { DimensionTable } from './DimensionTable'

const deviceNames: Record<string, string> = {
  desktop: 'Computador',
  mobile: 'Celular',
  tablet: 'Tablet',
  bot: 'Robô ou navegador automatizado',
}

export function AudienceDetails({
  data,
  loading,
  page,
}: {
  data: Analytics | null
  loading: boolean
  page: 'sources' | 'devices' | 'location'
}) {
  if (loading && !data)
    return (
      <div className="panel dimension-empty" role="status">
        Consultando informações do período…
      </div>
    )
  if (!data || data.visibility !== 'verified')
    return (
      <div className="panel dimension-empty" role="status">
        As informações serão exibidas após uma consulta com acesso confirmado.
      </div>
    )
  const d = data.dimensions
  return (
    <div className="dimension-sections">
      {page === 'sources' && (
        <>
          <p className="dimension-explanation">
            Domínios e campanhas registrados em cada abertura de página. A ausência de origem não
            comprova acesso direto; UTMs não são propagadas automaticamente entre páginas.
          </p>
          <DimensionTable
            title="Domínios de origem"
            columns={['Domínio referenciador']}
            breakdown={d.referrers}
          />
          <DimensionTable
            title="Campanhas UTM"
            columns={['Origem', 'Mídia', 'Campanha', 'Termo', 'Conteúdo']}
            breakdown={d.campaigns}
          />
        </>
      )}
      {page === 'devices' && (
        <>
          <p className="dimension-explanation">
            Classificação pelos sinais declarados pelo navegador, sem armazenar o User-Agent
            completo. A categoria pode ser imprecisa; registros sem classificação não são
            considerados computadores.
          </p>
          <DimensionTable
            title="Tipos de dispositivo"
            columns={['Dispositivo']}
            breakdown={{
              ...d.devices,
              rows: d.devices.rows.map((row) => ({
                ...row,
                values: row.values.map((entry) => deviceNames[entry] ?? entry),
              })),
            }}
          />
        </>
      )}
      {page === 'location' && (
        <>
          <p className="dimension-explanation">
            Localização aproximada do IP fornecida pela Cloudflare, sem GPS. País, região e cidade
            podem ter coberturas diferentes. Campos ausentes permanecem sem informação.
          </p>
          <DimensionTable title="Países" columns={['País (código)']} breakdown={d.countries} />
          <DimensionTable
            title="Regiões"
            columns={['Região', 'País (código)']}
            breakdown={d.regions}
          />
          <DimensionTable
            title="Cidades"
            columns={['Cidade', 'Região', 'País (código)']}
            breakdown={d.cities}
          />
        </>
      )}
    </div>
  )
}
