# Plano de continuidade — Catálogo de Projetos e Estudos de Caso

**Atualizado em:** 26/12/2026  
**Repositório:** `kleber-goncalves/portfolio-kg`  
**Branch de trabalho desta frente:** `feat/pagina-curriculo`  
**HEAD:** confirmar o commit atual de `feat/pagina-curriculo` antes de retomar.  
**Estado:** catálogo de 42 projetos e primeiro estudo de caso Hauy Conecta implementados na branch, com rota lazy, SEO e pré-render. Unit tests, lint e build passaram. Accessibility/SEO passou; UI/UX confirmou a nova rota nos três viewports, com falha independente no retry do Contato. A matriz Lighthouse desktop anterior reprovou quatro rotas antigas; os configs agora incluem Hauy e a nova execução está em andamento.

> **Objetivo para o próximo chat:** ler este documento, `docs/AI_CONTEXT.md`, `docs/PLANO-MELHORIAS-FUTURAS.md` e `docs/REVISAO-TECHSHED-FEAT-DASHBOARD-ADMIN.md`. Não repetir a auditoria inicial. Conferir o novo run Lighthouse `52004492276` (agora com seis rotas), revisar as pendências globais de performance desktop e retry do Contato separadamente, e fazer revisão visual do Preview antes de iniciar o próximo caso.

---

## 1. Objetivo desta frente

Trabalhar em duas frentes relacionadas:

1. **Revisar o catálogo de Projetos:** garantir que os 42 registros tenham informações corretas, coerentes, consistentes e úteis para quem avalia o portfólio.
2. **Criar estudos de caso selecionados:** aprofundar projetos que demonstrem contexto, decisões técnicas, arquitetura, desafios, qualidade e resultados verificáveis.

O catálogo deve continuar sendo o inventário amplo de projetos. Os estudos de caso devem ser uma camada editorial/técnica mais profunda para uma seleção pequena de trabalhos. Não transformar todos os 42 itens em páginas longas.

### Resultado esperado

- Uma fonte de dados coerente e sem duplicação desnecessária entre Home e catálogo.
- Categorias, natureza e status com significados separados.
- Descrições, tecnologias, anos e links revisados.
- Destaques da Home selecionados com intenção editorial.
- Um padrão consistente para estudos de caso.
- Uma primeira página de estudo de caso, começando pelo Hauy Conecta, depois da verificação das informações e do conteúdo.
- Testes para impedir que as inconsistências atuais reapareçam.

## 2. Regras obrigatórias de continuidade

1. Confirmar o HEAD e a branch real antes de cada alteração.
2. **Manter todo este trabalho em `feat/pagina-curriculo`**, salvo nova instrução explícita do usuário. Não fazer commits em `main` ou `dev`, não abrir PR nem integrar as branches sem autorização.
3. Preservar a implementação atual da Home, seu visual, animações, preview desktop, carrossel mobile, carregamento diferido e comportamento Full/Reduced.
4. Preservar o catálogo atual, filtros, paginação, ordem e aparência durante a etapa de análise. Não refatorar antes de mapear todas as dependências.
5. O usuário prefere análise antes da implementação. Ao receber “analise primeiro”, não editar. Ao receber “então vamos”, implementar o escopo que já foi discutido sem repetir perguntas respondidas.
6. Fazer mudanças pequenas e verificáveis. Não instalar dependências por conveniência.
7. O projeto usa React com JavaScript/JSX. Não introduzir TypeScript nesta frente.
8. Não declarar links válidos, funcionalidades concluídas, métricas, participação ou resultados sem evidência. Diferenciar funcionalidade implementada, objetivo, hipótese, experimento e plano futuro.
9. Não apresentar projetos acadêmicos ou fictícios como produtos comerciais validados. Não afirmar volume de usuários, receita, conversões, ganhos de performance ou certificação de segurança sem evidência.
10. Depois das mudanças, executar os testes relevantes, lint, build e workflows de UI/UX, SEO/acessibilidade e performance aplicáveis. Atualizar este plano, o backlog e o contexto para IA quando o estado mudar.

## 3. Estado atual verificado

### 3.1 Catálogo de Projetos

