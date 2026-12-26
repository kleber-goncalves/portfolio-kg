# Plano de continuidade — Catálogo de Projetos e Estudos de Caso

**Atualizado em:** 26/12/2026  
**Repositório:** `kleber-goncalves/portfolio-kg`  
**Branch de trabalho desta frente:** `feat/pagina-curriculo`  
**HEAD conhecido antes desta atualização documental:** `430c5352623150c47b6dd8a850cef6e59d489b97`  
**Estado:** análise concluída; plano aprovado para orientar a próxima etapa, mas nenhuma alteração de código desta frente foi implementada.

> **Objetivo para o próximo chat:** continuar exatamente deste ponto. Ler este documento, `docs/AI_CONTEXT.md` e `docs/PLANO-MELHORIAS-FUTURAS.md` antes de alterar arquivos. Não repetir a auditoria inicial e não começar a implementação até o usuário autorizar. O próximo passo recomendado é concluir o inventário e a normalização dos dados do catálogo, começando por uma análise detalhada e depois aguardando “então vamos”.

---

## 1. Objetivo desta frente

Trabalhar em duas frentes relacionadas:

1. **Revisar o catálogo de Projetos:** garantir que os 41 registros tenham informações corretas, coerentes, consistentes e úteis para quem avalia o portfólio.
2. **Criar estudos de caso selecionados:** aprofundar projetos que demonstrem contexto, decisões técnicas, arquitetura, desafios, qualidade e resultados verificáveis.

O catálogo deve continuar sendo o inventário amplo de projetos. Os estudos de caso devem ser uma camada editorial/técnica mais profunda para uma seleção pequena de trabalhos. Não transformar todos os 41 itens em páginas longas.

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

Fonte atual:
- `src/pages/projetos/data/projetosCatalogo.js`

Componente de exibição:
- `src/pages/projetos/layouts/ProjetoCatalogo.jsx`

A página `/projetos` atualmente:
- apresenta **41 registros**;
- possui filtros por categoria;
- mostra dez projetos por página;
- exibe número, título, descrição, tecnologias, categoria, ano de criação do repositório e links disponíveis para Preview/GitHub;
- mantém a listagem independente dos seis projetos destacados na Home.

Contagem encontrada no array atual:

| Categoria atual | Quantidade |
|---|---:|
| Full-stack | 3 |
| Back-end | 7 |
| Front-end | 17 |
| Mobile | 1 |
| Dados & redes | 5 |
| Estudos | 8 |
| **Total** | **41** |

Dos registros analisados, 19 possuem URL de demonstração e 22 não possuem demo cadastrada. Todos possuem endereço de repositório no objeto. Isso representa apenas a presença de valores no código; **não significa que todos os destinos HTTP foram testados ou que todos os deployments continuam disponíveis**.

### 3.2 Projetos destacados na Home

A fonte atual dos seis destaques é:
- `src/pages/home/layouts/ProjetosTeste2.jsx`

Carregamento diferido:
- `src/pages/home/components/DeferredProjects.jsx`

Apresentação desktop:
- `src/pages/home/layouts/ProjetoDesktop.jsx`

Apresentação mobile:
- `src/pages/home/layouts/ProjetoCarouselMobile.jsx`

Componente de cartão mobile:
- `src/pages/home/components/ProjetoCard.jsx`

Os seis destaques atuais são Autono, GTA VI, iPhone 17 Pro, Portfólio de Arquitetura (DNC), Dashboard de Vendas (DNC) e CAFENA. As entradas da Home repetem dados que também existem no catálogo. As imagens da Home são importadas de `src/pages/home/assets/projetos/`.

**Decisão de preservação:** os layouts de destaque continuam distintos para desktop e mobile. Uma eventual centralização dos metadados não deve forçar a Home a usar o mesmo componente visual do catálogo nem importar antecipadamente todos os assets da página de Projetos.

### 3.3 Mapa de tecnologias

Fonte atual:
- `src/data/tecnologias.js`

O mapa contém 12 chaves: React, Node.js, Javascript, Tailwind, GSAP, Supabase, TypeScript, API, HTML, CSS, JS Cookies e axios.

Na análise estática do catálogo, foram encontrados nomes de tecnologia sem mapeamento visual: Next.js, PostgreSQL, Redis, SQL, Flutter, Dart, Firebase, PHP, Redes, Python, Dados, Jupyter Notebook e AWS.

O componente continua mostrando o texto das tecnologias mesmo sem ícone. A pendência é de consistência e representação visual, não uma falha que impeça a página de funcionar.

### 3.4 Repositórios analisados como possíveis estudos de caso

