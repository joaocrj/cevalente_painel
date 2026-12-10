# Decisões

- **2026-12-10 — Preservar Supabase existente:** modelo oferece eventos próprios, não dados de referenciadores como na referência. Adaptar a interface; não alterar esquema, ingestão, RLS ou permissões.
- **Autenticação nativa:** acesso depende da lista privada existente. Não usar service_role no frontend, exportar dados administrativos para alimentar a interface, expor snapshot ou contornar RLS. Em solicitação posterior, o usuário autorizou criar uma conta e incluí-la na lista existente; usada a API nativa de cadastro com confirmação por e-mail, sem alterar políticas ou ingestão.
- **Chave publicável moderna:** lida por ferramenta autorizada somente para .env.local ignorado. URL do projeto validada no cliente; chaves secretas e JWT não aceitas como configuração do painel.
- **Sessão em memória:** reduz persistência de credenciais/dados no navegador; exige novo login após recarregar.
- **Agregação no cliente:** não existe RPC de leitura apropriada e alterações no banco estão proibidas. Paginação com contagem exata e limite explícito evita totais truncados. RPC agregada futura só mediante autorização.
- **Métricas baseadas em pageviews confirmadas:** evita confundir eventos visible_time com novas visualizações. Sessões e visitantes distintos calculados sobre as páginas do intervalo.
- **Comparação conservadora:** períodos abertos, histórico insuficiente e base zero não geram percentuais inventados. Completude histórica da coleta não é garantida.
- **Controles nativos e componentes pequenos:** select/date/button acessíveis, sem biblioteca de componentes adicional para funcionalidades já atendidas. Tailwind e CSS centralizados, Recharts isolado por lazy import.
- **Publicação pendente de proteção:** repositório público pode conter código e documentação sanitizados, nunca dados corporativos. Não iniciar Vercel Preview sem acesso e proteção verificáveis.

- **10/12/2026 — Novos campos da coleta:** a indisponibilidade descrita no diagnóstico inicial foi superada pela ampliação autorizada no projeto do site. Ler os campos já existentes, sem migração ou mudança de acesso no painel. Agrupar por visualizações confirmadas, incluir ausentes no denominador, separar localidades homônimas e manter cobertura parcial explícita. [Detalhes](DIMENSIONS.md).