**Fonte canônica:** `src/data/projetos.js`.  
**Compatibilidade:** `src/pages/projetos/data/projetosCatalogo.js` reexporta a fonte canônica.  
**Componente:** `src/pages/projetos/layouts/ProjetoCatalogo.jsx`.

A página `/projetos` contém **42 registros**, numeração única e contínua de `01` a `42`, com AgiPerto no número `19`. Mantém dez itens por página, filtros por categoria e links Preview/GitHub.

| Categoria técnica | Quantidade |
|---|---:|
| Full-stack | 4 |
| Front-end | 23 |
| Back-end | 5 |
| Mobile | 1 |
| Dados & Banco de Dados | 3 |
| Redes & Infraestrutura | 1 |
| Cloud & DevOps | 1 |
| Ferramentas & Bibliotecas | 4 |
| **Total** | **42** |

Há 20 demos cadastradas e 22 projetos sem demo. A presença de URL no código não comprova disponibilidade HTTP. A URL da CAFENA foi mantida a pedido do usuário, que fará a correção posteriormente.

Os dados separam `categoria`, `natureza`, `status` e `tipoProjeto`. Valores `a-confirmar` são preservados sem serem apresentados na interface como afirmações. `anoCriacaoRepositorio` representa a criação do repositório no GitHub, não a data de conclusão.

### 3.2 Projetos destacados na Home

Os seis destaques permanecem Autono, GTA VI, iPhone 17 Pro, Portfólio de Arquitetura (DNC), Dashboard de Vendas (DNC) e CAFENA.

- `src/pages/home/layouts/ProjetosTeste2.jsx` guarda a seleção, a ordem visual e as referências das imagens.
- Título, descrição, tecnologias e links são derivados de `projetosPorId`, exportado por `src/data/projetos.js`.
- Imagens continuam importadas no módulo lazy da Home; não foram movidas para o catálogo compartilhado.
- O link GitHub do Dashboard de Vendas agora vem da fonte correta.

### 3.3 Mapa de tecnologias

Fonte: `src/data/tecnologias.js`. As chaves antigas foram preservadas e aliases canônicos para `JavaScript` e `Tailwind CSS` foram adicionados. Tecnologias sem ícone continuam com fallback textual; não foi instalada dependência nova.

### 3.4 Estudos de caso e repositórios examinados

- **Hauy Conecta:** prioridade alta; documentação e código fornecem base para um caso sobre necessidades escolares, tutoriais, busca, assistente, PWA/offline, acessibilidade e arquitetura.
- **AgiPerto / Conecta Local:** prioridade alta; protótipo acadêmico com React/Vite, Vercel Functions, Apps Script, Sheets e Drive. A hipótese de demanda local ainda depende de pesquisa de campo.
- **My Sales:** prioridade intermediária; confirmar funcionalidades e cobertura de testes antes de publicar alegações.
- **GTA VI:** prioridade intermediária, com foco em Front-end, GSAP e narrativa visual.
- **Techshed:** avaliar após atualização do README e tratamento de pendências de segurança/roles. A branch `feat/dashboard-admin`, commit `858827ae02e33ba25ca36b817ff3ae81c34b175c`, contém painel administrativo implementado, mas não a arquitetura Controller/Service/Repository completa. Ver `docs/REVISAO-TECHSHED-FEAT-DASHBOARD-ADMIN.md`.

## 4. Estado dos achados e pendências

### 4.1 Resolvido — metadados compartilhados

Home e catálogo agora consomem `src/data/projetos.js`. A Home preserva o layout e o carregamento lazy das imagens. O link GitHub do Dashboard de Vendas vem do endereço correto.

### 4.2 Resolvido — categoria, natureza e status separados

A categoria antiga `Estudos` foi retirada como área técnica. Os registros possuem área técnica, natureza, status e tipo de projeto. Tecnologias foram revisadas para não listar dependências de build como tecnologias centrais sem evidência.

Alguns valores continuam `a-confirmar`; não completá-los por suposição. O fallback textual de tecnologias sem ícone continua funcionando.

### 4.3 Resolvido — inclusão e numeração

O catálogo tem 42 projetos, números únicos de 01 a 42 e AgiPerto no slot 19.

