# Arquitetura

SPA React/Vite/TypeScript. Tailwind v4 com plugin Vite e tokens no CSS; componentes próprios pequenos, sem instalar shadcn para controles que já têm equivalente nativo acessível. Recharts é carregado sob demanda quando há registros. Lucide é o sistema de ícones. Inter é hospedada pelo próprio build, somente subconjunto latino.

```text
src/
  components/dashboard/  filtros, login, indicadores, gráfico, ranking, disponibilidade
  components/ui/         estados vazios e ajuda contextual
  layouts/               navegação responsiva e cabeçalho
  pages/                 visão geral e configurações
  hooks/                 autenticação e ciclo das consultas
  services/              consultas Supabase somente de leitura
  lib/                   cliente e bloqueio de requisições não permitidas
  types/                 projeções das colunas reais e tipos analíticos
  utils/                 datas civis e agregações puras
  styles/                tokens e responsividade
tests/                   testes isolados e E2E sem credenciais
docs/                    referência de continuidade
```

Fluxo: filtro civil → limites UTC com regras IANA → hook autenticado → serviço paginado → agregação pura → componentes. Sessões Supabase ficam em memória. O SDK renova tokens; recarregar a página exige novo login. Login não cria contas nem modifica mecanismos de autenticação.

As rotas locais são hashes, suportando voltar/avançar sem configuração especial de servidor. Visão Geral mostra indicadores/histórico/ranking; Conteúdos e Origens exibem os módulos correspondentes. Configurações mostra a conexão sem credenciais. Relatórios aparece desabilitado e identificado como futuro.

Sem sessão, App renderiza a página Login em qualquer rota. O formulário fica visível imediatamente, sem depender de cards de indicadores ou do gráfico. O cabeçalho oferece Entrar e direciona o foco ao e-mail. Após autenticação nativa, o dashboard e suas consultas são montados; sair retorna ao formulário e desmonta os dados.

Consultas no carregamento após login, troca de filtro e atualização manual. AbortController cancela requisições obsoletas. Dados de outro filtro ou usuário nunca são renderizados após a troca. Não há cache persistente de dados: em atualização do mesmo período, a última resposta pode permanecer em memória; falha gera aviso explícito de desatualização. Sair limpa os dados da interface.

O serviço lê páginas em lotes de 500 com contagem exata, ordem por data + ID, filtro semiaberto e corte capturado no início. Conta inconsistente, duplicatas, truncamento ou mais de 100.000 linhas são erros, sem totais parciais. Consultas REST independentes não constituem transação: mudanças mantendo a mesma contagem podem não ser detectadas. A solução de produção para isso seria uma RPC agregada com snapshot, mediante autorização específica, nunca executada nesta etapa.

O frontend possui bloqueio adicional de escrita em REST e permite somente duas tabelas analíticas. Essa barreira é proteção contra regressões no cliente; RLS/GRANTs do banco continuam sendo a fronteira de segurança.

## Dimensões — 10/12/2026

O serviço acrescenta os 12 campos da projeção existente de pageviews à mesma leitura paginada. aggregateDimensions recebe apenas as páginas confirmadas do recorte atual e devolve coberturas e agrupamentos puros. AudienceDetails/DimensionTable apresentam as rotas sources, devices e location; DataAvailability resume a cobertura na visão geral. Nenhuma fonte, cache persistente ou chamada de escrita adicional. [Contrato](DIMENSIONS.md).
