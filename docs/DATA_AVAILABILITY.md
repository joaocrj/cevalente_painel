# Disponibilidade

Inspeção de leitura em 10/12/2026. Existem registros recentes de páginas e eventos; histórico começa em 09/12/2026 no fuso America/Sao_Paulo. A inspeção administrativa não equivale ao acesso do frontend. Não publicar valores corporativos obtidos no diagnóstico.

Disponíveis: identidade pseudônima de visitante, sessão e visualização; caminho; início/primeiro/último evento; indicador de recebimento de pageview; tempo visível máximo; horários de ingestão dos eventos.

Implementáveis: visualizações com `pageview_received = true`, visitantes e sessões distintos dessas visualizações, razão visualizações/visitante, caminhos distintos, ranking por caminho e séries diárias. Históricos incompletos não sustentam comparação equivalente: o painel sinaliza essa limitação.

Atualização de 10/12/2026: a coleta ganhou domínio referenciador, cinco UTMs, tipo/fonte de dispositivo e país/região/cidade/fonte. O painel agora consulta esses campos existentes em pageviews e mostra tabelas e cobertura por período. Valores nulos antigos são preservados; origem ausente não vira tráfego direto, dispositivo ausente não vira computador e geografia não é inferida pelo painel. [Contrato e validação](DIMENSIONS.md).

Continuam indisponíveis: títulos editoriais (somente path existe), curtidas/comentários/cliques/conversões (faltam eventos específicos).

Não utilizar IPs para inferir geografia ou dispositivo. Sem complemento externo. Não existe RPC de agregação ou view analítica; as funções de ingestão existentes não são usadas. A frequência de atualização não é garantida pelo esquema.

Cobertura por caminho verificada em 10/12/2026: constraints de eventos e pageviews aceitam somente `/`, `/politica-de-privacidade/`, `/venda-seu-terreno/`, `/oria-stay/` e `/gloria-delart/`. Os dois empreendimentos citados têm pageviews confirmadas. O painel não impõe essa lista: consulta e agrega qualquer caminho que a fonte disponibilizar sob RLS e dentro do período. Conteúdos exibe a listagem completa; a visão geral permite expandir o resumo. Não existe inventário de todas as páginas publicadas: ausência de caminho no recorte não prova ausência de acessos nem autoriza criar uma linha com zero. Páginas fora da lista exigem revisão autorizada da coleta/banco.

A lista `cev_analytics_private.cev_analytics_panel_users` estava vazia na inspeção inicial. Em solicitação posterior de 10/12/2026, uma conta foi criada e incluída nessa lista com autorização expressa. E-mail confirmado; login nativo e leitura mínima sob RLS aprovados. RLS e GRANTs permanecem intactos. Resposta vazia sob RLS ainda pode significar falta de acesso para outras contas.
