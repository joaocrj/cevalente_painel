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
  const d = data?.visibility === 'verified' ? data.dimensions : undefined
  const status =
    loading && !data
      ? 'Consultando informações do período…'
      : 'As informações serão exibidas após uma consulta com acesso confirmado.'
  return (
    <div className={`dimension-sections ${page !== 'devices' ? 'dimension-grid' : ''}`}>
      {page === 'sources' && (
        <>
          <p className="dimension-explanation">
            Domínios e campanhas registrados em cada abertura de página. A ausência de origem não
            comprova acesso direto; UTMs não são propagadas automaticamente entre páginas.
          </p>
          <DimensionTable
            title="Domínios de origem"
            columns={['Domínio referenciador']}
            breakdown={d?.referrers}
            status={status}
          />
          <DimensionTable
            title="Campanhas UTM"
            columns={['Origem', 'Mídia', 'Campanha', 'Termo', 'Conteúdo']}
            breakdown={d?.campaigns}
            status={status}
          />
        </>
      )}
      {page === 'devices' && (
        <>
          <DimensionTable
            title="Tipos de dispositivo"
            columns={['Dispositivo']}
            status={status}
            breakdown={
              d
                ? {
                    ...d.devices,
                    rows: d.devices.rows.map((row) => ({
                      ...row,
                      values: row.values.map((entry) => deviceNames[entry] ?? entry),
                    })),
                  }
                : undefined
            }
          />
          <p className="dimension-explanation">
            Classificação pelos sinais declarados pelo navegador, sem armazenar o User-Agent
            completo. A categoria pode ser imprecisa; registros sem classificação não são
            considerados computadores.
          </p>
        </>
      )}
      {page === 'location' && (
        <>
          <p className="dimension-explanation">
            Localização aproximada do IP fornecida pela Cloudflare, sem GPS. País, região e cidade
            podem ter coberturas diferentes. Campos ausentes permanecem sem informação.
          </p>
          <DimensionTable
            title="Países"
            columns={['País (código)']}
            breakdown={d?.countries}
            status={status}
          />
          <DimensionTable
            title="Regiões"
            columns={['Região', 'País (código)']}
            breakdown={d?.regions}
            status={status}
          />
          <DimensionTable
            title="Cidades"
            columns={['Cidade', 'Região', 'País (código)']}
            breakdown={d?.cities}
            status={status}
          />
        </>
      )}
    </div>
  )
}
