# KLEBER DEV — Portfólio pessoal

<p align="center">
  <a href="https://kleber-goncalves-dev.vercel.app/" target="_blank">
    <img src="./public/preview.png" alt="Prévia visual do portfólio KLEBER DEV" width="100%" />
  </a>
</p>

<p align="center">
  <strong>Desenvolvimento web, decisões técnicas e identidade visual em um portfólio autoral.</strong>
  <br />
  Um espaço para apresentar meus projetos, competências, ferramentas e trajetória em tecnologia.
</p>

<p align="center">
  <a href="https://kleber-goncalves-dev.vercel.app/">Acessar portfólio</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/kleber-goncalves">GitHub</a>
  &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/kleber-goncalve-s/">LinkedIn</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=for-the-badge&logo=greensock&logoColor=111827" alt="GSAP e ScrollTrigger" />
  <img src="https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Deploy na Vercel" />
</p>

<p align="center">
  <a href="https://github.com/kleber-goncalves/portfolio-kg/actions/workflows/lighthouse-performance.yml">
    <img src="https://github.com/kleber-goncalves/portfolio-kg/actions/workflows/lighthouse-performance.yml/badge.svg?branch=main" alt="GitHub Actions — Lighthouse Performance" />
  </a>
  <a href="https://github.com/kleber-goncalves/portfolio-kg/actions/workflows/accessibility-seo.yml">
    <img src="https://github.com/kleber-goncalves/portfolio-kg/actions/workflows/accessibility-seo.yml/badge.svg?branch=main" alt="GitHub Actions — Accessibility and SEO Audit" />
  </a>
</p>

---

## Navegação

