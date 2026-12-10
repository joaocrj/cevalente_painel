# Origens, dispositivos e localização — 10/12/2026

O [PR #2](https://github.com/joaocrj/cevalente_painel/pull/2) foi integrado após dois checks aprovados. Commit funcional `75511e0`; merge na main `1eb6fb60dedee28df2c267186ea4ca9fd12e1af1`. Publicação explicitamente autorizada pelo operador em 10/12/2026. Vercel `dpl_BdJqPgPiuL62iGCSgfqd1f3fiWQk`, Ready / Production / Current, concluído às 16:33:35 de Brasília. Alias [cevalente-painel.vercel.app](https://cevalente-painel.vercel.app/) associado ao mesmo commit. Recarga do alias exibiu a navegação nova e o login. Nenhuma proteção foi alterada: Standard Protection / Vercel Authentication conferidos habilitados antes do push. Isso não afirma que o domínio de produção exige SSO Vercel; o login Supabase da aplicação permanece obrigatório.

## Fonte e leitura

O site passou a fornecer campos adicionais após uma migração autorizada no projeto da coleta. Esta tarefa do painel apenas amplia o SELECT de `public.cev_analytics_pageviews`, no Supabase existente `eldmecwhpuenhdjyebfy`, com os mesmos filtros, RLS, contagem exata, ordenação e paginação. Nenhuma migration, ingestão, função, view, permissão ou linha de banco foi alterada pelo painel.

| Grupo | Campos consultados | Exibição |
| --- | --- | --- |
| Referenciador | referrer_host | Domínio de origem por visualização; ausência não comprova tráfego direto. |
| Campanha | utm_source, utm_medium, utm_campaign, utm_term, utm_content | Cinco dimensões em colunas próprias, agrupadas pela combinação completa. Campo individual ausente aparece como Não informado. |
| Dispositivo | device_type, device_source | Computador, Celular, Tablet e Robô ou navegador automatizado; categoria original futura permanece legível. Nenhum User-Agent bruto é consultado. |
| Geografia | country, region, city, geo_source | País (código), região/país e cidade/região/país. Origem atual: localização aproximada fornecida pela Cloudflare, sem GPS ou consulta ao IP. |

As colunas de fonte integram o contrato lido; os agrupamentos usam somente valores registrados, sem inferências por origem/dispositivo/IP. Os campos antigos permanecem nulos. UTMs não são propagadas de uma página para outra pelo painel.

## Cálculos e estados

Somente `pageview_received=true` com `page_started_at` no intervalo semiaberto selecionado entra nas dimensões. Um snapshot visible_time não cria outra linha de visualização. A base de participação de cada tabela é **todas as visualizações confirmadas do período**, incluindo as sem informação; não é uma participação somente entre registros conhecidos nem uma contagem de pessoas.

Cada tabela inclui uma linha Sem informação quando necessário. Regiões e cidades são agrupadas com país e região para evitar somar localidades homônimas. Cobertura de país, região e cidade é calculada separadamente. A visão geral considera origem disponível quando há domínio ou ao menos uma UTM; localização disponível quando há ao menos um campo geográfico. O detalhe de cada tabela mostra sua própria cobertura.

A visão geral substitui os avisos fixos de indisponibilidade por Disponível, Parcial, Sem informação, Sem registros ou Não verificado, com contagem e links para o detalhamento. Sem acesso comprovado não são exibidas contagens, mesmo que um objeto parcial esteja disponível em memória. Resposta global vazia sob RLS continua ambígua. Em período vazio com acesso comprovado, aparece a mensagem de ausência de visualizações. Falhas continuam usando o erro/retry do carregamento existente; não existe fallback para dados artificiais ou consulta administrativa.

## Interface e arquitetura

- `#sources`: tabelas Domínios de origem e Campanhas UTM.
- `#devices`: tabela Tipos de dispositivo.
- `#location`: tabelas Países, Regiões e Cidades.
- `#overview`: disponibilidade dinâmica e atalhos. A antiga aba Referenciadores no ranking agora oferece um link ao detalhamento real.

Todos usam o mesmo estado de período e atualização manual. A identidade existente, login, KPIs e ranking de páginas foram preservados. Tabelas usam cabeçalhos/caption acessíveis, foco visível e rolagem horizontal no celular, com orientação explícita. Nada exige nova dependência.

`src/services/analytics.ts` lê os campos; `src/utils/dimensions.ts` agrega os registros já filtrados por `aggregate`; tipos ficam em `src/types/analytics.ts`. `AudienceDetails`, `DimensionTable` e `DataAvailability` apresentam as respostas. O bloqueio adicional de REST e as regras de sessão somente em memória continuam intactos.

## Validação executada

Lint, TypeScript, 36 testes Vitest e build aprovados. Os 10 testes Playwright desktop/mobile passaram, incluindo navegação pelas três seções, seleção de período anterior com campos nulos, tabelas com dados novos/antigos, rolagem horizontal, ausência de overflow, ausência de erros JavaScript, somente GET nas consultas analíticas e Axe WCAG 2 A/AA e 2.1 AA.

As novas fixtures existem somente nos testes isolados e não foram inseridas no banco nem importadas pelo runtime. Capturas sintéticas revisadas em desktop/mobile ficam em `artifacts/`, ignorado pelo Git. Nenhuma conta, token, métrica ou captura autenticada real foi versionada. Uma repetição do E2E inicialmente não iniciou porque um servidor de revisão próprio estava ativo em outra porta; ele foi encerrado e a suíte passou sem contornar o bloqueio do Vite.

Homologação autenticada do build publicado concluída em 10/12/2026, entre 16:56 e 16:59 de Brasília. Domínios, cinco UTMs, dispositivos e país/região/cidade coincidiram com SELECTs agregados do mesmo período no Supabase. Filtros Hoje, Ontem e Últimos 7 dias, ausências, percentuais, atualização manual e navegação conferidos. Revisão em desktop 1440×900 e celular 390×844: sem overflow da página; rolagem horizontal das campanhas funcional; console sem erros. Viewport restaurada e sessão do operador preservada. Os campos novos disponíveis na amostra pertencem às visitas de homologação já identificadas na base; isso valida persistência e exibição, sem provar tráfego orgânico ou diversidade de dispositivos/localidades. Nenhum dado foi inserido, apagado ou alterado nesta revisão. [Evidência sanitizada](REAL_DATA_VALIDATION.md). A recarga continua encerrando a sessão por desenho. Nenhum dado administrativo ou sintético substituiu a sessão no runtime.

## Reversão

Reverter o commit desta implementação e reconstruir o painel, sem SQL. A coleta e seus novos campos continuam no Supabase e não precisam ser apagados. Não alterar autenticação ou permissões para reverter a interface.


## Atualização das consultas

Adicionado useAutoRefresh: consulta após 60 s do fim da anterior enquanto a aba está visível e online; também ao retornar à aba/foco e recuperar conexão. Sem consultas sobrepostas, sem timer na aba oculta, sem sessão ou em Configurações. Botão manual preservado. O mesmo refresh recalcula períodos relativos pela data atual de São Paulo, preservando datas personalizadas. Falhas conservam o aviso e os dados anteriores; não há fonte alternativa. A consulta automática não produz visitas no site. O detalhamento usa o mesmo estado compartilhado da visão geral; não mantém caches próprios. [Contrato de atualização](AUTO_REFRESH.md).
