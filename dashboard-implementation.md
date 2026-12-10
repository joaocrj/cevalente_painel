# Implementação do painel

- [x] Inspecionar repositório e esquema Supabase, RLS, funções, índices e disponibilidade.
- [x] Configurar aplicação e documentação técnica contínua.
- [x] Integrar login existente e leitura paginada sem acesso a IPs.
- [x] Implementar cálculos, filtros de São Paulo e estados explícitos.
- [x] Construir visão geral responsiva, gráficos e ranking conectado à consulta real.
- [x] Validar tipos, lint, cálculos, build, segurança e renderização sem login; homologação autenticada pendente.
- [x] Versionar e preparar PR #1 em rascunho, sem merge.
- [x] Criar conta e incluir na lista de leitores em solicitação posterior expressamente autorizada.
- [x] Confirmar ativação do e-mail e validar login real com leitura mínima sob RLS.
- [x] Corrigir descoberta do formulário: login direto na primeira viewport e validação completa de entrada/dados/logout em desktop e celular.
- [ ] Homologar indicadores e publicar Preview somente com proteção comprovada.

Autenticação e leitura reais verificadas. O redirecionamento do e-mail para localhost:3000 não impediu a confirmação; o painel local atende em 127.0.0.1:5173. Não alterar RLS, GRANTs ou ingestão. Acesso Vercel e proteção do Preview ainda não disponíveis para verificação. Nenhuma publicação foi realizada.

## Dimensões da audiência — 10/12/2026

- [x] Ler os 12 campos existentes sem alterar banco ou permissões.
- [x] Exibir origens/UTMs, dispositivos e país/região/cidade com estados explícitos.
- [x] Validar agregação, filtros, acessibilidade e desktop/mobile com testes isolados.
- [x] Atualizar documentação do contrato, cálculos, estado e testes.
- [ ] Homologar as novas telas sob sessão real e revisar o novo PR; produção depende de autorização explícita.

[Detalhes](docs/DIMENSIONS.md). O PR anterior #1 já foi integrado; os registros acima descrevem suas etapas históricas.
