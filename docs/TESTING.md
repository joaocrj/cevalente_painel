# Testes e homologação

Executar npm ci, npm run typecheck, npm run lint, npm test e npm run build. Playwright: npm run test:e2e (Chrome local instalado; em outro ambiente, instalar o navegador exigido ou ajustar channel). Não usar credenciais de usuário nos testes versionados.

## Cobertura automatizada

- Datas civis: fronteira UTC/São Paulo, períodos equivalentes, ano/mês, data bissexta, início histórico do horário de verão, datas inválidas/futuras e limite de 366 dias.
- Agregação: recebimento confirmado, intervalo semiaberto, visitantes distintos entre dias, sessões distintas, ranking e participação, dias sem registros, razões indefinidas e comparação sem base.
- Serviço: mais de uma página, contagem exata, truncamento, alteração de contagem, resposta ambígua sob RLS, falha de conexão e permissão.
- Segurança: bloqueio de métodos de escrita, RPC de ingestão, tabela de IPs e destinos externos. GET permitido preservado.
- Componentes: sem zero antes de login, sem totais com acesso não comprovado, zero real em período sem registros e razão indisponível.
- Browser desktop/mobile: filtros, formulário customizado, explicação dos dados, abas, login sem enviar credenciais, configurações, histórico da navegação, ausência de overflow e ausência de chamadas REST antes da autenticação.
- Axe WCAG 2 A/AA e 2.1 AA em desktop/mobile.

Fixtures isoladas ficam somente em tests; não são importadas por src, não entram no build e não são inseridas no banco. Não existe captura de dados corporativos no repositório. Capturas de tela sem login são locais em artifacts, ignoradas pelo Git.

## Evidências e limites

Execução final: 26 testes Vitest em 5 arquivos e 4 testes Playwright aprovados; TypeScript, ESLint e build aprovados; npm audit sem vulnerabilidades. GET anônimo à tabela recusado com HTTP 401. Resultados e commit registrados em PROJECT_STATUS. Inspeção SQL confirmou integridade das identidades, timestamps e recebimento dos registros disponíveis sem publicar números corporativos. Build/tipos/testes não equivalem à homologação autenticada.

Autenticação real verificada: após confirmação por e-mail, login com senha retornou sessão válida e uma consulta mínima de pageviews sob RLS encontrou registros visíveis. Sessão de teste encerrada, sem tokens ou valores corporativos nos logs. A página de destino incorreta em localhost:3000 não impediu a confirmação no servidor; acesso ao painel deve ocorrer diretamente em http://127.0.0.1:5173. Confronto completo dos KPIs com SQL do mesmo período continua pendente. Não foram usados privilégios administrativos para alimentar o frontend.

Procedimento de homologação: entrar com conta autorizada; selecionar período dentro da cobertura; comparar count de páginas confirmadas, distinct visitante/sessão/path e group by data civil; conferir fronteiras; trocar para intervalo vazio e validar zeros apenas com acesso comprovado; simular offline, refresh e mudança rápida de filtros; confirmar aviso de desatualização; sair e confirmar remoção imediata dos dados. Comparações requerem período encerrado e histórico anterior suficiente. Nenhum teste deve modificar dados de origem.

Auditoria automática não substitui teste com leitor de tela, rede real, múltiplos navegadores e proteção do Preview. Não considerar essas etapas aprovadas sem executá-las.