### 4.4 Pendente — links externos

Verificar repositórios e demos, registrando redirects, 404, indisponibilidade e ausência de deploy. A URL CAFENA não deve ser alterada nesta etapa.

### 4.5 Pendente — confirmações pontuais

Resolver natureza/status em `a-confirmar` somente com evidência ou confirmação do usuário. Não inferir conclusão por categoria, natureza ou existência de demo.

## 5. Arquitetura de dados implementada e evolução dos estudos de caso

### 5.1 Fonte canônica compartilhada

A fonte canônica está em `src/data/projetos.js` e exporta:
- `projetosCatalogo`: array ordenado de 42 projetos;
- `CATEGORIAS_PROJETOS`: filtros técnicos;
- `projetosPorId`: índice para Home e futuras páginas de estudo de caso.

`src/pages/projetos/data/projetosCatalogo.js` é uma camada de compatibilidade; não manter outro array duplicado.

Campos centrais: `id`, `numero`, `titulo`, `descricao`, `categoria`, `natureza`, `status`, `tipoProjeto`, `tecnologias`, `demo`, `github`, `anoCriacaoRepositorio` e `estudoDeCaso`. A Home pode possuir `tituloHome` e `descricaoHome` quando precisar de texto editorial contextualizado.

Imagens da Home continuam fora da fonte compartilhada e no módulo lazy. Não mover arquivos grandes para um import global.

### 5.2 Categorias, natureza e status

Filtros técnicos: Full-stack, Front-end, Back-end, Mobile, Dados & Banco de Dados, Redes & Infraestrutura, Cloud & DevOps e Ferramentas & Bibliotecas.

Natureza e status aparecem como metadados complementares, não categorias concorrentes. Valores não confirmados permanecem armazenados sem exibição como fato.

### 5.3 Home e catálogo

A Home deriva os metadados dos seis IDs selecionados e mantém sua apresentação desktop/mobile própria. O catálogo utiliza a mesma fonte, preservando filtros, dez itens por página, contagens e links.

### 5.4 Estudos de caso

As rotas de estudo de caso ainda não foram implementadas. A proposta é um template reutilizável com conteúdo factual específico por projeto. Cada caso deve cobrir contexto, objetivo, papel do autor, solução entregue, arquitetura implementada, decisões, desafios, tecnologias, validação, resultados comprovados e limitações.

## 6. Plano de execução em fases

### Fase 0 — Revalidar contexto e inventário
**Estado: concluída.**

- Branch/HEAD e documentação conferidos.
- Inventário original dos 41 projetos analisado.
- Seis destaques da Home confrontados com o catálogo.
- Confirmações registradas: AgiPerto incluído como #19; 42 projetos; projetos incompletos permanecem com status explícito; usuário corrige CAFENA; Wallaby é repositório pessoal para estudos JavaScript com referência ao tutorial oficial.

### Fase 1 — Curadoria factual e normalização inicial
**Estado: implementação inicial realizada; testes, lint e build aprovados. Confirmações pontuais e validação visual/link ainda pendentes.**

- Fonte canônica criada em `src/data/projetos.js`.
- Separados categoria, natureza, status e tipo.
- Revisadas descrições e tecnologias com base em READMEs e código consultados.
- AgiPerto incluído em #19.
- CLI, biblioteca, dados, redes e cloud separados de áreas que não representam corretamente seu tipo.
- Valores `a-confirmar` e verificação completa de URLs permanecem pendentes.

### Fase 2 — Modelo de dados e testes
**Estado: implementada e validada pela CI.**

- Fonte compartilhada e índice `projetosPorId` criados.
- Arquivo antigo do catálogo mantido como reexport compatível.
- Testes adicionados em `src/pages/projetos/data/projetosCatalogo.test.js`.
- Unit Tests run `51998482081` passou com 16 arquivos/115 testes, incluindo 8 testes de catálogo; ESLint passou com 0 erros e 6 avisos; build de produção aprovado; auditoria completa e de produção reportaram zero vulnerabilidades.

### Fase 3 — Integração Home e catálogo
**Estado: implementada; validação visual pendente.**

