# Estado do projeto — 11/12/2026

## Página principal consolidada — 11/12/2026

Implementação local na branch `feat/overview-sections`: todas as seções analíticas estão na visão geral, compartilhando período e consulta. Tipos de dispositivo substitui Disponibilidade dos dados ao lado da lista completa de páginas. Domínios de origem e Campanhas UTM ficam em duas colunas; Países, Regiões e Cidades seguem grade de duas colunas. Até 1000 px, os módulos são empilhados e tabelas largas preservam rolagem interna.

Menu lateral e hashes existentes direcionam às seções da página principal, com foco acessível, rolagem suave e respeito à redução de movimento. Configurações mantém sua tela; voltar no navegador retorna à seção. Filtro, dados e atualização automática permanecem compartilhados entre os atalhos, sem nova consulta ao navegar entre seções. Os títulos dos boxes permanecem visíveis durante carregamento e acesso não comprovado, sem exibir contagens presumidas.

Validação e limitações em `docs/TESTING.md`. Revisão visual com respostas sintéticas restritas ao Playwright, sem métricas reais em capturas versionadas. Banco, permissões e serviços de leitura não foram alterados. Esta entrega local não foi publicada; a validação autenticada de produção descrita abaixo refere-se à versão anterior. Descrição de PR preparada em `docs/PR_OVERVIEW_SECTIONS.md`.

## Validação autenticada em produção com Supabase real — 10/12/2026

Após o operador recarregar a página e autenticar novamente, o alias de produção exibiu a atualização automática sem clique no botão Atualizar. A leitura visível avançou de 17:50 para 17:51 e, em nova conferência, para 17:54 (horário de Brasília). O período permaneceu em Últimos 7 dias. Foram conferidas Visão geral, Origens de tráfego, Dispositivos e Localização; totais, agrupamentos e ausências coincidiram com agregados obtidos por SELECT independente no projeto Supabase real.

A referência foi calculada em public.cev_analytics_pageviews com pageview_received=true, page_started_at a partir de 2026-12-04T03:00:00Z e até o momento da consulta, limitado a 2026-12-11T03:00:00Z. Foram comparados visualizações, visitantes e sessões distintos, cobertura, domínios, combinações integrais das cinco UTMs, categorias de dispositivos e agrupamentos de país/região/cidade. Nenhum valor corporativo foi persistido na documentação.

A interface mostrava última ingestão em 17:49; SELECT max(ingested_at) em public.cev_analytics_events confirmou 2026-12-10T20:49:01.730712Z (17:49:01 em Brasília). A agregação independente foi consultada às 20:53:58Z. A atualização da consulta não criou visita nem nova ingestão; não houve escrita, fixture, alteração de código, banco, permissão, credencial, n8n ou publicação. A amostra contém visitas de homologação previamente identificadas e não prova tráfego orgânico ou completude da coleta. Evidência detalhada sem métricas corporativas em REAL_DATA_VALIDATION.md e no relatório do repositório Astro.

## Atualização automática e documentação final integradas na main

Em 10/12, às 17:18 de Brasília, a aba publicada ainda exibia consulta das 16:58 e ingestão das 12:26. Acionar Atualizar consultou o Supabase com sucesso e exibiu ingestão das 17:14 e indicadores novos. SELECT administrativo independente confirmou o horário da fonte. Causa isolada: não havia timer, listener de foco/visibilidade ou assinatura de atualização no Dashboard; useAnalytics só buscava no início, mudança do período ou revisão manual. Não foi necessário alterar n8n, banco, RLS ou credenciais.

Adicionado useAutoRefresh: consulta após 60 s do fim da anterior enquanto a aba está visível e online; também ao retornar à aba/foco e recuperar conexão. Sem consultas sobrepostas, sem timer na aba oculta, sem sessão ou em Configurações. Botão manual preservado. O mesmo refresh recalcula períodos relativos pela data atual de São Paulo, preservando datas personalizadas. Falhas conservam o aviso e os dados anteriores; não há fonte alternativa. A consulta automática não produz visitas no site.

