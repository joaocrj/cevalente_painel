# feat: reunir informações e navegação na página principal

O painel distribuía origens, dispositivos e localização em telas separadas. A página principal agora reúne esses boxes com a lista completa de páginas e os indicadores existentes no mesmo período. Tipos de dispositivo ocupa o lugar de Disponibilidade dos dados; origens e localização usam duas colunas no desktop e uma coluna até 1000 px.

Os links do menu rolam e direcionam o foco à seção correspondente, preservando hashes, histórico, filtro e dados. Configurações continua em tela própria. Carregamento e acesso não comprovado mantêm os títulos dos boxes e mensagens de indisponibilidade sem presumir zero.

Validação: ESLint, TypeScript, Vitest, build, Playwright desktop/mobile e auditoria de dependências. Recibo detalhado em TESTING.md. As fixtures são exclusivas dos testes isolados; nenhuma mudança no banco ou no serviço de leitura.

Preparado localmente na branch `feat/overview-sections`. Sem push, PR remoto, merge ou deploy nesta entrega.