- Home deriva dados dos seis destaques da fonte compartilhada, mantendo seleção, ordem e imagens lazy.
- Catálogo exibe natureza e status quando confirmados.
- Aliases canônicos JavaScript e Tailwind CSS adicionados ao mapa de tecnologias.
- Verificar filtros, contagens, paginação e comportamento visual.

### Fase 4 — Curadoria editorial dos destaques

- Avaliar variedade técnica, profundidade, qualidade dos repositórios, demos e imagens.
- Preservar composições e comportamento desktop/mobile.
- Só mudar a seleção depois de decisão editorial.

### Fase 5 — Primeiro estudo de caso
**Estado: implementação concluída na branch; auditorias complementares pendentes.**

- Conteúdo factual criado em `src/pages/projetos/data/hauyConectaCase.js`.
- Página criada em `src/pages/projetos/estudos/HauyConecta.jsx`.
- Rota lazy `/projetos/hauy-conecta` adicionada ao `src/App.jsx`.
- SEO da rota adicionado em `src/data/seoRoutes.json`; build gera `dist/projetos/hauy-conecta/index.html` e sitemap com seis URLs.
- Registro do catálogo aponta para `rotaEstudoDeCaso`; o cartão do Hauy exibe o link “Estudo de caso”.
- Navegação preserva Projetos como item ativo e o `RouteTransitionPreloader` tem copy específico para a rota.
- Seis testes dedicados validam vínculo com catálogo, pesquisa/tutoriais, equipe, PRs, limitações e evidências.
- O texto distingue projeto em equipe de contribuições individuais e registra limitações sem alegar impacto pedagógico ou adoção em escala.
- Validação CI run `52003281636`: 17 arquivos/121 testes, zero erros de ESLint (seis avisos), build aprovado e zero vulnerabilidades em auditorias npm.
- Preview da Vercel READY no commit `69b661ef28268e287e2ed558aaf0571bf2932052`; deployment `dpl_CcQ3qz4dsUmcgerdYtsA2iAs7T3X`.
- Route UI/UX `52003281677` terminou com falha apenas no retry do formulário Contato em desktop/mobile (timeout de 10 s), pendência preexistente e separada deste caso. Hauy passou em Desktop 1365×900, Mobile 390×844 e compacto 360×800: largura do documento igual ao viewport, 1 H1, main visível, nenhuma imagem sem alt e nenhum controle abaixo de 24 px. As 10 navegações SPA passaram. Accessibility/SEO `52003281598` passou com 113 checks SEO, 1 aviso, 0 erros e 0 grupos de violações Axe, incluindo Hauy em desktop e mobile. Permanecem avisos de conteúdo React dependente de JavaScript e Home em desktop sem botão visível “Abrir menu”; a rota Hauy não apresentou esse aviso. Lighthouse `52003281584` reprovou o gate desktop nas rotas antigas: Home 58, Projetos 59, Sobre 58, Currículo 57 (mínimo 60); as cinco medições móveis passaram. A matriz antiga não incluía Hauy; os dois arquivos `lighthouserc-performance-*.json` foram corrigidos para incluir a rota, e o novo run `52004492276` está em andamento.

### Fase 6 — Estudos seguintes

Ordem candidata: AgiPerto; My Sales após conferir implementação/testes; GTA VI. Techshed somente após README, revisão de upload e sincronização de roles.

### Fase 7 — Rotas, SEO e validação final
**Estado: implementação da primeira rota e configuração SEO concluídas; revisão automatizada e manual pendentes.**

- A rota `/projetos/hauy-conecta` está integrada ao React Router e é carregada sob demanda.
- Metadados próprios foram adicionados ao `seoRoutes.json`; o build gerou HTML específico e sitemap com seis URLs.
- A página usa o `InteriorPageLayout`, mantém Projetos ativo no cabeçalho, apresenta retorno ao catálogo e respeita o preloader da rota.
- Playwright direto/SPA e geometria responsiva foram executados; Hauy passou nos três viewports e as 10 navegações SPA passaram. A falha de retry do Contato é independente deste caso. Aguardar Lighthouse e Axe/SEO, depois revisar teclado, Full/Reduced e experiência real no Preview.
- Não integrar em `main` nem publicar em produção sem autorização explícita.

