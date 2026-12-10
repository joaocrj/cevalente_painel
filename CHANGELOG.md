# Changelog

## Validação da atualização automática em produção — 2026-12-10

- Após recarga e autenticação, a consulta automática foi observada no alias de produção sem clique manual.
- As telas de origens/UTMs, dispositivos e localização, bem como os indicadores gerais, coincidiram com agregados somente leitura do Supabase real no recorte conferido.
- Última consulta e última ingestão foram comparadas separadamente. Nenhuma escrita ou alteração de runtime ocorreu nesta validação.

## Dimensões da audiência — 2026-12-10

- Leitura dos novos campos existentes no Supabase: domínio referenciador, cinco UTMs, dispositivo e geografia aproximada.
- Páginas Origens de tráfego, Dispositivos e Localização com tabelas acessíveis e filtros compartilhados; visão geral com disponibilidade dinâmica.
- Ausências explícitas e participação sobre todas as visualizações confirmadas do período, sem inferir tráfego direto, computador ou localização.
- Lint, tipos, 36 testes unitários, build e 10 cenários de navegador desktop/mobile aprovados; dados reais não são versionados.


## Aparência do gráfico — 2026-12-10

- Colunas sobrepostas com azul-claro ao fundo e azul-escuro mais estreito e centralizado à frente, com topos retos e mesma base, conforme referência fornecida.
- Dados, filtros e cálculos preservados; legenda acompanha as cores das séries.

## Identidade visual — 2026-12-10

- Aplicada a logo branca/transparente fornecida pelo usuário no topo do menu lateral, com proporções originais e texto alternativo; subtítulo do painel preservado.

## Correção de acesso na interface — 2026-12-10

- Login exibido diretamente ao abrir qualquer rota sem sessão, com e-mail, senha e botão de entrada visíveis na primeira tela em desktop e celular.
- Botão Entrar no cabeçalho leva o foco ao formulário; login deixou de depender da área do gráfico e da rolagem da Visão Geral.
- Mensagens específicas para credenciais inválidas, confirmação de e-mail pendente e limite de tentativas.
- Proteção antes da renderização dos indicadores; logout retorna à tela de acesso. Nenhuma alteração de permissões ou coleta.

## Atualização de acesso — 2026-12-10

- Confirmada ativação do e-mail e verificados login com senha e leitura mínima de dados sob RLS; sessão de teste encerrada. Redirecionamento recebido para a porta 3000 não corresponde ao endereço local do painel na porta 5173.
- Mediante solicitação expressa posterior, criada uma conta por Auth nativo e incluída na lista privada de leitores existente.
- Confirmação de e-mail enviada; ativação pelo titular e homologação autenticada pendentes.
- Verificada ausência de permissões de escrita analítica e de execução da ingestão para o papel da conta. Coleta, schema, RLS e GRANTs preservados; nenhuma credencial versionada.

## 0.1.0 — 2026-12-10

- Diagnóstico de leitura do repositório e das estruturas reais Supabase, RLS, permissões, índices e limitações.
- Fundação React/Vite/TypeScript/Tailwind com Inter local, Lucide e Recharts sob demanda.
- Login nativo e cliente de leitura com restrição de destinos, tabelas e métodos REST.
- Indicadores de visualizações confirmadas, visitantes e sessões distintos, média por visitante, série diária e ranking de caminhos.
- Filtros civis no fuso de São Paulo, paginação completa validada, abortos e atualização manual.
- Estados de indisponibilidade, acesso não comprovado, vazio, erro, carregamento e dados desatualizados.
- Navegação responsiva, configurações informativas, tabela acessível e revisão de contraste.
- Testes de cálculos, limites temporais, paginação, segurança, estados e navegação/acessibilidade em desktop e mobile.
- Documentação técnica e procedimentos de implantação protegida e rollback. Sem escrita no banco ou publicação em produção.


## 10/12/2026 — Publicação das dimensões

PR #2 integrado em 1eb6fb6; deploy de produção dpl_BdJqPgPiuL62iGCSgfqd1f3fiWQk Ready/Current. Navegação e três seções homologadas sob sessão real, com confronto SQL e revisão desktop/mobile. Campos novos da amostra identificados como homologação; ausências históricas preservadas. Ver docs/DIMENSIONS.md.

Rechecagem posterior às 17:08–17:10 confirmou entrega atual de HTTP e navegador ao n8n/Supabase. Estado inicial de última ingestão às 12:26 preservado como histórico; causa dos acessos anteriores ausentes não determinada. Sem correção funcional ou de configuração. Documentação final consolidada para commit/push na branch de desenvolvimento.


## 10/12/2026 — Atualização automática do painel

Corrigida permanência de consulta antiga em abas abertas: leitura automática após 60 s, retorno à aba/foco e reconexão, com pausa na aba oculta e sem sobrepor consultas. Atualizar manual preservado; períodos relativos recalculados. 41 testes unitários, 12 cenários de navegador, lint, tipos, build e auditoria npm aprovados. Nenhuma mudança de banco, acesso ou dependências.

Publicação confirmada pelo PR #3, merge 93c93de, Vercel 6r2XYsW2h Ready/Production às 17:27:47. Documentação ee3e84a integrada à main. HTTP 200 no alias, JS/CSS iguais ao build testado e SSO da URL imutável preservado. Recibos em docs/DEPLOYMENT.md.
