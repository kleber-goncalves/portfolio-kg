# Revisão técnica — Techshed / feat/dashboard-admin

**Data da revisão:** 26/12/2026  
**Repositório:** `kleber-goncalves/techshed`  
**Branch examinada:** `feat/dashboard-admin`  
**Commit examinado:** `858827ae02e33ba25ca36b817ff3ae81c34b175c`  
**Escopo:** leitura estática do código e documentação pública da branch. Nenhum arquivo do Techshed foi alterado e não foram executados testes ou build.

## 1. Conclusão executiva

A branch contém uma implementação real e relativamente ampla de e-commerce, incluindo autenticação, conta de usuário, catálogo, carrinho, favoritos, persistência com Prisma/PostgreSQL, integração com Supabase e um painel administrativo com gerenciamento de produtos.

Portanto, o Techshed deve continuar no catálogo do portfólio como **Full-stack**, com status **em desenvolvimento**. A branch é mais avançada do que a descrição genérica do README sugere.

O painel administrativo já possui operações concretas de consulta, criação, edição e desativação de produtos, gestão de categorias, variantes e imagens. Entretanto, o backend ainda não foi migrado para a arquitetura em camadas descrita nos documentos: a lógica de domínio e as consultas Prisma permanecem concentradas em vários Route Handlers.

**Recomendação editorial:** manter o projeto no catálogo e classificá-lo como trabalho em evolução. Antes de promovê-lo a estudo de caso, corrigir a documentação e revisar os pontos de segurança e consistência de autenticação/roles descritos abaixo.

## 2. Stack observada

- Next.js 16.1.2 — App Router.
- React 19.2.3.
- JavaScript/JSX.
- Tailwind CSS 4.
- Supabase Auth e Supabase Storage.
- Prisma 7.4.x com PostgreSQL e `@prisma/adapter-pg`.
- Radix UI, Lucide React e Swiper.

A stack foi identificada na configuração, nas dependências e no código da branch. Não confundir essa lista com uma auditoria completa de uso de cada biblioteca em produção.

## 3. Funcionalidades verificadas no código

### Área pública e conta

A árvore contém rotas e componentes para página inicial, loja, busca, categorias, detalhes de produto, carrinho, favoritos, login, cadastro e área de conta.

O código também contém fluxos de endereços, cartões, perfil e avatar. A presença desses módulos confirma implementação no repositório, mas não substitui teste funcional integrado com os serviços externos.

### Painel administrativo

A rota administrativa está organizada sob:

- `src/app/(privado)/admin/deshboard/`
- `src/app/(privado)/admin/deshboard/settingsProduct/`

Foram encontrados:

- gate visual de acesso administrativo e estado de carregamento;
- painel com indicadores de total, ativos, inativos e baixo estoque;
- busca por nome, categoria ou slug;
- filtros de status e categoria;
- carregamento incremental/infinite scroll;
- listagem de produtos;
- criação de produto;
- edição de dados básicos, preços, estoque, status e informações avançadas;
- cadastro e reorganização de imagens;
- variantes com preço, estoque, cores e imagens;
- desativação lógica de produtos por `isActive: false`.

### APIs administrativas

Foram identificados Route Handlers para:

- validar o acesso administrativo;
- listar e criar produtos;
- consultar, atualizar e desativar um produto;
- listar categorias de produtos;
- enviar imagens para o Supabase Storage.

As rotas administrativas examinadas chamam `requireAdmin(request)`. Isso é relevante: a proteção não depende apenas do componente de interface `AdminAccessGate`; os endpoints também verificam a permissão no servidor.

## 4. Arquitetura real versus arquitetura planejada

A branch possui uma organização por rotas e recursos, mas ainda não apresenta uma divisão sistemática em:

`Route Handler → Controller → Service → Repository → Prisma`

Os documentos `docs/GUIA_ARQUITETURA_BACKEND_TECHSHED.md` e `docs/CONTEXTO_IA_ARQUITETURA_BACKEND_TECHSHED.md` descrevem essa estrutura como direção/proposta de migração, não como algo já implementado.

Na revisão, a API de produtos administrativos ainda contém normalização de dados, geração de slug, validação de campos, regras de negócio e consultas Prisma dentro do próprio Route Handler. O endpoint de atualização também coordena variantes, imagens e remoção de arquivos no Storage.

Isso não torna o backend inutilizável, mas aumenta o acoplamento e dificulta testar e evoluir regras sem alterar endpoints. O catálogo do portfólio não deve afirmar que essa arquitetura em camadas já está concluída.

## 5. Pontos que exigem atenção

### P1 — Validação de upload de imagens

Arquivo observado: `src/app/api/admin/uploads/route.js`.

O endpoint verifica se recebeu um objeto `File` e um identificador de produto, mas a implementação examinada não mostra:

- allowlist de tipos MIME;
- validação da extensão contra o conteúdo real;
- limite de tamanho do arquivo;
- política explícita de dimensão/formato.

O nome e a extensão são derivados de `file.name`, enquanto o `contentType` é recebido de `file.type`. Esses valores são controlados pelo cliente e não devem ser tratados como prova suficiente do tipo real do arquivo.

