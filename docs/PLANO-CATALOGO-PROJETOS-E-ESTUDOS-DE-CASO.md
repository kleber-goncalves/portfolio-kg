# Plano de continuidade — Catálogo de Projetos e Estudos de Caso

**Atualizado em:** 30/12/2026  
**Repositório:** `kleber-goncalves/portfolio-kg`  
**Branch de trabalho desta frente:** `feat/pagina-curriculo`  
**HEAD:** confirmar o commit atual de `feat/pagina-curriculo` antes de retomar.  
**Estado:** catálogo de 42 projetos e quatro estudos de caso publicados (Hauy Conecta, AgiPerto, My Sales e GTA VI). A Home incorpora os quatro estudos à seção existente de projetos em destaque; `/projetos` apresenta os 42 projetos em um único catálogo. O grupo de filtros funciona por seleção única: `Todos`, `Projetos de estudo` ou uma categoria técnica. A opção `Projetos de estudo` exibe os quatro estudos publicados, sem depender de suas categorias, e os contadores permanecem independentes da seleção ativa. As alterações estão na branch `feat/pagina-curriculo`. As pendências globais de Lighthouse desktop e retry do Contato permanecem independentes.

> **Objetivo para o próximo chat:** ler este documento e `docs/AI_CONTEXT.md`. Não repetir a auditoria dos repositórios Hauy/AgiPerto. Conferir os workflows desencadeados pelas alterações de AgiPerto, revisar o Preview da nova rota em desktop/mobile/compacto e confirmar SEO, Axe, UI/UX e Lighthouse. Tratar retry do Contato e performance desktop como pendências globais separadas. Não integrar à produção sem autorização.

---

## 1. Objetivo desta frente

Trabalhar em duas frentes relacionadas:

1. **Revisar o catálogo de Projetos:** garantir que os 42 registros tenham informações corretas, coerentes, consistentes e úteis para quem avalia o portfólio.
2. **Criar estudos de caso selecionados:** aprofundar projetos que demonstrem contexto, decisões técnicas, arquitetura, desafios, qualidade e resultados verificáveis.

O catálogo deve continuar sendo o inventário amplo de projetos. As páginas individuais devem combinar apresentação visual imediata com informação textual objetiva e aprofundamento técnico progressivo. Projetos demonstrativos podem ser enxutos; estudos de caso devem aprofundar apenas uma seleção pequena de trabalhos. Não transformar todos os 42 itens em páginas longas.

### Resultado esperado

- Uma fonte de dados coerente e sem duplicação desnecessária entre Home e catálogo.
- Categorias, natureza e status com significados separados.
- Descrições, tecnologias, anos e links revisados.
- Destaques da Home selecionados com intenção editorial.
- Um padrão consistente para estudos de caso.
- Um padrão editorial híbrido: vitrine visual para leitura rápida e camada técnica progressiva, planejado para orientar a evolução do catálogo e das páginas individuais.
- Estudos de caso selecionados, como Hauy Conecta e AgiPerto, com dados, limites e evidências rastreáveis.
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

A Home mantém a seção de destaques existente e passa a apresentar nove projetos. Os seis destaques originais permanecem na mesma ordem; três estudos publicados são acrescentados ao final: Hauy Conecta, AgiPerto e My Sales. GTA VI já fazia parte da seleção original e não é duplicado.

- `src/pages/home/layouts/ProjetosTeste2.jsx` continua sendo a fonte da seleção, da ordem visual e das referências de imagem.
- Título, descrição, tecnologias e links continuam derivados de `projetosPorId`, exportado por `src/data/projetos.js`.
- Os layouts desktop e mobile existentes recebem a mesma lista; não foi criado um segundo carrossel ou uma segunda seção na Home.
- O preview do desktop usa o GitHub como destino alternativo quando o projeto não tem demonstração pública, como ocorre com My Sales.
- A imagem do My Sales é um diagrama da arquitetura documentada, não uma captura de interface.
- A seção separada de chamada/lista de estudos de caso foi removida para evitar repetição.

### 3.3 Mapa de tecnologias

Fonte: `src/data/tecnologias.js`. As chaves antigas foram preservadas e aliases canônicos para `JavaScript` e `Tailwind CSS` foram adicionados. Tecnologias sem ícone continuam com fallback textual; não foi instalada dependência nova.

### 3.4 Estudos de caso publicados e repositórios examinados

- **Hauy Conecta:** estudo de caso publicado sobre orientação tecnológica escolar, tutoriais, busca, assistente contextual, PWA/offline e acessibilidade.
- **AgiPerto / Conecta Local:** estudo de caso publicado sobre um protótipo acadêmico de diretório regional, com React/Vite, Vercel Functions, Apps Script, Sheets e Drive. A hipótese de demanda local continua sem validação de campo.
- **My Sales:** estudo de caso publicado sobre API REST de back-end, sem apresentar telas fictícias. A página aborda fluxo de pedidos, módulos, arquitetura, dados, controles e limitações identificadas no código.
- **GTA VI:** estudo de caso publicado com foco em front-end, GSAP, ScrollTrigger, sequência visual e comportamento responsivo.
- **Techshed:** candidato futuro, a avaliar somente após conclusão e revisão técnica.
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

A Home utiliza a seleção de nove projetos já suportada pelos componentes existentes. Os quatro estudos publicados estão contemplados: GTA VI permanece entre os seis destaques originais; Hauy Conecta, AgiPerto e My Sales são acrescentados, sem duplicar o GTA VI.

O catálogo da rota `/projetos` exibe os 42 registros uma única vez, com a numeração original, filtros e paginação de dez itens. No mesmo grupo visual de filtros, a ordem inicia por `Todos`, `Projetos de estudo` e, em seguida, as categorias técnicas. Todos os botões são opções de seleção única: selecionar uma opção substitui a anterior. `Projetos de estudo` usa os registros com `estudoDeCaso: "publicado"` e rota válida, exibindo os quatro estudos independentemente das categorias técnicas. Os contadores de cada botão são calculados sobre o catálogo completo, sem depender da seleção ativa.

Não há mais uma coleção de cartões separada antes do catálogo. Os quatro projetos continuam com suas páginas individuais de estudo de caso e a ação `Estudo de caso` permanece disponível no respectivo item da lista. AgiPerto continua como projeto #19 no catálogo completo.