Lint, TypeScript, 41 testes Vitest, 12 cenários Playwright desktop/mobile, build e auditoria npm (zero vulnerabilidades) aprovados. O [PR #3](https://github.com/joaocrj/cevalente_painel/pull/3) integrou a documentação final ee3e84a e a correção 7ef3d13 na main, merge `93c93de27a1b095e9851f1305d157f6eb65d2884`. Preview e checks aprovados antes do merge. Vercel `dpl_6r2XYsW2h24QndvLxcSddjqvsACy`, Ready / Production / Current conferido, concluído em 10/12/2026 às 17:27:47 de Brasília, build em 9 s. Alias https://cevalente-painel.vercel.app/ respondeu HTTP 200 às 17:29; JS/CSS byte a byte iguais ao build validado (comparação SHA-256). Nova aba exibiu login e navegação corretamente; nenhum dado analítico disponível sem sessão. Headers CSP, nosniff, DENY, Referrer-Policy e Permissions-Policy preservados. URL imutável retornou HTTP 302 para SSO Vercel sem cookies. Nenhuma proteção ou variável de ambiente foi alterada. [Diagnóstico e contrato](AUTO_REFRESH.md).

## Atualização: origens, dispositivos e localização

Implementados os novos campos existentes no Supabase, com leitura exclusiva, três rotas de detalhamento e disponibilidade dinâmica por período. Ausentes explícitos, denominador incluindo todo o período e agrupamento contextual de regiões/cidades. Nenhuma escrita ou permissão no banco alterada. O [PR #2](https://github.com/joaocrj/cevalente_painel/pull/2) foi integrado após dois checks aprovados. Commit funcional `75511e0`; merge na main `1eb6fb60dedee28df2c267186ea4ca9fd12e1af1`. Publicação explicitamente autorizada pelo operador em 10/12/2026. Vercel `dpl_BdJqPgPiuL62iGCSgfqd1f3fiWQk`, Ready / Production / Current, concluído às 16:33:35 de Brasília. Alias [cevalente-painel.vercel.app](https://cevalente-painel.vercel.app/) associado ao mesmo commit. Recarga do alias exibiu a navegação nova e o login. Nenhuma proteção foi alterada: Standard Protection / Vercel Authentication conferidos habilitados antes do push. Isso não afirma que o domínio de produção exige SSO Vercel; o login Supabase da aplicação permanece obrigatório.

Lint, TypeScript, 36 testes Vitest, build e 10 testes Playwright desktop/mobile aprovados, incluindo Axe e rolagem das tabelas. Capturas sintéticas revisadas localmente, fora do Git. Homologação autenticada do build publicado concluída em 10/12/2026, entre 16:56 e 16:59 de Brasília. Domínios, cinco UTMs, dispositivos e país/região/cidade coincidiram com SELECTs agregados do mesmo período no Supabase. Filtros Hoje, Ontem e Últimos 7 dias, ausências, percentuais, atualização manual e navegação conferidos. Revisão em desktop 1440×900 e celular 390×844: sem overflow da página; rolagem horizontal das campanhas funcional; console sem erros. Viewport restaurada e sessão do operador preservada. Os campos novos disponíveis na amostra pertencem às visitas de homologação já identificadas na base; isso valida persistência e exibição, sem provar tráfego orgânico ou diversidade de dispositivos/localidades. Nenhum dado foi inserido, apagado ou alterado nesta revisão. [Evidência sanitizada](REAL_DATA_VALIDATION.md). [Contrato, exibição, testes e limites](DIMENSIONS.md).

## Rechecagem posterior da ingestão — 17:08 a 17:10

Em 10/12, a observação de última ingestão às 12:26 foi confirmada inicialmente. Rechecagem pelo coletor publicado gerou ACK e persistência no Supabase às 17:08:38 (HTTP) e 17:09:34/17:10:05 (navegador). n8n confirmou execuções 103599, 103600 e 103601 Succeeded. Não foi reproduzida interrupção atual; a causa dos acessos anteriores ausentes do operador permanece não confirmada. Nenhuma configuração ou credencial foi alterada. Duas aberturas de diagnóstico identificadas foram preservadas; não são tráfego orgânico e podem mudar as contagens posteriores à validação do painel. Detalhes sanitizados no [relatório da coleta](https://github.com/joaocrj/cevalente_astro/blob/main/.docs/relatorios/2026-12-10-rechecagem-receptor.md).

Registro anterior ao PR #3: a documentação ee3e84a foi primeiro enviada à branch codex/dashboard-dimensions; aquele push não era merge ou novo deploy de produção. A integração posterior e a correção publicada estão registradas no topo.

## Registros anteriores preservados

Implementação local pronta para revisão, com login visível desde a primeira tela e fluxo autenticado verificado em desktop e celular. Homologação integral dos indicadores e hospedagem protegida continuam pendentes.

Branch: feature/dashboard-demo. Base anterior à implementação: 96c224b (documentação inicial; remoto originalmente vazio). Último commit relevante de implementação: c6f4fb4. [PR #1 em rascunho](https://github.com/joaocrj/cevalente_painel/pull/1), enviado ao repositório existente, sem merge. Main contém apenas a documentação inicial; aplicação permanece na branch de desenvolvimento.

Concluído: diagnóstico real de schema/RLS/índices/funções; fundação; cliente de leitura; autenticação nativa; KPIs e agregação; filtros temporais; histórico e ranking; interface responsiva; documentação; configuração Vercel; testes críticos.

Identidade visual atualizada: logo original fornecida em public/logo-valente-br-01.png aplicada no topo da sidebar, preservando transparência e proporção. O subtítulo redundante foi removido e os textos da sidebar foram ampliados para melhorar a leitura em desktop, tablet e menu mobile. Asset incluído no build. Lint, TypeScript, testes e build aprovados. Nenhuma alteração de autenticação, consultas ou coleta nessa mudança visual.

Gráfico ajustado à referência: colunas sobrepostas, azul-claro ao fundo e azul-escuro centralizado com 62% da largura, topos retos e mesma base/escala vertical. Ordem das camadas fixada para preservar a sobreposição após alternar a legenda. Verificação com dados reais em desktop e mobile confirmou alinhamento, proporção, ordem visual, tooltip com ambas as séries e alternância funcional, sem erros JavaScript. Capturas autenticadas de revisão ficam apenas em artifacts ignorado pelo Git; nenhuma métrica foi versionada. Dados, filtros e cálculos não foram alterados.

Evidências locais: TypeScript, ESLint e build aprovados; 26 testes Vitest em 5 arquivos e 6 testes Playwright desktop/mobile aprovados, incluindo axe. Capturas de login sem credenciais verificadas em artifacts, não versionadas. Auditoria de dependências anterior sem vulnerabilidades; nenhuma dependência alterada nesta correção.

Correção de acesso: antes, o formulário ficava recolhido na área do gráfico, abaixo da primeira viewport e ausente das demais rotas. Agora App exibe Login em qualquer rota sem sessão, com campos e envio visíveis sem rolagem. Após entrar, monta o dashboard. O cabeçalho tem Entrar, com foco no e-mail. Mensagens de falha de autenticação são específicas.

Teste real pela interface, com a conta autorizada em Chrome desktop 1440×800 e mobile 390×664: login, indicadores reais, gráfico SVG, ranking, tabela diária e logout aprovados; sem overflow, erros JavaScript ou métodos de escrita nas requisições analíticas. Sessões encerradas. Credenciais, tokens, capturas autenticadas e valores corporativos não foram gravados nos testes ou repositório.

Segurança: acesso anônimo à tabela recusado com HTTP 401 em teste GET. .env.local e .agents ignorados pelo Git. Varredura de padrões de chaves secretas/JWT/tokens GitHub nos arquivos publicáveis sem ocorrências. Nenhuma escrita em dados analíticos. Nenhum mock, snapshot ou fixture é fonte alternativa no runtime.

Atualização autorizada de autenticação: em solicitação posterior, o usuário autorizou criar uma conta de acesso com senha provisória e liberar a leitura do painel. Conta criada pela API nativa de cadastro e incluída na lista privada existente. Identidade e senha não são versionadas. Nenhuma alteração de RLS, GRANTs, schema ou ingestão.

Ativação confirmada: após o clique no e-mail, email_confirmed_at foi preenchido. O redirecionamento recebido apontou para localhost:3000, mas o painel local atende em http://127.0.0.1:5173. A confirmação no Supabase foi concluída antes desse redirecionamento. Login nativo com senha e consulta mínima de pageviews sob a sessão do usuário foram aprovados; a sessão de teste foi encerrada, sem expor tokens ou dados. Não é necessário reutilizar o link nem copiar access_token.

Verificação SQL comprovou inclusão na lista e ausência de permissão authenticated para INSERT/UPDATE/DELETE de pageviews ou execução da função de ingestão. Nenhum trigger customizado em auth.users. Homologação completa dos indicadores continua pendente; autenticação e leitura real já estão verificadas.

Bloqueio de publicação: sem acesso Vercel disponível para confirmar Deployment Protection. Não houve deploy público ou protegido; não houve merge na main. Configuração e rollback documentados em DEPLOYMENT.

Decisões: dados confirmados em pageviews, únicos distintos do período, sessões com páginas iniciadas no recorte, comparação conservadora, ausência explícita de campos não disponíveis, paginação com contagem exata e limite. Consultas REST não têm snapshot transacional; completude da coleta não é garantida pelo esquema.

Ambiente local respondeu HTTP 200 em http://127.0.0.1:5173 na entrega. Para reiniciar, usar npm run dev. .env.local foi configurado apenas localmente com chave publicável e continua fora do versionamento.

Próximo passo: entrar diretamente no endereço do painel e homologar os indicadores; substituir a senha provisória por uma senha forte pelo procedimento nativo. Antes de futuros convites ou recuperação de senha, alinhar Site URL e Redirect URLs ao endereço aprovado do painel (local e depois Preview/produção), sem alterar ingestão. Depois, revisar o PR e executar Preview com proteção comprovada.

Solicitação de deploy em 10/12/2026: Vercel Authentication está habilitada em Standard Protection, exigindo usuário Vercel membro da equipe. Sem exceções de proteção ou links compartilháveis ativos. O Preview `feature/dashboard-demo` no commit `db90ab4` ficou Ready; requisição HTTP sem cookies recebeu 302 para SSO. Proteção anônima do Preview comprovada. `main` atualiza produção. Clone sem `.vercel` e sem CLI Vercel. Lint, typecheck, 29 testes Vitest e build passaram nesta preparação.

Cobertura de páginas revisada em 10/12/2026: a consulta não filtra caminhos e a agregação inclui todos os registros confirmados visíveis no período. A seção Conteúdos agora exibe a lista completa por padrão, com o título Todas as páginas; a visão geral preserva o resumo expansível. Testes isolados cobrem caminhos além da quinta posição, caminhos futuros sem catálogo no frontend e os exemplos `/oria-stay/` e `/gloria-delart/` em um segundo lote de leitura.

Limite da coleta confirmado por SELECT nos constraints existentes: o banco aceita somente `/`, `/politica-de-privacidade/`, `/venda-seu-terreno/`, `/oria-stay/` e `/gloria-delart/`. Os dois empreendimentos possuem registros confirmados na fonte; nenhum volume foi documentado. Isso não comprova coleta de todas as páginas publicadas no site, nem acesso sob a sessão de cada leitor. Novos caminhos fora da lista dependem de mudança autorizada na coleta/banco. Nenhuma estrutura, permissão ou dado foi alterado. Páginas sem registros no período não são inventadas nem recebem zero presumido.

Validação desta cobertura: ESLint, TypeScript, 29 testes Vitest, build e 8 cenários Playwright desktop/mobile aprovados, incluindo Axe na listagem completa. A revisão visual usou somente respostas sintéticas interceptadas nos testes, sem contas ou dados reais. Capturas isoladas ficam em artifacts ignorado pelo Git. Diagnóstico administrativo e teste de interface isolado não substituem homologação da coleta do site e dos indicadores sob RLS.
