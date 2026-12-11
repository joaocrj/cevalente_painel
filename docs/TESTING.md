# Testes e homologação

## Validação autenticada em produção com Supabase real — 10/12/2026

Após o operador recarregar a página e autenticar novamente, o alias de produção exibiu a atualização automática sem clique no botão Atualizar. A leitura visível avançou de 17:50 para 17:51 e, em nova conferência, para 17:54 (horário de Brasília). O período permaneceu em Últimos 7 dias. Foram conferidas Visão geral, Origens de tráfego, Dispositivos e Localização; totais, agrupamentos e ausências coincidiram com agregados obtidos por SELECT independente no projeto Supabase real.

A referência foi calculada em public.cev_analytics_pageviews com pageview_received=true, page_started_at a partir de 2026-12-04T03:00:00Z e até o momento da consulta, limitado a 2026-12-11T03:00:00Z. Foram comparados visualizações, visitantes e sessões distintos, cobertura, domínios, combinações integrais das cinco UTMs, categorias de dispositivos e agrupamentos de país/região/cidade. Nenhum valor corporativo foi persistido na documentação.

A interface mostrava última ingestão em 17:49; SELECT max(ingested_at) em public.cev_analytics_events confirmou 2026-12-10T20:49:01.730712Z (17:49:01 em Brasília). A agregação independente foi consultada às 20:53:58Z. A atualização da consulta não criou visita nem nova ingestão; não houve escrita, fixture, alteração de código, banco, permissão, credencial, n8n ou publicação. A amostra contém visitas de homologação previamente identificadas e não prova tráfego orgânico ou completude da coleta. Evidência detalhada sem métricas corporativas em REAL_DATA_VALIDATION.md e no relatório do repositório Astro.

## Atualização automática — 10/12/2026

41 testes Vitest em 7 arquivos e 12 cenários Playwright desktop/mobile aprovados. Cinco casos unitários novos cobrem espera de 60 s após término, ausência de sobreposição, foco/visibilidade deduplicados, aba oculta, offline/online, logout/desmontagem e callback recente sem reiniciar timer. Novo E2E usa relógio e REST/autenticação sintéticos somente no teste: uma linha chega após a carga inicial, aparece na nova consulta automática, entra no detalhe de dispositivos e não há nova leitura após logout. Apenas GET nas consultas analíticas. Lint, TypeScript, build e auditoria npm aprovados.

Em 10/12, às 17:18 de Brasília, a aba publicada ainda exibia consulta das 16:58 e ingestão das 12:26. Acionar Atualizar consultou o Supabase com sucesso e exibiu ingestão das 17:14 e indicadores novos. SELECT administrativo independente confirmou o horário da fonte. Causa isolada: não havia timer, listener de foco/visibilidade ou assinatura de atualização no Dashboard; useAnalytics só buscava no início, mudança do período ou revisão manual. Não foi necessário alterar n8n, banco, RLS ou credenciais. Não foram gravados totais corporativos ou credenciais nos documentos/testes. No registro original, a atualização manual sob sessão real estava validada e o ciclo automático havia sido verificado apenas isoladamente; a observação autenticada posterior em produção está documentada acima.

Executar npm ci, npm run typecheck, npm run lint, npm test e npm run build. Playwright: npm run test:e2e (Chrome local instalado; em outro ambiente, instalar o navegador exigido ou ajustar channel). Não usar credenciais de usuário nos testes versionados.

## Cobertura automatizada

- Datas civis: fronteira UTC/São Paulo, períodos equivalentes, ano/mês, data bissexta, início histórico do horário de verão, datas inválidas/futuras e limite de 366 dias.
- Agregação: recebimento confirmado, intervalo semiaberto, visitantes distintos entre dias, sessões distintas, ranking e participação, dias sem registros, razões indefinidas e comparação sem base.
- Serviço: mais de uma página, contagem exata, truncamento, alteração de contagem, resposta ambígua sob RLS, falha de conexão e permissão.
- Segurança: bloqueio de métodos de escrita, RPC de ingestão, tabela de IPs e destinos externos. GET permitido preservado.
- Componentes: sem zero antes de login, sem totais com acesso não comprovado, zero real em período sem registros e razão indisponível.
- Regressão atual em browser desktop/mobile: formulário e envio visíveis na primeira viewport em qualquer rota, ação Entrar com foco no e-mail, navegação móvel por teclado, erro de credenciais via resposta isolada de teste, ausência de overflow e ausência de consultas analíticas antes da autenticação. Filtros/abas/configurações também foram testados na implementação inicial; dados e fórmulas permanecem cobertos pelos testes isolados.
- Axe WCAG 2 A/AA e 2.1 AA em desktop/mobile.

