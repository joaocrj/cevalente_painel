# Publicação e rollback

## Correção de atualização e documentação final — PR #3

O [PR #3](https://github.com/joaocrj/cevalente_painel/pull/3) integrou a documentação final ee3e84a e a correção 7ef3d13 na main, merge `93c93de27a1b095e9851f1305d157f6eb65d2884`. Preview e checks aprovados antes do merge. Vercel `dpl_6r2XYsW2h24QndvLxcSddjqvsACy`, Ready / Production / Current conferido, concluído em 10/12/2026 às 17:27:47 de Brasília, build em 9 s. Alias https://cevalente-painel.vercel.app/ respondeu HTTP 200 às 17:29; JS/CSS byte a byte iguais ao build validado (comparação SHA-256). Nova aba exibiu login e navegação corretamente; nenhum dado analítico disponível sem sessão. Headers CSP, nosniff, DENY, Referrer-Policy e Permissions-Policy preservados. URL imutável retornou HTTP 302 para SSO Vercel sem cookies. Nenhuma proteção ou variável de ambiente foi alterada.

Assets: `/assets/index-CrZOtoAO.js` (SHA-256 `55c06bb39b46b4048df5a7540c5b6f60b9fbd1583f5dc06f437406b96e47bdbb`) e `/assets/index-DeYhuw9o.css` (`3aed1ea4c1ec321cf66dc04dc718265a5bdd13cd2eccfe4eb712152b1235c7f6`). Os três avisos remotos mantêm a faixa Node >=24 e duas ocorrências de npm cache-dir; build aprovado.

Uma aba que já estava aberta continua com o código anterior até recarregar; recarga exige novo login pela sessão somente em memória. Na publicação inicial, o ciclo automático havia sido validado isoladamente e ainda aguardava observação autenticada; essa conferência posterior em produção e o confronto com o Supabase estão registrados em AUTO_REFRESH.md. Consulta manual real e dados novos também foram confirmados antes do deploy. Não retirar autenticação para concluir verificação.

## Publicação das dimensões — 10/12/2026

O [PR #2](https://github.com/joaocrj/cevalente_painel/pull/2) foi integrado após dois checks aprovados. Commit funcional `75511e0`; merge na main `1eb6fb60dedee28df2c267186ea4ca9fd12e1af1`. Publicação explicitamente autorizada pelo operador em 10/12/2026. Vercel `dpl_BdJqPgPiuL62iGCSgfqd1f3fiWQk`, Ready / Production / Current, concluído às 16:33:35 de Brasília. Alias [cevalente-painel.vercel.app](https://cevalente-painel.vercel.app/) associado ao mesmo commit. Recarga do alias exibiu a navegação nova e o login. Nenhuma proteção foi alterada: Standard Protection / Vercel Authentication conferidos habilitados antes do push. Isso não afirma que o domínio de produção exige SSO Vercel; o login Supabase da aplicação permanece obrigatório.

Build remoto aprovado (`tsc --noEmit && vite build`). Os três avisos correspondem à faixa Node `>=24` e a duas ocorrências do parâmetro npm `cache-dir`; não impediram a compilação. Homologação autenticada do build publicado concluída em 10/12/2026, entre 16:56 e 16:59 de Brasília. Domínios, cinco UTMs, dispositivos e país/região/cidade coincidiram com SELECTs agregados do mesmo período no Supabase. Filtros Hoje, Ontem e Últimos 7 dias, ausências, percentuais, atualização manual e navegação conferidos. Revisão em desktop 1440×900 e celular 390×844: sem overflow da página; rolagem horizontal das campanhas funcional; console sem erros. Viewport restaurada e sessão do operador preservada. Os campos novos disponíveis na amostra pertencem às visitas de homologação já identificadas na base; isso valida persistência e exibição, sem provar tráfego orgânico ou diversidade de dispositivos/localidades. Nenhum dado foi inserido, apagado ou alterado nesta revisão. [Evidência sanitizada](REAL_DATA_VALIDATION.md).

## Registro anterior de preparação

Em 10/12/2026, o painel do projeto `cevalente-painel` mostrou Vercel Authentication habilitada em Standard Protection. A descrição exige login Vercel e membro da equipe; não havia exceções de proteção nem links compartilháveis ativos. O Preview da branch `feature/dashboard-demo` ficou Ready no commit `db90ab4`; requisição sem cookies recebeu HTTP 302 para o fluxo SSO Vercel. A proteção de Preview foi confirmada. O painel informa que `main` atualiza produção. O clone não tem `.vercel` nem CLI `vercel`. Produção exige autorização explícita.

## Preparação do ambiente autorizado

1. Selecionar o projeto Vercel aprovado e o repositório existente joaocrj/cevalente_painel. Preservar qualquer produção existente.
2. Confirmar Deployment Protection no escopo de Preview e testar acesso anônimo em janela sem sessão. Login da aplicação e noindex não substituem proteção do deployment.
3. Usar Node.js 24, preset Vite, npm ci, build npm run build, saída dist. A configuração versionada é vercel.json; ela não ativa Deployment Protection.
4. Configurar VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY exclusivamente no ambiente aprovado. VITE_* integra o bundle público: somente chave publicável, nunca secret/service_role. Credenciais de usuário não são variáveis de build.
5. Administrador libera uma conta existente usando o procedimento interno já estabelecido do Supabase. Não usar este deploy como motivo para alterar RLS ou expor a lista privada.
6. Publicar a branch feature/dashboard-demo como Preview protegido. Validar proteção, login autorizado, indicadores por SQL do mesmo recorte, filtros, refresh, logout, dispositivos móveis e políticas de segurança.
7. Registrar deployment URL/ID e commit em PROJECT_STATUS antes de considerar hospedagem homologada. Publicação definitiva e merge não estão autorizados nesta entrega.

vercel.json inclui headers de conteúdo, enquadramento, referenciador, permissões de câmera/microfone/geolocalização e CSP. O destino de conexão é apenas o Supabase existente; estilos inline são necessários aos gráficos. Validar esses headers no Preview antes de produção. Rotas com hash dispensam rewrite de SPA.

## Rollback

Sem mudanças no banco, não existe rollback SQL. Não executar reset ou force push. Para alterações já integradas, usar git revert do commit de implementação após revisão e reconstruir. O commit inicial 96c224b contém somente documentação e é o ponto de referência anterior à aplicação.

Se houver deploy autorizado, manter o deployment anterior conhecido e reatribuir o ambiente ao build aprovado pelo procedimento do painel Vercel; confirmar que proteção e variáveis permanecem corretas. Se for o primeiro Preview, retirar esse Preview pelo procedimento da equipe sem afetar produção. Validar login/leitura novamente. Não considerar restauração de código como restauração de permissões, pois nenhuma permissão foi alterada.

Referências oficiais consultadas: [configuração](https://vercel.com/docs/project-configuration) e [Deployment Protection](https://vercel.com/docs/deployment-protection).
