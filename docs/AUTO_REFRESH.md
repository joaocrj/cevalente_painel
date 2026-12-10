# Atualização das consultas do painel — 10/12/2026

## Causa comprovada

Em 10/12, às 17:18 de Brasília, a aba publicada ainda exibia consulta das 16:58 e ingestão das 12:26. Acionar Atualizar consultou o Supabase com sucesso e exibiu ingestão das 17:14 e indicadores novos. SELECT administrativo independente confirmou o horário da fonte. Causa isolada: não havia timer, listener de foco/visibilidade ou assinatura de atualização no Dashboard; useAnalytics só buscava no início, mudança do período ou revisão manual. Não foi necessário alterar n8n, banco, RLS ou credenciais.

## Comportamento corrigido

Adicionado useAutoRefresh: consulta após 60 s do fim da anterior enquanto a aba está visível e online; também ao retornar à aba/foco e recuperar conexão. Sem consultas sobrepostas, sem timer na aba oculta, sem sessão ou em Configurações. Botão manual preservado. O mesmo refresh recalcula períodos relativos pela data atual de São Paulo, preservando datas personalizadas. Falhas conservam o aviso e os dados anteriores; não há fonte alternativa. A consulta automática não produz visitas no site.

O timer é um timeout único iniciado após cada consulta terminar, inclusive falha: não é uma sequência concorrente de intervalos. Ao ocultar a aba ele é cancelado; voltar à visibilidade dispara nova leitura. Foco e visibilidade do mesmo retorno não duplicam a consulta. Configurações, ausência de autenticação e consulta em andamento não instalam o agendamento. Timer/listeners são removidos ao desativar ou desmontar. Usa o callback atual via useEffectEvent, sem guardar período ou conta antigos. Nenhum novo pacote, WebSocket ou mudança de publicação Realtime do banco.

## Interface e operação

O status informa Atualização automática a cada 60 s com a aba visível. Última consulta e Última ingestão têm significados diferentes: consultar novamente não cria uma ingestão. O leitor continua dependendo de novas visitas consentidas ao site. Uma aba com a versão antiga precisa recarregar para receber o código novo; isso encerra a sessão em memória e exige novo login. O deploy de documentação sozinho não adicionaria esse comportamento.

## Evidências e limites

Lint, TypeScript, 41 testes Vitest, build e 12 cenários Playwright desktop/mobile aprovados, incluindo a chegada de dados após carga inicial e interrupção ao sair. Auditoria npm sem vulnerabilidades. Testes sintéticos ficam exclusivamente em tests; nenhuma fixture no runtime ou na fonte. Relógio simulado usado apenas nos testes isolados, sem alterar tempo de produção. Consulta manual real aprovada na versão publicada anterior; ciclo automático do novo build ainda não observado sob sessão real. Capturas autenticadas, tokens, credenciais e totais corporativos não versionados. Não se afirma tempo real, completude da coleta ou que a falha anterior de acessos ao site tenha a mesma causa.

Arquivos: src/hooks/useAutoRefresh.ts, src/pages/Dashboard.tsx, tests/auto-refresh.test.tsx e tests/e2e/auto-refresh.spec.ts. Reversão: reverter a correção e reconstruir o painel; botão manual permanece. Nenhum rollback SQL.


## Publicação confirmada — PR #3

O [PR #3](https://github.com/joaocrj/cevalente_painel/pull/3) integrou a documentação final ee3e84a e a correção 7ef3d13 na main, merge `93c93de27a1b095e9851f1305d157f6eb65d2884`. Preview e checks aprovados antes do merge. Vercel `dpl_6r2XYsW2h24QndvLxcSddjqvsACy`, Ready / Production / Current conferido, concluído em 10/12/2026 às 17:27:47 de Brasília, build em 9 s. Alias https://cevalente-painel.vercel.app/ respondeu HTTP 200 às 17:29; JS/CSS byte a byte iguais ao build validado (comparação SHA-256). Nova aba exibiu login e navegação corretamente; nenhum dado analítico disponível sem sessão. Headers CSP, nosniff, DENY, Referrer-Policy e Permissions-Policy preservados. URL imutável retornou HTTP 302 para SSO Vercel sem cookies. Nenhuma proteção ou variável de ambiente foi alterada.

41 testes unitários e 12 cenários de navegador aprovados; nenhum teste repetido sem alteração de código na consolidação destes recibos. A leitura automática não é monitoramento contínuo da ingestão; Última consulta e Última ingestão permanecem indicadores distintos.
