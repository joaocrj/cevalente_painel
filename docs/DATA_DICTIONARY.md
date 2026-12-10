# Dicionário e regras dos indicadores

Fonte de todos os valores: public.cev_analytics_pageviews do Supabase existente, filtrada por pageview_received=true. Texto e ícones da interface são configurações estáticas, não dados analíticos.

| Indicador / componente | Origem e fórmula | Limitações |
| --- | --- | --- |
| Visualizações / card e barras | count(pageview_id), uma linha por PK confirmada | Coleta disponível; não representa necessariamente todos os acessos ao site |
| Visitantes únicos / card | count(distinct visitor_id) nas páginas do período | Identificador pseudônimo, não pessoa; nunca somar únicos diários |
| Sessões / card | count(distinct session_id) nas páginas do período | Sessões com páginas iniciadas no período, não todas as sessões que tiveram atividade nem somente sessões iniciadas nele |
| Páginas por visitante / card | visualizações / visitantes distintos | null sem visitantes; sem divisão por zero |
| Caminhos distintos / rodapé do ranking | count(distinct path) | Sem títulos editoriais; não inferir nomes de campanhas |
| Série diária / gráfico e tabela | group by data civil de page_started_at, count e distintos por dia | Apenas dias com registros; únicos diários não são aditivos |
| Ranking / Conteúdos | group by path, count desc, path asc no desempate | Caminhos em texto, sem adicionar origem externa ao link |
| Participação no ranking | count do caminho / visualizações totais × 100 | Não é participação em tráfego de outras fontes |
| Variação | (atual − anterior) / anterior × 100 | Somente período encerrado, primeira data visível anterior ou igual ao início comparativo, e denominador anterior positivo |
| Última consulta | relógio do cliente após concluir todas as consultas necessárias | Não é horário de atualização do banco; depende do relógio do navegador |
| Última ingestão na fonte | max(cev_analytics_events.ingested_at), global visível | Não é garantia de completude, frequência ou atualização de todas as tabelas; opcional e independente do período |

## Filtros e limites

Fuso America/Sao_Paulo com Intl/IANA, incluindo mudança histórica de horário de verão. Períodos são dias civis, começo inclusive e meia-noite do dia seguinte ao último dia exclusive. Armazenamento timestamptz consultado em UTC. Exibição pt-BR. Últimos 7 dias inclui hoje e os seis dias anteriores. A seleção personalizada aceita datas até hoje, desde 2000, até 366 dias.

Período anterior usa a mesma quantidade de dias civis imediatamente antes. Períodos em andamento não exibem variação; não comparar um dia incompleto com um dia completo. Mesmo um primeiro registro suficientemente antigo não comprova coleta ininterrupta: a interface nunca promete cobertura integral da fonte.

## Estados

- Sem autenticação/configuração/visibilidade comprovada: traços e motivo; nunca presumir zero.
- Acesso comprovado por ao menos uma página confirmada globalmente, mas nenhuma no intervalo: visualizações/visitantes/sessões iguais a zero, razão indefinida; gráfico vazio com mensagem.
- Indicador sem campos na fonte: Indisponível, com descrição; nenhuma série artificial.
- Erro de conexão, erro de consulta, limite e permissão: aviso e tentativa novamente.
- Dados da última consulta do mesmo filtro em atualização com falha: aviso explícito de desatualização.
- Carregamento inicial autenticado: skeleton; atualização preserva resposta anterior com estado de consulta.

max_visible_ms, first_occurred_at e last_occurred_at existem, mas não são lidos para os indicadores desta versão. Não apresentar tempo médio de engajamento sem definir atribuição temporal e semântica da coleta.