Fixtures isoladas ficam somente em tests; não são importadas por src, não entram no build e não são inseridas no banco. Não existe captura de dados corporativos no repositório. Capturas de tela sem login são locais em artifacts, ignoradas pelo Git.

## Evidências e limites

Na correção de acesso: 26 testes Vitest em 5 arquivos; 6 regressões Playwright (3 cenários × desktop/mobile); TypeScript, ESLint e build. Nenhuma dependência alterada; auditoria anterior sem vulnerabilidades. GET anônimo à tabela recusado com HTTP 401 na implementação inicial. Resultados registrados em PROJECT_STATUS. Build/tipos/testes isolados não substituem validação real.

Validação real adicional: login pela interface com a conta autorizada, indicadores, gráfico, ranking, tabela e logout passaram em desktop e mobile. Sem erros JavaScript, overflow ou escrita analítica. Execução efêmera sem traces, capturas autenticadas ou credenciais em arquivos. Os testes versionados não contêm contas reais nem consultam dados corporativos.

Revisão visual posterior das colunas: verificados com dados reais em desktop/mobile os centros coincidentes, a mesma base, a largura interna de 62%, o tooltip com as duas séries e a ordem das camadas depois de ocultar/reativar a legenda. Capturas locais desse gráfico existem somente em artifacts, ignorado pelo Git; não publicar dados corporativos no PR. Sessões de revisão encerradas. Lint, TypeScript e build executados para a mudança visual; cálculos e consultas preservados.

Revisão da sidebar: subtítulo redundante ausente, logo preservada com dimensões explícitas e rótulos ampliados para navegação, contexto, aviso de segurança e versão. Lint, TypeScript, 26 testes Vitest, build e 6 testes Playwright desktop/mobile passaram; auditoria Axe permaneceu sem violações nos cenários cobertos. Nenhuma consulta, cálculo ou permissão foi alterada.

Autenticação real verificada: após confirmação por e-mail, login com senha retornou sessão válida e uma consulta mínima de pageviews sob RLS encontrou registros visíveis. Sessão de teste encerrada, sem tokens ou valores corporativos nos logs. A página de destino incorreta em localhost:3000 não impediu a confirmação no servidor; acesso ao painel deve ocorrer diretamente em http://127.0.0.1:5173. Confronto completo dos KPIs com SQL do mesmo período continua pendente. Não foram usados privilégios administrativos para alimentar o frontend.

Procedimento de homologação: entrar com conta autorizada; selecionar período dentro da cobertura; comparar count de páginas confirmadas, distinct visitante/sessão/path e group by data civil; conferir fronteiras; trocar para intervalo vazio e validar zeros apenas com acesso comprovado; simular offline, refresh e mudança rápida de filtros; confirmar aviso de desatualização; sair e confirmar remoção imediata dos dados. Comparações requerem período encerrado e histórico anterior suficiente. Nenhum teste deve modificar dados de origem.

Auditoria automática não substitui teste com leitor de tela, rede real, múltiplos navegadores e proteção do Preview. Não considerar essas etapas aprovadas sem executá-las.

## Cobertura de todas as páginas — 10/12/2026

- Agregação: todos os caminhos recebidos, inclusive os exemplos `/oria-stay/` e `/gloria-delart/` e caminhos futuros sintéticos; soma das visualizações do ranking igual ao total do período, sem catálogo fixo no frontend.
- Serviço: exemplos posicionados após o primeiro lote de 500 registros; nenhum filtro por caminho nas consultas. Contagem exata, truncamento e limites seguros continuam preservados.
- Componentes: Conteúdos lista todos os caminhos imediatamente; resumo da visão geral permite expandir e recolher, inclusive além da quinta posição.
- Browser desktop/mobile: login e respostas REST interceptados exclusivamente em `tests/e2e/ranking.spec.ts`, com sessão e registros sintéticos. Sete caminhos exibidos sem corte, sem overflow, sem erros JavaScript, somente GET nas consultas analíticas e Axe sem violações. Capturas com esses dados de teste ficam em artifacts, fora do versionamento. Nenhuma fixture é carregada pelo build ou inserida na fonte.