## 7. Critérios de qualidade e aceite

### Catálogo

- 42 registros revisados, sem perda acidental de projetos.
- IDs estáveis e únicos.
- Categoria técnica consistente e separada de natureza/status.
- Descrições fiéis e concisas.
- Stack alinhada ao código/README, sem tecnologias adicionadas só por serem ferramentas de desenvolvimento.
- Ano claramente identificado como criação do repositório, quando exibido.
- Cada demo/repositório testado ou marcado explicitamente como indisponível/ausente.
- A Home e o catálogo não divergem nos metadados essenciais.
- Filtros, contagens, paginação, links e acessibilidade continuam funcionando.

### Estudos de caso

- Conteúdo tem fonte verificável.
- Participação individual é descrita com precisão.
- Diagramas correspondem à arquitetura implementada.
- Resultados têm evidência; sem inventar métricas.
- Limitações e funcionalidades fora do escopo são informadas.
- O layout é responsivo, acessível, compatível com Reduced e coerente com a identidade KLEBER DEV.
- As páginas são carregadas de forma adequada, sem prejudicar o catálogo e a Home.

### Validação técnica

- Testes unitários de dados e regras.
- ESLint e build.
- Auditoria UI/UX para catálogo e novas rotas.
- Accessibility/SEO para as novas páginas e estados.
- Lighthouse com comparação de baseline/mediana nas mesmas condições.
- Preview corresponde ao commit validado.
- Sem merge para main/dev sem autorização explícita.

## 8. O que não fazer

- Não transformar os 42 projetos em estudos de caso.
- Não remover projetos só porque não possuem demo.
- Não inventar status, métricas, tecnologias, participação, usuários ou resultados.
- Não afirmar que uma tecnologia foi usada na aplicação só porque aparece em dependências de desenvolvimento.
- Não copiar a arquitetura de outro projeto sem adaptar ao React Router/Vite.
- Não introduzir backend, CMS ou banco de dados para conteúdo estático sem necessidade demonstrada.
- Não trazer todos os arquivos de imagem para um módulo global que prejudique code splitting.
- Não redesenhar os seis destaques antes de avaliar conteúdo e composição em desktop/mobile.
- Não criar novas dependências para ícones sem verificar primeiro as bibliotecas já instaladas.
- Não modificar outros projetos GitHub (Hauy Conecta, AgiPerto, My Sales, Techshed etc.); os repositórios externos servem como fontes de evidência e links. Esta frente altera somente o repositório do portfólio quando autorizada.

## 9. Arquivos principais a revisar

| Arquivo/caminho | Papel |
|---|---|
| `src/data/projetos.js` | Fonte canônica dos 42 registros e índice por ID |
| `src/pages/projetos/data/projetosCatalogo.js` | Reexport de compatibilidade |\n| `src/pages/projetos/data/projetosCatalogo.test.js` | Testes de integridade dos dados |\n| `src/pages/projetos/layouts/ProjetoCatalogo.jsx` | Filtros, natureza, status, cartões, links e paginação |
| `src/pages/home/layouts/ProjetosTeste2.jsx` | Array dos seis destaques e seleção de imagens |
| `src/pages/home/components/DeferredProjects.jsx` | Carregamento diferido da seção de projetos da Home |
| `src/pages/home/layouts/ProjetoDesktop.jsx` | Composição desktop dos destaques |
| `src/pages/home/layouts/ProjetoCarouselMobile.jsx` | Composição mobile/carrossel |
| `src/pages/home/components/ProjetoCard.jsx` | Cartão do carrossel mobile |
| `src/pages/home/assets/projetos/` | Imagens originais dos seis destaques atuais |
| `src/data/tecnologias.js` | Metadados e ícones conhecidos |
| `src/App.jsx` | Rotas React Router atuais |
| `src/data/seoRoutes.json` | Metadados SEO por rota |
| `scripts/generate-seo-routes.mjs` | Geração de HTML com metadados por rota e sitemap |
| `scripts/audit-route-uiux.mjs` | Auditoria de navegação, responsividade e interações |
| `docs/PLANO-MELHORIAS-FUTURAS.md` | Backlog geral |
| `docs/AI_CONTEXT.md` | Contexto técnico e instruções para novos chats |

