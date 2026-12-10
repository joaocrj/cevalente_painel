# Disponibilidade

Inspeção de leitura em 10/12/2026. Existem registros recentes de páginas e eventos; histórico começa em 09/12/2026 no fuso America/Sao_Paulo. A inspeção administrativa não equivale ao acesso do frontend. Não publicar valores corporativos obtidos no diagnóstico.

Disponíveis: identidade pseudônima de visitante, sessão e visualização; caminho; início/primeiro/último evento; indicador de recebimento de pageview; tempo visível máximo; horários de ingestão dos eventos.

Implementáveis: visualizações com `pageview_received = true`, visitantes e sessões distintos dessas visualizações, razão visualizações/visitante, caminhos distintos, ranking por caminho e séries diárias. Históricos incompletos não sustentam comparação equivalente: o painel sinaliza essa limitação.

Indisponíveis: títulos editoriais (somente `path` existe), referenciadores/canais/UTM (faltam campos de origem), dispositivos (falta classificação confiável), países/regiões/cidades (faltam campos geográficos), curtidas/comentários/cliques/conversões (faltam eventos específicos).

Não utilizar IPs para inferir geografia ou dispositivo. Sem complemento externo. Não existe RPC de agregação ou view analítica; as funções de ingestão existentes não são usadas. A frequência de atualização não é garantida pelo esquema.

A lista `cev_analytics_private.cev_analytics_panel_users` estava vazia na inspeção inicial. Em solicitação posterior de 10/12/2026, uma conta foi criada e incluída nessa lista com autorização expressa. E-mail confirmado; login nativo e leitura mínima sob RLS aprovados. RLS e GRANTs permanecem intactos. Resposta vazia sob RLS ainda pode significar falta de acesso para outras contas.