Resultado: lint, typecheck, 29 testes Vitest, build e 8 cenários Playwright aprovados. Na primeira execução do teste novo, o navegador não conseguia ler Content-Range da resposta sintética; a fixture foi corrigida para expor o cabeçalho CORS. Nenhum controle do cliente foi flexibilizado.

Preparação de deploy em 10/12/2026: `npm run lint`, `npm run typecheck`, `npm test` (29 testes) e `npm run build` passaram. No Vercel, Vercel Authentication / Standard Protection está habilitado; sem exceções nem links compartilháveis. O Preview da branch, no commit `db90ab4`, ficou Ready; `curl -I` sem cookies recebeu HTTP 302 para o SSO. O deployment esteve protegido contra acesso anônimo.

Inspeção real somente por SELECT: constraints limitam a fonte aos cinco caminhos documentados em PROJECT_STATUS; existência de registros confirmados dos dois empreendimentos verificada sem publicar volumes. Não houve confronto numérico completo com SQL nem nova autenticação real nesta revisão. Não se afirma cobertura de páginas fora desses constraints, páginas sem instrumentação ou todos os acessos efetivamente ocorridos no site.

## Dimensões de audiência — 10/12/2026

Lint, typecheck, build e 36 testes Vitest passaram. Os 10 cenários Playwright desktop/mobile passaram após a última alteração, com Axe sem violações nos três detalhamentos, ausência de overflow/erros JavaScript e apenas GET analítico. Novo cenário cobre referenciadores, cinco UTMs, classificação, países/regiões/cidades, filtros, dados antigos nulos e rolagem horizontal. Capturas sintéticas em artifacts revisadas e ignoradas pelo Git. Uma repetição inicialmente encontrou o próprio servidor de revisão em outra porta; ele foi encerrado e o E2E repetido sem flexibilizar o bloqueio do Vite.

Os testes de agregação cobrem denominador com ausentes, campos geográficos parciais, campanhas por combinação completa, cidades homônimas, recorte temporal, pageviews não confirmadas, período vazio e objeto sem acesso comprovado. Testes de autenticação, paginação/limite, caminhos e bloqueio de escrita anteriores preservados. Nenhuma fixture entrou na fonte ou no build. Homologação autenticada do novo SELECT e confronto SQL concluídos posteriormente, conforme o registro de validação real abaixo. A validação da versão anterior sem dimensões permanece histórica. [Entrega](DIMENSIONS.md).


## Publicação do painel — 10/12/2026