**Hauy Conecta**
- Repositório: https://github.com/kleber-goncalves/helpe-center
- Demonstração: https://hauy-conecta.vercel.app/
- README público é detalhado, com problema, contexto escolar, pesquisa de necessidades (19 respostas, conforme a documentação), tutoriais, busca, assistente contextual, PWA/offline, acessibilidade, arquitetura, privacidade e limitações.
- É o candidato mais bem documentado para iniciar um estudo de caso.
- Confirmar no código e na documentação os detalhes e versões das funcionalidades antes de redigir o caso.

**AgiPerto / Conecta Local**
- Repositório: https://github.com/kleber-goncalves/home-service
- Demonstração: https://agiperto.vercel.app/
- O README descreve um projeto acadêmico de diretório/vitrine de serviços locais, React/Vite, Vercel Functions, Google Apps Script, Google Sheets e Google Drive.
- Documenta controles como Argon2id, cookie HttpOnly, CSRF, HMAC, nonce/replay e autorização por propriedade.
- A documentação declara explicitamente limitações: sem pagamento, agendamento, contratação interna, chat interno, e-mail real, painel administrativo global, avaliações ou métricas de audiência.
- A hipótese de demanda comunitária ainda precisa de pesquisa de campo; a aplicação não deve ser anunciada como negócio validado.
- É candidato forte para demonstrar análise, modelagem, integração e segurança aplicada.

**My Sales**
- Repositório: https://github.com/kleber-goncalves/my_sales
- README descreve API de estudo com Node.js, TypeScript, Express, TypeORM, PostgreSQL, Redis, autenticação, clientes, produtos, pedidos, upload, recuperação de senha, rate limiting e testes.
- A estrutura de código possui módulos `users`, `customers`, `products`, `orders` e infraestrutura compartilhada.
- A listagem inicial de testes visível inclui `tests/CreateUser.spec.ts`; não presumir que toda a cobertura descrita está implementada. Antes de publicar o caso, conferir os testes reais, scripts, rotas, serviços e o estado de cada funcionalidade.
- Candidato de prioridade intermediária para demonstrar Back-end, caso o código confirme as alegações do README.

**GTA VI**
- Repositório: https://github.com/kleber-goncalves/GTA-VI
- Demonstração: https://gtavi-kg.vercel.app/
- README explica o projeto como estudo pessoal inspirado na linguagem visual promocional de GTA VI, com GSAP, storytelling visual, scroll, parallax, vídeo/frames e carregamento de assets.
- O README também descreve aprendizados e deixa explícito que não é projeto oficial da Rockstar.
- Candidato de prioridade intermediária para um caso focado em Front-end e motion design.

**Techshed**
- Repositório: https://github.com/kleber-goncalves/techshed
- Demonstração: https://techshed-green.vercel.app/
- A branch analisada foi `feat/dashboard-admin`, HEAD observado `858827ae02e33ba25ca36b817ff3ae81c34b175c`.
- O README da raiz ainda é o texto padrão inicial do Next.js, portanto não documenta adequadamente o produto.
- `docs/admin-dashboard-branch.md` descreve o gate de autorização administrativa e o fluxo 404.
- `docs/GUIA_ARQUITETURA_BACKEND_TECHSHED.md` distingue explicitamente a estrutura real daquela proposta: controllers, services e repositories ainda não estavam implementados de forma completa na revisão documentada.
- **Não selecionar como primeiro estudo de caso.** Antes, validar o estado mais recente da branch, a implementação real, as funcionalidades e atualizar a documentação de forma fiel.

Outros repositórios consultados:
- Autono: README extenso, mas contém alegações numéricas de performance/bundle que precisam de evidência atual antes de serem reutilizadas.
- iPhone 17 Pro, Arquitetura DNC, Dashboard de Vendas e CAFENA: READMEs têm informações úteis, mas são menos profundos que os candidatos acima; podem permanecer no catálogo sem virar estudos de caso nesta primeira rodada.

## 4. Problemas objetivos identificados no catálogo

### 4.1 Duplicação entre Home e catálogo

A Home mantém um array independente em `ProjetosTeste2.jsx`, enquanto a página `/projetos` mantém os registros em `projetosCatalogo.js`. Isso já causou divergência nas tecnologias e em metadados.

**Erro confirmado:** no destaque Dashboard de Vendas da Home, a propriedade `github` aponta atualmente para `https://dashboard-de-vendas-psi.vercel.app/`, que é o endereço da demonstração. O endereço GitHub correto, já usado no catálogo, é `https://github.com/kleber-goncalves/dashboard-de-vendas`.

### 4.2 Stack divergente ou semanticamente imprecisa

