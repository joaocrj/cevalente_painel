# Publicação e rollback

## Situação desta entrega

Em 10/12/2026, o painel Vercel confirmou que o projeto `cevalente-painel` existe, mas informa que não há deployment de produção e que a branch `main` atualiza produção. A página Deployment Protection carregou apenas o título, sem mostrar o estado das proteções; portanto, a proteção de Preview permanece não verificada. O clone local não tem `.vercel` nem CLI `vercel`. Nenhum deploy foi iniciado. Não criar projeto nem conectar repositório como alternativa automática. Produção exige autorização explícita.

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
