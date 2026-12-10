# CE-VALENTE | Painel de Estatísticas

Painel demonstrativo com dados reais e exclusivos do Supabase existente. A demonstração se refere à interface; não há dados simulados na aplicação.

## Diagnóstico inicial — 10/12/2026

O repositório remoto estava vazio, com branch padrão `main` e sem commit anterior. O workspace continha apenas ferramentas em `.agents/`, preservadas e não versionadas.

O projeto Supabase existente contém tabelas de visitantes, sessões, páginas e eventos. RLS permite SELECT apenas para contas autenticadas incluídas na lista privada de autorização. Na inspeção inicial essa lista estava vazia. Nenhuma alteração remota foi realizada.

São implementáveis visualizações, visitantes distintos, sessões com páginas iniciadas no período, páginas por visitante, ranking por caminho e histórico diário. No diagnóstico inicial faltavam dimensões de audiência. Após a ampliação da coleta, o painel passou a consultar domínio referenciador, cinco UTMs, tipo de dispositivo e país/região/cidade existentes no Supabase, com cobertura e ausência explícitas. Títulos editoriais continuam indisponíveis. Ver [dimensões e validação](docs/DIMENSIONS.md). Consultar [disponibilidade](docs/DATA_AVAILABILITY.md).

## Desenvolvimento

React, Vite, TypeScript, Tailwind CSS, Recharts, Lucide e SDK oficial do Supabase. Requer Node.js 24 e npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Configure URL e chave **publicável** do projeto existente em `.env.local`. Nunca use `service_role` ou chave secreta. O login usa uma conta Supabase existente; um administrador precisa incluí-la na lista privada de autorização. O painel não cria usuários nem concede acesso.

Ao abrir http://127.0.0.1:5173, os campos de e-mail e senha aparecem diretamente. Entre com uma conta confirmada e autorizada para carregar os indicadores; não é necessário localizar o formulário dentro do gráfico. Sair retorna à tela de acesso. A sessão é mantida somente em memória e termina ao recarregar a página.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

Consulte [arquitetura](docs/ARCHITECTURE.md), [indicadores](docs/DATA_DICTIONARY.md), [publicação e rollback](docs/DEPLOYMENT.md), [testes](docs/TESTING.md) e [estado do projeto](docs/PROJECT_STATUS.md). Publicar somente em Preview protegido após confirmar a proteção; produção exige autorização.


Dimensões publicadas pelo PR #2 e [validadas com a base real](docs/REAL_DATA_VALIDATION.md) em 10/12/2026. Contrato em [DIMENSIONS](docs/DIMENSIONS.md).

Painel com [atualização automática das consultas](docs/AUTO_REFRESH.md) enquanto a aba estiver visível, além do botão Atualizar.