Exemplos encontrados:
- GTA VI: Home lista Node.js; o catálogo lista JavaScript.
- iPhone 17 Pro: Home lista Node.js; o catálogo lista JavaScript.
- Portfólio de Arquitetura: Home lista Node.js; o catálogo lista JavaScript.
- Dashboard de Vendas: Home lista Node.js; o catálogo lista React e TypeScript.

A revisão deve distinguir tecnologia usada para desenvolver/servir o projeto de tecnologia que compõe a aplicação entregue. Não listar Node.js automaticamente apenas porque é requisito de execução ou ferramenta de build.

### 4.3 Categorias misturam conceitos

A categoria `Estudos` descreve a natureza/condição do projeto, enquanto Front-end, Back-end, Full-stack, Mobile e Dados & redes descrevem áreas técnicas.

Proposta para discutir e validar:
- **Categoria/área:** Front-end, Back-end, Full-stack, Mobile, Dados & redes.
- **Natureza:** pessoal, acadêmico, exercício de curso, experimental, protótipo ou outro valor fundamentado no histórico do projeto.
- **Status:** concluído, em desenvolvimento ou arquivado, somente quando confirmado.

Não classificar automaticamente todos os itens da categoria atual `Estudos` como arquivados ou incompletos. Verificar repositório e demonstração de cada um.

### 4.4 Campos ausentes e semântica do ano

Os objetos atuais não possuem campos padronizados de `status`, `natureza`, imagem/cover ou referência de estudo de caso. O catálogo não apresenta imagem de projeto na listagem atual.

O campo `anoCriacaoRepositorio` representa a criação do repositório no GitHub, conforme consulta ao `created_at`, e não prova quando o desenvolvimento começou, quando o projeto foi concluído ou quando foi publicado. Se permanecer visível, o rótulo precisa deixar isso claro.

### 4.5 Mapeamento visual de tecnologias incompleto

Os 13 nomes listados na seção 3.3 não têm correspondência visual em `tecnologias.js`. Antes de adicionar ícones, conferir se a biblioteca já instalada fornece os ícones necessários. Não instalar pacote ou importar um componente inexistente; prever fallback textual consistente.

### 4.6 Numeração

A numeração do array passa de `18` para `20`; não há registro `19`. Conferir histórico e intenção antes de decidir renumerar. A numeração pode ser apenas apresentação e não deve ser usada como identificador estável.

### 4.7 Validação dos links ainda incompleta

A presença de URL no objeto não demonstra que a demonstração está disponível nem que o destino GitHub é o repositório correto. Fazer uma conferência dos 41 registros:
- abrir os repositórios e confirmar identidade/título;
- abrir os demos cadastrados e registrar se respondem;
- detectar redirects, 404, páginas privadas/arquivadas e destino errado;
- não remover um link sem confirmar com o histórico ou com o usuário;
- diferenciar “sem demo”, “demo indisponível”, “repositório indisponível” e “projeto sem deploy”.

A conferência HTTP precisa ser realizada quando essa fase começar; nesta análise inicial não foram testados todos os 41 URLs.

## 5. Arquitetura-alvo — proposta a validar antes da implementação

### 5.1 Uma fonte de metadados compartilhada

A proposta é que Home, catálogo e estudos de caso compartilhem os metadados essenciais de cada projeto, sem repetir título, descrição, tecnologias, categoria e links em arrays separados.

Uma opção a avaliar é criar uma fonte de dados compartilhada, por exemplo `src/data/projetos.js`, com IDs estáveis. A localização final só deve ser decidida depois de conferir a arquitetura atual e o impacto nos imports e no carregamento de imagens.

Campos candidatos:
- `id`: identificador estável;
- `titulo` e `descricao`: conteúdo revisado;
- `categoria`: área técnica;
- `natureza`: tipo/contexto do trabalho;
- `status`: situação real;
- `tecnologias`: stack efetivamente utilizada no projeto;
- `demo` e `github`: URLs verificadas;
- `anoCriacaoRepositorio`: metadado temporal claramente rotulado;
- metadados opcionais para destaque na Home e referência de estudo de caso, conforme a solução escolhida.

**Atenção a performance:** não mover imagens grandes para um módulo comum importado no primeiro carregamento. Os assets da Home e das páginas de estudo de caso devem continuar com carregamento compatível com a estratégia lazy atual. A seleção dos seis destaques deve poder referenciar os IDs sem obrigar o catálogo a baixar imagens da Home.

### 5.2 Categorias, natureza e status

A interface deve apresentar conceitos distintos:
- filtros principais por área técnica;
- natureza como etiqueta/descrição contextual;
- status como etiqueta informativa, quando relevante.

