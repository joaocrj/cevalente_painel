# Design do painel CE-VALENTE

Modo da superfície: operação. Direção definida pelo briefing e pelas imagens: painel corporativo claro, azul/branco/cinza, sidebar compacta, KPIs, gráfico de barras e rankings com filtros compartilhados. A implementação respeita essa direção sem introduzir dados de apresentação.

Referência implementada: [sistema de design](docs/DESIGN_SYSTEM.md) e src/styles/globals.css. Inter local, navy #173864, ação #315fc9, fundo #f6f8fb e texto secundário #607087. Bordas discretas, raios controlados e animação apenas funcional, respeitando redução de movimento.

Visão inicial sem sessão: tela dedicada de login, com e-mail, senha e botão de envio dentro da primeira viewport; cabeçalho com ação Entrar. Após autenticação: breadcrumb, título, período/atualização, estado da consulta, KPIs, histórico de barras/tabela e ranking. Sem dados: estado explícito; não desenhar barras ou métricas ilustrativas.

Desktop com navegação fixa e quatro KPIs. Tablet com dois KPIs por linha. Mobile com menu recolhido e módulos empilhados. Revisão visual por capturas reais de desktop e mobile em artifacts (não versionadas), mais auditoria de contraste e navegação.

Logo fornecida pelo usuário em public/logo-valente-br-01.png aplicada no topo da sidebar, substituindo a identificação tipográfica provisória. Original branco/transparente preservado em proporção 350:72; o subtítulo redundante do painel foi removido. A tipografia da navegação lateral foi ampliada para melhorar a leitura. Nenhuma cor da interface foi declarada oficialmente institucional sem fornecimento da marca.
