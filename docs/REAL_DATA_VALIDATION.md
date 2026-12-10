# Homologação real das dimensões — 10/12/2026

## Ambiente e método

Painel de produção em https://cevalente-painel.vercel.app/, publicação funcional do PR #2, commit de merge 1eb6fb60dedee28df2c267186ea4ca9fd12e1af1, deployment Vercel dpl_BdJqPgPiuL62iGCSgfqd1f3fiWQk. Sessão Supabase autorizada aberta privadamente pelo operador; revisão por Computer Use entre 16:56 e 16:59 de Brasília. O frontend consultou diretamente o projeto eldmecwhpuenhdjyebfy sob RLS; não foi alimentado por SQL administrativo, interceptação de rede ou fixture local.

Duas consultas administrativas somente SELECT, executadas pelo conector Supabase, forneceram a referência independente: cobertura por período e agrupamentos das seis tabelas. Filtraram public.cev_analytics_pageviews por pageview_received=true e page_started_at no intervalo semiaberto. Não consultaram IPs, identidades ou payloads brutos. Resultados numéricos corporativos e capturas autenticadas não foram gravados neste repositório.

| Filtro | Início inclusivo UTC | Fim exclusivo UTC |
| --- | --- | --- |
| Hoje | 2026-12-10T03:00:00Z | 2026-12-11T03:00:00Z |
| Ontem | 2026-12-09T03:00:00Z | 2026-12-10T03:00:00Z |
| Últimos 7 dias | 2026-12-04T03:00:00Z | 2026-12-11T03:00:00Z |

Fuso America/Sao_Paulo. Agrupamentos e participações confrontados em Hoje; cobertura e ausências confrontadas também em Ontem e Últimos 7 dias. Denominador: todas as visualizações confirmadas do período, incluindo ausentes. Arredondamento da interface em pt-BR conferido, sem exigir soma artificial de percentuais arredondados igual a 100.

## Origens de tráfego

Aprovado: domínios registrados, agrupamento pela combinação completa das cinco UTMs, colunas de origem/mídia/campanha/termo/conteúdo, contagens, participações e linha Sem informação coincidiram com o banco. A cobertura geral considera domínio ou qualquer UTM, sem somar duas vezes a mesma abertura. Troca para Ontem preservou ausência total de dimensões antigas; não apareceu tráfego direto presumido.

## Dispositivos

Aprovado: categoria desktop registrada exibida como Computador; contagem, participação e ausentes coincidiram. Nenhum registro sem classificação foi contado como computador. A amostra real não oferece diversidade suficiente para homologar celular/tablet/robô; esses casos continuam cobertos por testes isolados, sem alegação de observação real.

## Localização

Aprovado: país, região com país e cidade com região/país coincidiram com os agrupamentos SQL, bem como cobertura, participações e ausentes de cada tabela. A interface informa localização aproximada da Cloudflare, sem GPS. Nenhum campo histórico foi preenchido. Localidades homônimas e cobertura geográfica parcial permanecem cobertas por testes isolados; não ocorreram na amostra desta sessão.

## Filtros e exibição

Aprovado: período preservado entre seções, navegação pelo menu/atalhos, Hoje/Ontem/Últimos 7 dias e atualização manual. Disponibilidade parcial e contagem na visão geral coincidiram com SQL. Revisão em 1440×900 e 390×844, sem overflow horizontal da página nas três seções. Tabelas largas mantêm rolagem própria; rolagem das campanhas por teclado confirmada. Capturas de revisão visual apenas transitórias, sem arquivos autenticados versionados. Console sem erros JavaScript durante a revisão. Override de viewport removido ao terminar. Sessão do operador preservada na visão geral, sem recarregar ou coletar credenciais/tokens.

## Limites e integridade

Os valores disponíveis dos novos campos pertencem às visitas de homologação já identificadas na base da coleta. São registros persistidos reais do fluxo publicado, não tráfego orgânico comprovado. O painel os exibe como existentes, sem excluí-los ou inventar classificação. Nenhum registro novo foi criado para esta revisão; nenhum registro foi apagado. A validação comprova leitura e apresentação da amostra existente, sem afirmar cobertura universal, precisão física da classificação/localização ou completude de todos os acessos do site. Não se estende a todos os KPIs, retenção, falhas de rede ou testes longos de sessão.

Nenhuma migration, ingestão, RLS, GRANT, função, autenticação ou proteção Vercel foi alterada. A revisão não exigiu mudança funcional; 36 testes Vitest, 10 cenários Playwright, lint, typecheck e build aprovados na implementação permanecem as evidências automatizadas pertinentes. Nesta conclusão documental, verificar diff e links, sem repetir suítes sem alteração de código.


## Rechecagem posterior da coleta — 17:08 a 17:10

Em 10/12, a observação de última ingestão às 12:26 foi confirmada inicialmente. Rechecagem pelo coletor publicado gerou ACK e persistência no Supabase às 17:08:38 (HTTP) e 17:09:34/17:10:05 (navegador). n8n confirmou execuções 103599, 103600 e 103601 Succeeded. Não foi reproduzida interrupção atual; a causa dos acessos anteriores ausentes do operador permanece não confirmada. Nenhuma configuração ou credencial foi alterada. Duas aberturas de diagnóstico identificadas foram preservadas; não são tráfego orgânico e podem mudar as contagens posteriores à validação do painel. Detalhes sanitizados no [relatório da coleta](https://github.com/joaocrj/cevalente_astro/blob/main/.docs/relatorios/2026-12-10-rechecagem-receptor.md).

O teste de navegador exigiu aceite de analytics atual na aba de diagnóstico e foi encerrado por rejeição/revogação e fechamento da aba. A escolha desse teste não comprova a preferência nem bloqueios do navegador do operador. Nenhum fallback, dado administrativo ou teste foi incorporado ao runtime do painel. A validação anterior das três seções permanece vinculada ao recorte e aos registros observados entre 16:56 e 16:59.

## Validação autenticada em produção com Supabase real — 10/12/2026

Após o operador recarregar a página e autenticar novamente, o alias de produção exibiu a atualização automática sem clique no botão Atualizar. A leitura visível avançou de 17:50 para 17:51 e, em nova conferência, para 17:54 (horário de Brasília). O período permaneceu em Últimos 7 dias. Foram conferidas Visão geral, Origens de tráfego, Dispositivos e Localização; totais, agrupamentos e ausências coincidiram com agregados obtidos por SELECT independente no projeto Supabase real.

A referência foi calculada em public.cev_analytics_pageviews com pageview_received=true, page_started_at a partir de 2026-12-04T03:00:00Z e até o momento da consulta, limitado a 2026-12-11T03:00:00Z. Foram comparados visualizações, visitantes e sessões distintos, cobertura, domínios, combinações integrais das cinco UTMs, categorias de dispositivos e agrupamentos de país/região/cidade. Nenhum valor corporativo foi persistido na documentação.

A interface mostrava última ingestão em 17:49; SELECT max(ingested_at) em public.cev_analytics_events confirmou 2026-12-10T20:49:01.730712Z (17:49:01 em Brasília). A agregação independente foi consultada às 20:53:58Z. A atualização da consulta não criou visita nem nova ingestão; não houve escrita, fixture, alteração de código, banco, permissão, credencial, n8n ou publicação. A amostra contém visitas de homologação previamente identificadas e não prova tráfego orgânico ou completude da coleta. Evidência detalhada sem métricas corporativas em REAL_DATA_VALIDATION.md e no relatório do repositório Astro.
