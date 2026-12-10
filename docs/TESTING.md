# Testes e homologação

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

Preparação de deploy em 10/12/2026: `npm run lint`, `npm run typecheck`, `npm test` (29 testes) e `npm run build` passaram. No Vercel, Vercel Authentication / Standard Protection está habilitado; uma janela privada foi redirecionada ao login da equipe ao abrir a URL de deployment. Nenhuma exceção de proteção ou link compartilhável ativo foi mostrado. Falta repetir o teste anônimo no Preview gerado pela branch.

Inspeção real somente por SELECT: constraints limitam a fonte aos cinco caminhos documentados em PROJECT_STATUS; existência de registros confirmados dos dois empreendimentos verificada sem publicar volumes. Não houve confronto numérico completo com SQL nem nova autenticação real nesta revisão. Não se afirma cobertura de páginas fora desses constraints, páginas sem instrumentação ou todos os acessos efetivamente ocorridos no site.
