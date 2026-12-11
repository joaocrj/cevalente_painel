# Sistema de design

Referência: distribuição e proposta das imagens fornecidas. O visual usa navegação lateral azul profundo, área de trabalho clara, cards de borda discreta e hierarquia orientada à consulta. Não copia números ou nomes das imagens.

Tokens centralizados em src/styles/globals.css, bloco @theme. Azul institucional de interface #173864 (não declarado como cor oficial da marca), ação #315fc9, barras #557feb e #163681, fundo #f6f8fb, texto principal #24334a, texto secundário #607087 e borda #e4e9f0. Positivo verde, negativo vermelho, neutro cinza somente quando sustentados pelo cálculo.

Colunas do histórico sobrepostas conforme referência: visualizações em azul-claro ao fundo; visitantes em azul-escuro à frente, centralizados com 62% da largura externa. Topos retos, base e escala vertical compartilhadas. Largura externa responsiva limitada a 56 px; os dois eixos categóricos coincidentes evitam soma ou empilhamento dos valores. Séries, tooltip e tabela mantêm os dados reais.

Inter local, pesos 400/500/600/700, subconjunto latino. Números tabulares. Títulos principais com tracking discreto; indicadores com destaque próprio. Ritmo de espaços baseado em 4/8/12/16/24/32. Cards com bordas e raios 11–12 px; controles 6–7 px. Sem gradientes decorativos ou imagens desnecessárias. Logo fornecida pelo usuário: public/logo-valente-br-01.png (350×72, branca com transparência). Aplicada no topo da sidebar sobre o azul, sem filtros, recortes ou distorção, com alt CE-VALENTE e largura máxima de 174 px. Subtítulo redundante removido. Rótulos da sidebar usam escala ampliada, com navegação em 13 px, contexto em 11–12 px e informações auxiliares em 10–11 px.

Desktop: lateral fixa de 232 px, quatro KPIs e gráfico largo. Abaixo, lista completa de páginas e tipos de dispositivo lado a lado; domínios e campanhas em duas colunas; localização (países, regiões e cidades) em grade de duas colunas. Até 1000 px: dois KPIs por linha e módulos empilhados. Até 760 px: menu recolhido e navegação móvel. Até 420 px: controles compactos, texto sem overflow e formulário personalizado contido na viewport. As seções analíticas estão na página principal, com atalhos do menu por hash, foco acessível e rolagem suave que respeita redução de movimento. Configurações permanece em tela própria.

Estados explícitos de foco, hover, disabled, vazio, erro, carregamento e dados antigos. Skeleton respeita prefers-reduced-motion. Ajuda contextual acessível por foco e hover. Tabela oferece alternativa ao gráfico; botões de séries usam aria-pressed. Sidebar usa aria-current. Sem gráfico decorativo que pareça dado real antes do login.

Entrada sem sessão: painel central de login com e-mail e senha sempre visíveis e botão de envio dentro da primeira viewport. Não colocar a única entrada de autenticação abaixo dos KPIs ou dentro do histórico. O dashboard só aparece após login. A tela segue os mesmos tokens e funciona em todas as rotas locais.

Auditoria automática WCAG 2 A/AA e 2.1 AA nos layouts desktop e mobile; não substitui homologação manual com leitores de tela.