A decisão sobre manter/remover a categoria `Estudos` só pode ser concluída após classificar os 41 projetos com evidência. Não perder conteúdo nem quebrar filtros durante a transição.

### 5.3 Home

Manter a apresentação desktop/mobile atual e seus seis slots de destaque enquanto a análise da curadoria é feita. A seleção pode mudar depois de uma decisão editorial; não mudar automaticamente para Hauy Conecta/AgiPerto sem revisar o layout, as imagens disponíveis e o equilíbrio visual.

A Home deve consumir metadados compartilhados e manter sua configuração visual/assets em camada compatível com o carregamento diferido.

### 5.4 Estudos de caso

A proposta inicial é usar rotas dedicadas, por exemplo `/projetos/hauy-conecta`, preservando `/projetos` como catálogo. O padrão final da rota (`/projetos/:slug` ou rotas explícitas) deve ser decidido com a implementação atual do React Router, o SEO, o carregamento lazy e a estratégia de conteúdo.

A página de caso deve ser um componente/template reutilizável, alimentado por conteúdo específico de cada projeto. Evitar criar quatro páginas totalmente independentes com o mesmo layout ou um CMS/infraestrutura desnecessária.

Cada estudo deve suportar:
- contexto e problema;
- objetivo e escopo;
- papel/participação do autor;
- solução entregue;
- arquitetura e fluxo de dados;
- decisões técnicas e justificativas;
- desafios e como foram resolvidos;
- tecnologias e seu papel real;
- validação: testes, qualidade, acessibilidade, desempenho e segurança quando existentes;
- resultados comprovados;
- limitações e itens não implementados;
- capturas de tela/diagramas;
- links para demonstração e código.

## 6. Plano de execução em fases

### Fase 0 — Revalidar contexto e inventário (próxima etapa)

- Confirmar branch/HEAD e ler o presente documento.
- Ler `docs/AI_CONTEXT.md` e `docs/PLANO-MELHORIAS-FUTURAS.md`.
- Examinar integralmente os 41 objetos de `projetosCatalogo.js`, não apenas amostras.
- Extrair: ID, número, título, categoria, descrição, tecnologias, demo, GitHub e ano.
- Confrontar os seis itens Home com os IDs/títulos correspondentes do catálogo.
- Fazer a matriz de divergências por projeto e apontar o que precisa de confirmação do usuário.
- Verificar se existem testes que dependem de ordem, quantidade, categorias, números ou links.

**Saída:** inventário auditável, sem edição de código.

### Fase 1 — Curadoria factual de cada registro

Para cada projeto:
- conferir o README e os arquivos de entrada/stack do repositório;
- confirmar se o projeto é pessoal, acadêmico, exercício, protótipo ou estudo;
- confirmar o status real;
- revisar a descrição para resumir o que foi efetivamente construído;
- separar dependências de desenvolvimento de tecnologias centrais;
- conferir o papel de cada tecnologia;
- conferir o ano da criação do repositório e rotular corretamente;
- verificar cada URL de demo/GitHub;
- registrar a confiança da informação e o que precisa de confirmação.

**Saída:** inventário de 41 projetos com conteúdo aprovado; não editar o array até completar a revisão e resolver dúvidas.

### Fase 2 — Modelo de dados e validação

- Desenhar o schema final antes da migração.
- Definir valores permitidos de categoria, natureza e status.
- Definir campos opcionais e convenções para links ausentes.
- Planejar a fonte compartilhada e a seleção dos seis destaques.
- Preservar os imports e assets lazy da Home.
- Criar testes para IDs únicos, campos obrigatórios, categorias conhecidas, stack consistente e formato dos links.
- Planejar migração sem quebrar filtros, paginação, contagem ou acessibilidade.

**Saída:** plano de migração aprovado; só então implementar a fonte única.

### Fase 3 — Correções do catálogo

- Corrigir o link GitHub do Dashboard de Vendas na Home.
- Remover a duplicação de metadados sem juntar os componentes visuais.
- Revisar as tecnologias e complementar o mapeamento de ícones/fallback.
- Separar categoria, natureza e status.
- Tratar a lacuna numérica de forma consciente.
- Rever o rótulo do ano de criação do repositório.
- Adicionar testes para os dados e os filtros.
- Confirmar que dez itens por página, filtros, contagens e links continuam corretos.

**Critério:** Home e catálogo exibem os mesmos metadados de cada projeto, exceto conteúdo visual específico de cada contexto; todos os registros têm dados coerentes e testes passam.

### Fase 4 — Curadoria dos destaques da Home

