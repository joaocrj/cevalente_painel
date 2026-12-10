# Design do painel CE-VALENTE

Modo da superfície: operação. Direção definida pelo briefing e pelas imagens: painel corporativo claro, azul/branco/cinza, sidebar compacta, KPIs, gráfico de barras e rankings com filtros compartilhados. A implementação respeita essa direção sem introduzir dados de apresentação.

Referência implementada: [sistema de design](docs/DESIGN_SYSTEM.md) e src/styles/globals.css. Inter local, navy #173864, ação #315fc9, fundo #f6f8fb e texto secundário #607087. Bordas discretas, raios controlados e animação apenas funcional, respeitando redução de movimento.

Visão inicial: breadcrumb, título, período/atualização, estado da consulta, KPIs e área de histórico. Sem sessão: valores indisponíveis e login integrado ao espaço do gráfico. Com dados visíveis: séries de barras reais, tabela alternativa e ranking. Sem dados: estado explícito; não desenhar barras ou métricas ilustrativas.

Desktop com navegação fixa e quatro KPIs. Tablet com dois KPIs por linha. Mobile com menu recolhido e módulos empilhados. Revisão visual por capturas reais de desktop e mobile em artifacts (não versionadas), mais auditoria de contraste e navegação.

Logotipo oficial continua pendente: wordmark tipográfico é provisório. Nenhuma cor foi declarada oficialmente institucional sem fornecimento da marca.