## 10. Ponto exato de retomada no próximo chat

- Inventário atual: 42 projetos, números contínuos de 01 a 42.
- Fonte canônica: `src/data/projetos.js`; Home e catálogo consomem os mesmos metadados.
- Natureza, status e tipo foram separados da categoria técnica; valores `a-confirmar` não são exibidos como fatos.
- Techshed foi analisado na branch `feat/dashboard-admin`; relatório em `docs/REVISAO-TECHSHED-FEAT-DASHBOARD-ADMIN.md`.
- O primeiro estudo de caso, Hauy Conecta, está implementado em `/projetos/hauy-conecta`, com conteúdo e testes dedicados, metadados SEO e link a partir do cartão do catálogo.
- Unit Tests run `52003281636`: 17 arquivos/121 testes aprovados; ESLint zero erros e seis avisos; build aprovado; auditorias npm completa e de produção sem vulnerabilidades.
- Vercel Preview READY no commit `69b661ef28268e287e2ed558aaf0571bf2932052`; deployment `dpl_CcQ3qz4dsUmcgerdYtsA2iAs7T3X`.
- UI/UX `52003281677`: terminou com falha no retry do formulário Contato após sucesso em desktop/mobile; a rota Hauy passou nos três viewports e as 10 navegações SPA passaram.
- Accessibility/SEO `52003281598`: sucesso; 113 verificações SEO aprovadas, 1 aviso, 0 erros e nenhum grupo de violações Axe nas seis rotas/estados examinados. Avisos: conteúdo principal depende de React/JS e Home em desktop não mostrou botão “Abrir menu”; a rota Hauy não apresentou esse aviso.
- Lighthouse `52003281584`: a matriz antiga não incluía Hauy. Mobile passou nas cinco rotas antigas (medianas 79/76/70/74/82); desktop falhou o gate de 60 em Home (58), Projetos (59), Sobre (58) e Currículo (57). As configurações mobile/desktop foram atualizadas para incluir Hauy; run `52004492276` está em andamento.
- `main` e `dev` não foram alteradas e o estudo de caso ainda não está publicado em produção.

**Próxima ação obrigatória:** conferir o Lighthouse run `52004492276`, que agora coleta seis rotas, inclusive Hauy. Manter as reprovações desktop das rotas antigas como trabalho global de performance e o retry do Contato como pendência separada. Depois fazer revisão manual do Preview em desktop/mobile, Full/Reduced, foco e retorno ao catálogo.

Depois da validação, avançar para o estudo de caso AgiPerto, sem deixar de concluir a revisão dos links externos e os campos `a-confirmar`. A URL da CAFENA fica intocada até o usuário ajustar.

## Referências úteis

- [Fonte canônica do catálogo](../src/data/projetos.js)
- [Testes de integridade do catálogo](../src/pages/projetos/data/projetosCatalogo.test.js)
- [Página do estudo de caso Hauy Conecta](../src/pages/projetos/estudos/HauyConecta.jsx)
- [Conteúdo e evidências do Hauy Conecta](../src/pages/projetos/data/hauyConectaCase.js)
- [Testes do estudo de caso Hauy Conecta](../src/pages/projetos/data/hauyConectaCase.test.js)
- [Revisão da branch administrativa Techshed](./REVISAO-TECHSHED-FEAT-DASHBOARD-ADMIN.md)
- [Destaques atuais da Home](../src/pages/home/layouts/ProjetosTeste2.jsx)
- [Mapa de tecnologias](../src/data/tecnologias.js)
- [Backlog geral](./PLANO-MELHORIAS-FUTURAS.md)
- [Contexto técnico para IA](./AI_CONTEXT.md)
- [README do Hauy Conecta](https://github.com/kleber-goncalves/helpe-center)
- [README do AgiPerto](https://github.com/kleber-goncalves/home-service)
- [README do My Sales](https://github.com/kleber-goncalves/my_sales)
- [README do GTA VI](https://github.com/kleber-goncalves/GTA-VI)
- [Branch feat/dashboard-admin do Techshed](https://github.com/kleber-goncalves/techshed/tree/feat/dashboard-admin)
