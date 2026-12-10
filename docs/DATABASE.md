# Banco de dados

Projeto existente: `eldmecwhpuenhdjyebfy`. Diagnóstico inicial em 10/12/2026 por MCP, exclusivamente com SELECT sobre catálogos e agregações. Não houve migrations, ingestão ou alterações de schema, RLS ou GRANTs.

Em solicitação posterior expressa, criada uma conta pelo cadastro nativo de Auth e inserido somente seu user_id na lista privada existente de leitores. E-mail confirmado e login/leitura real verificados. Sem inserções em tabelas analíticas ou alteração de funções/rotinas da coleta. Dados pessoais, senha e tokens não são documentados no repositório público.

## Estruturas existentes

| Schema / tabela | Colunas principais | Relações |
| --- | --- | --- |
| public.cev_analytics_visitors | visitor_id uuid PK, first_occurred_at e last_occurred_at timestamptz | Visitante pseudônimo |
| public.cev_analytics_sessions | session_id uuid PK, visitor_id uuid FK, first_occurred_at e last_occurred_at timestamptz | visitor_id → visitors; unique(session_id, visitor_id) |
| public.cev_analytics_pageviews | pageview_id uuid PK; visitor_id, session_id uuid; path text; page_started_at, first_occurred_at, last_occurred_at timestamptz; max_visible_ms integer; pageview_received boolean | FK composta sessão/visitante; identidade única página/visitante/sessão/caminho/início |
| public.cev_analytics_events | event_id uuid PK; event_version integer; event_type text; visitor_id, session_id, pageview_id uuid; path text; occurred_at, received_at, page_started_at, ingested_at timestamptz; visible_ms integer; consent_version text | FK composta para identidade da pageview |
| public.cev_analytics_event_ips | event_id uuid PK/FK; observed_ip inet; ip_source text; recorded_at timestamptz | Dados sensíveis: não consultados pelo painel |
| cev_analytics_private.cev_analytics_panel_users | user_id uuid PK/FK; granted_at timestamptz | auth.users(id); lista de autorização privada |

Colunas acima são não nulas, exceto observed_ip. Existem checks de UUID, ordem e finitude temporal, caminhos permitidos, consentimento e tipos de evento (`pageview`, `visible_time`). Não inferir catálogo editorial a partir dos checks; ranking usa apenas caminhos efetivamente consultados.

Índices: PKs e identidades únicas; visitantes por last_occurred_at; sessões por visitante/início; pageviews por visitante/início, sessão/visitante e caminho/início; eventos por ingestão, página, visitante/data e sessão/data; IPs por recorded_at. Não foi encontrado índice simples dedicado somente a page_started_at. Nenhum índice foi criado; monitorar volume antes de evoluir.

Não existem views ou materialized views nos schemas analíticos `public` e `cev_analytics_private`. Nenhum trigger foi encontrado em public. Schemas de infraestrutura encontrados incluem auth, storage, realtime, extensions, vault e supabase_migrations; não são fontes do painel e seus registros privados não foram lidos.

## Funções e acesso

- `cev_analytics_private.cev_analytics_can_read()`: SQL STABLE SECURITY DEFINER, search_path vazio; verifica se auth.uid() consta da lista privada. Executável por authenticated e proprietário. Não está exposta como RPC pública de leitura.
- `cev_analytics_private.cev_analytics_store_event(jsonb)` e `public.cev_analytics_ingest_event(jsonb)`: ingestão existente, execução restrita à role de ingestão/proprietário. Nunca invocadas pelo painel.
- Todas as tabelas analíticas e a lista privada têm RLS habilitado. Policies SELECT nas cinco tabelas públicas usam cev_analytics_can_read(). authenticated tem SELECT; anon não tem SELECT nessas tabelas. Não há GRANT de escrita para os papéis do frontend.
- Sem policy de exposição da lista privada. Não são consultadas contas, senhas, sessões de outros usuários ou IPs.

O serviço lê somente projeções de pageviews e ingested_at de events. As tabelas visitors/sessions não são necessárias para os KPIs, que são distintos sobre as visualizações do período. A tipagem de leitura é um subconjunto manual fiel às colunas inspecionadas; não se afirma que seja um arquivo integral gerado por CLI.

## Consultas implementadas

1. Menor e maior page_started_at com pageview_received=true, ordenação e limit 1: disponibilidade global visível.
2. Maior ingested_at de events, limit 1: última ingestão visível; indisponível se faltar permissão ou consulta falhar.
3. Pageviews confirmadas entre início do período anterior (inclusive) e fim selecionado/corte atual (exclusivo), selecionando pageview_id, visitor_id, session_id, path, page_started_at, pageview_received. Paginação validada e sem SELECT *.

Resposta global vazia sob RLS é ambígua: não comprova inexistência de registros nem autorização. O frontend mantém indicadores indisponíveis nesse caso.

Nenhuma mudança de estrutura é necessária para esta versão. Melhorias de agregação, snapshot e índices ficam no roadmap, sem SQL de alteração executado.

## Projeção de dimensões existente — 10/12/2026

O SELECT de pageviews foi ampliado para referrer_host, utm_source, utm_medium, utm_campaign, utm_term, utm_content, device_type, device_source, country, region, city e geo_source. São colunas adicionadas anteriormente pelo projeto da coleta; nenhuma operação de escrita foi executada nesta tarefa do painel. Eventos continuam sendo consultados somente para ingested_at; não são lidos IPs ou dimensions em JSON. Paginação/contagem exata e RLS preservados. [Semântica](DIMENSIONS.md).