**Recomendação:** validar tamanho e conteúdo no servidor, aceitar somente formatos de imagem permitidos, verificar consistência entre MIME/extensão e considerar reprocessamento da imagem antes de armazenar.

### P1 — Sincronização de papel administrativo

Arquivos observados:

- `src/hooks/useAuth.js`
- `src/lib/helpers/authHelper.js`
- `src/app/api/syncUser/route.js`
- `src/app/api/admin/route.js`
- `src/lib/helpers/server/auth/adminAuth.js`

O fluxo normal de login chama `syncUserWithBackend()`, que envia o token para `/api/syncUser`. Esse endpoint usa `upsert` com `update: {}` e cria o registro sem definir role, deixando a aplicação depender do valor padrão `CUSTOMER`.

Existe outro endpoint, `/api/admin`, que compara o e-mail com a allowlist `ADMIN_EMAILS` e grava `role`. Porém, o hook de login examinado não chama esse endpoint.

O resultado é uma divergência entre o mecanismo de sincronização de usuário utilizado no login e o mecanismo de provisionamento administrativo. Usuários já marcados manualmente como ADMIN preservam esse papel no `update: {}`, mas o fluxo normal observado não promove um novo administrador por conta própria.

**Recomendação:** definir uma única fonte server-side de provisionamento de role, não permitir que o cliente escolha a própria role e cobrir com testes os cenários de cliente, administrador, e-mail não permitido e alteração de papel.

### P2 — Duplicação no gate de acesso

O componente `AdminAccessGate.jsx` possui uma função `checkAccess` e um `useEffect` com lógica de verificação muito semelhante. Isso não demonstra uma vulnerabilidade, mas aumenta o risco de divergência entre o fluxo inicial e o botão “Tentar novamente”.

**Recomendação:** centralizar a checagem em uma única função e reutilizá-la no efeito e no retry, preservando o cancelamento de chamadas após desmontagem.

### P2 — Semântica dos indicadores do dashboard

O endpoint de listagem monta `summary` a partir do mesmo filtro `where` usado na pesquisa, status e categoria. Assim, KPIs podem refletir o conjunto filtrado, não necessariamente o inventário completo.

**Recomendação:** decidir se os KPIs representam o catálogo inteiro ou o resultado atual da consulta. Se forem globais, calcular contagens com filtros próprios; documentar a regra na interface.

### P2 — Acessibilidade da tabela

A seleção de produto ocorre por clique na linha da tabela. Na revisão estática, não foi possível confirmar que toda a interação tenha equivalente de teclado/foco.

**Recomendação:** testar navegação por teclado e leitor de tela; considerar um botão/link explícito de edição em cada linha, com nome acessível.

### Documentação e validação

O README ainda contém o conteúdo padrão de inicialização do Next.js e não explica o produto, os fluxos, a stack completa, limitações ou como configurar o ambiente.

O `package.json` examinado expõe scripts de desenvolvimento, build, start, lint e geração do Prisma, mas não apresenta um script `test`. Não executei `npm install`, testes, lint, build, migrações ou chamadas reais ao Supabase/PostgreSQL nesta revisão.

## 6. Critérios para elevar o Techshed a estudo de caso

1. Atualizar o README com a proposta do produto, os fluxos realmente implementados, a stack, a arquitetura, instruções de execução e limitações.
2. Corrigir e testar o fluxo de provisionamento de roles.
3. Endurecer o upload de imagens com validação real de tipo e tamanho.
4. Definir e documentar o significado dos KPIs.
5. Adicionar testes para autorização administrativa e operações de produtos; não declarar cobertura sem executar os testes.
6. Planejar a migração gradual dos Route Handlers mais complexos para camadas separadas, sem criar arquivos vazios ou refatorar tudo de uma vez.
7. Revalidar o fluxo completo com uma instância de teste do Supabase e banco, além de build e lint.

## 7. Classificação recomendada para o portfólio

| Campo | Valor |
|---|---|
| Área técnica | Full-stack |
| Natureza | A confirmar com o autor |
| Status | Em desenvolvimento |
| Tipo | E-commerce |
| Tecnologias | Next.js, React, JavaScript, Tailwind CSS, Prisma, PostgreSQL, Supabase |
| Estudo de caso | Avaliar após correções/documentação |

## 8. Referências examinadas

- [Branch feat/dashboard-admin](https://github.com/kleber-goncalves/techshed/tree/feat/dashboard-admin)
- [Commit examinado](https://github.com/kleber-goncalves/techshed/commit/858827ae02e33ba25ca36b817ff3ae81c34b175c)
- `README.md`
- `package.json`
- `src/app/(privado)/admin/deshboard/`
- `src/app/api/admin/`
- `src/lib/helpers/server/auth/adminAuth.js`
- `src/app/api/syncUser/route.js`
- `docs/admin-dashboard-branch.md`
- `docs/GUIA_ARQUITETURA_BACKEND_TECHSHED.md`
- `docs/CONTEXTO_IA_ARQUITETURA_BACKEND_TECHSHED.md`

**Limite da revisão:** análise estática da branch/commit acima. Não equivale a pentest, auditoria independente, execução integrada nem homologação de produção.