- [Visão geral](#visão-geral)
- [Objetivo do projeto](#objetivo-do-projeto)
- [Experiência e conteúdo](#experiência-e-conteúdo)
- [Direção visual e design](#direção-visual-e-design)
- [Arquitetura da aplicação](#arquitetura-da-aplicação)
- [Performance e carregamento](#performance-e-carregamento)
- [Sistema de efeitos sonoros (UI SFX)](#sistema-de-efeitos-sonoros-ui-sfx)
- [Efeito magnético com Motion](#efeito-magnético-com-motion)
- [Acessibilidade](#acessibilidade)
- [SEO e compartilhamento](#seo-e-compartilhamento)
- [Stack tecnológico](#stack-tecnológico)
- [Projetos em destaque](#projetos-em-destaque)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Executar localmente](#executar-localmente)
- [Scripts disponíveis](#scripts-disponíveis)
- [Qualidade e GitHub Actions](#qualidade-e-github-actions)
- [Contexto técnico para IAs](#contexto-técnico-para-ias)
- [Autoria e contato](#autoria-e-contato)

---

## Visão geral

**KLEBER DEV** é meu portfólio pessoal de desenvolvimento web. O projeto reúne, em uma aplicação web multipágina, os trabalhos que desenvolvi, as tecnologias com as quais estudo e construo soluções, meus diferenciais e minha trajetória de formação.

O portfólio também funciona como um projeto técnico por si só: além do conteúdo, exploro arquitetura de componentes, interfaces responsivas, animações orientadas por scroll, carregamento sob demanda, otimização de imagens, acessibilidade e mecanismos de SEO.

A proposta não é apenas exibir uma lista de tecnologias. Quero apresentar **como os projetos são organizados, quais decisões visuais e técnicas aparecem na implementação e como a experiência é construída do início ao fim**.

### Princípios do projeto

- **Identidade própria:** uma direção visual editorial e escura, com tipografia expressiva e detalhes em tons bronze.
- **Conteúdo organizado:** apresentação, tecnologias, competências, projetos, diferenciais, formação e links de contato.
- **Experiência responsiva:** composições específicas para desktop e dispositivos touch, em vez de apenas reduzir a versão desktop.
- **Movimento com propósito:** animações e transições ajudam a conduzir a navegação, mas podem ser reduzidas.
- **Evolução contínua:** performance, acessibilidade, SEO e validações automatizadas fazem parte do trabalho de desenvolvimento.

## Objetivo do projeto

O objetivo principal é **apresentar meu trabalho e minha evolução como desenvolvedor**, permitindo que recrutadores, equipes técnicas, clientes e outros desenvolvedores conheçam os projetos, as decisões de implementação e as formas de entrar em contato.

O portfólio também serve como laboratório de aprendizado. Nele, consigo testar e revisar técnicas de front-end, observar o impacto de animações no desempenho e documentar melhorias que podem ser verificadas pelo código e pelos workflows do repositório.

## Contexto técnico para IAs

O documento [\`docs/AI_CONTEXT.md\`](docs/AI_CONTEXT.md) reúne o contexto técnico para retomar o desenvolvimento em novos chats ou com outras ferramentas de IA. O [Plano de melhorias futuras](docs/PLANO-MELHORIAS-FUTURAS.md) organiza o backlog técnico e de produto. A frente do catálogo de Projetos e estudos de caso possui um [plano de continuidade próprio](docs/PLANO-CATALOGO-PROJETOS-E-ESTUDOS-DE-CASO.md), atualizado com os 42 registros, a fonte compartilhada e as próximas validações. A revisão da branch administrativa do Techshed está registrada em [relatório específico](docs/REVISAO-TECHSHED-FEAT-DASHBOARD-ADMIN.md).

O workflow [AI Context — Synchronize](.github/workflows/ai-context.yml) atualiza automaticamente o snapshot verificável — commit de referência, scripts npm, dependências declaradas, inventário de workflows/scripts e histórico recente — quando há commits e pull requests no mesmo repositório. A documentação narrativa deve continuar sendo revisada quando uma mudança alterar regras, arquitetura, decisões ou comportamentos; a automação não presume que consegue entender semanticamente toda alteração de código.

## Experiência e conteúdo

A aplicação organiza a navegação em rotas próprias para Home, Projetos, Sobre e Contato. A Home mantém seções interligadas por âncoras; as páginas internas apresentam seus conteúdos em layouts específicos. O menu oferece acesso aos principais destinos:

| Seção                         | Propósito                                                                     |
| ----------------------------- | ----------------------------------------------------------------------------- |
| **Hero**                      | Apresentar minha identidade profissional e introduzir o portfólio.            |
| **Tecnologias e ferramentas** | Mostrar parte do ecossistema técnico que utilizo e estudo.                    |
| **Competências**              | Organizar conhecimentos e áreas de atuação.                                   |
| **Projetos**                  | Apresentar trabalhos com descrição, tecnologias, imagens e links externos.    |
| **Diferenciais**              | Explicar características e escolhas que ajudam a contextualizar meu trabalho. |
| **Formação e trajetória**     | Reunir informações sobre minha formação e evolução em tecnologia.             |
| **Rodapé e contato**          | Facilitar o acesso aos perfis externos e retornar ao início.                  |

O site usa animações de entrada, transições acionadas pelo scroll, efeitos visuais e elementos interativos. A intensidade desses efeitos depende também do modo de experiência selecionado.

### Catálogo de projetos

A rota `/projetos` reúne **42 projetos** organizados por área técnica, com filtros e paginação. Os metadados compartilhados ficam em `src/data/projetos.js`, usados pelo catálogo e pelos seis destaques da Home. Natureza e status são apresentados separadamente da categoria técnica, para diferenciar a área do projeto do seu contexto e estágio.

A Home mantém seus layouts desktop/mobile e as imagens carregadas sob demanda. O inventário inclui projetos acadêmicos, exercícios, estudos pessoais, protótipos e projetos em desenvolvimento; a presença no catálogo não significa, por si só, que todo projeto esteja concluído ou que todos os links externos tenham sido testados.

O catálogo encaminha a estudos de caso individuais. Os dois primeiros são **[Hauy Conecta](/projetos/hauy-conecta)**, sobre educação e inclusão digital, e **[AgiPerto](/projetos/agiperto)**, sobre descoberta de serviços locais, arquitetura full-stack e controles de segurança. Ambos estão implementados na branch `feat/pagina-curriculo`, com rotas lazy, SEO e conteúdo factual; ainda não foram integrados à produção.

### Estudo de caso — Hauy Conecta

A rota `/projetos/hauy-conecta` é carregada sob demanda e utiliza o `InteriorPageLayout` compartilhado. Seu conteúdo está separado em `src/pages/projetos/data/hauyConectaCase.js` e a apresentação em `src/pages/projetos/estudos/HauyConecta.jsx`. O registro do projeto em `src/data/projetos.js` fornece o caminho do estudo; o cartão correspondente no catálogo apresenta o link interno.

O caso documenta um projeto acadêmico em equipe. Ele apresenta pesquisa diagnóstica, tutoriais, busca, assistente contextual, integrações, PWA/offline, acessibilidade, arquitetura e limitações. As contribuições individuais de Kleber são identificadas por Pull Requests públicos, sem atribuir a ele a autoria exclusiva de todo o sistema.

### Estudo de caso — AgiPerto

A rota `/projetos/agiperto` é carregada sob demanda e utiliza o `InteriorPageLayout` compartilhado. Seu conteúdo está em `src/pages/projetos/data/agipertoCase.js`, a apresentação em `src/pages/projetos/estudos/AgiPerto.jsx` e os testes em `src/pages/projetos/data/agipertoCase.test.js`.

O estudo descreve o protótipo acadêmico de diretório regional: busca lexical, categorias e municípios, perfis públicos, gestão pelo profissional, imagens, modalidades de preço e contato iniciado no WhatsApp. Expõe a arquitetura React/Vercel Functions/Apps Script/Sheets/Drive, os controles de autenticação/autorização e os limites do protótipo. A hipótese de demanda regional permanece sem validação de campo; não há pagamentos, agendamentos, chat, contratação ou métricas de conversão.

A URL pública `agiperto.vercel.app` apresenta a vitrine. O backend integrado de cadastro, sessão e gestão permanece restrito ao ambiente Preview com dados fictícios; não é habilitado em Production. A nova página de estudo de caso do portfólio está na branch `feat/pagina-curriculo`, mas seu Preview ainda depende da liberação do limite de builds da equipe na Vercel. O estudo distingue os 10 registros operacionais no Sheets da modelagem de referência, informa as limitações do armazenamento em Sheets/Drive e não apresenta os controles de segurança como certificação ou auditoria independente.

### Modos de experiência: Full e Reduced

O portfólio oferece dois modos com objetivos diferentes:

- **Full:** preserva a experiência visual mais completa, incluindo os efeitos interativos disponíveis.
- **Reduced:** prioriza uma experiência mais leve, evitando principalmente efeitos contínuos ou interativos de maior custo computacional. Animações simples ainda podem permanecer.

A preferência é salva em <code>localStorage</code>. Quando ainda não existe uma escolha salva, o projeto também considera a preferência do sistema <code>prefers-reduced-motion</code>. O modo Reduced não significa que toda animação seja removida; a intenção é preservar a identidade visual e diminuir o trabalho desnecessário.

## Direção visual e design

O design foi pensado como uma experiência **editorial, minimalista e técnica**, com personalidade própria. Em vez de depender de cartões genéricos ou de uma interface com aparência de painel administrativo, o portfólio combina tipografia, hierarquia, espaço, linhas, recortes geométricos e movimento para guiar a leitura.

### Paleta de cores

A paleta é definida principalmente em <code>src/App.css</code> e reutilizada por meio de tokens do Tailwind CSS.

| Token           | Cor                  | Uso visual                                 |
| --------------- | -------------------- | ------------------------------------------ |
| **Obsidian**    | <code>#0D0D0D</code> | Fundo principal e base escura.             |
| **Carbon**      | <code>#151515</code> | Superfícies secundárias.                   |
| **Graphite**    | <code>#242424</code> | Divisórias, bordas e separação de áreas.   |
| **Ivory**       | <code>#F2F0EC</code> | Texto principal e contraste.               |
| **Steel**       | <code>#8B8B8B</code> | Texto secundário e informações auxiliares. |
| **Bronze**      | <code>#A87852</code> | Destaques e elementos importantes.         |
| **Warm Bronze** | <code>#C49A78</code> | Interações, realces e estados de hover.    |
| **Champagne**   | <code>#D8C2AA</code> | Detalhes claros e acentos visuais.         |

### Tipografia

| Família           | Papel no design                                               |
| ----------------- | ------------------------------------------------------------- |
| **DM Mono**       | Linguagem técnica, rótulos e textos com caráter monoespaçado. |
| **Space Grotesk** | Títulos e textos com uma presença contemporânea.              |
| **Bebas Neue**    | Títulos de maior impacto e contraste tipográfico.             |

### Composição e movimento

O site combina rótulos de seção, linhas, numeração, blocos de conteúdo e espaços generosos para dar ritmo à leitura. Os efeitos com GSAP e ScrollTrigger são usados para animar entradas e acompanhar a navegação vertical. O Lenis é integrado ao componente de rolagem suave, enquanto elementos como DotField, menus visuais e loops de logos criam pontos de interação.

No mobile, o projeto pode utilizar componentes diferentes — como o carrossel de projetos — para adaptar a experiência a telas touch. Essa decisão é coordenada pelo hook <code>src/hooks/useResponsive.js</code>, que observa características do viewport, orientação e tipo de interação.

## Arquitetura da aplicação

O projeto utiliza React 19, Vite 8, JavaScript/JSX e React Router. A aplicação é multipágina: cada rota tem uma entrada própria, seus módulos e limites de carregamento. Componentes globais e layouts compartilhados continuam centralizados para evitar duplicação.

```mermaid
flowchart TD
    A["index.html"] --> B["src/main.jsx"]
    B --> C["BrowserRouter / src/App.jsx"]
    C --> G["Camada global: preloaders, Lenis, cursor e SEO"]
    C --> H["Rotas carregadas sob demanda"]
    H --> R1["/ — pages/home/Home.jsx"]
    H --> R2["/projetos — pages/projetos/Projetos.jsx"]
    H --> R3["/sobre — pages/sobre/Sobre.jsx"]
    H --> R4["/contato — pages/contato/Contato.jsx"]
    H --> R5["/curriculo — pages/curriculo/Curriculo.jsx"]
    R2 --> R6["/projetos/hauy-conecta — estudos/HauyConecta.jsx"]
    R2 --> R7["/projetos/agiperto — estudos/AgiPerto.jsx"]
    R1 --> P1["Hero, Stack e projetos em destaque"]
    R2 --> P2["Catálogo, filtros e paginação"]
    R6 --> P6["Estudo de caso: Hauy Conecta"]
    R7 --> P7["Estudo de caso: AgiPerto"]
    R3 --> P3["Hero editorial, competências e trajetória"]
    R4 --> P4["Hero responsivo e formulário Basin/Zod"]
    R5 --> P5["Currículo, certificados e documentos"]
    R2 --> S["InteriorPageLayout / Footer compartilhados"]
    R3 --> S
    R4 --> S
```

### Rotas e responsabilidades

| Rota | Entrada da página | Conteúdo principal |
|---|---|---|
| `/` | `src/pages/home/Home.jsx` | Hero/Stack, projetos em destaque e footer compartilhado. |
| `/projetos` | `src/pages/projetos/Projetos.jsx` | Catálogo de 42 projetos, filtros por categoria e paginação. |\n| `/projetos/hauy-conecta` | `src/pages/projetos/estudos/HauyConecta.jsx` | Estudo de caso sobre educação, PWA offline, acessibilidade, equipe e contribuições. |\n| `/projetos/agiperto` | `src/pages/projetos/estudos/AgiPerto.jsx` | Estudo de caso sobre diretório regional, arquitetura full-stack, segurança e limites do protótipo. |
| `/sobre` | `src/pages/sobre/Sobre.jsx` | Hero editorial, competências, diferenciais, formação e trajetória. |
| `/contato` | `src/pages/contato/Contato.jsx` | Hero próprio e responsivo, formulário Basin/Zod e links alternativos. |
| `/curriculo` | `src/pages/curriculo/Curriculo.jsx` | Currículo profissional, certificados, comprovantes e prévias de documentos. |
| **404** | `src/pages/not-found/NotFound.jsx` | Página de endereço não encontrado para caminhos fora das sete rotas públicas. |

### Responsabilidades compartilhadas

- `src/App.jsx`: declara as sete rotas públicas e a rota curinga da página 404, importa as páginas com `React.lazy()` e coordena elementos globais, prontidão/transição de rota e SEO.
- `src/components/`: componentes reutilizáveis, menus, preloaders, imagens otimizadas, navegação e efeitos.
- `src/layouts/InteriorPageLayout.jsx`: estrutura compartilhada das páginas internas.
- `src/layouts/Footer.jsx`: instância compartilhada do rodapé, carregada sob demanda.
- `src/components/DeferredLayoutSection.jsx`: carrega seções e o footer de forma adiada.
- `src/pages/`: módulos locais de Home, Projetos, Sobre, Contato, Currículo e 404, incluindo layouts, componentes, dados, estilos, assets e testes quando pertencem a uma página.
- `src/data/`, `src/hooks/` e `src/utils/`: configuração e lógica reutilizadas por mais de uma área.

A regra é manter junto da página aquilo que é exclusivo dela e deixar nos diretórios globais somente o que é realmente compartilhado.

## Performance e carregamento

A performance é tratada como parte da arquitetura, não apenas como uma etapa final. O repositório contém implementações e workflows dedicados a reduzir o carregamento inicial, controlar efeitos visuais e observar o comportamento em desktop e mobile.

### 1. Carregamento sob demanda

As seções e os componentes de projetos utilizam <code>React.lazy()</code> e <code>Suspense</code>. Com <code>IntersectionObserver</code>, o carregamento pode começar quando a pessoa se aproxima de uma seção, em vez de montar todo o conteúdo de uma só vez.

Durante esse intervalo, o projeto exibe placeholders para manter a estrutura visual. Depois que uma seção é montada, o código atualiza os cálculos de ScrollTrigger quando necessário, porque a altura do documento pode mudar.

### 2. Composições separadas para desktop e mobile

Os módulos de projetos desktop e mobile são importados sob demanda. O layout mobile utiliza um carrossel com Swiper, enquanto a composição desktop utiliza seu próprio componente. A detecção considera viewport, orientação e características touch; a experiência de tablets touch é tratada como mobile.

### 3. Imagens responsivas

As imagens originais dos projetos ficam em <code>src/pages/home/assets/projetos/</code>. O script <code>scripts/optimize-project-images.mjs</code>, utilizado pelo workflow de otimização, gera variantes WebP e atualiza os metadados em <code>src/generated/imageMetadata.json</code>. Os arquivos gerados são disponibilizados em <code>public/\_optimized/</code>.

O componente <code>OptimizedImage</code> usa os metadados quando disponíveis para selecionar recursos responsivos por meio de <code>srcSet</code> e <code>sizes</code>, reservar dimensões e configurar carregamento e prioridade. Em geral, imagens que não precisam estar disponíveis imediatamente podem usar carregamento tardio, enquanto recursos essenciais do Hero recebem tratamento prioritário no HTML.

### 4. Controle de animações

O projeto utiliza GSAP, ScrollTrigger, Lenis e elementos visuais como o canvas do DotField. O modo Reduced ajuda a evitar efeitos interativos de maior custo quando não são necessários. Isso permite comparar a experiência completa com uma alternativa mais leve sem transformar o site em uma versão sem identidade visual.

### 5. Medição e validação

Os workflows do GitHub Actions realizam build de produção e verificações com Lighthouse, Playwright e scripts específicos de medição. Existem verificações voltadas para carregamento de módulos, interação durante o scroll, menus, loops de logos e comportamento dos modos de experiência.

**Importante:** a existência desses mecanismos não representa, por si só, uma nota específica de Lighthouse ou uma garantia de ausência de regressões. Os resultados mais recentes devem ser consultados na aba [Actions do repositório](https://github.com/kleber-goncalves/portfolio-kg/actions).

## Sistema de efeitos sonoros (UI SFX)

O portfólio inclui efeitos sonoros de interface para reforçar ações como abrir e fechar menus, navegar entre seções, interagir com redes sociais, arrastar elementos e ajustar o volume. A integração usa a biblioteca [UI SFX](https://uisfx.com/) por meio de uma camada central própria, em vez de cada componente criar seu próprio motor de áudio.

### Como a integração é organizada

- **Biblioteca:** o pacote npm <code>uisfx</code> fornece efeitos semânticos, como <code>open</code>, <code>close</code>, <code>expand</code>, <code>collapse</code>, <code>drag-start</code> e <code>volume-change</code>. O projeto usa o perfil sonoro <code>zen</code>.
- **Camada central:** <code>src/utils/uiSfx.js</code> mantém o player compartilhado, controla o desbloqueio do áudio, o estado ativado/desativado, o volume e a persistência das preferências.
- **Eventos desacoplados:** <code>src/utils/uiSfxEvents.js</code> disponibiliza <code>requestUiSound(cue)</code>, que envia um pedido de som para a camada central sem importar o motor de áudio em componentes como Socials e o carrossel.
- **Controles:** <code>SoundControls.jsx</code> reúne o controle desktop; <code>SoundToggle.jsx</code> e <code>SoundVolumeSliderMobile.jsx</code> fornecem os controles usados no menu mobile.
- **Hover:** <code>src/App.jsx</code> registra uma única camada de listeners delegados por meio de <code>attachUiSfxHoverListeners()</code>.

O som não é iniciado automaticamente ao carregar a página. O sistema aguarda uma interação confiável de mouse, toque ou teclado para tentar desbloquear o áudio de acordo com as restrições do navegador. A preferência de som começa ativada quando ainda não existe uma escolha salva, mas isso não elimina a exigência de interação do usuário.

O ajuste de volume da interface utiliza uma escala de referência de **0% a 800%**. Esse valor é convertido em ganho por efeito e limitado ao intervalo aceito pela fonte de áudio; portanto, 800% não significa uma multiplicação garantida de oito vezes na percepção de volume de todos os sons.

Para conhecer a arquitetura, exemplos React, tratamento de loops, acessibilidade, preferências e diferentes cenários, consulte a [documentação completa do sistema de sons](src/docs/sistema-de-efeitos-sonoros.md).

## Efeito magnético com Motion

Os links magnéticos reutilizáveis combinam valores de movimento, mola física e feedback visual por hover/foco usando [Motion for React](https://motion.dev/). O projeto mantém duas variações: <code>MagneticExternalLink</code>, com preenchimento que utiliza a origem do ponteiro e também responde ao foco, e <code>MagneticExternalLinkHover</code>, cujo preenchimento é controlado por um ancestral <code>group/preview</code>.

A documentação técnica analisa os dois componentes, explica parâmetros como <code>stiffness</code>, <code>damping</code>, <code>mass</code> e <code>magneticStrength</code>, mostra como reutilizá-los e registra um detalhe de reatividade encontrado na origem do preenchimento de <code>MagneticExternalLink</code>.

Consulte [Efeito magnético e preenchimento com Motion](src/docs/efeito-magnetico-motion.md) para ver a análise completa e os exemplos de implementação.

## Acessibilidade

A acessibilidade é tratada como parte da experiência da interface. Entre os mecanismos identificados no código estão:

- **Navegação por conteúdo:** existe um link para pular diretamente ao conteúdo principal, útil para quem navega por teclado ou leitor de tela.
- **Estrutura semântica:** a página utiliza elementos como <code>main</code> e seções para organizar a hierarquia do conteúdo.
- **Texto alternativo:** o componente de imagem aceita <code>alt</code> descritivo para imagens informativas e <code>alt=""</code> para imagens puramente decorativas, quando aplicável.
- **Preferência por menos movimento:** o utilitário de experiência reconhece <code>prefers-reduced-motion</code>, e estilos de transição também incluem tratamento para movimento reduzido.
- **Layouts responsivos:** a interface adapta sua composição para telas menores e dispositivos touch.
- **Auditoria automatizada:** o workflow de acessibilidade e SEO executa Lighthouse em desktop e mobile e utiliza Axe com Playwright para verificar a página e estados interativos do menu.

Esses recursos são uma base de trabalho, não uma declaração de conformidade total com WCAG. A acessibilidade precisa continuar sendo avaliada com ferramentas automatizadas, navegação real por teclado, leitores de tela e testes em dispositivos diferentes.

## SEO e compartilhamento

A configuração de SEO por rota fica em `src/data/seoRoutes.json`. O hook `src/hooks/useRouteSeo.js` mantém metadados sincronizados durante a navegação SPA, e `scripts/generate-seo-routes.mjs` é executado pelo build para gerar arquivos HTML das rotas com metadados específicos e atualizar o sitemap em `dist/sitemap.xml`.

| Recurso | Implementação |
|---|---|
| **Idioma** | `pt-BR`. |
| **Título e descrição** | Valores próprios para as sete rotas públicas: Home, Projetos, estudos de caso Hauy Conecta e AgiPerto, Sobre, Contato e Currículo. A página 404 tem metadados próprios. |
| **URL canônica** | Domínio em `src/data/seoRoutes.json`: `https://kleber-goncalves-dev.vercel.app/`. |
| **Robots** | Rotas públicas com `index,follow`; página 404 com `noindex,nofollow`; arquivo `public/robots.txt`. |
| **Sitemap** | Gerado no build com as sete rotas públicas; a página 404 não é listada. |
| **Open Graph / Twitter Cards** | Título, descrição, URL canônica e imagem adequados à rota. |
| **Dados estruturados** | Dados globais de pessoa/site e JSON-LD `WebPage` específico da rota. |
| **Auditoria** | Workflow de acessibilidade/SEO com Lighthouse, verificações estáticas e Axe/Playwright. |

**Limite conhecido:** a geração de HTML por rota melhora os metadados disponíveis no documento inicial, mas o conteúdo principal da interface continua sendo montado pelo React no cliente. A auditoria mais recente registrou esse ponto como aviso para avaliar pré-renderização/SSG. SEO técnico não garante indexação, posicionamento ou exibição de todos os dados estruturados.

Se o domínio canônico mudar, atualize em conjunto `src/data/seoRoutes.json`, `index.html`, `public/robots.txt`, o sitemap gerado e os destinos de compartilhamento.

## Stack tecnológico

| Tecnologia                                                                                         | Utilização no projeto                                                                                     |
| -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [React 19](https://react.dev/)                                                                     | Construção da interface e composição de componentes.                                                      |
| [JavaScript / JSX](https://developer.mozilla.org/docs/Web/JavaScript)                              | Linguagem da aplicação.                                                                                   |
| [Vite 8](https://vite.dev/)                                                                        | Servidor de desenvolvimento e build de produção.                                                          |
| [Tailwind CSS 4](https://tailwindcss.com/)                                                         | Estilização e tokens visuais.                                                                             |
| [GSAP](https://gsap.com/) e [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)       | Animações e interações vinculadas à rolagem.                                                              |
| [Motion for React](https://motion.dev/)                                                            | Valores de movimento, animações spring, hover/foco e efeitos magnéticos nos links reutilizáveis.          |
| [Lenis](https://lenis.darkroom.engineering/)                                                       | Integração de rolagem suave.                                                                              |
| [Swiper](https://swiperjs.com/)                                                                    | Carrossel de projetos na composição mobile.                                                               |
| [Lucide React](https://lucide.dev/)                                                                | Ícones da interface.                                                                                      |
| [UI SFX](https://uisfx.com/)                                                                       | Efeitos sonoros semânticos de interface, integrados pelo wrapper central <code>src/utils/uiSfx.js</code>. |
| [DotLottie React](https://lottiefiles.com/)                                                        | Suporte a animações Lottie.                                                                               |
| [Sharp](https://sharp.pixelplumbing.com/)                                                          | Geração automatizada de variantes WebP pelo script de otimização.                                         |
| [Playwright](https://playwright.dev/)                                                              | Automação de navegador nos testes e auditorias.                                                           |
| [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) e [Axe](https://www.deque.com/axe/) | Auditorias automatizadas de performance, SEO e acessibilidade.                                            |
| [GitHub Actions](https://docs.github.com/actions)                                                  | Execução dos workflows de validação.                                                                      |
| [Vercel](https://vercel.com/)                                                                      | Hospedagem e previews de deploy.                                                                          |

## Projetos em destaque

A seção de projetos apresenta trabalhos de estudo e desenvolvimento, com imagens, descrições, tecnologias e links para demonstrações.

| Projeto                            | Descrição e links                                                                                                                                                                                                                   |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Autono**                         | Projeto fictício para demonstrar desenvolvimento web moderno. [Abrir demonstração](https://autono-kg.vercel.app/) · [Repositório](https://github.com/kleber-goncalves/autono)                                                       |
| **GTA VI**                         | Landing page inspirada na estética promocional de Grand Theft Auto VI, com foco em narrativa visual e motion design. [Abrir demonstração](https://gtavi-kg.vercel.app/) · [Repositório](https://github.com/kleber-goncalves/GTA-VI) |
| **Clone do iPhone 17 Pro**         | Estudo de interface inspirado na apresentação de produto da Apple. [Abrir demonstração](https://iphone-17-pro-kg.vercel.app/) · [Repositório](https://github.com/kleber-goncalves/iphone-17-PRO-MAX)                                |
| **Portfólio de Arquitetura — DNC** | Projeto focado em interface de arquitetura, React e integração com APIs. [Abrir demonstração](https://dnc-arq-kleber.vercel.app/) · [Repositório](https://github.com/kleber-goncalves/dnc-arq-kleber)                               |
| **Dashboard de Vendas — DNC**      | Projeto didático de visualização e organização de métricas. [Abrir demonstração](https://dashboard-de-vendas-psi.vercel.app/)                                                                                                       |
| **CAFENA — Café da Região**        | MVP de uma página para uma cafeteria fictícia, com foco em apresentação visual. [Abrir demonstração](https://coffe-page-kl.vercel.app/) · [Repositório](https://github.com/kleber-goncalves/coffe-page)                             |

Os projetos e respectivos destinos podem evoluir. Para informações atualizadas sobre cada trabalho, consulte os links da própria demonstração e dos repositórios.

## Estrutura do repositório

```text
portfolio-kg/
├── .github/workflows/             # Testes, auditorias, análise e sincronização de contexto
├── docs/                          # Contexto técnico, auditorias, planos e relatórios
├── public/
│   ├── _optimized/                # Variantes responsivas geradas
│   ├── preview.png
│   ├── robots.txt
│   └── sitemap.xml                # Cópia versionada; build gera sitemap atualizado em dist/
├── scripts/                       # Auditorias, geração de SEO e automação
├── src/
│   ├── components/                # Componentes compartilhados
│   ├── data/                      # Navegação e configuração de SEO
│   ├── docs/                      # Guias técnicos complementares
│   ├── generated/                 # Metadados gerados para imagens
│   ├── hooks/                     # Hooks compartilhados
│   ├── layouts/                   # Layouts internos e Footer compartilhado
│   ├── pages/
│   │   ├── home/                  # Componentes, layouts, dados, estilos e assets da Home
│   │   ├── projetos/              # Catálogo, dados, estudos de caso e layouts de Projetos
│   │   ├── sobre/                 # Hero, trajetória, componentes e estilos de Sobre
│   │   ├── contato/               # Página, Hero, formulário, utils e __tests__
│   │   ├── curriculo/             # Currículo, certificados, documentos, modal e prévias
│   │   └── not-found/             # Página 404 e componentes da mensagem de erro
│   ├── styles/                    # Estilos globais/compartilhados
│   ├── utils/
│   │   └── test/                  # Testes unitários de utilitários compartilhados
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

A organização completa de cada página está em `src/pages/<pagina>/`. Testes específicos de Contato ficam em `src/pages/contato/__tests__/`; testes de utilitários compartilhados permanecem em `src/utils/test/`.

## Executar localmente

### Requisitos

- Node.js 24 é a versão utilizada nos workflows atuais do GitHub Actions.
- npm, instalado junto ao Node.js.
- Git para clonar o repositório.

### Instalação

```bash
git clone https://github.com/kleber-goncalves/portfolio-kg.git
cd portfolio-kg
npm ci
npm run dev
```

O Vite mostrará no terminal o endereço local de desenvolvimento. A configuração atual utiliza a porta <code>3000</code> com <code>strictPort: true</code>; se a porta estiver ocupada, o servidor encerra com erro em vez de escolher outra porta.

### Build de produção

```bash
npm run build
npm run preview
```

O comando de build gera os arquivos de produção em <code>dist/</code>. O comando preview serve essa versão para uma verificação local antes do deploy.

## Scripts disponíveis

| Comando                      | Finalidade                                    |
| ---------------------------- | --------------------------------------------- |
| <code>npm run dev</code>     | Inicia o servidor de desenvolvimento do Vite. |
| <code>npm run build</code>   | Gera a versão de produção.                    |
| <code>npm run preview</code> | Serve localmente a build de produção.         |
| <code>npm run lint</code>    | Executa o ESLint no projeto.                  |

Os testes unitários usam Vitest e podem ser executados localmente com <code>npm test</code> (execução única), <code>npm run test:watch</code> (modo de observação) e <code>npm run test:coverage</code> (relatório de cobertura). Também existem scripts Playwright especializados, executados pelos workflows do GitHub Actions; consulte os arquivos YAML para conhecer os cenários automatizados.

## Qualidade e GitHub Actions

A automação em `.github/workflows/` combina build de produção, testes unitários, auditorias por rota, medições de performance e verificações de interações específicas. A tabela lista os workflows atualmente versionados.

| Workflow | O que verifica |
|---|---|
| [Unit Tests](.github/workflows/unit-tests.yml) | Vitest, ESLint e build de produção. |
| [AI Context — Synchronize](.github/workflows/ai-context.yml) | Atualiza o snapshot técnico em `docs/AI_CONTEXT.md`. |
| [Lighthouse Performance](.github/workflows/lighthouse-performance.yml) | Matriz Lighthouse nas sete rotas, mobile e desktop. |
| [Lighthouse Experience Modes](.github/workflows/lighthouse-experience-modes.yml) | Compara Full e Reduced. |
| [Accessibility and SEO Audit](.github/workflows/accessibility-seo.yml) | SEO estático, Lighthouse e Axe/Playwright. |
| [Route UI/UX Audit](.github/workflows/route-uiux-audit.yml) | Navegação direta/SPA, responsividade, geometria e fluxos funcionais. |
| [Analyze JavaScript Bundle](.github/workflows/analyze-js-performance.yml) | Tamanho e composição dos chunks JavaScript. |
| [Analyze JavaScript Runtime Coverage](.github/workflows/analyze-js-runtime-coverage.yml) | Código executado nos percursos automatizados; cobertura não prova que código não percorrido esteja morto. |
| [Deferred Section and Project Code Splitting](.github/workflows/test-code-splitting.yml) | Carregamento sob demanda de seções, páginas e módulos. |
| [Desktop Scroll Interaction Performance](.github/workflows/desktop-scroll-performance.yml) | Métricas de frames e tarefas durante interação/rolagem desktop. |
| [Optimize project images](.github/workflows/optimize-project-images.yml) | Geração de variantes WebP e metadados. |
| [Projects LCP A/B](.github/workflows/projects-lcp-ab.yml) | Experimentos controlados sobre o LCP da rota Projetos. |
| [Projects Preloader A/B](.github/workflows/projects-preloader-ab.yml) | Compara condições do Preloader na rota Projetos. |
| [LogoLoop Visibility Performance](.github/workflows/logo-loop-performance.yml) | Loops de logos com visibilidade e mudança de aba. |
| [Menu Desktop Reduced](.github/workflows/menu-desktop-reduced.yml) | Menu desktop ao alternar/recarregar Reduced. |
| [Menu Mobile Overlay](.github/workflows/menu-mobile-overlay.yml) | Overlay, scroll lock e interação do menu mobile. |
| [Minha Trajetória Scroll Progress](.github/workflows/minha-trajetoria-scroll.yml) | Progresso da seção Minha Trajetória. |
| [Mobile UI SFX Slider](.github/workflows/mobile-ui-sfx-slider.yml) | Slider de volume e efeitos sonoros mobile. |
| [Socials Panel First Open Performance](.github/workflows/socials-panel-performance.yml) | Primeira abertura e aberturas seguintes do painel Socials. |
| [UI SFX Preference and Refresh](.github/workflows/ui-sfx-refresh.yml) | Persistência e sincronização das preferências de áudio. |

Um workflow verde não significa que todas as rotas, dispositivos físicos ou condições de rede foram validados. Consulte [Actions](https://github.com/kleber-goncalves/portfolio-kg/actions), confira o SHA/branch do run e abra seus artifacts antes de usar métricas como evidência.

## Autoria e contato

**Kleber Gonçalves** — portfólio pessoal de desenvolvimento web.

- **Portfólio:** [kleber-dev1.vercel.app](https://kleber-goncalves-dev.vercel.app/)
- **GitHub:** [kleber-goncalves](https://github.com/kleber-goncalves)
- **LinkedIn:** [Kleber Gonçalves](https://www.linkedin.com/in/kleber-goncalve-s/)

---

<p align="center">
  <sub>Construído com foco em identidade visual, decisões técnicas e melhoria contínua.</sub>
</p>