O [PR #2](https://github.com/joaocrj/cevalente_painel/pull/2) foi integrado após dois checks aprovados. Commit funcional `75511e0`; merge na main `1eb6fb60dedee28df2c267186ea4ca9fd12e1af1`. Publicação explicitamente autorizada pelo operador em 10/12/2026. Vercel `dpl_BdJqPgPiuL62iGCSgfqd1f3fiWQk`, Ready / Production / Current, concluído às 16:33:35 de Brasília. Alias [cevalente-painel.vercel.app](https://cevalente-painel.vercel.app/) associado ao mesmo commit. Recarga do alias exibiu a navegação nova e o login. Nenhuma proteção foi alterada: Standard Protection / Vercel Authentication conferidos habilitados antes do push. Isso não afirma que o domínio de produção exige SSO Vercel; o login Supabase da aplicação permanece obrigatório.

Build Vercel aprovado em 10 segundos. A versão nova foi observada no alias após recarga. Após login privado pelo operador, comparação das tabelas com SQL concluída conforme o registro abaixo.


## Validação real das dimensões — 10/12/2026

Homologação autenticada do build publicado concluída em 10/12/2026, entre 16:56 e 16:59 de Brasília. Domínios, cinco UTMs, dispositivos e país/região/cidade coincidiram com SELECTs agregados do mesmo período no Supabase. Filtros Hoje, Ontem e Últimos 7 dias, ausências, percentuais, atualização manual e navegação conferidos. Revisão em desktop 1440×900 e celular 390×844: sem overflow da página; rolagem horizontal das campanhas funcional; console sem erros. Viewport restaurada e sessão do operador preservada. Os campos novos disponíveis na amostra pertencem às visitas de homologação já identificadas na base; isso valida persistência e exibição, sem provar tráfego orgânico ou diversidade de dispositivos/localidades. Nenhum dado foi inserido, apagado ou alterado nesta revisão. [Evidência sanitizada](REAL_DATA_VALIDATION.md).


## Rechecagem posterior da coleta — 17:08 a 17:10

Em 10/12, a observação de última ingestão às 12:26 foi confirmada inicialmente. Rechecagem pelo coletor publicado gerou ACK e persistência no Supabase às 17:08:38 (HTTP) e 17:09:34/17:10:05 (navegador). n8n confirmou execuções 103599, 103600 e 103601 Succeeded. Não foi reproduzida interrupção atual; a causa dos acessos anteriores ausentes do operador permanece não confirmada. Nenhuma configuração ou credencial foi alterada. Duas aberturas de diagnóstico identificadas foram preservadas; não são tráfego orgânico e podem mudar as contagens posteriores à validação do painel. Detalhes sanitizados no [relatório da coleta](https://github.com/joaocrj/cevalente_astro/blob/main/.docs/relatorios/2026-12-10-rechecagem-receptor.md).

O teste de navegador exigiu aceite de analytics atual na aba de diagnóstico e foi encerrado por rejeição/revogação e fechamento da aba. A escolha desse teste não comprova a preferência nem bloqueios do navegador do operador. Nenhum fallback, dado administrativo ou teste foi incorporado ao runtime do painel. A validação anterior das três seções permanece vinculada ao recorte e aos registros observados entre 16:56 e 16:59.


## Publicação confirmada — PR #3

O [PR #3](https://github.com/joaocrj/cevalente_painel/pull/3) integrou a documentação final ee3e84a e a correção 7ef3d13 na main, merge `93c93de27a1b095e9851f1305d157f6eb65d2884`. Preview e checks aprovados antes do merge. Vercel `dpl_6r2XYsW2h24QndvLxcSddjqvsACy`, Ready / Production / Current conferido, concluído em 10/12/2026 às 17:27:47 de Brasília, build em 9 s. Alias https://cevalente-painel.vercel.app/ respondeu HTTP 200 às 17:29; JS/CSS byte a byte iguais ao build validado (comparação SHA-256). Nova aba exibiu login e navegação corretamente; nenhum dado analítico disponível sem sessão. Headers CSP, nosniff, DENY, Referrer-Policy e Permissions-Policy preservados. URL imutável retornou HTTP 302 para SSO Vercel sem cookies. Nenhuma proteção ou variável de ambiente foi alterada.

41 testes unitários e 12 cenários de navegador aprovados; nenhum teste repetido sem alteração de código na consolidação destes recibos. A leitura automática não é monitoramento contínuo da ingestão; Última consulta e Última ingestão permanecem indicadores distintos.

## Página principal consolidada — 11/12/2026

Validação local na branch `feat/overview-sections`: `npm run lint`, `npm run typecheck`, `npm test` (41 testes), `npm run build` e `npm run test:e2e` (12 cenários desktop/mobile) aprovados. `npm audit --audit-level=high`: nenhuma vulnerabilidade encontrada; consulta ao registro executada com acesso de rede autorizado após falha inicial no sandbox.

O cenário de dimensões verifica presença simultânea dos seis boxes, remoção de Disponibilidade dos dados, duas colunas para origens e localização no desktop e empilhamento no celular. Confere foco e posição na viewport após os links do menu, clique repetido em Visão geral, retorno pelo histórico após Configurações, manutenção dos KPIs e ausência de novas leituras ao navegar entre seções. Filtro Ontem, ausências, agrupamentos e rolagem horizontal de UTMs também conferidos. Axe WCAG 2 A/AA e 2.1 AA sem violações nos cenários existentes.

Revisão visual em 1440×1000 e 390×664 com screenshots locais ignorados pelo Git em `artifacts/`. Dados e sessão sintéticos interceptados exclusivamente nos testes; nenhuma consulta à fonte real, alteração no banco ou flexibilização de acesso. Testes unitários de dimensões preservam a verificação de que acesso não comprovado não revela tabelas ou contagens. A versão em produção não foi alterada nem homologada novamente nesta entrega.
