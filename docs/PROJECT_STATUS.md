# Estado do projeto — 10/12/2026

Implementação local pronta para revisão, com integração de leitura preparada para uma conta autorizada. Não considerar homologação autenticada ou hospedagem concluídas.

Branch: feature/dashboard-demo. Base anterior à implementação: 96c224b (documentação inicial; remoto originalmente vazio). Último commit relevante de implementação: c6f4fb4. [PR #1 em rascunho](https://github.com/joaocrj/cevalente_painel/pull/1), enviado ao repositório existente, sem merge. Main contém apenas a documentação inicial; aplicação permanece na branch de desenvolvimento.

Concluído: diagnóstico real de schema/RLS/índices/funções; fundação; cliente de leitura; autenticação nativa; KPIs e agregação; filtros temporais; histórico e ranking; interface responsiva; documentação; configuração Vercel; testes críticos.

Evidências locais: TypeScript aprovado; ESLint aprovado após correção; 26 testes Vitest aprovados em 5 arquivos; 4 testes Playwright aprovados em Chrome desktop 1440×1000 e mobile 390×664; axe sem violações nos critérios executados; build de produção aprovado; npm audit com zero vulnerabilidades. Capturas sem login verificadas em artifacts, não versionadas.

Segurança: acesso anônimo à tabela recusado com HTTP 401 em teste GET. .env.local e .agents ignorados pelo Git. Varredura de padrões de chaves secretas/JWT/tokens GitHub nos arquivos publicáveis sem ocorrências. Nenhuma escrita em dados analíticos. Nenhum mock, snapshot ou fixture é fonte alternativa no runtime.

Atualização autorizada de autenticação: em solicitação posterior, o usuário autorizou criar uma conta de acesso com senha provisória e liberar a leitura do painel. Conta criada pela API nativa de cadastro e incluída na lista privada existente. Identidade e senha não são versionadas. Nenhuma alteração de RLS, GRANTs, schema ou ingestão.

Ativação confirmada: após o clique no e-mail, email_confirmed_at foi preenchido. O redirecionamento recebido apontou para localhost:3000, mas o painel local atende em http://127.0.0.1:5173. A confirmação no Supabase foi concluída antes desse redirecionamento. Login nativo com senha e consulta mínima de pageviews sob a sessão do usuário foram aprovados; a sessão de teste foi encerrada, sem expor tokens ou dados. Não é necessário reutilizar o link nem copiar access_token.

Verificação SQL comprovou inclusão na lista e ausência de permissão authenticated para INSERT/UPDATE/DELETE de pageviews ou execução da função de ingestão. Nenhum trigger customizado em auth.users. Homologação completa dos indicadores continua pendente; autenticação e leitura real já estão verificadas.

Bloqueio de publicação: sem acesso Vercel disponível para confirmar Deployment Protection. Não houve deploy público ou protegido; não houve merge na main. Configuração e rollback documentados em DEPLOYMENT.

Decisões: dados confirmados em pageviews, únicos distintos do período, sessões com páginas iniciadas no recorte, comparação conservadora, ausência explícita de campos não disponíveis, paginação com contagem exata e limite. Consultas REST não têm snapshot transacional; completude da coleta não é garantida pelo esquema.

Ambiente local respondeu HTTP 200 em http://127.0.0.1:5173 na entrega. Para reiniciar, usar npm run dev. .env.local foi configurado apenas localmente com chave publicável e continua fora do versionamento.

Próximo passo: entrar diretamente no endereço do painel e homologar os indicadores; substituir a senha provisória por uma senha forte pelo procedimento nativo. Antes de futuros convites ou recuperação de senha, alinhar Site URL e Redirect URLs ao endereço aprovado do painel (local e depois Preview/produção), sem alterar ingestão. Depois, revisar o PR e executar Preview com proteção comprovada.