- Avaliar quais seis projetos comunicam melhor o conjunto de competências pretendido.
- Considerar variedade de áreas, profundidade, qualidade do repositório, disponibilidade de demo e qualidade das imagens.
- Considerar Hauy Conecta, AgiPerto e My Sales como possibilidades, mas não forçar a seleção sem adequação visual e factual.
- Preservar desktop, mobile, carrossel, animações, imagens, sons e desempenho.

**Critério:** seleção aprovada pelo usuário e apresentação desktop/mobile validada.

### Fase 5 — Modelo e primeiro estudo de caso

- Definir template editorial reutilizável e formato dos dados do caso.
- Confirmar informações com README, código, documentação e resultados verificáveis.
- Começar pelo **Hauy Conecta**, pois tem a documentação pública mais completa entre os candidatos examinados.
- Produzir diagrama de arquitetura simplificado e capturas reais, se disponíveis.
- Distinguir contexto relatado, funcionalidades implementadas, limitações e métricas medidas.
- Pedir validação do conteúdo factual antes de publicar o estudo na interface.

**Critério:** o caso pode ser entendido sem abrir o GitHub, permite verificar as alegações nos links e não transforma objetivos em resultados.

### Fase 6 — Casos seguintes

Ordem candidata:
1. AgiPerto / Conecta Local.
2. My Sales, após conferir implementação e cobertura real de testes.
3. GTA VI, como caso de Front-end/motion design.

Techshed fica fora da primeira rodada até que README, estado funcional e arquitetura estejam documentados com precisão. Essa lista é uma recomendação inicial, não compromisso de produzir todos.

### Fase 7 — Rotas, SEO e validação final

- Implementar as rotas de caso somente após modelo e conteúdo aprovados.
- Definir title, description, canonical e dados sociais individuais.
- Atualizar sitemap apenas com rotas públicas reais de estudos de caso.
- Preservar 404 e metadados `noindex,nofollow`.
- Validar navegação direta, SPA, links internos, voltar/avançar e carregamento lazy.
- Testar desktop/mobile, Full/Reduced, teclado e acessibilidade.
- Medir impacto de JS/imagens e evitar regressão no LCP da Home e de Projetos.
- Atualizar documentação e workflows pertinentes.

## 7. Critérios de qualidade e aceite

### Catálogo

- 41 registros revisados, sem perda acidental de projetos.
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

- Não transformar os 41 projetos em estudos de caso.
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
| `src/pages/projetos/data/projetosCatalogo.js` | Fonte dos 41 registros atuais |
| `src/pages/projetos/layouts/ProjetoCatalogo.jsx` | Filtros, cartões textuais, links e paginação |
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

A investigação inicial já identificou:
- 41 registros no catálogo;
- duplicação dos metadados dos seis destaques da Home;
- link GitHub incorreto do Dashboard de Vendas na Home;
- divergência de tecnologias entre Home e catálogo;
- 13 nomes de tecnologia sem mapeamento visual;
- categorias que misturam área técnica e natureza;
- ausência de campos separados de natureza/status;
- lacuna na numeração do catálogo (`19`);
- falta de validação HTTP dos 41 links;
- candidatos iniciais a estudos de caso: Hauy Conecta, AgiPerto, My Sales e GTA VI;
- Techshed não deve ser selecionado antes de documentar fielmente o estado real da branch e das funcionalidades.

**A próxima ação do novo chat é a Fase 0:** conferir branch/HEAD, ler os documentos relacionados e fazer uma auditoria completa, projeto por projeto, dos 41 registros e das seis entradas da Home. Entregar uma matriz de divergências e pontos que dependem de confirmação do usuário. Não editar o código durante essa auditoria.

Depois da Fase 0, apresentar a proposta do schema e da curadoria para aprovação. A implementação começa somente quando o usuário disser para prosseguir.

---

## Referências úteis

- [Catálogo atual](../src/pages/projetos/data/projetosCatalogo.js)
- [Destaques atuais da Home](../src/pages/home/layouts/ProjetosTeste2.jsx)
- [Mapa de tecnologias](../src/data/tecnologias.js)
- [Backlog geral](./PLANO-MELHORIAS-FUTURAS.md)
- [Contexto técnico para IA](./AI_CONTEXT.md)
- [README do Hauy Conecta](https://github.com/kleber-goncalves/helpe-center)
- [README do AgiPerto](https://github.com/kleber-goncalves/home-service)
- [README do My Sales](https://github.com/kleber-goncalves/my_sales)
- [README do GTA VI](https://github.com/kleber-goncalves/GTA-VI)
- [Branch feat/dashboard-admin do Techshed](https://github.com/kleber-goncalves/techshed/tree/feat/dashboard-admin)