### 5.4 Modelo editorial híbrido: vitrine visual + aprofundamento técnico

A referência analisada foi a página [FABRIC — Dennis Snellenberg](https://dennissnellenberg.com/work/fabric), que apresenta o trabalho principalmente por imagens demonstrativas e metadados concisos, sem transformar a página em um estudo de caso textual. A decisão para o KLEBER DEV é adaptar o princípio de comunicação visual, não copiar o layout.

A experiência deve atender dois perfis de leitura sem sacrificar conteúdo:

- **Leitura rápida:** identificar o projeto, observar o resultado, entender em poucas frases o que foi feito e encontrar Preview/GitHub.
- **Leitura aprofundada:** consultar contexto, papel individual, arquitetura, decisões, desafios, validações, evidências e limitações quando houver interesse.

Diretrizes completas em [docs/DIRETRIZES-APRESENTACAO-VISUAL-PROJETOS.md](./DIRETRIZES-APRESENTACAO-VISUAL-PROJETOS.md).

Regras:
1. Priorizar imagens reais do projeto e capturas representativas, sem mockups que escondam o produto ou induzam a uma impressão incorreta.
2. Colocar identificação, resumo curto, metadados essenciais e ações principais no início.
3. Usar galerias, composições responsivas, legendas curtas e diagramas quando explicarem melhor que parágrafos.
4. Organizar o texto em blocos curtos, títulos informativos, listas e cartões de evidência.
5. Deixar detalhes secundários em seções expansíveis ou subseções claramente identificadas; não esconder informações essenciais de escopo, autoria ou limitações.
6. Não exigir estudo de caso para todo projeto. A profundidade da página deve ser proporcional à relevância e à evidência disponível.
7. Preservar acessibilidade, navegação por teclado, movimento reduzido, performance e responsividade.

**Decisão:** o formato visual demonstrativo e o estudo de caso não são alternativas excludentes. São dois níveis de profundidade dentro de uma mesma estratégia editorial.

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

### Fase 5 — Primeiro estudo de caso: Hauy Conecta
**Estado: conteúdo e rota implementados; apresentação visual reconstruída em 28/12/2026. Preview Vercel READY; testes, lint e build passaram. Auditorias UI/UX, Accessibility/SEO e Lighthouse em execução; não integrado à produção.**

- Conteúdo factual em `src/pages/projetos/data/hauyConectaCase.js`; página em `src/pages/projetos/estudos/HauyConecta.jsx`.
- Rota lazy `/projetos/hauy-conecta` em `src/App.jsx`; metadata SEO em `src/data/seoRoutes.json`; build gera HTML específico e sitemap com sete URLs após inclusão do novo caso.
- O cartão do projeto aponta para a rota interna. `InteriorPageLayout` mantém Projetos ativo e o preloader tem copy próprio.
- Seis testes dedicados cobrem associação ao catálogo, pesquisa/tutoriais, equipe, PRs, limitações e validação.
- A página pública prioriza quatro mensagens: por que o projeto foi criado, como a pessoa percorre a jornada, quais recursos encontra e o que os resultados não significam. O texto foi reduzido e associado visualmente às capturas correspondentes.
- A autoria em equipe e as limitações essenciais permanecem visíveis. A lista de integrantes, relação extensa de PRs, arquitetura/stack, métricas de CI e detalhes internos de implementação foram retirados da narrativa pública; continuam disponíveis no histórico e na documentação técnica.
- As imagens e textos agora formam blocos editoriais alternados no desktop. No mobile, a composição vira uma coluna e mantém imagem e explicação juntas.
- Validação do projeto Hauy: workflow `41529815643` com 11 testes de busca/resposta, 16 testes unitários PWA e 12 E2E PWA; ESLint zero erros/dois avisos; build/pré-render e auditoria de imagens aprovados.
- Auditoria do portfólio: Hauy passou em três viewports e nas navegações SPA examinadas. A falha de retry do formulário Contato é independente. Accessibility/SEO anterior passou; Lighthouse desktop antigo reprovou quatro rotas anteriores ao caso.

### Fase 6 — Segundo estudo de caso: AgiPerto
**Estado: conteúdo, rota, catálogo, SEO e testes preservados; apresentação editorial reconstruída em 28/12/2026. Preview READY, 134 testes aprovados, lint sem erros e build aprovado. UI/UX, Accessibility/SEO e Lighthouse ainda em execução.**

- Conteúdo factual em `src/pages/projetos/data/agipertoCase.js`; página em `src/pages/projetos/estudos/AgiPerto.jsx`; testes em `src/pages/projetos/data/agipertoCase.test.js`.
- Rota lazy `/projetos/agiperto` adicionada ao `src/App.jsx`; incluída no whitelist de rotas válidas e no `RouteTransitionPreloader`.
- SEO próprio em `src/data/seoRoutes.json`; o build deve gerar `dist/projetos/agiperto/index.html` e sitemap com sete URLs.
- Projeto 19 no catálogo agora aponta para a rota do estudo e exibe o link interno “Estudo de caso”.
- A narrativa pública prioriza a hipótese local, a jornada do visitante, as experiências para quem procura e para quem oferece serviços, arquitetura/segurança em resumo e limites do protótipo. Métricas operacionais, lista extensa de PRs, tecnologias completas e detalhes internos deixam de ocupar a leitura principal.
- A página diferencia explicitamente a vitrine pública do backend integrado: autenticação/gestão foram preparadas somente no Preview com dados fictícios; Production mantém o backend de negócio desativado.
- A página registra limitações do protótipo e da cadeia de dependências; não afirma marketplace, disponibilidade nacional de profissionais, validação de mercado, auditoria independente ou segurança certificada.
- Testes dedicados: sete. A CI do repositório AgiPerto, no commit de referência `03acb17`, passou com 346 testes em 12 suítes; essa evidência pertence ao repositório do projeto, não valida a página do portfólio.
- **Build no portfólio:** o workflow Lighthouse `52007181721` concluiu setup, instalação, build de produção e servidor local. A medição mobile está em execução; desktop e A/B ainda aguardam.
- **Unit Tests do portfólio:** os sete testes do caso foram criados, mas ainda não há execução de CI confirmada para esta nova suíte.
- **Preview Vercel:** deployment `dpl_788CLJ51Xp9aDbVn8Tc337VRSLaR`, READY, commit `8b443a17e8d0c901da5d00def791cf230975033b`; URL `https://portfolio-k0ibk4irn-kleber-goncalves-s-projects.vercel.app`. A rota respondeu HTTP 200.
- **Pendente:** confirmar testes, lint e build; revisar Preview e executar UI/UX, Accessibility/SEO/Axe, Lighthouse e navegação visual em desktop/mobile/compacto.

### Fase 7 — Modelo visual e editorial das páginas de projeto
**Estado: diretrizes registradas e pilotos editoriais aplicados ao Hauy Conecta e AgiPerto; auditorias e revisão visual pendentes.**

- Antes de novas páginas de projeto, revisar a experiência atual do catálogo e das páginas individuais à luz de docs/DIRETRIZES-APRESENTACAO-VISUAL-PROJETOS.md.
- Definir uma hierarquia visual que apresente primeiro o projeto por imagens, resumo curto, metadados e ações.
- Planejar uma camada técnica progressiva para detalhes, sem remover conteúdo factual relevante.
- Classificar cada projeto como demonstrativo ou candidato a estudo de caso com base em profundidade, evidências e valor profissional.
- O piloto Hauy utiliza blocos alternados de texto/imagem, sequência mobile em coluna única, seis recursos com descrições curtas e uma seção de transparência. O piloto AgiPerto apresenta duas jornadas (visitante e profissional), fluxo da arquitetura e segurança resumidos e limites do protótipo. Ambos reutilizam ImageFrame e ImageGallery; nenhuma dependência foi adicionada.

### Fase 8 — Próximos estudos
**Estado: quatro estudos de caso implementados; Techshed permanece em avaliação.**

- My Sales está apresentado em /projetos/my-sales como estudo de API REST, sem associá-lo ao Dashboard de Vendas.
- GTA VI está apresentado em /projetos/gta-vi como estudo pessoal de Front-end e Motion Design, com demonstração e repositório próprios.
- Techshed só deve virar estudo de caso após tratar as pendências registradas no relatório técnico.
- Validar as nove rotas públicas do portfólio, incluindo os quatro estudos de caso; confirmar que o sitemap não inclui a página 404.
- Comparar Lighthouse pela mesma matriz e mediana. Manter o problema de retry do Contato e as reprovações desktop globais como itens separados.
- Não integrar em `main` nem publicar em produção sem autorização explícita.

### Fase 9 — Rotas, SEO e validação final
**Estado: quatro estudos de caso integrados; matriz de nove rotas em validação.**

- As rotas `/projetos/hauy-conecta`, `/projetos/agiperto`, `/projetos/my-sales` e `/projetos/gta-vi` estão integradas ao React Router e carregadas sob demanda.
- Metadados próprios estão registrados no `seoRoutes.json`; o build validado no commit GTA VI gerou HTML específico e sitemap com nove URLs.
- As quatro páginas de estudo usam `InteriorPageLayout`, mantêm Projetos ativo no cabeçalho, possuem navegação de retorno e copy específico no preloader. My Sales e GTA VI fornecem Hero customizado e preservam um único H1.
- Unit Tests, lint, build, sitemap e code splitting passaram no commit corrigido do GTA VI. UI/UX, Accessibility/SEO/Axe e Lighthouse seguem em execução; registrar suas conclusões somente após consultar os logs.
- A falha de retry do formulário de Contato e as reprovações de performance desktop observadas em rotas anteriores são itens globais independentes dos estudos.
- Fazer revisão manual de teclado, Full/Reduced e Preview depois das auditorias automatizadas. Não tratar Chromium automatizado como teste físico em dispositivos.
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
- Não obrigar o visitante a ler grandes blocos de texto para descobrir o que o projeto entrega.
- Não reduzir estudos de caso a galerias sem contexto, autoria, escopo ou evidências.
- Não esconder limitações importantes em elementos expansíveis pouco perceptíveis.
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
- O primeiro estudo de caso, Hauy Conecta, está implementado em `/projetos/hauy-conecta`; o segundo, AgiPerto, em `/projetos/agiperto`. Ambos possuem conteúdo separado, testes, SEO e link interno no catálogo.
- Unit Tests run `52003281636`: 17 arquivos/121 testes aprovados; ESLint zero erros e seis avisos; build aprovado; auditorias npm completa e de produção sem vulnerabilidades.
- Vercel Preview READY no commit `69b661ef28268e287e2ed558aaf0571bf2932052`; deployment `dpl_CcQ3qz4dsUmcgerdYtsA2iAs7T3X`.
- UI/UX `52003281677`: terminou com falha no retry do formulário Contato após sucesso em desktop/mobile; a rota Hauy passou nos três viewports e as 10 navegações SPA passaram.
- Accessibility/SEO `52003281598`: sucesso; 113 verificações SEO aprovadas, 1 aviso, 0 erros e nenhum grupo de violações Axe nas seis rotas/estados examinados. Avisos: conteúdo principal depende de React/JS e Home em desktop não mostrou botão “Abrir menu”; a rota Hauy não apresentou esse aviso.
- Lighthouse `52003281584`: a matriz antiga não incluía Hauy. Mobile passou nas cinco rotas antigas (medianas 79/76/70/74/82); desktop falhou o gate de 60 em Home (58), Projetos (59), Sobre (58) e Currículo (57). As configurações mobile/desktop foram atualizadas para incluir Hauy; run `52004492276` está em andamento.
- `main` e `dev` não foram alteradas e o estudo de caso ainda não está publicado em produção.

**Próxima ação obrigatória:** conferir o resultado final do Lighthouse run `52004492276`, então abrir uma nova matriz com as sete rotas, incluindo AgiPerto. Executar os workflows de Unit Tests, Route UI/UX e Accessibility/SEO na nova revisão. Manter as reprovações desktop antigas e o retry do Contato como pendências globais separadas. Depois revisar o Preview de AgiPerto em desktop/mobile/compacto, Full/Reduced, teclado, foco e retorno ao catálogo.

Depois da validação do AgiPerto, executar a análise da experiência visual do catálogo e das páginas individuais conforme as diretrizes editoriais. Em paralelo, concluir a revisão dos links externos e os campos `a-confirmar`. A URL da CAFENA fica intocada até o usuário ajustar.

## Referências úteis

- [Fonte canônica do catálogo](../src/data/projetos.js)
- [Testes de integridade do catálogo](../src/pages/projetos/data/projetosCatalogo.test.js)
- [Página do estudo de caso Hauy Conecta](../src/pages/projetos/estudos/HauyConecta.jsx)
- [Página do estudo de caso AgiPerto](../src/pages/projetos/estudos/AgiPerto.jsx)
- [Conteúdo e evidências do AgiPerto](../src/pages/projetos/data/agipertoCase.js)
- [Testes do estudo de caso AgiPerto](../src/pages/projetos/data/agipertoCase.test.js)
- [Conteúdo e evidências do Hauy Conecta](../src/pages/projetos/data/hauyConectaCase.js)
- [Testes do estudo de caso Hauy Conecta](../src/pages/projetos/data/hauyConectaCase.test.js)
- [Revisão da branch administrativa Techshed](./REVISAO-TECHSHED-FEAT-DASHBOARD-ADMIN.md)
- [Destaques atuais da Home](../src/pages/home/layouts/ProjetosTeste2.jsx)
- [Mapa de tecnologias](../src/data/tecnologias.js)
- [Diretrizes de apresentação visual dos projetos](./DIRETRIZES-APRESENTACAO-VISUAL-PROJETOS.md)
- [Backlog geral](./PLANO-MELHORIAS-FUTURAS.md)
- [Contexto técnico para IA](./AI_CONTEXT.md)
- [README do Hauy Conecta](https://github.com/kleber-goncalves/helpe-center)
- [README do AgiPerto](https://github.com/kleber-goncalves/home-service)
- [README do My Sales](https://github.com/kleber-goncalves/my_sales)
- [README do GTA VI](https://github.com/kleber-goncalves/GTA-VI)
- [Branch feat/dashboard-admin do Techshed](https://github.com/kleber-goncalves/techshed/tree/feat/dashboard-admin)


## 12. Implementação inicial — componentes reutilizáveis de imagem (28/12/2026)

**Branch:** `feat/pagina-curriculo`.

- A pasta `src/components/ui/` permanece como destino dos componentes genéricos, seguindo composição inspirada no shadcn e os tokens já existentes no KLEBER DEV.
- `image-frame.jsx` apresenta uma imagem otimizada ou um placeholder acessível com proporção reservada, alt e legenda.
- `image-gallery.jsx` compõe os frames em grade responsiva; não adiciona carrossel, lightbox ou dependências.
- Os componentes reaproveitam `src/components/OptimizedImage.jsx`; não criam um segundo sistema de imagens.
- O Hauy Conecta usa a capa oficial como fallback e possui cinco slots para capturas internas reais.
- As imagens serão adicionadas em `src/pages/projetos/assets/hauy-conecta/`, com os nomes descritos no README da pasta. `import.meta.glob` resolve os arquivos automaticamente.
- O pipeline e o workflow de otimização passaram a incluir essa pasta e a branch `feat/pagina-curriculo`; o commit de imagens geradas poderá acionar o deploy para publicar variantes e metadados.
- Pendência: inserir as capturas reais, verificar execução dos workflows, revisar desktop/mobile e confirmar que os recursos otimizados são servidos pelo Preview.


## 13. Ajuste editorial após revisão do Preview — 28/12/2026

- Feedback observado no Preview do estudo Hauy: a página tinha blocos introdutórios e explicações concorrentes demais para uma primeira leitura.
- Referência editorial: FABRIC, de Dennis Snellenberg — identificação do trabalho e metadados curtos, chamada para o site e imagens como conteúdo principal.
- A abertura do Hauy passa a usar uma frase curta, metadados compactos, ações e capa. A galeria recebe título direto e legendas breves.
- Jornada, recursos, estatísticas, equipe, contribuições e validação foram condensados em elementos escaneáveis.
- Detalhes de IA, PWA, acessibilidade, arquitetura/stack e limitações técnicas completas ficam em disclosures acessíveis; limitações essenciais e natureza acadêmica permanecem resumidas e visíveis.
- Princípio: reduzir o custo da leitura inicial sem omitir autoria em equipe, evidências, limitações ou detalhes técnicos importantes.


## 14. Reconstrução editorial do Hauy Conecta — 28/12/2026

A revisão após análise do usuário concluiu que a tentativa anterior ainda parecia uma documentação técnica fragmentada: os textos ficavam em uma seção e as imagens em outra, havia blocos secundários demais e a página não conduzia claramente a pessoa pela motivação e pela experiência do produto.

### Estrutura pública adotada

1. **Abertura:** nome, resumo em uma frase, natureza acadêmica/em equipe, metadados essenciais, ações e imagem principal.
2. **Por que ele foi criado?** contexto escolar e necessidade de orientações tecnológicas mais simples, ao lado da captura de categorias.
3. **Da dúvida à solução.** jornada curta de pesquisar, encontrar, aprender e resolver, junto da captura de um tutorial.
4. **Uma central. Seis recursos.** seis capacidades explicadas em uma frase cada, com capturas da biblioteca, do assistente e do acesso offline na mesma composição.
5. **O que os resultados não significam.** pesquisa de 19 respostas sem inferir adoção ou impacto, mais duas limitações operacionais essenciais.
6. **Encerramento:** acesso ao projeto e ao repositório.

### Direção de layout

- Desktop: blocos editoriais de duas colunas, alternando o lado de texto e imagem nas seções narrativas.
- Mobile: uma coluna, mantendo cada imagem próxima da explicação que contextualiza.
- Funcionalidades: lista curta ao lado de imagens demonstrativas, em vez de uma grade isolada de cartões sem contexto.
- Imagens ainda ausentes continuam como placeholders com proporção reservada e texto acessível; não criar telas fictícias.
- Reutilizar ImageFrame, ImageGallery e OptimizedImage; não adicionar bibliotecas nem mecanismos de galeria paralelos.

### Conteúdo retirado da narrativa pública

Foram removidos da página a lista de tecnologias completa, arquitetura em camadas, relação de PRs, lista nominal da equipe, métricas de testes/rotas, estatísticas de cache e disclosures de implementação detalhados. Esses dados continuam nas fontes técnicas e no repositório de origem, mas não são necessários para explicar o produto ao visitante.

A página mantém o contexto acadêmico/em equipe, a distinção entre pesquisa inicial e resultado comprovado, a dependência de internet do Assistente e o limite local do armazenamento offline.

### Critérios de aceite do piloto

- A pessoa entende por que o portal foi criado sem ler um bloco extenso.
- A jornada mostra o que acontece ao acessar o produto.
- Cada imagem demonstra uma parte real do portal e permanece próxima do texto correspondente.
- Desktop e mobile têm hierarquia própria, sem duas colunas espremidas no mobile.
- Nenhum resultado, autoria, recurso ou impacto é apresentado sem evidência.
- Testes, lint, build, UI/UX, acessibilidade/SEO e Lighthouse devem ser conferidos no commit do redesign antes de considerar a etapa validada.


## 15. Redesign editorial do AgiPerto — 28/12/2026

A página anterior estava organizada como um relatório técnico extenso: hipótese, jornada, sete funcionalidades, cinco camadas de arquitetura, cinco controles de segurança, sete PRs, métricas de validação e dez limitações apareciam como grandes blocos independentes.

A nova composição preserva o que diferencia o projeto, mas prioriza o entendimento do produto:

1. **Abertura:** marca, resumo objetivo, status de protótipo, ações e captura real de apresentação em \`https://agiperto.vercel.app/preview.png\`.
2. **A proposta:** hipótese de descoberta local, sem afirmar demanda comprovada; Capelinha/MG permanece referência geográfica do protótipo.
3. **Jornada do visitante:** descobrir, conhecer, comparar e iniciar contato pelo WhatsApp, sem intermediar a contratação.
4. **Duas experiências:** recursos para quem procura serviços e para o profissional que administra sua própria oferta. A área profissional é identificada como ambiente Preview/dados fictícios, não como função da vitrine pública.
5. **Por trás da experiência:** fluxo compacto React → Vercel Functions → Apps Script → Sheets/Drive e três destaques de segurança: Argon2id, HMAC-SHA-256 e verificação server-side de sessão/papel/propriedade.
6. **O que o protótipo ainda não comprova:** demanda regional, dados reais, contratação dentro da plataforma ou segurança certificada.
7. **Encerramento:** demo pública e repositório.

### Capturas

O repositório original contém uma imagem de apresentação da Home (\`public/preview.png\`), mas não foram encontradas capturas das telas internas. A capa usa a URL pública dessa imagem; as demais composições permanecem como placeholders identificados até a inclusão de capturas reais.

Os nomes e instruções estão em \`src/pages/projetos/assets/agiperto/README.md\`. O pipeline de otimização passa a gerar variantes WebP para essa pasta, sem misturar os ativos do Hauy Conecta.

### Curadoria

Saem da narrativa principal: lista completa de tecnologias, números de abas/municípios/intervalo de revalidação, sete PRs, 346 testes, tabela completa de arquitetura e dez limitações em parágrafos. Esses dados continuam no arquivo de conteúdo, README e documentação técnica.

Não remover nem suavizar:
- a hipótese de demanda local não validada;
- a natureza acadêmica e os dados fictícios;
- a separação entre produção pública e backend de Preview;
- o fato de que o contato é externo via WhatsApp;
- a ausência de auditoria independente e certificação de segurança.

### Critérios de aceite

- O visitante entende em poucas frases o que o AgiPerto oferece.
- As jornadas de visitante e profissional são apresentadas separadamente.
- O painel profissional não é representado como funcionalidade disponível na produção.
- O fluxo técnico e os controles de segurança aparecem sem dominar a narrativa.
- Capturas reais ficam junto da explicação correspondente; placeholders não são confundidos com telas reais.
- Desktop e mobile são coerentes, sem overflow ou colunas espremidas.
- Workflows, Preview, UI/UX, Accessibility/SEO e Lighthouse precisam ser verificados no commit desta revisão.


## 16. Estudo de caso — My Sales (28/12/2026)

O My Sales é uma API REST de estudo pessoal em Node.js/TypeScript/Express. A apresentação não o trata como full-stack nem o associa ao Dashboard de Vendas (DNC), que é outro repositório React com dados mockados.

**Estado da implementação:** Preview Vercel READY; 22 arquivos/138 testes aprovados; ESLint com zero erros e seis avisos preexistentes; build aprovado e sitemap com oito URLs. UI/UX, Accessibility/SEO e Lighthouse seguem pendentes no commit 1f96d92021fe0d71d07b8d14447d28c99afa2a1f.

### Narrativa pública

1. Abertura: API REST para usuários, clientes, produtos e pedidos; link para o repositório, sem demo inexistente.
2. A proposta: praticar gestão comercial e separação de responsabilidades.
3. Fluxo de negócio: validar cliente/produtos, conferir estoque, registrar pedido/itens e atualizar quantidades.
4. Módulos: usuários, clientes, produtos e pedidos, com exemplos reais de endpoints.
5. Arquitetura: Express/middlewares → controllers → services → repositories/TypeORM → PostgreSQL; Redis é utilizado para cache e rate limiting.
6. Modelo de dados: Customer → Order → OrdersProducts ← Product; User representa a conta de acesso e não deve ser confundido com Customer.
7. Controles: bcrypt, JWT, Celebrate/Joi, Redis cache e rate limiting.
8. Limites e próximos passos: política de acesso/CORS, atomicidade de pedido/estoque, invalidação de cache, validação de payload e cobertura de testes.

### Evidência e honestidade técnica

- O repositório My Sales é a fonte do backend; não foi encontrada demo pública da API nem especificação OpenAPI publicada.
- dashboard-de-vendas permanece como projeto independente e didático; seu README informa uso de dados mockados e não evidencia integração com a API My Sales.
- O código contém rotas de leitura de usuários, produtos e clientes sem AuthMiddleware e habilita CORS globalmente sem allowlist explícita.
- CreateOrderService cria o pedido e atualiza o estoque em gravações sequenciais, sem transação explícita no serviço.
- CreateOrderService altera quantidades mas não invalida a chave Redis da listagem de produtos; existe risco de leitura de estoque desatualizado no cache.
- Os testes encontrados incluem cenários de cadastro de usuário/cliente e criação de usuário por integração; não representam cobertura completa dos módulos.
- O schema de pedido exige products, mas não define a estrutura dos itens.
- Não apresentar a API como auditada, pronta para produção ou integrada ao Dashboard.

### Apresentação visual

Como o projeto é backend, o estudo utiliza diagramas HTML/CSS, fluxo de pedido, cards de módulos, exemplos de endpoints e representação do modelo relacional. Não criar screenshots de interface. Desktop usa diagramas em linha e grids; mobile reorganiza diagramas em coluna única.

### Preview e validação

- Deployment: dpl_Ce331vEuZWwD1KnHg8RK55kTyhZK (READY), URL https://portfolio-3d8sor4t2-kleber-goncalves-s-projects.vercel.app.
- A rota /projetos/my-sales respondeu HTTP 200; o HTML pré-renderizado contém title, canonical, description e Open Graph específicos.
- Unit Tests: 22 arquivos / 138 testes aprovados; ESLint zero erros e seis avisos preexistentes; build aprovado; sitemap com oito URLs.
- UI/UX, Accessibility/SEO e Lighthouse ainda precisam concluir no commit corrigido.

### Critérios de aceite

- Não inventar frontend ou demo.
- Distinguir User de Customer.
- Explicar a lógica de criação de pedido e atualização de estoque.
- Mostrar a separação das camadas sem afirmar consistência arquitetural total onde os módulos divergem.
- Manter os riscos de acesso, CORS, transação e cache explícitos.
- Rodar testes, lint, build, UI/UX, acessibilidade/SEO e Lighthouse no Preview do commit do caso.


## 17. Quarto estudo de caso — GTA VI (28/12/2026)

O GTA VI é uma landing page estática de estudo pessoal, inspirada na apresentação promocional do jogo. O repositório original usa HTML, CSS, JavaScript e GSAP 3.12.5 com ScrollTrigger. Não possui backend, login, persistência ou relação oficial com a Rockstar Games.

### Narrativa pública

1. Abertura com frame real do repositório, resumo curto e links para demonstração e código.
2. Jornada visual: abertura, Jason, Lucia, Leonida e encerramento, com navegação que acompanha a timeline.
3. Motion design: ScrollTrigger, pin, scrub, timelines, parallax e animação do currentTime dos vídeos.
4. Responsividade: desktop/tablet usam quatro vídeos MP4; mobile troca vídeos por quatro sequências de 263 frames WebP.
5. Arquitetura: HTML, CSS, JavaScript, GSAP/ScrollTrigger via CDN e assets locais.
6. Evolução: custo do preload mobile, comportamento com reduced motion, troca de breakpoint, textos alternativos/foco por teclado e ausência de pipeline automatizado no repositório original.

### Evidência e limites

- Repositório: https://github.com/kleber-goncalves/GTA-VI; demonstração: https://gtavi-kg.vercel.app/.
- O README descreve explicitamente o projeto como recriação estilizada e estudo pessoal sem vínculo oficial com a Rockstar Games.
- O modo mobile pré-carrega 263 frames (aprox. 6,28 MiB) e 12 imagens estáticas (aprox. 2,69 MiB), antes de ocultar o loader. O total aproximado de 8,97 MiB deriva do tamanho dos arquivos versionados, não de medição real de tráfego.
- A detecção de reduced motion evita iniciar a timeline, mas ocorre depois da rotina de preload mobile.
- O modo responsivo é escolhido na inicialização; a alteração de largura entre breakpoints não recria automaticamente a estratégia de mídia.
- Algumas imagens de conteúdo e logos não possuem alt explícito; a regra CSS de até 480 px remove outline de links e botões e requer revisão de foco.
- A pasta original não possui package.json, suíte automatizada ou workflow de build/teste identificado. Não afirmar que o projeto original possui validação automatizada.
- Não afirmar associação, aprovação ou endosso da Rockstar Games.

### Apresentação visual

- A capa usa um frame WebP real \`frames/video1/frame_0001.webp\` do repositório GTA-VI, copiado para \`src/pages/projetos/assets/gta-vi/frame-0001.webp\`.
- Não criar screenshots internos ou mockups fictícios. Os diagramas de timeline, arquitetura e estratégias de mídia são representações HTML/CSS da lógica lida no código.
- A rota utiliza \`InteriorPageLayout\`, uma H1 própria, SEO dedicado e copy específico no preloader.
- O projeto 06 do catálogo continua classificado como estudo pessoal concluído; o campo de estudo de caso passa a publicado.

### Validação

- A validação do portfólio deverá cobrir Unit Tests, lint, build, geração do sitemap com nove URLs, UI/UX, Accessibility/SEO/Axe e Lighthouse.
- A revisão automatizada deve também confirmar um único H1 visível em My Sales; sua página customizada precisa suprimir o H1 padrão de \`InteriorPageLayout\`.
- Revisão visual em Preview e testes em dispositivo físico permanecem distintos das checagens automatizadas.
- Não integrar em \`main\` ou \`dev\`, nem publicar em produção sem autorização explícita.


## 18. Descoberta e apresentação dos quatro estudos de caso — 28/12/2026 (composição original substituída em 29/12/2026)

> **Registro histórico:** a chamada separada na Home e a coleção visual acima do catálogo descritas nesta seção foram removidas na reorganização de 29/12/2026. A seção 19 registra a estrutura vigente.

### Experiência implementada na branch

1. **Home:** chamada visual abaixo da seção de projetos selecionados. Apresenta os quatro trabalhos documentados e liga cada nome à sua página de estudo, além de oferecer acesso à coleção completa.
2. **Página `/projetos`:** coleção visual no início do conteúdo, antes dos filtros e da lista dos 42 registros. Os cartões mostram imagem/representação visual, nome, área técnica, resumo e acesso direto ao estudo.
3. **Filtro independente:** controle `Estudos de caso (04)`, separado das categorias técnicas. Os dois filtros podem ser combinados; as contagens das categorias são atualizadas conforme a seleção.
4. **Numeração preservada:** a ordem editorial da coleção não altera a numeração do inventário. AgiPerto continua como projeto #19 no catálogo completo.
5. **Representação visual:** Hauy Conecta e AgiPerto usam imagens de apresentação previstas nos estudos; GTA VI usa um frame WebP real do repositório; My Sales usa um diagrama próprio da arquitetura documentada, não uma captura fictícia de interface.

### Integridade e validação pendente

- `src/pages/projetos/data/estudosDeCaso.js` centraliza a curadoria editorial dos IDs e a regra que identifica um estudo publicado.
- O teste do catálogo confirma os quatro IDs, as rotas e a correspondência com os registros publicados.
- Confirmar no Preview que as imagens remotas estão disponíveis, que o diagrama de My Sales é legível, e que a coleção funciona em desktop, mobile e modo Reduced.
- Validar a navegação da Home para a âncora `/projetos#estudos-de-caso`, os filtros combinados, o estado vazio e a paginação.
- Executar Unit Tests, lint, build, UI/UX, Accessibility/SEO/Axe e Lighthouse no commit desta implementação. Não considerar o fluxo validado somente pela existência do commit.


## 19. Reorganização dos destaques e filtros — 29/12/2026

### Estrutura implementada

1. **Home:** a seção de projetos em destaque passou de seis para nove itens. Os seis originais foram preservados; Hauy Conecta, AgiPerto e My Sales foram adicionados. GTA VI já estava presente e não foi duplicado.
2. **Imagens:** Hauy Conecta e AgiPerto usam as imagens de apresentação referenciadas nos módulos de conteúdo dos estudos. My Sales usa o diagrama SVG da arquitetura documentada. A Home continua usando os componentes e o carrossel desktop/mobile existentes.
3. **Destino desktop:** o item principal abre a demo quando existe; quando não há demo pública, abre o GitHub. Isso permite que My Sales tenha um destino válido sem inventar demonstração.
4. **Catálogo:** os 42 projetos continuam em uma única lista, sem a coleção duplicada no topo. A numeração, a paginação e os metadados permanecem preservados.
5. **Filtros:** `Todos`, `Projetos de estudo` e as categorias técnicas são opções de seleção única no mesmo grupo visual. Cada botão substitui o filtro anterior; os contadores são calculados sobre o catálogo completo.
6. **Páginas aprofundadas:** as quatro rotas de estudos de caso e a ação individual `Estudo de caso` foram preservadas.
7. **Remoções:** os componentes de coleção/chamada independentes foram removidos; não há link ou navegação residual para a antiga âncora `#estudos-de-caso`.

### Validação

- Confirmar que os nove destaques aparecem na ordem definida em desktop e mobile e que o contador acompanha nove itens.
- Confirmar os destinos Demo/GitHub de cada cartão, com atenção ao My Sales, que não possui demo pública.
- Verificar o grupo de filtros em desktop e mobile: `Todos`, `Projetos de estudo` e categorias técnicas; confirmar combinações, contagens, estado vazio e paginação.
- Confirmar que cada projeto aparece uma única vez nos 42 registros e que as quatro ações individuais de estudo continuam levando às rotas corretas.
- Executar Unit Tests, ESLint, build, UI/UX, Accessibility/SEO e Lighthouse no commit desta reorganização. A validação automatizada não substitui a revisão visual em Preview e a checagem em dispositivo físico.


## 20. Primeira versão — alternância automática dos vídeos do Hauy Conecta (30/12/2026)

> **Registro histórico:** a primeira implementação alternava automaticamente entre os vídeos do Assistente Hauy e do Acesso Offline quando cada reprodução terminava. Essa experiência foi substituída pela seleção manual descrita na seção 21, para que o visitante controle qual demonstração deseja assistir.

A primeira versão introduziu os props opcionais `isActive` e `onEnded` em `VideoFrame`, mantendo o autoplay autônomo anterior quando `isActive` não era informado. O destaque visual utilizava escala responsiva e contorno bronze. Os arquivos MP4 não foram alterados.

## 21. Seleção manual dos vídeos — estudo de caso Hauy Conecta (30/12/2026)

### Comportamento vigente

A seção **“Veja além da página inicial.”** mantém as duas demonstrações visíveis, mas transfere ao visitante o controle sobre qual vídeo será reproduzido:

1. O Assistente Hauy começa selecionado quando a seção entra na área visível.
2. O outro vídeo permanece visível, pausado e com opacidade de 58%. Os títulos e as descrições não recebem opacidade reduzida, preservando a leitura.
3. O vídeo selecionado recebe contorno bronze e cresce com `scale(1.03)` no mobile e `scale(1.06)` a partir de `b-md`. O vídeo não selecionado permanece em escala normal.
4. Um botão acessível ocupa a área de cada demonstração. Clique, toque ou teclado seleciona o vídeo e inicia sua reprodução. O item não selecionado também exibe a indicação **“Assistir demonstração”**.
5. Clicar novamente no vídeo já selecionado reinicia sua reprodução desde o início.
6. Ao terminar, o vídeo permanece selecionado e pausado. Não há troca automática para o outro vídeo.
7. Ao sair da seção ou ocultar a aba, o vídeo ativo pausa. Ao retornar à seção, retoma do ponto em que parou; se já terminou, permanece pausado até uma nova seleção manual.
8. Apenas o vídeo selecionado e visível pode reproduzir. A preferência `prefers-reduced-motion` continua respeitada.

### Arquivos alterados

- `src/pages/projetos/estudos/HauyConecta.jsx`: componente `InteractiveVideoShowcase`, estados de seleção e visibilidade, ação de seleção, botão acessível e estados visuais.
- `src/components/ui/video-frame.jsx`: prop opcional `playbackRequest` reinicia o vídeo a cada nova escolha manual. A pausa por visibilidade/aba e o comportamento autônomo padrão permanecem preservados para os demais usos.

### Validação

- Confirmar que o segundo vídeo aparece desde o início com opacidade reduzida e não reproduz antes da seleção.
- Confirmar que clicar, tocar ou usar teclado em cada vídeo muda o destaque e inicia somente o selecionado.
- Confirmar que clicar novamente no item selecionado reinicia o vídeo.
- Confirmar que o evento `ended` não seleciona automaticamente o outro vídeo.
- Conferir a retomada ao sair e retornar à seção, a pausa com aba oculta e o comportamento com `prefers-reduced-motion`.
- Executar Unit Tests, ESLint, build, UI/UX, Accessibility/SEO e Lighthouse nos commits desta alteração.
- Fazer revisão visual do Preview em desktop e mobile. Não considerar a alteração validada apenas pela existência do commit ou pelo estado READY do deploy.

Os arquivos MP4 não foram modificados. A branch `feat/pagina-curriculo` permanece isolada: não fazer merge em `main` ou `dev` sem autorização explícita.


## 22. Posters dos vídeos — estudo de caso Hauy Conecta (30/12/2026)

### Implementação

- Criadas duas capas vetoriais 16:9 em `src/pages/projetos/assets/hauy-conecta/posters/`, uma para o Assistente Hauy e outra para o Acesso Offline.
- As imagens usam a identidade escura e bronze do portfólio, com ilustrações conceituais e rótulo explícito de que não são capturas reais da interface.
- `hauyConectaVisuals.js` carrega os arquivos SVG por um glob dedicado, sem misturá-los ao pipeline de otimização de capturas raster.
- `HauyConecta.jsx` prioriza uma captura real da galeria quando existir e utiliza o poster vetorial como fallback.
- O `VideoFrame` já aceitava `poster` e já o aplicava ao elemento nativo `video`; não foi criado um segundo mecanismo de poster.

### Critérios de validação

- Confirmar que os dois posters carregam sem erro no Preview.
- Confirmar que o poster do vídeo não selecionado permanece visível enquanto o vídeo está pausado.
- Confirmar que o poster aparece durante o carregamento do vídeo selecionado e dá lugar ao primeiro frame da reprodução.
- Conferir desktop/mobile e validar que os textos das capas continuam legíveis.
- Confirmar que uma captura real futura substitui automaticamente o poster conceitual.
- Executar Unit Tests, ESLint, build, UI/UX, Accessibility/SEO e Lighthouse no commit desta alteração. A revisão visual no Preview continua necessária.


## 23. Diagrama interativo de arquitetura — estudo de caso Hauy Conecta (30/12/2026)

### Composição vigente

A antiga seção **“Recursos conectados a uma mesma proposta.”** foi substituída por um canvas interativo inspirado no Panel Flow. O componente reutilizável está em `src/components/ui/panel-flow.jsx` e é usado em `HauyConecta.jsx`.

A composição prioriza o eixo horizontal sem obrigar todos os elementos a ficarem na mesma linha:

1. **Fluxo principal:** Interface React → Dados e busca → API + Gemini. Os três blocos ficam alinhados na faixa superior para representar a navegação, a consulta local e o uso do assistente.
2. **Ramificação de suporte:** Validação e registro fica abaixo do fluxo principal. A interface envia a dúvida para `POST /api/support`, que valida com Zod, encaminha ao Google Apps Script e registra no Google Sheets.
3. **Ramificação offline:** PWA + Workbox também fica abaixo do fluxo principal. A relação parte da interface e representa o acesso aos recursos preparados para consulta offline.
4. **Pipeline independente:** Build e publicação ocupa uma região separada, à direita da faixa inferior. GitHub Actions, Vite, pré-renderização Astratra, artefato `dist/` e Vercel pertencem à entrega, não à execução no navegador.

As três regiões visuais são enquadradas junto com os nós pelo cálculo automático de limites. O diagrama cresce predominantemente na horizontal e usa o eixo vertical para deixar claras as ramificações e a separação do CI/CD.

### Interações e enquadramento

- Arrastar os cards altera suas posições; as conexões SVG predefinidas recalculam os caminhos conforme os nós se movem.
- Arrastar o fundo desloca o canvas; Ctrl/Command + roda do mouse e gesto de pinça ajustam o zoom.
- Os controles oferecem zoom in/out, enquadramento, redefinição completa e bloqueio do canvas.
- **Redefinir diagrama** restaura as posições originais dos cards e o zoom/deslocamento inicial, sem alterar as conexões nem o estado independente de bloqueio.
- O minimapa representa os nós e a região atualmente visível.
- As conexões são fixas e somente demonstrativas. Não existem alças de entrada/saída nem ações para criar, remover ou editar relações.
- Os cards usam 220 × 224 px e permitem até cinco linhas de descrição; as dimensões ficam centralizadas em `NODE_WIDTH` e `NODE_HEIGHT` no componente.
- As etiquetas das curvas são posicionadas sobre o ponto médio real do caminho Bézier. Os conectores horizontais têm espaçamento maior para acomodar os rótulos sem encostá-los nos cards.
- O teclado move o nó focado pelas setas e desloca o canvas quando a região principal está focada.
- O fundo pontilhado acompanha a posição e a escala do viewport.
- O enquadramento inicial considera os limites das regiões e dos cards, não apenas os nós. Em viewports estreitas, o zoom reduz para apresentar a composição completa; os controles permitem aproximar cada parte.

### Integridade técnica e limites

- O catálogo continua em arquivos JavaScript; não existe banco SQL/NoSQL central representado.
- IndexedDB não é descrito como banco de conteúdo: mantém apenas metadados dos pacotes offline.
- Cache Storage contém os corpos dos recursos em cache.
- O Assistente e o envio externo de dúvidas continuam dependentes de internet.
- O pipeline de publicação não possui ligação com os nós de execução, pois representa uma etapa independente.
- O componente foi implementado em JSX e utiliza React e Lucide já existentes no projeto; nenhuma migração para TypeScript ou dependência adicional foi introduzida.
- O restante do estudo de caso — jornada, vídeos, posters, links e encerramento — permanece inalterado.

### Critérios de validação

- Confirmar que Interface React, Dados e busca e API + Gemini formam a faixa principal horizontal.
- Confirmar que Suporte e PWA ficam em ramificações inferiores, com setas saindo da Interface React.
- Confirmar que Build e publicação aparece em uma região independente, sem conexão com o fluxo de execução.
- Arrastar cada card e conferir que suas conexões acompanham a posição.
- Mover o canvas; testar zoom pelos botões, Ctrl/Command + roda e pinça.
- Testar o enquadramento inicial, o minimapa, o bloqueio e a movimentação por teclado. Confirmar que não existem handles nem formas de criar ou editar conexões.
- Alterar zoom, deslocar o canvas e arrastar cards; acionar **Redefinir diagrama** e confirmar que posições, zoom e deslocamento retornam ao padrão inicial, preservando o estado de bloqueio.
- Confirmar que o padrão pontilhado acompanha pan e zoom.
- Conferir legibilidade e enquadramento em desktop, tablet e telas estreitas; confirmar que as descrições de até cinco linhas não são cortadas e que as etiquetas permanecem junto às curvas.
- Executar Unit Tests, ESLint, build, UI/UX, Accessibility/SEO/Axe e Lighthouse no Preview. A validação automatizada não substitui a revisão visual.
- Manter `feat/pagina-curriculo` isolada; não integrar em `main`/`dev` nem publicar em produção sem autorização explícita.
