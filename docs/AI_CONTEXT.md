# KLEBER DEV — Contexto técnico para IAs

> Documento de continuidade do projeto. Leia este arquivo antes de propor mudanças, especialmente em um chat novo. Ele registra a intenção do produto, a arquitetura conhecida, as decisões em vigor, os testes, os problemas identificados e as próximas etapas. O snapshot automatizado no fim é gerado pelo GitHub Actions.


## Estado atual da release — 09/12/2026

- **Produção (`main`):** merge commit `bd53540afefe5987ce655413d89ea446ca1245bd`, PR [#40](https://github.com/kleber-goncalves/portfolio-kg/pull/40).
- **Desenvolvimento (`dev`):** na verificação anterior, `f2c8e4fd480605fbc3ce577afef1d784d3616996`. Após o merge documental direto nesta `main`, confirme novamente os HEADs; as branches podem divergir por novos commits.
- **Integração:** PR [#39](https://github.com/kleber-goncalves/portfolio-kg/pull/39) integrou a feature de auditoria em `dev`; PR #40 promoveu `dev` para `main`. Ambos estão merged; branches de feature citadas nos registros são históricas.
- **Produção Vercel:** deployment `dpl_6pfYu3dpZV8s8D7LeeeHabwrKJzK`, **READY**, branch `main`, SHA `bd53540afefe5987ce655413d89ea446ca1245bd`. URL: https://portfolio-7qq3910i0-kleber-goncalves-s-projects.vercel.app/. Domínio canônico: https://kleber-goncalves-dev.vercel.app/.
- **Fluxo de trabalho:** usar `dev` para novas alterações de código por padrão. Alterações diretas em `main` exigem autorização explícita.
- **Evidências pós-merge:** Unit Tests `48382980288` passou; Accessibility/SEO `48382980148` passou; Lighthouse multirrota `48382980257` concluiu com sucesso; bundle, runtime coverage, otimização de imagens e code splitting passaram. Route UI/UX `48382980170` falhou nas duas checagens de retry do formulário após sucesso simulado, em desktop e mobile. Consulte a Etapa 25 da auditoria multirrota.
- **Revisão testada:** os workflows pós-merge foram executados no commit funcional `bc47c462a02ad174c3fa25f26a1fc6aa50dd365e`, incorporado por PR #40; commits documentais de sincronização e release mantiveram a árvore da aplicação validada. Verifique o SHA atual antes de atribuir novos resultados.


## 1. Instruções para a IA que assumir o projeto

1. Leia este documento por inteiro antes de editar o código.
2. Confirme o estado atual na branch e no commit do repositório. A seção automatizada indica a revisão usada pelo processo de sincronização; commits posteriores podem existir.
3. Trate o código atual como fonte de verdade para o comportamento implementado. Este documento ajuda a entender contexto, mas pode estar desatualizado entre atualizações.
4. Não confunda funcionalidade **implementada**, problema **observado**, decisão **vigente** e ideia **planejada**. As cinco rotas principais continuam implementadas; as rotas adicionais de estudo de caso são `/projetos/hauy-conecta`, `/projetos/agiperto`, `/projetos/my-sales` e `/projetos/gta-vi`. A Home foi preservada; Projetos já tem catálogo, filtros e paginação; Sobre tem Hero próprio e seções de conteúdo; Contato oferece formulário integrado ao Basin com validação individual por campo via Zod ao perder o foco e validação completa antes do envio, mantendo GitHub e LinkedIn como alternativas. Em 29/10/2026, o usuário confirmou que o destinatário e a notificação personalizada estão configurados, o filtro de duplicados (conteúdo idêntico em até 10 minutos) está ativo e o envio de teste funcionou. O estado das demais opções do painel não foi auditado; não presumir CAPTCHA, Turnstile, honeypot ou filtros opcionais como ativos. Sobre continua aberta a refinamento.
5. Preserve a identidade visual, o uso de JavaScript/JSX e os comportamentos do portfólio. Não introduza TypeScript sem solicitação explícita.
6. Faça mudanças pequenas e coesas. Antes de refatorar GSAP, ScrollTrigger, Lenis, carregamento diferido ou UI SFX, estude os fluxos atuais e os testes associados.
7. Não declare testes aprovados sem executar ou consultar as evidências correspondentes. Diferencie testes automatizados em Chromium de validação em dispositivos físicos.
8. Depois de alterar código, rode os checks relevantes e analise o estado dos GitHub Actions. Se a mudança alterar a arquitetura, regras, comportamento, acessibilidade, SEO ou validações, atualize a parte narrativa deste arquivo no mesmo trabalho.
9. Nunca inclua segredos, tokens, credenciais, dados privados ou arquivos de ambiente neste documento.
10. Mantenha este contexto útil para diferentes IAs: prefira instruções explícitas, caminhos reais e fatos verificáveis a referências como “como conversamos anteriormente”.

## 2. Identidade e propósito do projeto

- **Nome visual:** KLEBER DEV.
- **Repositório:** https://github.com/kleber-goncalves/portfolio-kg
- **URL canônica declarada no `index.html`:** https://kleber-goncalves-dev.vercel.app/
- **Hospedagem:** Vercel.
- **Propósito:** portfólio pessoal para apresentar a identidade profissional, competências, diferenciais, formação, trajetória, tecnologias e projetos web.
- **Público principal:** recrutadores, equipes técnicas, clientes potenciais e desenvolvedores que queiram avaliar os trabalhos.
- **Direção:** experiência visual própria, interações cuidadas, responsividade, acessibilidade, SEO técnico e investigação contínua de desempenho. O site não deve ser tratado como um template genérico.
- **Forma atual:** aplicação React com `BrowserRouter` e rotas `/`, `/projetos`, `/sobre`, `/contato` e `/curriculo`. A Home reúne Hero/Stack, projetos em destaque e footer. Sobre reúne Hero editorial, competências, diferenciais, formação e footer. Projetos oferece catálogo independente com filtros e paginação. Contato possui header específico (`src/pages/contato/layouts/ContatoHero.jsx`) com retrato otimizado e composição responsiva: no desktop, título à esquerda e imagem circular à direita; no mobile, imagem à esquerda e título à direita. O formulário usa Basin, validação nativa e Zod, estados de sucesso/erro e links alternativos. A configuração inicial do Basin e o envio de teste foram confirmados em 29/10/2026.


## Frente ativa em 29/12/2026 — destaques, catálogo e estudos de caso

**Branch:** `feat/pagina-curriculo`. Confirmar HEAD antes de qualquer alteração. Não alterar `main` ou `dev`, nem abrir PR/merge sem autorização explícita.

**Plano de continuidade:** [docs/PLANO-CATALOGO-PROJETOS-E-ESTUDOS-DE-CASO.md](./PLANO-CATALOGO-PROJETOS-E-ESTUDOS-DE-CASO.md).  
**Revisão Techshed:** [docs/REVISAO-TECHSHED-FEAT-DASHBOARD-ADMIN.md](./REVISAO-TECHSHED-FEAT-DASHBOARD-ADMIN.md).

### Diretriz editorial ativa — apresentação visual + conteúdo técnico progressivo

- O catálogo e as páginas de projeto devem priorizar compreensão rápida: imagem demonstrativa, identificação, resumo curto e ações claras antes de blocos extensos de texto.
- Adotar uma experiência híbrida: **vitrine visual** para apresentar o resultado e **camada técnica progressiva** para quem quiser entender decisões, arquitetura, desafios e validações.
- Não eliminar conteúdo técnico relevante; resumir primeiro e organizar o aprofundamento em seções curtas, diagramas, indicadores e detalhes expansíveis quando apropriado.
- Nem todo projeto precisa de estudo de caso. Projetos demonstrativos podem ter páginas enxutas. Os quatro estudos publicados na branch são Hauy Conecta, AgiPerto, My Sales e GTA VI, cada um com evidências, escopo e limitações próprias.
- Documento de diretrizes: [docs/DIRETRIZES-APRESENTACAO-VISUAL-PROJETOS.md](./DIRETRIZES-APRESENTACAO-VISUAL-PROJETOS.md). Plano operacional: [docs/PLANO-CATALOGO-PROJETOS-E-ESTUDOS-DE-CASO.md](./PLANO-CATALOGO-PROJETOS-E-ESTUDOS-DE-CASO.md).

### Catálogo de 42 projetos

- A fonte canônica é `src/data/projetos.js`, com exports `projetosCatalogo`, `CATEGORIAS_PROJETOS` e `projetosPorId`.
- `src/pages/projetos/data/projetosCatalogo.js` é uma camada de compatibilidade que reexporta a fonte canônica.
- O inventário possui 42 projetos, IDs únicos e numeração contínua de 01 a 42. AgiPerto ocupa o número 19.
- Categorias técnicas: Full-stack (4), Back-end (5), Front-end (23), Mobile (1), Dados & Banco de Dados (3), Redes & Infraestrutura (1), Cloud & DevOps (1) e Ferramentas & Bibliotecas (4).
- Os dados separam categoria, natureza, status e tipo de projeto. Valores `a-confirmar` ficam armazenados e não aparecem como afirmações na interface.
- A Home deriva metadados de nove destaques por ID em `ProjetosTeste2.jsx`: mantém os seis originais e acrescenta Hauy Conecta, AgiPerto e My Sales. GTA VI já está entre os seis e não é duplicado. Os layouts desktop e mobile existentes continuam compartilhando a mesma seleção.
- O catálogo exibe natureza e status quando confirmados, mantém paginação de dez itens e fallback textual para tecnologias sem ícone.
- A página `/projetos` mantém os 42 registros em uma única lista, sem coleção visual duplicada no topo. O grupo de filtros apresenta `Todos`, `Projetos de estudo` e as categorias técnicas como opções de seleção única. `Projetos de estudo` exibe os quatro estudos publicados independentemente de sua categoria; os contadores de cada opção são calculados sobre o catálogo completo e não mudam conforme a seleção.
- As quatro páginas de estudo de caso permanecem independentes e acessíveis pela ação `Estudo de caso` nos respectivos itens do catálogo. A chamada separada da Home e a coleção visual independente foram removidas.
- A numeração do catálogo permanece inalterada: AgiPerto continua como projeto 19; a ordem da coleção é editorial e não substitui o inventário.
- A URL CAFENA não foi alterada; o usuário fará essa correção.
- Testes de integridade em `src/pages/projetos/data/projetosCatalogo.test.js` cobrem os 42 registros, IDs, numeração, campos e classificações.

### Primeiro estudo de caso — Hauy Conecta

**Estado:** página e rota implementadas em `feat/pagina-curriculo`; a apresentação editorial foi reconstruída para priorizar contexto, jornada, recursos e imagens. A nova versão está no Preview Vercel READY; testes, lint e build passaram. As auditorias UI/UX, acessibilidade/SEO e Lighthouse continuam em execução. Não foi integrada à produção.

- **Rota:** `/projetos/hauy-conecta`, registrada em `src/App.jsx` com `React.lazy`.
- **Página:** `src/pages/projetos/estudos/HauyConecta.jsx`.
- **Conteúdo factual:** `src/pages/projetos/data/hauyConectaCase.js`.
- **Testes:** `src/pages/projetos/data/hauyConectaCase.test.js` (6 testes).
- **SEO/pré-render:** `src/data/seoRoutes.json` contém título, descrição e social alt próprios; `scripts/generate-seo-routes.mjs` gerou `dist/projetos/hauy-conecta/index.html` e o sitemap agora contém sete URLs.
- **Navegação:** `InteriorPageLayout.jsx` mapeia subrotas de Projetos para manter o item Projetos ativo; `RouteTransitionPreloader.jsx` contém copy específico “Hauy Conecta / Preparando estudo de caso”.
- **Catálogo:** o registro Hauy contém `estudoDeCaso: "publicado"` e `rotaEstudoDeCaso: "/projetos/hauy-conecta"`. O cartão mostra o link interno “Estudo de caso”.
- **Apresentação pública atual:** abertura visual com resumo e ações; motivação do projeto junto da captura de categorias; seção “Da dúvida à solução.” com jornada e captura de tutorial; seção “Uma central. Seis recursos.” com descrições curtas e capturas da biblioteca, assistente e uso offline; seção “O que os resultados não significam.” com contexto e limites essenciais. Texto e imagens ficam próximos, em composição alternada no desktop e coluna única no mobile.
- **Participação:** o projeto é identificado na página como acadêmico e desenvolvido em equipe. A apresentação pública não lista os integrantes nem enumera PRs; a documentação e o histórico do repositório continuam sendo as fontes para rastrear contribuições. Não atribuir autoria exclusiva.
- **Limitações na página:** as 19 respostas da pesquisa inicial orientaram prioridades, mas não comprovam adoção em escala nem impacto de aprendizagem; o Assistente depende de internet/Gemini; pacotes offline permanecem no dispositivo e dependem do armazenamento do navegador. Limitações técnicas adicionais continuam documentadas no conteúdo de referência e no repositório Hauy, sem ocupar a narrativa pública.
- **Validação do repositório Hauy:** workflow consultado `41529815643` passou com 11 testes de busca/resposta, 16 testes unitários PWA e 12 E2E PWA; ESLint zero erros/dois avisos; build/pré-render e auditoria de imagens passaram (151 imagens em 27 HTMLs com dimensões e alt); 24 rotas pré-renderizadas e 40 itens no precache. Isso é evidência do projeto Hauy, não do portfólio.
- **Deployment Hauy:** Vercel `READY`, commit `0a4d6635d0a25e0b6b5866f296b308dc1c34b64d`; o workflow de validação foi executado em commit `78f23c9690f17892e788d9cb89cc8755cbf57165`. São referências distintas.
- **Preview atual do portfólio:** Vercel deployment `dpl_AuA1wnixxqBFb3oAKdGRkibn6zfv`, `READY`, commit `e8f2455c0b8b85a5f4fe9bb56ff435b455058557`; URL: `https://portfolio-j7jxtvptv-kleber-goncalves-s-projects.vercel.app`. A rota `/projetos/hauy-conecta` respondeu HTTP 200. A página permanece apenas no Preview; não foi integrada à produção.

### Posters das demonstrações (30/12/2026)

- Foram adicionadas duas capas vetoriais ilustrativas em `src/pages/projetos/assets/hauy-conecta/posters/`: `hauy-conecta-assistente-poster.svg` e `hauy-conecta-offline-poster.svg`.
- O módulo `hauyConectaVisuals.js` carrega esses SVGs por um glob separado; eles não entram no pipeline de otimização das capturas raster.
- `HauyConecta.jsx` prioriza uma captura real correspondente na galeria (`assistente` ou `offline`) e usa o poster vetorial como fallback. Os posters conceituais são identificados visualmente como ilustrações, não como screenshots reais.
- O componente `VideoFrame` já possuía suporte ao atributo nativo `poster`; não foi necessário criar outro componente nem alterar o player compartilhado.
- Os MP4s e a reprodução interativa não foram alterados nesta tarefa.

### Diagrama interativo de arquitetura — estudo de caso Hauy Conecta (30/12/2026)

- A seção de capacidades foi substituída por um canvas Panel Flow implementado em JSX em `src/components/ui/panel-flow.jsx`, sem introduzir TypeScript nem novas dependências.
- Os seis nós permanecem alinhados em uma única faixa horizontal: Interface React; Dados e busca local; API do Assistente/Gemini; API de suporte/validação/registro; PWA/armazenamento offline; Build e publicação. O pipeline é apresentado como independente dos fluxos de runtime.
- Relações visuais: interface → dados locais; dados → contexto do Assistente; interface → Assistente; interface → suporte; interface → camada PWA. A arquitetura não é apresentada como uma sequência única de execução.
- Interações: arrastar nós, mover o canvas pelo fundo, zoom por controles, Ctrl/Command + roda do mouse e pinça, enquadramento automático, bloqueio, minimapa e movimentação por teclado. As conexões são predefinidas e somente demonstrativas; não existem handles nem edição/criação de relações pelo visitante. As linhas existentes acompanham os nós.
- O padrão de pontos usa a transformação do viewport, portanto acompanha o movimento e o zoom do canvas; não é um fundo pontilhado estático.
- Em telas estreitas, o enquadramento inicial reduz o zoom para manter a linha completa na área disponível. A pessoa pode aproximar para ler detalhes. Os nós podem ser reposicionados livremente após o enquadramento.
- O catálogo segue em arquivos JavaScript versionados; não há banco SQL/NoSQL central. Cache Storage mantém os corpos dos recursos; IndexedDB armazena metadados dos pacotes offline. O Assistente e o envio de dúvidas exigem internet.
- A jornada, os vídeos, os links, os posters e o encerramento da página permanecem fora do escopo desta mudança.

### Segundo estudo de caso — AgiPerto

**Estado:** conteúdo, rota, catálogo, SEO e sete testes dedicados preservados; apresentação editorial reconstruída em `feat/pagina-curriculo`. A nova versão usa a capa pública existente e slots identificados para capturas internas. No commit `8b443a17e8d0c901da5d00def791cf230975033b`, passaram 21 arquivos/134 testes, ESLint com zero erros e seis avisos, build de produção e deploy Vercel Preview. A rota respondeu HTTP 200. UI/UX, acessibilidade/SEO e Lighthouse continuam pendentes.

- **Rota:** `/projetos/agiperto`, registrada em `src/App.jsx` com `React.lazy`; também consta na lista de caminhos válidos para que não seja tratada como 404.
- **Página:** `src/pages/projetos/estudos/AgiPerto.jsx`, baseada no `InteriorPageLayout` compartilhado e nos componentes `ImageFrame`/`ImageGallery`. A narrativa apresenta a hipótese local, a jornada do visitante, os caminhos de visitante/profissional, arquitetura/segurança resumidas e limites do protótipo. A navegação mantém Projetos ativo por regra de prefixo; `RouteTransitionPreloader.jsx` possui copy específico para AgiPerto.
- **Conteúdo factual:** `src/pages/projetos/data/agipertoCase.js`.
- **Testes:** `src/pages/projetos/data/agipertoCase.test.js` (7 testes), incluindo vínculo com catálogo, métricas, escopo de produto, arquitetura, controles de segurança, PRs e validação.
- **Catálogo:** item 19 agora registra `estudoDeCaso: "publicado"` e `rotaEstudoDeCaso: "/projetos/agiperto"`; o cartão exibe o acesso interno.
- **SEO/pré-render:** `src/data/seoRoutes.json` contém título, descrição e social alt próprios; espera-se `dist/projetos/agiperto/index.html` e sitemap com sete URLs.
- **Produto:** diretório público de serviços; pesquisa lexical, filtros por categoria/município, perfis públicos, painel demonstrativo para profissionais, gestão de serviços/imagens e contato iniciado no WhatsApp. Não é marketplace transacional. A página diferencia visualmente a vitrine de produção das funções profissionais preparadas no ambiente Preview com dados fictícios.
- **Contexto e limites:** protótipo acadêmico; Capelinha/MG é referência geográfica, não validação de demanda. Dados são fictícios. A URL pública `agiperto.vercel.app` apresenta a vitrine; o backend integrado de cadastro/sessão/gestão só é habilitado em Vercel Preview e não em Production.
- **Arquitetura:** React 19/JavaScript/Vite 8/Tailwind 4 → Vercel Functions → Google Apps Script → Google Sheets e Drive. Dez abas são operacionais; o modelo de referência contém outras entidades não integradas.
- **Métricas sem sobreinterpretação:** 5.571 municípios sincronizados via IBGE em 10/12/2026 (não representam cobertura profissional); intervalo de 15 segundos para revalidar o catálogo com aba visível (não é realtime).
- **Segurança:** Argon2id executado no runtime Node do gateway; HMAC-SHA-256 com timestamp/nonce/requestId/digest no fluxo Vercel–Apps Script; cookie HttpOnly/Secure/SameSite=Strict, CSRF derivado por HMAC e verificação server-side de papel/propriedade. POC-04 é experimento de sessão sintética independente e permanece desativado.
- **Evolução rastreável:** PRs #15, #72, #74, #83, #84, #85 e #88 documentam autenticação/sessão, preços, perfis públicos, observabilidade, sanitização, índices de imagem e revalidação do catálogo.
- **Validação do repositório AgiPerto:** workflow #1782 / run `49339132222`, commit `03acb17e215807fc8d1063d3c91196dfe44090de`: 346 testes em 12 suítes, zero erros e sete avisos de ESLint, build aprovado. `npm audit --omit=dev` reportou zero vulnerabilidades; o audit completo reportou quatro advisories na cadeia de desenvolvimento (3 moderadas e 1 crítica). PR #89 integrou a linha validada em `main`, mas não habilitou o backend em Production.
- **Validação da branch do portfólio:** Lighthouse run `52007181721` (matriz mobile/desktop de sete rotas) está em andamento. Setup, instalação, build e servidor local passaram; a medição mobile estava em execução e a desktop/A-B ainda pendentes na última consulta. Os sete testes específicos do caso foram adicionados, mas ainda não há execução Unit Tests confirmada para eles.
- **Preview do portfólio:** deployment `dpl_788CLJ51Xp9aDbVn8Tc337VRSLaR`, READY, commit `8b443a17e8d0c901da5d00def791cf230975033b`; URL `https://portfolio-k0ibk4irn-kleber-goncalves-s-projects.vercel.app`. A rota `/projetos/agiperto` respondeu HTTP 200. Este Preview contém o redesign; não apresentar o backend de negócio como disponível na vitrine pública.
- **Imagens do estudo de caso:** `src/pages/projetos/data/agipertoVisuals.js` usa `https://agiperto.vercel.app/preview.png` como fallback de capa. Capturas internas aguardam inclusão em `src/pages/projetos/assets/agiperto/`; instruções em README. O workflow de otimização foi corrigido e passou no run `52383080516`; como ainda não havia capturas locais, não gerou variantes específicas para AgiPerto.
- **Segurança e produção:** não declarar sistema aprovado, auditado independentemente ou pronto para operação comercial. Sheets/Drive têm limites de quota, latência, concorrência e consistência; não há pagamentos, agendamentos, chat, avaliações ou analytics de conversão.

### Validação do portfólio nesta etapa

- Unit Tests run `52003281636` no commit `69b661ef28268e287e2ed558aaf0571bf2932052`: 17 arquivos / 121 testes aprovados, incluindo os seis testes do estudo de caso.
- ESLint: zero erros e seis avisos (avisos preexistentes).
- Build: aprovado; chunk lazy da página Hauy ~29,99 KB bruto / 9,24 KB gzip.
- Auditorias npm completa e de produção: zero vulnerabilidades.
- O build passa a gerar HTML próprio para Hauy e AgiPerto e sitemap com sete URLs.
- **Route UI/UX run `52003281677`:** terminou com falha geral apenas porque o passo `form-interaction-execution` do formulário Contato excedeu 10 s após envio bem-sucedido em desktop e mobile. A primeira submissão simulada, feedback de sucesso e reset dos quatro campos passaram. Essa pendência já era conhecida antes do estudo de caso e não é atribuída à rota Hauy.
- **Rotas e breakpoints:** o relatório percorreu seis rotas em Desktop 1365×900, Mobile 390×844 e Mobile compacto 360×800. Hauy Conecta passou nos três: largura do documento igual ao viewport, 1 H1, main visível, zero imagens sem alt e zero controles abaixo de 24 px.
- **Navegação SPA:** 10 verificações passaram, cinco em desktop e cinco no menu mobile; os metadados foram sincronizados nas rotas de destino.
- **404 e skip link:** verificações de apresentação, metadados noindex, links internos na mesma aba, retorno à Home e foco do skip link passaram nos viewports examinados.
- **Accessibility/SEO run `52003281598`:** concluiu com sucesso. SEO: 113 checks PASS, 1 aviso e 0 erros. Axe: 0 grupos de violações nas seis rotas e nos estados de menu aberto examinados, incluindo `/projetos/hauy-conecta` em desktop e mobile. Avisos: o HTML inicial contém metadados, mas o conteúdo React depende de JavaScript (`static-html-content`); a Home em desktop não apresentou botão visível chamado “Abrir menu”; a rota do estudo Hauy não teve esse aviso. O relatório está no artifact `17934455344`.
- **Lighthouse run `52003281584`:** concluiu com falha no gate desktop (mínimo 60). As três medições móveis das cinco rotas antigas passaram; medianas: Home 79, Projetos 76, Sobre 70, Currículo 74 e Contato 82. No desktop, valores medianos do gate: Home 58 (57/58/58), Projetos 59 (59/59/59), Sobre 58 (58/58/58) e Currículo 57 (57/57/57), abaixo de 60. Contato passou. Esses resultados não foram causados pela página Hauy: os dois arquivos de configuração Lighthouse ainda listavam apenas as cinco rotas antigas e não coletaram `/projetos/hauy-conecta`.
- **Correção da matriz Lighthouse:** `lighthouserc-performance-mobile.json` e `lighthouserc-performance-desktop.json` agora incluem `/projetos/hauy-conecta`, sem reduzir o gate de 60. Nova execução em andamento: run `52004492276`, no commit `aa051021679226c9dde1a4d6b207376132972506`. Consultar os resultados antes do aceite final.
- **Preview Vercel:** deployment `dpl_CcQ3qz4dsUmcgerdYtsA2iAs7T3X`, state READY, branch `feat/pagina-curriculo`, commit de código `69b661ef28268e287e2ed558aaf0571bf2932052`. A rota está acessível no Preview; não foi integrada à produção.

### Próximas ações

1. Conferir o estado final do Lighthouse run `52004492276` (matriz anterior com seis rotas) e abrir a nova matriz incluindo AgiPerto. Manter reprovações desktop globais e retry do Contato como pendências separadas; não atribuí-las ao estudo de caso.
2. Fazer revisão visual manual do Preview em desktop/mobile e Full/Reduced, incluindo transição/preloader, foco/teclado, links e conteúdo.
3. O estudo de caso AgiPerto foi implementado; validar sua nova rota no Preview, nos workflows UI/UX, Accessibility/SEO e Lighthouse antes de considerar a frente concluída.
4. Completar a verificação dos links externos do catálogo e resolver campos `a-confirmar` com evidência ou confirmação.

## Atividade mais recente em 30/12/2026 — seleção manual dos vídeos do Hauy Conecta

**Branch ativa:** `feat/pagina-curriculo`. Continuar nesta branch. Não alterar `main` ou `dev`, nem abrir PR/merge sem autorização explícita.

Na seção **“Veja além da página inicial.”** da rota `/projetos/hauy-conecta`, os vídeos do Assistente Hauy e do Acesso Offline ficam visíveis ao mesmo tempo, mas a pessoa escolhe qual deseja assistir.

- O Assistente Hauy começa selecionado quando a seção entra na área visível.
- O outro vídeo permanece visível, pausado e com opacidade de 58%; títulos e descrições continuam com opacidade normal para preservar a leitura.
- O vídeo selecionado recebe contorno bronze e escala de 1.03 no mobile e 1.06 a partir de `b-md`. A transição respeita `prefers-reduced-motion`.
- Um botão acessível ocupa a área de cada vídeo. Clique, toque ou teclado seleciona a demonstração; a seleção troca o vídeo ativo e inicia a reprodução daquele item.
- Clicar novamente no vídeo já selecionado reinicia sua reprodução desde o início. Quando o vídeo termina, ele permanece selecionado e pausado; não existe alternância automática.
- Ao sair da área da demonstração ou ocultar a aba, o vídeo ativo pausa. Ao retornar à seção, retoma do ponto em que parou; se já terminou, permanece pausado até uma nova seleção manual.
- Apenas o vídeo selecionado e visível pode reproduzir. O modo autônomo anterior de `VideoFrame` continua preservado para os demais usos do componente.

**Arquivos alterados:**
- `src/pages/projetos/estudos/HauyConecta.jsx`: componente `InteractiveVideoShowcase`, estado de seleção, botão de escolha e apresentação visual do item selecionado.
- `src/components/ui/video-frame.jsx`: prop opcional `playbackRequest` para reiniciar o vídeo mediante uma nova escolha, sem reiniciar quando a pessoa apenas retorna à seção.
- `docs/PLANO-CATALOGO-PROJETOS-E-ESTUDOS-DE-CASO.md`: seção 20 mantida como histórico da primeira versão automática e seção 21 registra a seleção manual vigente.

**Commits funcionais:**
- `3ab947bda1b01bcf68b0256b840d3d978b06b4267` — suporte ao reinício por seleção manual em `VideoFrame`.
- `1634892b79be4dbe29d76504013ee1f5e88caeba` — seleção manual e apresentação dos vídeos no estudo de caso.

**Validação pendente:** consultar os workflows disparados para os commits acima, confirmar o Preview correspondente e revisar visualmente desktop/mobile, seleção por teclado, fim do vídeo, alternância manual, retorno à seção e preferência de movimento reduzido. Não declarar a etapa validada somente pela existência dos commits.

A alteração não modifica os arquivos MP4 nem tenta recuperar nitidez por pós-processamento. A branch continua isolada: não fazer merge em `main` ou `dev` sem autorização explícita.

## 3. Estado atual versus plano futuro

### Auditoria de fluidez pós-separação — Home (28–30/11/2026)

- **Plano operacional:** docs/PLANO-AUDITORIA-FLUIDEZ-HOME.md — etapas 2 a 7 de diagnóstico, etapa 17 de promoção do Swiper Core e etapa 18 de auditoria integral pós-preloader.
- **Branch da investigação original:** `feat/auditoria-multirota` (registro histórico; integrada em `dev` pelo PR #39 e promovida a `main` pelo PR #40). Não tratar essa branch como referência ativa.
- **PageSpeed informado em 28/11/2026:** mobile Performance 93, Accessibility 100, Best Practices 100, SEO 100; FCP 1,5 s, LCP 3,2 s, TBT 0 ms, CLS 0, Speed Index 2,5 s. Isso mede carregamento, não fluidez durante rolagem.
- **Diagnóstico A/B:** o wrapper swiper/react foi associado a custo adicional na montagem. Medianas Full/Core (3 execuções por variante): forced layout 56,1/35,3 ms; P99 116,7/66,5 ms; última imagem até useLayoutEffect 67,0/37,4 ms; GSAP context 14,5/14,2 ms; init Swiper 42,2/20,1 ms. Long Task permaneceu em 1 por janela.
- **Preservação visual:** os seis cartões, imagens, Coverflow, centralização, gestos, contador, som, GSAP, scrub e ScrollTrigger.refresh() foram mantidos. Callback React Scheduler/MessagePort concentrou a maior parte do forced layout observado; não reduzir animações.
- **Validação no aparelho:** usuário informou que realizou os testes da variante Core na preview e que o resultado ficou bom. Não há métrica quantitativa independente do aparelho.
- **Implementação atual:** Swiper Core com init adiado após a oportunidade de pintura é o caminho padrão em src/pages/home/layouts/ProjetoCarouselMobile.jsx. swiper/react permanece somente como variante de auditoria A/B explícita: ?perfAudit=1&perfVariant=full.
- **Revalidação A/B (30/11/2026):** três execuções por variante, intercaladas. Full/Core: init 44,3/23,0 ms; forced layout 56,2/38,9 ms; P99 na montagem 116,7/50,1 ms; projetos até pronto 1.268,5/1.221,6 ms. Manter Core como padrão mobile.
- **Auditoria integral mobile/desktop (30/11/2026):** três percursos completos pós-preloader por viewport no preview. Mobile 390×844/DPR3/CPU4×/rede 150 ms e 200 KiB/s: P95 geral 16,8 ms, P99 33,4 ms; Hero/Stack P99 66,6 ms e picos até 116,6 ms; Projetos P99 33,3 ms; footer P99 16,8 ms. Desktop 1440×900 sem throttling: P95 16,8 ms, P99 33,3 ms, sem Long Tasks. Sem CLS, erros JS, falhas de requisição ou overflow horizontal. Seis slides Core em 3/3 percursos mobile.
- **Estado real:** a montagem do carrossel melhorou; a Home inteira ainda não está declarada resolvida. Os picos do mobile estão concentrados no Hero/Stack. Três LogoLoop e GSAP/ScrollTrigger de SeclogsMobile são candidatos a investigar, não causas comprovadas. O A/B isolando as LogoLoop não foi concluído e não serve como evidência.
- **Pendências registradas naquela auditoria:** isolar custo de LogoLoop/ScrollTrigger, repetir teste físico completo e revisar a economia estimada na imagem GTA VI. A informação de que não houve merge refere-se à data original da coleta; posteriormente a implementação foi integrada pelos PRs #39 e #40.
- **Verificações locais após a promoção:** build PASS, lint 0 erros (4 avisos preexistentes), 66/66 testes e diff check PASS. Smoke Playwright sem parâmetro confirmou Core padrão; testes explícitos full/Core mantiveram seis slides, Coverflow e zero erros.
- **Preview histórico:** deployment `dpl_DHe3EXewzB3MyWazQgcZj3sJWTut` ficou READY na branch de feature; não é o deployment de produção atual.
- **Integração posterior:** PRs #39 e #40 foram merged em 09/12/2026. Consulte o bloco “Estado atual da release” e a Etapa 25 da auditoria multirrota.

### Implementado no código analisado

### Página Currículo — pastas de certificados e modal de documentos

- **Rota:** `/curriculo`, carregada sob demanda e integrada à navegação e aos metadados por rota.
- **Dados:** `src/pages/curriculo/data/curriculoData.js` permanece como fonte original. `src/pages/curriculo/data/curriculoSecoes.js` organiza 15 documentos em quatro pastas: Front-end (7: certificado geral de 108 horas + seis módulos), Back-end (2 módulos concluídos, com formação ainda em andamento), Projetos práticos (1 comprovante) e Formação complementar (5 cursos, 16 horas). O currículo profissional principal é um documento separado, com PDF e prévia WebP versionados em `public/documentos/curriculo/`.
- **Mapeamento para a UI:** `src/pages/curriculo/utils/prepararPastasCurriculo.js` transforma os documentos em folhas visuais sem alterar os objetos originais; cada folha preserva sua referência ao documento, metadados e `previewUrl`.
- **Apresentação desktop:** `src/components/ui/glass-folder-cards.jsx` e `glass-folder-cards.css`. As folhas aparecem dentro da pasta e se elevam/distribuem em leque quando ela abre; a ordem e a área de interação estável no hover são preservadas.
- **Apresentação mobile:** `src/pages/curriculo/components/MobileDocumentList.jsx` e `MobileDocumentList.css`. Substitui a pasta 3D por accordion de categorias, com uma categoria expandida por vez e documentos em linhas independentes com alvos de toque próprios. As linhas e miniaturas da categoria só são montadas quando ela é expandida; as imagens usam `loading="lazy"` e `decoding="async"`.
- **Seleção responsiva:** `CurriculoConteudo.jsx` usa `matchMedia("(max-width: 720px)")` e importa ambas as apresentações por `React.lazy/Suspense`. Somente a apresentação correspondente ao viewport é montada e seu módulo/CSS é carregado sob demanda; desktop mantém `GlassFolderCards` e mobile carrega `MobileDocumentList`. Ambas recebem os mesmos dados de `prepararPastasCurriculo.js` e abrem a mesma modal, sem duplicar a fonte de documentos.
- **Modal:** `src/components/ui/dialog.jsx` e `dialog.css` fornecem um componente reutilizável baseado no elemento nativo `dialog`, com botão de fechar, backdrop e Escape. A modal do currículo mantém a composição desktop em duas colunas; no mobile, a prévia usa toda a largura disponível e mantém a proporção horizontal aproximada de 1,414:1, sem altura fixa pequena. Um controle de expansão abre uma segunda modal quase em tela cheia, com imagem responsiva e suporte a pinch-zoom, retornando à modal de detalhes ao fechar.
- **Compatibilidade do projeto:** implementação em React JSX, Tailwind e `lucide-react` já existentes. Não migrar para TypeScript, não instalar CLI shadcn ou dependências só para este componente. A alternativa local mantém os componentes reutilizáveis em `src/components/ui/`.
- **Ações PDF:** `DocumentoPdfAcoes.jsx` oferece abrir o arquivo original em nova aba e baixar. Quando `arquivo.url` está vazio, a interface informa que o PDF ainda será disponibilizado e não cria links fictícios.
- **Prévia principal e documentos:** `DocumentoPreview.jsx` aceita a imagem mesmo se o caminho do PDF ainda não estiver configurado. As imagens usam `loading="lazy"`, `decoding="async"` e proporção de aproximadamente 1,414:1.
- **Documento de teste:** a atividade 2 de Introdução ao Desenvolvimento Web (código `CERT-MMKZ4B93-25280`) possui PDF e prévia PNG versionados em `public/documentos/certificados/frontend/`; os caminhos públicos configurados em `curriculoData.js` começam por `/documentos/`. As demais prévias e URLs de PDF continuam configuráveis por documento.
- **Armazenamento:** use `public/documentos/`; caminhos públicos começam por `/documentos/`, nunca por `/public/documentos/`. `getPdfUrl()` e `getPdfPreviewUrl()` aceitam caminhos locais públicos e HTTPS, rejeitando prefixos incorretos e esquemas inseguros.
- **Compatibilidade:** o atributo `download` é mais confiável para arquivos da própria origem. URLs externas podem ignorá-lo conforme políticas do navegador/servidor.
- **Privacidade:** publicar somente documentos revisados e adequados para acesso público. Não incluir CPF, endereço residencial completo, assinatura pessoal ou dados desnecessários.
- **Guia operacional:** `docs/CURRICULO-PDFS.md`.

- Hero com apresentações distintas para desktop e mobile.
- Seção de tecnologias/stack, incluindo composições desktop e mobile.
- Seções de competências, projetos, diferenciais, formação e footer.
- Navegação entre seções, rolagem suave e transições animadas.
- Modo de experiência Full e Reduced.
- Efeitos sonoros em interações de interface e controle de volume.
- Links magnéticos com Motion.
- Otimização de imagens, versões WebP e metadados para `srcSet`.
- Carregamento diferido de seções e divisão de módulos por viewport.
- Auditorias automatizadas de performance, acessibilidade, SEO e comportamentos específicos pelo GitHub Actions.




### Plano de continuidade — reorganização da arquitetura por página

- **Documento operacional obrigatório:** `docs/PLANO-REORGANIZACAO-ARQUITETURA-POR-PAGINA.md`. Ele registra objetivo, estrutura-alvo, mapa de arquivos, dependências, workflows, scripts, validações e checklist.
- **Estado da etapa (07/11/2026):** Reorganização arquitetural das Etapas 0 a 7 concluída; a ressalva histórica de contraste do formulário `/contato` foi corrigida em 09/12/2026. O Footer está em `src/layouts/Footer.jsx`, movido no commit `955108a5939e76b957be88fff1d97d27c6f0c1bc`; a consolidação confirmou `src/layout/` ausente da árvore Git. A validação final está registrada no plano.
- **Home:** organizada em `src/pages/home/`; 21 arquivos de código/dados/estilos e seis imagens originais movidos. Otimizador, imports lazy e workflows atualizados. Unit Tests #230, Code Splitting #42 e workflows específicos aprovados.
- **Validação final — Unit Tests #245:** run `42423797890` concluiu com 66 testes em seis arquivos, ESLint com zero erros (cinco avisos de hooks já existentes) e build de produção concluído. AI Context — Synchronize #244 (run `42423797770`) também passou.
- **Validação de carregamento — Code Splitting #45:** run `42422769208` passou em mobile (390×844) e desktop (1365×900). Em ambos, o chunk `Footer-` ficou fora do carregamento inicial e foi carregado ao aproximar-se do rodapé. O teste também confirma uma única tag `<footer>` na Home e em `/sobre`.
- **Accessibility and SEO Audit #211:** run `42423029115` concluiu Lighthouse mobile/desktop com sucesso, zero erros estáticos de SEO, zero erros semânticos e zero erros de interação. O Axe reprovou três grupos de `color-contrast` no formulário `/contato`, referentes aos quatro rótulos numerados em `#656565` sobre `#0D0D0D` (3,33:1; alvo de 4,5:1). Não houve grupos de violação nas rotas `/`, `/projetos` ou `/sobre`. A pendência já existia no baseline e não foi alterada nesta refatoração.
- **Escopo da smoke validation:** os workflows usaram build de produção local com Chromium; Code Splitting verificou o lazy loading em Home/Sobre nos dois viewports, e a auditoria abriu as quatro rotas. Não foi feita inspeção manual em dispositivo físico nem validação de deploy da URL pública da Vercel nesta etapa.
- **Resultado:** testes, lint, build e code splitting aprovados; auditoria de acessibilidade/SEO revisada com pendência de contraste documentada. Não há etapa de reorganização pendente. Manter o erro conhecido de `ScrollTrigger.refresh()` em `/projetos` como investigação independente.
- **Validação da Etapa 5 — Footer:** Unit Tests #243 (run `42422769203`) e Deferred Section and Project Code Splitting #45 (run `42422769208`) passaram. O teste de navegador confirma que o chunk `Footer-` não é baixado no carregamento inicial, é carregado ao aproximar-se do final da Home/Sobre e produz exatamente uma tag `<footer>` em cada rota testada.
- **Consolidação da Etapa 6:** o README agora aponta para `src/pages/home/layouts/HeroSectionTransition.jsx`, `src/pages/home/components/DeferredProjects.jsx` e `src/pages/home/assets/projetos/`. A varredura final de 158 arquivos textuais não encontrou imports executáveis, scripts, workflows ou testes usando os caminhos antigos dos módulos realocados. As ocorrências antigas restantes em `docs/PLANO-REORGANIZACAO-ARQUITETURA-POR-PAGINA.md` são mapas de origem e registros históricos de movimentação, não caminhos de execução. `src/layout/` está ausente da árvore Git; o Footer único está em `src/layouts/Footer.jsx`.
- **Próxima atividade:** não há etapa de reorganização pendente. Tratar separadamente, quando solicitado, a correção do contraste no formulário `/contato` e a investigação do erro `ScrollTrigger.refresh()` em `/projetos`; não atribuir essas pendências à movimentação estrutural sem evidência.
- **Sobre:** organizada em `src/pages/sobre/`; 12 arquivos movidos: quatro layouts, três componentes, um arquivo de dados e quatro estilos. `DeferredLayoutSection.jsx` continua global e carrega Competências, Diferenciais e Formação com `React.lazy`. Unit Tests #233, Code Splitting #43, Trajetória #50, Menu Desktop #53 e otimização #37 passaram. A auditoria #206 encontrou zero grupos Axe em `/sobre`; a falha global ficou restrita ao contraste de `/contato`.
- **Contato:** reorganizada em `src/pages/contato/`; `MagneticSubmitButton.jsx`, `contactSchema.js` e `contactSubmission.js` agora ficam nas pastas locais `components/` e `utils/`, e os três testes ficam em `__tests__/`. Os imports da página e dos testes foram atualizados. A suíte Vitest confirmou a descoberta dos testes no novo local: 15 testes do schema, 7 da camada HTTP e 9 de integração do componente.
- **Validação da Etapa 4:** Unit Tests #240 (run `42420299177`) passou com 66 testes, ESLint sem erros (5 avisos preexistentes) e build; Menu Desktop Reduced #55 (run `42420299130`) passou incluindo reload direto/reload em `/contato`. A auditoria Accessibility/SEO faz parte da validação global da Etapa 7. A execução #208 foi cancelada quando um push documental iniciou uma nova execução; conferir a execução mais recente antes de concluir a Etapa 7. A pendência histórica de contraste no formulário permanece fora do escopo da reorganização estrutural.
- **Limites da Etapa 4:** o schema Zod, os campos Basin (`nome`, `email`, `assunto`, `mensagem`, `origem`), endpoint, validação HTML, estados de envio e botão não tiveram sua lógica alterada. Nenhum envio real foi realizado. `MagneticExternalLink` e `InteriorPageLayout` permanecem compartilhados.
- **Projetos:** `ProjetoCatalogo.jsx` está em `src/pages/projetos/layouts/`; `projetosCatalogo.js` está em `src/pages/projetos/data/`; `Projetos.jsx` importa `./layouts/ProjetoCatalogo`. `tecnologias.js`, `MagneticExternalLinkHover.jsx`, `useResponsive.js`, `uiSfx.js` e `lenisControl.js` permanecem globais. Preview da Home continua separado do catálogo.
- **Validação da Etapa 3:** Unit Tests #236 ([run 42418184125](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/42418184125)) e #237 ([run 42418379608](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/42418379608)) passaram em testes, ESLint e build. Code Splitting #44 ([run 42418184096](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/42418184096)) e Menu Desktop #54 ([run 42418184102](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/42418184102)) passaram. Accessibility/SEO #207 ([run 42418184158](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/42418184158)) passou Lighthouse mobile/desktop e Axe não encontrou violações em `/projetos` ou `/sobre`.
- **Pendência de acessibilidade:** o run #207 falhou globalmente por três grupos Axe de `color-contrast` em `/contato`: quatro textos auxiliares `#656565` sobre `#0D0D0D` (3,33:1, abaixo de 4,5:1). Essa falha já existia no baseline e não pertence à movimentação de Projetos. Não alterar o formulário como parte de uma simples movimentação estrutural; manter eventual correção separada.
- **Pendência técnica independente:** o Menu Desktop #54 passou, mas o log ainda registra durante reload de `/projetos` um `TypeError` em `ScrollTrigger.refresh()` (“Cannot read properties of undefined (reading 'restart')”). O erro já era conhecido antes da movimentação. Não atribuir ao move sem evidência; registrar e investigar em trabalho próprio.
- **Próxima atividade:** iniciar a Etapa 7 — Validação final e relatório. Consultar os resultados mais recentes de GitHub Actions, confirmar testes, lint e build, revisar a auditoria de acessibilidade/SEO e executar smoke tests nas quatro rotas. Preservar como pendências separadas o contraste do formulário e o erro ScrollTrigger em Projetos.
- **Limites da etapa histórica:** a refatoração foi executada em `feat/separacao-paginas`, concluída e posteriormente integrada por PR #39 em `dev` e PR #40 em `main`. Não repetir as Etapas 0–7; preserve comportamento e não remova arquivos sem busca global de referências.

### Implementação inicial da separação de páginas

- **src/App.jsx** declara as rotas `/`, `/projetos`, `/sobre` e `/contato` com React Router e carrega os componentes de página sob demanda. Também coordena o `RouteTransitionPreloader` por mudança de `location.pathname`; cada página sinaliza quando seu conteúdo essencial está pronto, sem transformar as seções diferidas em dependências da navegação.
- **Fallback de carregamento das rotas (26/10/2026):** o `RouteFallback`, usado como fallback de `Suspense` em `src/App.jsx`, mantém uma área reservada com altura mínima enquanto o módulo da página carrega, mas não apresenta texto visível. A transição visível entre rotas continua sob responsabilidade de `RouteTransitionPreloader`; não reintroduzir “Carregando página...” sem reavaliar esse comportamento.
- **src/pages/home/Home.jsx** contém apenas `HeroSectionTransition`, `DeferredProjects` e a chamada ao footer compartilhado (`DeferredLayoutSection` com `section="footer"`). O componente único está em `src/layouts/Footer.jsx` e continua sob demanda. Competências, diferenciais e formação não devem permanecer na Home.
- **src/pages/sobre/Sobre.jsx** apresenta um Hero editorial próprio por meio de `SobreHero.jsx`, seguido de `DeferredLayoutSection` para competências, diferenciais, formação e o footer compartilhado (`src/layouts/Footer.jsx`). O layout interno não duplica o rodapé nesta rota.
- **src/pages/projetos/Projetos.jsx** usa `InteriorPageLayout` e `ProjetoCatalogo.jsx` para apresentar o catálogo completo da rota `/projetos`. O catálogo de 42 projetos tem fonte canônica em `src/data/projetos.js`, reexportada por `src/pages/projetos/data/projetosCatalogo.js`, com categorias, natureza, status, tecnologias, descrições e links; a interface oferece filtros de seleção única entre Todos, Projetos de estudo e categorias técnicas, além de linhas inspiradas no modo Reduced de `ProjetoDesktop`, sem o preview flutuante. A listagem usa paginação numerada: apresenta 10 projetos por página, com botões numéricos, anterior/próxima e indicação de página atual. No modo Full, no desktop cada artigo começa em `scale: 0` e anima até `scale: 1` uma única vez quando o contêiner externo — que mantém dimensões de layout normais — entra no viewport; `useInView` observa esse contêiner e a escala é aplicada ao conteúdo interno. No mobile e em tablets classificados pelo hook `useResponsive.js` como `isMobileLayout`, a entrada reproduz a animação de Competências com GSAP + ScrollTrigger: `opacity: 0`, `y: 75` até `opacity: 1`, `y: 0`, com `start: "top 95%"`, `end: "top 55%"` e `scrub: 1`; o contexto GSAP é revertido quando a lista ou o layout muda. A chave do item combina categoria e ID do projeto para reiniciar corretamente a animação quando o filtro muda, inclusive para projetos que aparecem em mais de uma categoria. O modo Reduced inicia a observação como concluída e não aplica animação de escala nem de rolagem, mantendo os artigos no tamanho normal e os efeitos de hover existentes. `experienceMode` é encaminhado por `App.jsx` para `Projetos.jsx` e `ProjetoCatalogo.jsx`. Os botões controlam explicitamente o hover; a troca de página ou categoria limpa o estado visual anterior, enquanto a página atual mantém apenas o destaque de seleção, evitando que a elevação/borda de hover fique presa no botão antigo. Ao mudar de categoria, volta para a página 1. Ao trocar de página, a rolagem suave retorna ao topo do documento com `scrollToTarget(0)` e aguarda `onComplete` antes de montar a nova lista, para que as animações de entrada não sejam consumidas durante a rolagem; `lenisControl.js` encaminha a conclusão pelo callback do Lenis ou pelo evento nativo `scrollend` (com timeout de segurança), e o catálogo atualiza o `ScrollTrigger`; a contagem apresenta o intervalo visível e o total da categoria. Os botões de filtro preservam o efeito magnético e as transições do preenchimento originado pelo mouse no desktop; em `isMobileLayout`, desativam o movimento magnético, fixam a origem do preenchimento no centro e aplicam imediatamente o fundo e a borda de seleção, sem crescimento, spring ou fade, mantendo o destaque da categoria ativa. O catálogo captura globalmente a posição do ponteiro em dispositivos com mouse/trackpad e recalcula a linha sob o cursor durante scroll e resize, agrupando atualizações via `requestAnimationFrame`; os estados resultantes ativam os efeitos visuais da linha e a prop opcional `isGroupHoverActive` de `MagneticExternalLinkHover`, preservando a interação magnética individual dos links. A mudança de categoria e cada novo lote visível também acionam a atualização do `ScrollTrigger` para recalcular as posições das animações e do footer. A Home mantém nove projetos em destaque e o comportamento atual do preview; desde 26/12/2026, compartilha os metadados com o catálogo por meio de `src/data/projetos.js`, mantendo seleção visual e imagens lazy em `ProjetosTeste2.jsx`.
- **src/pages/contato/Contato.jsx:** apresenta formulário com rótulos visuais em português e envia os campos Basin `nome`, `email`, `assunto`, `mensagem` e o campo oculto `origem`; `email` permanece com esse nome para compatibilidade com os recursos Basin que identificam o endereço do visitante. Mantém a validação nativa do HTML, validação complementar com Zod no `onBlur` por campo e novamente no envio, erros de campo acessíveis e botão de envio com estado inicial habilitado (quando Basin está configurado), desativação após a primeira interação enquanto qualquer campo estiver inválido e reativação quando todos estiverem válidos; o componente `src/pages/contato/components/MagneticSubmitButton.jsx` reproduz o preenchimento bronze originado pelo cursor e o movimento magnético por Motion (limitado a 12px na horizontal e 4px na vertical), muda a cor do conteúdo no hover/foco e preserva as animações do botão: o rótulo desliza aproximadamente 5em para a direita e desaparece, enquanto o ícone Send vai ao centro geométrico, gira 45°, aumenta para escala 1,1 e oscila verticalmente; a pressão reduz a escala do botão para 0,99; com `prefers-reduced-motion`, os movimentos decorativos são suprimidos e as mudanças visuais ocorrem quase imediatamente; magnetismo e animações não interferem no submit nativo; estados de envio/sucesso/erro, prevenção de envios simultâneos, mensagem de configuração quando o endpoint não está definido e Aside sem caixa externa com links de GitHub e LinkedIn usando o componente `MagneticExternalLink` compartilhado com o Footer (movimento magnético, preenchimento no hover/foco e seta animada). O layout visual dos quatro campos usa numeração 01–04, rótulos em formato de pergunta, inputs transparentes sem caixa e divisórias horizontais (borda superior no formulário e inferior em cada campo), seguindo a linguagem visual do catálogo de Projetos; não há caixa externa nem bordas laterais nos inputs. Ao focar um campo, a linha inferior e o número mudam para bronze, sem contorno retangular ao redor dos inputs; botões e links mantêm o indicador de foco global para navegação por teclado. O schema reutilizável está em `src/pages/contato/utils/contactSchema.js`; a integração HTTP está em `src/pages/contato/utils/contactSubmission.js`; os testes desses utilitários e do componente ficam em `src/pages/contato/__tests__/`. Os valores enviados ao Basin são normalizados pelo Zod, sem remover o campo oculto `origem`. A variável `VITE_BASIN_FORM_ENDPOINT` contém o endpoint público e não deve conter segredos. Como o campo `subject` foi renomeado para `assunto`, o campo Subject da notificação Basin deve usar o merge tag `{{assunto}}` em vez de `{{subject}}`. A validação no cliente não substitui as proteções e o processamento do Basin nem a validação no servidor. **Estado confirmado pelo usuário em 29/10/2026:** destinatário da notificação e conteúdo personalizado configurados; filtro de duplicados ativado para marcar como spam envios subsequentes com conteúdo idêntico em até 10 minutos; envio de teste realizado com sucesso. O estado das demais opções do painel não foi inspecionado; não declarar CAPTCHA, Turnstile, honeypot ou filtros opcionais adicionais como ativos sem confirmação. **Decisão vigente:** manter a configuração atual, monitorar periodicamente a pasta Spam e a entrega de mensagens, e considerar proteções adicionais apenas se surgir uma necessidade concreta. O guia está em `docs/BASIN_FORM_SETUP.md`.
- **src/layouts/InteriorPageLayout.jsx** fornece estrutura comum às páginas internas, sem gerir diretamente os metadados do documento. O SEO global é sincronizado por `src/hooks/useRouteSeo.js`, acionado em `src/App.jsx` pela rota atual. Em desktop, o layout usa `PortfolioDesktopHeader` com o item ativo definido pela rota; em mobile, mantém o cabeçalho compacto e `MenuMobile`. Aceita a prop opcional `heroContent`: quando fornecida, substitui o cabeçalho genérico de eyebrow/título/descrição, evitando duplicar o `h1`; quando omitida, Projetos e Contato mantêm o cabeçalho padrão. Todas as rotas internas carregam automaticamente o único footer em `src/layouts/Footer.jsx` por meio de `DeferredLayoutSection section="footer"`; a Home utiliza a mesma configuração global.
- **Animação de entrada das rotas (26/10/2026):** `src/App.jsx` calcula `isRouteTransitioning` no primeiro render da nova rota e, no início da fase `leaving` de `RouteTransitionPreloader`, marca `entranceStarted` e incrementa `routeEntranceKey` uma única vez. `src/hooks/useRouteEntrance.js` e `HeroDesktop` iniciam a entrada assim que o overlay começa a desaparecer, com offsets visuais reprogramados para que cabeçalho, visual, título, descrição, filtros e itens comecem dentro da janela de fade de ~300 ms. Na Home, navegação SPA ignora a espera de estabilidade por RAF porque o scroll já foi resetado enquanto o preloader cobria a tela; acesso direto/atualização preserva a checagem de restauração. `onComplete` apenas remove o preloader e libera o scroll, sem reiniciar a entrada. O hook de páginas internas respeita `prefers-reduced-motion` e deixa as páginas restauradas com `scrollY > 50` visíveis. Os artigos de Projetos preservam revelações por viewport; Sobre mantém os efeitos de cursor do retrato; Contato anima painel e links em sequência.
- O `BrowserRouter` já existia no `src/main.jsx` e foi mantido. A navegação usa uma lista central em `src/data/navigation.js`; os links para `#hero` e `#stack` são tratados como âncoras da Home. As rotas públicas são `/`, `/projetos`, `/projetos/hauy-conecta`, `/sobre`, `/contato` e `/curriculo`; caminhos desconhecidos usam a página `NotFound`.
- **Camadas do navbar e dropdowns desktop (27/10/2026):** para evitar que os painéis `ExperienceDropdown` e `SoundControls` fiquem atrás dos títulos/textos após a entrada das páginas internas, `src/layouts/InteriorPageLayout.jsx` define o `header` com `relative z-50`, colocando a camada da navegação acima do `main`. A timeline em `src/hooks/useRouteEntrance.js` limpa o `transform` dos alvos da entrada em `onComplete` com `gsap.set(allTargets, { clearProps: "transform" })`, removendo o deslocamento aplicado apenas para a animação. A alteração entrou no commit [`7214042`](https://github.com/kleber-goncalves/portfolio-kg/commit/7214042f3b8aaf33c58013c9ed98509155832fd3); o workflow [Unit Tests — run 40565294706](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/40565294706) passou em testes, ESLint e build, e a auditoria [Accessibility and SEO — run 40565294722](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/40565294722) também passou. A inspeção visual manual dos dropdowns depois da transição continua pendente; resultados de CI não devem ser tratados como confirmação visual.
- **Cabeçalho desktop compartilhado:** `src/components/PortfolioDesktopHeader.jsx` compõe o logo via `OptimizedImage`, `ExperienceDropdown`, `SoundControls` e `PortfolioNavigation`. O modo `placement="hero"` conserva o posicionamento absoluto do Hero; o modo `placement="interior"` usa o conjunto nas páginas internas. `logoRef` e `navRef` continuam sendo encaminhados ao logo e à navegação para preservar as animações GSAP de entrada de `HeroDesktop`.
- **Navegação reutilizável:** `src/components/PortfolioNavigation.jsx` renderiza os itens compartilhados usando `MagneticNavLink`. O estado ativo vem do contexto: seção atual no Hero e rota atual nas páginas internas.
- **Legibilidade do navbar desktop (26/10/2026):** os links usam tipografia de 11 px no breakpoint desktop inicial e 12 px em `c-lg`, mantendo a altura de interação em 32 px (`control-size-compact`) e reduzindo o padding horizontal para 8 px por lado (`px-2`). O indicador de foco por teclado (`focus-visible`) foi preservado. Validar o encaixe visual manualmente em desktop estreito (a partir de 768 px) e nas páginas internas; os checks automatizados não substituem essa conferência visual.
- **Navegação de rotas e âncoras:** `src/hooks/usePortfolioNavigation.js` centraliza os cliques. Ao acionar `#hero` ou `#stack` em uma rota interna, navega primeiro para `/` com `portfolioScrollTarget` no state do Router; `HeroSectionTransition` completa a rolagem quando o conteúdo da Home está pronto.
- **Menu desktop flutuante é separado do cabeçalho horizontal:** `src/components/MenuDesktop.jsx` renderiza o botão/painel acionado conforme a rolagem. O botão flutuante recebe `data-menu-desktop-trigger`, usado pelos testes de navegador para distingui-lo do `MenuMobile`, que também pode permanecer no DOM em layouts desktop. `App.jsx` monta `MenuDesktop` sob demanda depois da primeira exibição; na Home, a visibilidade vem da callback do `HeroSectionTransition`, e nas páginas internas depende da interseção do cabeçalho da rota.
- **Mobile preservado:** o cabeçalho interno mantém uma composição compacta com `MenuMobile`; os controles móveis de som (`SoundToggle` e `SoundVolumeSliderMobile`) continuam no painel mobile, sem renderizar a composição desktop completa em telas pequenas.
- **Hero específico do Sobre:** `src/pages/sobre/layouts/SobreHero.jsx` apresenta o texto à esquerda e a fotografia `/euNvEnvt.png` à direita no desktop, mudando para uma coluna no mobile. A borda inferior da seção funciona como linha horizontal de ponta a ponta; o círculo decorativo com `GlobeIcon` fica sobre essa borda, alinhado horizontalmente ao centro do retrato. Seu posicionamento vertical acompanha os diferentes paddings inferiores responsivos, sem atravessar o meio da fotografia. No desktop definido pela variante `b-md` (largura a partir de 48rem, altura acima de 600px e ponteiro fino com hover), o bloco de texto usa `position: sticky`, `top: 6rem` e `align-self: start`, acompanhando a rolagem até o limite inferior da área do retrato. A seção usa `overflow-x-clip` em vez de `overflow-hidden` para evitar que um ancestral bloqueie o sticky; o padding inferior da imagem é removido apenas no desktop para alinhar o limite ao fim visível do retrato. Em celulares e tablets touch, o texto permanece no fluxo normal acima da imagem. Os efeitos de mouse da fotografia são isolados no quadro do retrato: A posição do cursor é capturada globalmente e o spotlight/brilho é recalculado tanto ao mover o ponteiro quanto durante a rolagem, de modo que a luz acompanhe o cursor parado quando o retrato se desloca pela tela. GSAP controla a inclinação 3D sutil com transição suave quando o cursor se move; durante a rolagem, o ângulo é recalculado e aplicado diretamente em relação à posição fixa do ponteiro e à geometria atual do retrato, sem reiniciar um tween a cada quadro. GSAP também controla a elevação quando o cursor entra na área; CSS desenha o spotlight radial e o brilho da borda. As atualizações são agrupadas por requestAnimationFrame. No modo Reduced, o componente não registra listeners nem renderiza essas camadas; telas estreitas, touch e paisagem compacta também ocultam os efeitos. O globo e a borda inferior ficam fora do elemento animado, e o Hero da Home não é modificado. A raiz `#root`, declarada em `index.html`, usa `overflow-x-clip` para conter apenas o eixo horizontal; evitar `overflow-hidden` nos dois eixos é importante porque o `overflow-y: hidden` no ancestral estava impedindo o sticky de acompanhar a rolagem da janela.
- **Refinamentos visuais em Sobre e nas páginas internas (26/10/2026):** em `src/layouts/InteriorPageLayout.jsx`, o cabeçalho mobile deixou de exibir o texto da marca ao lado do logo e o espaçamento superior do cabeçalho textual padrão foi reduzido no mobile; o posicionamento de desktop permanece separado por breakpoint. Em `src/pages/sobre/layouts/SobreHero.jsx`, “Da interface ao sistema.” passou a usar tratamento tipográfico uniforme, sem destaque bronze isolado em “sistema”; os espaçamentos da seção e o tamanho/posicionamento do marcador `GlobeIcon` também foram ajustados para telas maiores (`c-lg`). Esses ajustes são visuais e mantêm a organização geral do Hero, o alinhamento do marcador com a borda inferior e o comportamento sticky do texto.

### Próximas etapas planejadas

- Revisar periodicamente descrições, categorias e links do catálogo de Projetos; manter `DeferredProjects` na Home como apresentação de destaque independente da listagem paginada da rota `/projetos`.
- **Monitorar o formulário Basin após a configuração inicial:** verificar periodicamente a pasta Spam e a entrega das mensagens, observar o limite mensal do plano e só avaliar CAPTCHA/Turnstile ou outras camadas extras se houver spam recorrente ou mensagens legítimas sendo bloqueadas.
- Refinar o conteúdo de Sobre, usando as seções legadas de competências, diferenciais e formação. Avaliar separadamente qualquer futura mudança na trajetória/Hero com testes de regressão GSAP/ScrollTrigger.
- Validar build, lint, testes, navegação por teclado, foco, botão voltar/avançar, carregamento direto/reload das sete rotas públicas e da 404, além dos rewrites/status HTTP na Vercel.
- Validar o `RouteTransitionPreloader` nas sete rotas públicas em desktop/mobile, incluindo retorno do navegador, links internos para `#hero`/`#stack`, preferência por movimento reduzido e falha no carregamento das imagens essenciais. A página 404 deve manter uma saída clara para rotas válidas.
- Validar visualmente o Preloader principal em reload e primeiro acesso (desktop/mobile), incluindo saída em cortina, barra de progresso, ausência de bloqueio de scroll após encerramento e comportamento com `prefers-reduced-motion`.
- Verificar manualmente carregamento direto/reload das sete rotas públicas, página 404, canonical e aliases/rewrites na Vercel. Avaliar futuramente pré-renderização do corpo React (SSG/SSR): o build atual pré-gera metadados por URL, mas não o DOM completo das páginas.

## 4. Stack tecnológica

A aplicação é JavaScript/JSX, com React e Vite. A lista automática de dependências declaradas está no snapshot abaixo.

Tecnologias principais observadas:

- **React 19 / React DOM:** interface e componentes.
- **Vite:** servidor local e build.
- **Tailwind CSS 4:** estilos, tokens e regras de responsividade.
- **GSAP + ScrollTrigger + `@gsap/react`:** timelines, transições e animações ligadas à rolagem.
- **Lenis:** rolagem suave e integração com ScrollTrigger.
- **Motion for React:** animações spring e links magnéticos.
- **Swiper:** carrossel de projetos na experiência mobile.
- **Lucide React, `@thesvg/react` e `thesvg`:** ícones e elementos gráficos.
- **`uisfx`:** sons semânticos de interface.
- **DotLottie React:** suporte a animações Lottie.
- **Sharp:** criação de versões WebP das imagens.
- **Playwright + Chromium:** automação de navegador para testes e auditorias.
- **Lighthouse CI e Axe:** auditorias automatizadas de performance, SEO e acessibilidade.
- **GitHub Actions:** execução das validações.
- **Vercel:** deploy de produção e previews.

## 5. Arquitetura e arquivos importantes

Estrutura identificada no repositório:

- `src/main.jsx`: inicializa React em `StrictMode` e `BrowserRouter`; inclui mensagem de boas-vindas no console do DevTools.
- `src/App.jsx`: shell global, Preloader, CursorTrail, SmoothScroll, link para pular ao conteúdo, controles globais de UI SFX, chamada de `useRouteSeo(location.pathname)`, sete rotas públicas com carregamento sob demanda e rota curinga para `NotFound`. Caminhos desconhecidos não são redirecionados para Home.
- `src/pages/`: componentes de rota. `home/Home.jsx` contém Hero/Stack, `DeferredProjects` e footer; `sobre/Sobre.jsx` usa `SobreHero.jsx` antes das seções de competências, diferenciais e formação; `projetos/Projetos.jsx` apresenta o catálogo paginado; `contato/Contato.jsx` contém o formulário Basin; `curriculo/Curriculo.jsx` apresenta currículo, 15 comprovantes/certificados e prévias; `not-found/NotFound.jsx` apresenta a página de erro para caminhos desconhecidos. O formulário mantém links alternativos para GitHub/LinkedIn; em 29/10/2026, o usuário confirmou a configuração do destinatário/notificação e um envio de teste bem-sucedido. A variável `VITE_BASIN_FORM_ENDPOINT` continua necessária para conectar cada ambiente. O setup está em `docs/BASIN_FORM_SETUP.md`.
- `src/layouts/InteriorPageLayout.jsx`: estrutura compartilhada das rotas internas e navegação principal; aceita `heroContent` opcional para trocar o cabeçalho textual padrão por um Hero específico. Os metadados pertencem ao hook global `src/hooks/useRouteSeo.js`, usado por `src/App.jsx`.
- `src/layouts/Footer.jsx`: única implementação do footer, reutilizada pela Home e pelas rotas internas através de `DeferredLayoutSection`; o carregamento só ocorre quando a seção se aproxima da viewport.
- `src/layouts/`: layouts compartilhados (`InteriorPageLayout.jsx` e `Footer.jsx`). As composições e seções exclusivas foram organizadas nas pastas específicas de `src/pages/`.
- `src/pages/home/layouts/HeroSectionTransition.jsx`: controla a transição Hero/Stack e o comportamento do menu desktop associado à rolagem; informa a prontidão da Home após o layout correto, o retrato principal e, no desktop Full, o Stack necessário para medir o pin.
- `src/components/RouteTransitionPreloader.jsx`: preloader de navegação entre Início, Projetos, Sobre e Contato. Mostra o título com revelação tipográfica curta, a mensagem contextual `page.status` e uma linha bronze/champagne com segmento animado; quando a rota sinaliza prontidão, a linha se completa. A transição só começa após o sinal de prontidão e o tempo mínimo de 600 ms (80 ms em movimento reduzido); bloqueia temporariamente a rolagem e preserva a saída em fade de 300 ms sincronizada com a entrada do conteúdo da rota. O indicador é decorativo para tecnologias assistivas, enquanto o contêiner `role="status"` anuncia a página de destino. A preferência `prefers-reduced-motion` deixa título/mensagem visíveis sem as animações decorativas.
- **Preloader principal (`src/components/Preloader.jsx`, carregamento inicial/reload — atualizado em 27/10/2026):** independente do `RouteTransitionPreloader`. Uma janela recorta o lado esquerdo de `public/logo-completa-bra.svg` para mostrar apenas o símbolo no centro da tela; ele surge suavemente e desloca-se para a posição inicial da wordmark. Em seguida, a logo completa é revelada da esquerda para a direita. Depois, a área de recorte encolhe da direita para a esquerda, mantendo a escala da imagem e trazendo o símbolo de volta ao centro. Só após esse recolhimento o nome `KLEBER GONÇALVES` entra com `translateY(12px)` para `translateY(0)`; profissão e bloco de progresso aparecem em sequência. A barra bronze/champagne e a mensagem dinâmica permanecem; a lista de etapas continua fora da apresentação visual. A sequência visual tem mínimo de 3000 ms a partir do carregamento da wordmark, antes da saída em cortina de 760 ms. Em redes lentas, a animação começa somente após o asset estar pronto. Com `prefers-reduced-motion`, a marca completa fica visível de imediato e as animações decorativas/esperas adicionais são ignoradas. O carregamento continua aguardando a wordmark, retrato essencial, fontes e dois frames de layout.
- `src/components/DeferredLayoutSection.jsx`: carregamento diferido das seções usando `IntersectionObserver` e `React.lazy()`. A configuração `footer` aponta para `src/layouts/Footer.jsx`, mantendo o rodapé compartilhado fora do bundle inicial.
- `src/pages/home/components/DeferredProjects.jsx`: carregamento diferido da seção de projetos.
- `src/pages/home/layouts/HeroDesktop.jsx` e `src/pages/home/layouts/HeroMobile.jsx`: composições do Hero por contexto de viewport.
- `src/components/MenuDesktop.jsx`: painel flutuante desktop, separado do cabeçalho horizontal da página; sua visibilidade é coordenada pelo `App.jsx` com base no estado da Home ou da navegação da rota interna.
- `src/components/MenuMobile.jsx`: painel de navegação móvel, incluindo controles móveis de som e navegação após a animação de fechamento.
- `src/components/buttonReset.jsx`: botão global de retorno ao topo, visível após 400 px de rolagem tanto no mobile quanto no desktop; usa `scrollToTarget(0)` para respeitar o Lenis quando ativo, sincroniza a visibilidade inicial após restauração de scroll e mantém feedback sonoro/visual durante a rolagem.
- `src/components/PortfolioDesktopHeader.jsx`: composição desktop reutilizável do logo, Experience, Som e navbar. `placement="hero"` preserva o posicionamento do Hero; `placement="interior"` adapta a composição ao cabeçalho das rotas internas. Encaminha refs usados pelo GSAP.
- `src/components/PortfolioNavigation.jsx`: lista horizontal de links magnéticos que recebe itens, destino ativo e handler de navegação.
- `src/pages/sobre/layouts/SobreHero.jsx`: Hero editorial específico da página Sobre, com retrato, apresentação profissional e links para as seções de competências e formação. O retrato `/euNvEnvt.png` usa `OptimizedImage` e sinaliza prontidão quando carrega ou falha, evitando prender a transição indefinidamente.
- `src/hooks/usePortfolioNavigation.js`: handler comum para navegação entre rotas e âncoras da Home, incluindo retorno à Home antes de rolar de uma página interna.
- `src/data/navigation.js`: fonte única dos destinos e rótulos Início, Stack, Projetos, Sobre e Contato.
- `src/data/seoRoutes.json`: fonte única dos títulos, descrições e alternativas da imagem social para as sete rotas públicas; o bloco `notFound` mantém título, descrição e `noindex,nofollow` para a página 404.
- `src/hooks/useRouteSeo.js`: atualiza title, meta description, robots, canonical, Open Graph, Twitter Cards e JSON-LD `WebPage` durante navegação SPA.
- `scripts/generate-seo-routes.mjs`: parte do build de produção; escreve HTML com metadados específicos em `dist/index.html` e `dist/{projetos,sobre,curriculo,contato}/index.html`, gera `dist/404.html` com metadados `noindex,nofollow` e atualiza `dist/sitemap.xml`.
- `scripts/audit-accessibility-seo.mjs`: confere os metadados estáticos por rota e executa as checagens semânticas/Axe em desktop e mobile.
- `src/data/projetos.js`: fonte canônica compartilhada dos 42 projetos, com categoria, natureza, status, tipo, tecnologias, links, ano de criação do repositório e referência opcional a estudo de caso. Exporta `projetosCatalogo`, `CATEGORIAS_PROJETOS` e `projetosPorId`. `src/pages/projetos/data/projetosCatalogo.js` permanece como reexport de compatibilidade. `anoCriacaoRepositorio` vem do `created_at` do GitHub e é exibido como `Repositório · AAAA`; indica a criação do repositório, não o início do desenvolvimento, o primeiro commit nem a publicação. `ProjetoCatalogo.jsx` preserva filtros e paginação de dez itens por página.
- `src/components/OptimizedImage.jsx`: componente de imagem responsiva com metadados, `srcSet`, dimensões reservadas e placeholder opcional. `scripts/optimize-project-images.mjs` também gera variantes WebP do retrato de Sobre (`public/euNvEnvt.png`) em `public/_optimized/hero/`, registradas em `src/generated/imageMetadata.json`; o workflow de otimização inclui a branch `feat/separacao-paginas`.
- **Auditoria de imagens em 24/10/2026:** o retrato raster de `SobreHero.jsx` era a única imagem de conteúdo encontrada fora de `OptimizedImage` e foi convertido. O workflow [Optimize project images — run 40142679387, tentativa 2](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/40142679387) concluiu com sucesso e criou as variantes `euNvEnvt-320.webp`, `-640.webp`, `-960.webp` e `-original.webp`, incluindo `srcSet` no metadata gerado. Os `<img>` restantes são logos/ilustrações SVG decorativas, os elementos internos do próprio `OptimizedImage` ou o ramo genérico de `LogoLoop` para itens `src` (os dados atuais do stack usam nós SVG/React, não imagens raster). Não converter automaticamente esses casos: eles não se beneficiam da pipeline WebP e algumas conversões alterariam o layout.
- `src/pages/home/layouts/ProjetoDesktop.jsx` e `src/pages/home/layouts/ProjetoCarouselMobile.jsx`: apresentações distintas de projetos da Home (desktop e mobile). `ProjetosTeste2.jsx` referencia os IDs do catálogo compartilhado para obter metadados, mas mantém a seleção e os imports de imagem da Home. A página `/projetos` utiliza `ProjetoCatalogo.jsx` e a fonte compartilhada via reexport. No `ProjetoDesktop`, preservar a sensação original do preview: o painel segue o cursor com GSAP em `duration: 1.45`, a bolinha calcula sua posição relativa com `getBoundingClientRect()` e se move em `0.35` s; após 120 ms sem movimento, ela volta ao centro. A tentativa de trocar por `gsap.quickTo`, encurtar as transições e recalcular pela escala foi revertida pelo usuário porque ele prefere o comportamento visual anterior. O possível desalinhamento ocasional permanece como problema a investigar; futuras correções devem preservar o ritmo e a sensação da animação, salvo pedido explícito para alterá-los.
- `src/pages/home/components/Socials.jsx`: painel de redes sociais.
- `src/components/SoundControls.jsx`, `SoundToggle.jsx` e `SoundVolumeSliderMobile.jsx`: controles de áudio.
- `src/hooks/useResponsive.js`: centraliza a lógica de viewport, dispositivos touch, tablet e paisagem compacta.
- `src/utils/experienceMode.js`: leitura e persistência do modo Full/Reduced.
- `src/pages/contato/utils/contactSchema.js`: schema Zod do formulário de contato. `validateContactField()` valida campos individuais no `onBlur`, e `validateContactForm()` valida o conjunto completo antes do envio, compartilhando as mesmas regras e normalizando valores com `trim()`.
- `src/pages/contato/utils/contactSubmission.js`: validação do formato do endpoint Basin e envio HTTP isolado, com tratamento de respostas rejeitadas e erros de rede.
- `src/utils/test/`: testes de utilitários compartilhados. Os testes específicos do formulário e do componente Contato ficam em `src/pages/contato/__tests__/`. A integração usa Vitest/jsdom e `fetch` simulado; esses testes não substituem um envio real ao Basin.
- `src/utils/uiSfx.js` e `src/utils/uiSfxEvents.js`: integração central dos efeitos sonoros e eventos.
- `src/utils/lenisControl.js`: controles auxiliares de rolagem.
- `src/data/`: dados de trajetória e tecnologias/stack.
- `src/generated/imageMetadata.json`: catálogo gerado de imagens otimizadas.
- `src/docs/`: documentação técnica especializada.
- `scripts/`: automação para análises e testes de navegador.
- `.github/workflows/`: definições de GitHub Actions.
- `public/_optimized/`: variantes otimizadas de imagens.
- `src/pages/home/assets/projetos/`: imagens originais dos projetos.

A árvore e o conjunto exatos de arquivos podem evoluir; confira o snapshot automatizado e o código da branch atual.

## 6. Identidade visual e design system

A paleta e os tokens observados em `src/App.css` incluem:

| Token/uso | Valor |
|---|---|
| Obsidian / fundo principal | `#0D0D0D` |
| Carbon | `#151515` |
| Graphite | `#242424` |
| Ivory / texto principal | `#F2F0EC` |
| Steel / texto secundário | `#8B8B8B` |
| Bronze / ênfase | `#A87852` |
| Warm bronze / hover | `#C49A78` |
| Champagne / detalhes | `#D8C2AA` |

Tipografias carregadas em `index.html`: **DM Mono**, **Space Grotesk** e **Bebas Neue**.

Escala dimensional compartilhada dos controles: `control-size-compact` = 32 px de altura para o cabeçalho desktop; `control-size-standard` = 36 px para links de ação e filtros; `control-size-touch` = altura mínima de 44 px para alvos touch; `control-size-icon` = 44 × 44 px para controles icon-only. Padronizar alturas e padding entre controles equivalentes, sem forçar larguras iguais quando o texto difere.

Princípios de implementação:
- Manter a identidade escura, tipografia e acentos bronze/champagne coerentes.
- Não substituir o design por uma aparência genérica de SaaS, dashboard, neon ou glassmorphism sem uma decisão explícita.
- Validar qualquer mudança responsiva em celulares, tablets, desktop e orientação paisagem.
- Considerar movimento, legibilidade, foco e preferências de movimento reduzido junto com a estética.
- Preferir componentes reutilizáveis quando isso reduz duplicação real; não abstrair apenas por abstrair.

## 7. Responsividade e experiência

`src/hooks/useResponsive.js` avalia largura/altura, orientação paisagem compacta, `(hover: none) and (pointer: coarse)` e breakpoints de layout. Tablets touch mantêm a experiência mobile mesmo em telas maiores. As variantes de desktop/mobile podem usar módulos de projeto e stack diferentes.

Não assuma que largura abaixo de um valor é o único critério de mobile: orientação, touch e altura também influenciam o layout. Teste redimensionamento e mudança de orientação e observe se listeners/observers são removidos corretamente.

## 8. Modo Full/Reduced

O modo é gerenciado em `src/utils/experienceMode.js` e usado pela aplicação/componentes para controlar a intensidade dos efeitos.

- **Full:** preserva a experiência visual/interativa mais completa.
- **Reduced:** diminui principalmente efeitos contínuos ou interativos custosos; não significa obrigatoriamente eliminar toda animação.
- A preferência é armazenada em `localStorage` sob a chave `experienceMode`.
- Se não houver preferência persistida, `prefers-reduced-motion: reduce` pode levar ao modo Reduced.
- A lógica deve continuar resiliente quando `localStorage` não estiver disponível.
- Preservar suporte a teclado e comportamento equivalente nos dois modos.

Os testes de scroll e Lighthouse comparam os modos. Uma melhora em Reduced não prova, por si só, que todos os elementos estão acessíveis ou que todas as interações ficaram mais rápidas.

## 9. UI SFX — efeitos sonoros

A implementação é centralizada em `src/utils/uiSfx.js` e `src/utils/uiSfxEvents.js`, utilizando a dependência `uisfx`.

- O padrão de preferência de som é ativado quando ainda não há valor salvo.
- A preferência e o volume são persistidos no armazenamento local quando possível.
- A interface expõe uma escala de volume de **0 a 800**; esse valor é um parâmetro de controle/ganho, não uma promessa de percepção sonora oito vezes maior.
- O navegador pode exigir interação do visitante para desbloquear áudio. Não presumir que o som pode tocar automaticamente antes da interação.
- Existem scripts de navegador para persistência após refresh, slider mobile, painel Socials e interações do carrossel. Eles validam fluxos integrados e complementam — mas não substituem — os testes unitários do motor de áudio.
- Evitar duplicar o player ou criar lógica de áudio independente em cada componente.
- Controles devem ter nomes acessíveis coerentes com o texto visível, `aria-pressed` apropriado e estados compreensíveis.

Documento detalhado: `src/docs/sistema-de-efeitos-sonoros.md`.

## 10. Imagens e desempenho

O script `scripts/optimize-project-images.mjs` usa Sharp para produzir variantes WebP de larguras diferentes, armazenadas sob `public/_optimized/`, e atualiza `src/generated/imageMetadata.json`. `OptimizedImage.jsx` usa o catálogo para resolver variantes, definir `srcSet`/`sizes` e reservar espaço de layout.

Cuidados:
- Para o retrato/imagem LCP do Hero, priorizar a descoberta e o carregamento, mas evitar preload indiscriminado de imagens fora da primeira tela.
- Conferir o tamanho real transferido e o caminho de renderização; formato WebP sozinho não garante LCP baixo.
- Manter dimensões/ratio para reduzir deslocamentos de layout.
- Usar lazy loading para conteúdo abaixo da dobra e prioridade alta apenas nos recursos realmente essenciais.
- Confirmar se imagens originais são necessárias no bundle ou se podem permanecer acessíveis apenas por URLs em `public/`.
- Ao alterar carregamento ou animação do Hero, testar o início da rolagem, deep link/âncora e a linha da trajetória.

## 11. Acessibilidade e SEO já presentes

Implementações observadas:
- Documento com `lang="pt-BR"`, título e descrição.
- Metadados Open Graph/Twitter e URL canônica no `index.html`.
- Dados estruturados JSON-LD com `Person` e `WebSite`.
- Arquivos `public/robots.txt` e `public/sitemap.xml`.
- Link para pular diretamente ao conteúdo principal e elemento `<main>`.
- Componentes de imagem aceitam texto alternativo; imagens informativas devem ter `alt` descritivo, decorativas podem usar `alt=""`.
- Classes e lógica de movimento reduzido.
- Workflows com Lighthouse mobile/desktop e auditoria Axe com Playwright.

Esses recursos são uma base de implementação, não uma declaração de conformidade integral com WCAG, nem uma garantia de indexação/ranking.

### SEO por rota e auditoria automatizada

- **Fonte única de metadados:** `src/data/seoRoutes.json` mantém título, descrição, texto alternativo da imagem social e URLs-base para as sete rotas públicas: `/`, `/projetos`, `/projetos/hauy-conecta`, `/projetos/agiperto`, `/sobre`, `/contato` e `/curriculo`. O objeto `notFound` define metadados de erro separados.
- **SEO durante navegação SPA:** `src/hooks/useRouteSeo.js` atualiza título do documento, description, robots, canonical, Open Graph, Twitter Cards e JSON-LD `WebPage`; `src/App.jsx` aciona o hook a partir de `location.pathname`, sem depender de efeitos separados em cada página.
- **Metadados estáticos por URL:** `scripts/generate-seo-routes.mjs` é executado ao fim de `npm run build`. Ele gera `dist/projetos/index.html`, `dist/sobre/index.html`, `dist/curriculo/index.html` e `dist/contato/index.html` com título, descrição, canonical, Open Graph/Twitter e JSON-LD específicos. Também gera `dist/404.html` com metadados próprios e diretiva `noindex,nofollow`. A imagem de preload do Hero é retirada das páginas internas para evitar download desnecessário.
- **Sitemap:** a fonte versionada `public/sitemap.xml` e o arquivo `dist/sitemap.xml` gerado no build listam as sete rotas públicas. A página 404 não deve ser incluída.
- **Escopo e limite atual:** o script gera HTML estático com metadados por rota, mas não pré-renderiza o DOM completo do React. O conteúdo da página continua dependendo da hidratação JavaScript; o auditor deve manter esse ponto como aviso até uma implementação SSG/SSR de conteúdo ser validada.
- **Auditoria por rota:** `scripts/audit-accessibility-seo.mjs` valida metadados, canonical, JSON-LD e sitemap nas sete rotas públicas e executa checagens semânticas/Axe em desktop e mobile. O workflow UI/UX também percorre as sete rotas e inclui o fluxo da página 404. Os botões de paginação anterior, números e próxima página têm `title` descritivo além do nome acessível.
- **Resultado registrado em 24/10/2026:** [Acessibilidade e SEO — Actions run 40140155543](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/40140155543) terminou com sucesso. A auditoria estática contou 81 verificações aprovadas, 1 aviso e 0 erros; Axe encontrou 0 grupos de violações nas páginas e estados examinados. As checagens semânticas passaram para `/`, `/projetos`, `/sobre` e `/contato` em desktop 1440×900 e mobile 390×844: um `<main>`, um `<h1>` visível, botões/links com nome acessível, navegação rotulada, sem botão somente com ícone sem `title` e sem `div[role=button]`.
- **Correções motivadas pelo Axe:** em `src/pages/projetos/layouts/ProjetoCatalogo.jsx`, os números dos filtros e rótulos de categoria receberam contraste de texto mais alto; `src/components/buttonReset.jsx` passou a colocar o atalho flutuante de retorno ao topo dentro de um `<nav aria-label>` nomeado. A auditoria anterior apontou esses problemas como violações e a execução posterior não registrou violações Axe.
- **Avisos não bloqueantes que permanecem:** o relatório ainda aponta que o corpo da página não está pré-renderizado (somente os metadados são estáticos por rota), e a checagem interativa não encontrou um gatilho visível de “Abrir menu” no viewport desktop testado. O segundo é um aviso de interação do script, não uma violação Axe; deve ser revisitado em testes manuais do menu desktop.

### Navegação entre páginas e cabeçalhos

- **Implementado na arquitetura atual:** o cabeçalho desktop compartilhado reúne logo, Experience, controles de som e navbar magnética nas páginas internas e no Hero da Home. A navegação horizontal é distinta do painel desktop flutuante acionado durante a rolagem.
- A lista de links fica em `src/data/navigation.js`; o link ativo usa a seção atual na Home e a rota atual nas páginas internas.
- Nos links Início/Stack clicados em páginas internas, a aplicação volta à Home e aguarda a disponibilidade do conteúdo antes de executar a rolagem para a âncora.
- No mobile, a navegação interna continua usando cabeçalho compacto e `MenuMobile`; os controles de som móveis permanecem no painel mobile.
- O Hero do Sobre tem um único `h1` próprio e ações para as seções já existentes (`#competencias` e `#formacao`); essas ações usam a API central de rolagem em vez de criar novos destinos ou duplicar conteúdo.

### Visibilidade do MenuDesktop e sincronização das páginas internas

- **Comportamento anterior (observado):** em um reload direto de uma rota interna com a página restaurando uma posição de scroll no meio do conteúdo, o `MenuDesktop` podia não aparecer. O efeito em `App.jsx` consultava `document.querySelector("[data-route-navigation]")` antes da montagem do componente carregado por `React.lazy()`; quando o elemento ainda não existia, o efeito encerrava e não registrava o observador. Como a rota não mudava depois que o componente lazy montava, o efeito não era executado novamente.
- **Correção implementada:** `InteriorPageLayout` encaminha seu cabeçalho real por `ref={onRouteNavigationElementChange}`. As páginas `Projetos`, `Sobre` e `Contato` encaminham essa callback recebida do `App.jsx`. O estado `routeNavigationElement` faz o efeito do `App.jsx` executar novamente quando o cabeçalho real é registrado; somente então o `IntersectionObserver` é criado e observado. A Home conserva sua lógica própria via callback de `HeroSectionTransition`.
- **Identificação do botão:** `MenuDesktop.jsx` marca o botão flutuante com `data-menu-desktop-trigger`. O atributo permite ao Playwright selecionar o controle desktop sem confundi-lo com o botão do `MenuMobile` que pode existir oculto no DOM.
- **Regressão automatizada:** `scripts/test-menu-desktop-reduced.mjs`, executado por `.github/workflows/menu-desktop-reduced.yml`, verifica a troca Full → Reduced, reload da Home com scroll restaurado e reload direto com scroll restaurado em `/projetos`, `/sobre` e `/contato`. O teste confirma dimensões e visibilidade do gatilho desktop após cada cenário. No código do workflow, a execução aprovada correspondente é [Menu Desktop Reduced Visibility — run 42406728373](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/42406728373), no commit de código `faace481bb61554f3ebd89d2a789f26359fde6f3`.
- **Validações relacionadas:** [Unit Tests — run 42406728366](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/42406728366) passou em testes unitários, ESLint e build; [AI Context — Synchronize — run 42406728393](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/42406728393) concluiu a sincronização. Essas evidências pertencem ao commit de código indicado e não equivalem a inspeção visual manual ou validação em dispositivo físico.
- **Pendências ainda abertas:** durante o Playwright, o cenário de `/projetos` registrou no console um erro de `ScrollTrigger.refresh()` (`TypeError: Cannot read properties of undefined (reading 'restart')`). O menu permaneceu visível e a regressão passou; a causa do erro de ScrollTrigger não foi investigada nem corrigida nesta tarefa.

Ainda é necessário:
- Verificar manualmente navegação por teclado, leitores de tela, foco após mudança de rota e botão voltar/avançar.
- Confirmar na Vercel que as rotas estáticas geradas são servidas diretamente e que canonical não conflita com redirecionamentos de barra final.
- Avaliar SSG/SSR do conteúdo React se a pré-renderização integral se mostrar necessária; metadados estáticos por rota não significam que o conteúdo do corpo foi pré-renderizado.


## 12. GitHub Actions, scripts e ambiente de desenvolvimento

O repositório possui workflows de auditoria e scripts especializados. A relação atual é gerada automaticamente ao fim deste documento, para evitar uma lista duplicada e desatualizada.

Checks locais previstos pelo `package.json`:
```bash
npm ci
npm test
npm run lint
npm run build
npm run preview
```

Para testes com Playwright, alguns workflows instalam ferramentas de forma temporária e instalam Chromium. Consulte cada workflow antes de executar seu script isoladamente.

Notas importantes:
- `package.json` oferece `npm test` (execução única), `npm run test:watch` (modo observação) e `npm run test:coverage` (cobertura via V8), além de `dev`, `build`, `lint` e `preview`.
- `.github/workflows/unit-tests.yml` executa `npm ci`, `npm test`, `npm run lint` e `npm run build` em todo `push` para branches que contenham o workflow e a infraestrutura de testes; `pull_request` é filtrado para destinos `main` e `dev`. Também oferece execução manual via `workflow_dispatch`. A configuração foi propagada para `main` e `dev`; branches antigas sem esses arquivos precisam sincronizar a infraestrutura antes de executar testes em pushes próprios.
- A suíte unitária usa Vitest/jsdom. No commit `3612246` (29/10/2026), ela tem **64 testes em seis arquivos**: `experienceMode.test.js` (9), `lenisControl.test.js` (15), `uiSfxEvents.test.js` (11), `contactSchema.test.js` (15), `Contato.test.jsx` (7) e `contactSubmission.test.js` (7). O workflow [Unit Tests — run 40923705338](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/40923705338) concluiu com sucesso os 64 testes, ESLint (0 erros e 5 avisos) e build de produção. O run [40395868817](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/40395868817) e o run [40140491941](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/40140491941) são referências históricas de commits anteriores; revalidar sempre mudanças posteriores.
- Os workflows atuais usam Node.js 24.
- `vite.config.js` declara porta **3000** e `strictPort: true`; a documentação anterior no README menciona a porta padrão 5173. Verificar/corrigir essa inconsistência antes de depender de uma das portas.
- O fato de um workflow estar verde significa que aquele job passou seus próprios checks. Não substitui testes físicos em aparelho, avaliação manual de acessibilidade ou análise de todos os fluxos.
- As medições do Lighthouse variam por ambiente e execução. Compare runs sob condições semelhantes e examine os artefatos, não só o badge de sucesso.
- Confirme que a URL preview avaliada corresponde ao commit/branch esperados.

## 13. Evidências e achados de auditoria registrados

Na auditoria do repositório e das execuções disponíveis em **21/10/2026**, foram observados estes resultados. São registros datados, não garantias sobre execuções futuras:

- A comparação Lighthouse Full/Reduced teve medianas mobile de **88/100** nos dois modos, com LCP de aproximadamente **3,65 s** em ambos. TBT foi 7 ms no Full e 3 ms no Reduced; CLS foi 0,020 no Full e 0,034 no Reduced.
- O teste automatizado de code splitting passou em viewport mobile de 390 px e desktop de 1365 px, confirmando carregamento diferido de seções e módulos de projetos distintos por viewport.
- O teste desktop de rolagem mostrou menor proporção de intervalos de frame acima de 20 ms no Reduced (mediana de 1,3% contra 4,1% no Full) e menos intervalos acima de 33,3 ms (2 contra 10). A volta ao Hero pelo menu teve medianas aproximadas de 1,45 s no Reduced e 1,33 s no Full.
- O workflow dedicado de acessibilidade/SEO concluiu com sucesso. O script informou ausência de erros SEO estáticos bloqueadores e de violações Axe bloqueadoras, mas registrou avisos: raiz HTML inicial sem conteúdo renderizado e ausência de botão visível chamado “Abrir menu” em um dos viewports auditados.
- Nas duas execuções mobile desse workflow, Lighthouse apresentou performance de 80 e 82, acessibilidade 100 e SEO 100; nas duas execuções desktop, performance foi 48 e 54, acessibilidade 100 e SEO 100. O LCP desktop ficou próximo de 8,0 s nas medições desse workflow.
- O relatório de bundle identificou imports dinâmicos de GSAP/ScrollTrigger ineficazes para divisão de chunks, porque os módulos também são importados estaticamente em vários componentes. A cobertura de runtime indicou código não executado nos percursos automatizados; isso exige investigação antes de remover código.
- Esses dados apontam a necessidade de investigar a descoberta/renderização da imagem LCP no Hero desktop, os imports de animação e os nomes acessíveis dos controles. Evite assumir a causa sem repetir a medição e inspecionar os relatórios completos.

Links dos runs usados naquela auditoria:
- Lighthouse Performance: https://github.com/kleber-goncalves/portfolio-kg/actions/runs/39655100175
- Comparação Full/Reduced: https://github.com/kleber-goncalves/portfolio-kg/actions/runs/39655100207
- Code splitting: https://github.com/kleber-goncalves/portfolio-kg/actions/runs/39655100173
- Bundle analysis: https://github.com/kleber-goncalves/portfolio-kg/actions/runs/39655100091
- Runtime coverage: https://github.com/kleber-goncalves/portfolio-kg/actions/runs/39655100133
- Acessibilidade/SEO: https://github.com/kleber-goncalves/portfolio-kg/actions/runs/39655100252
- Desktop scroll: https://github.com/kleber-goncalves/portfolio-kg/actions/runs/39655100079

## 14. Estado recente, problemas e oportunidades (09/12/2026)

Os resultados foram obtidos na branch `feat/auditoria-multirota`. A validação responsiva do header foi executada no commit `54c3362d2ace0cdc8386037bab9642fd2efabf48`; os relatórios de performance e acessibilidade foram gerados no commit de implementação `b79c68ad9f72ced0e21ac4efe12a5520f9150d45`. O snapshot documental usado naquele ponto estava no commit `c23016e516ab12cd8183c31781313861f7b8e7f3`. Os commits posteriores desta atualização alteram apenas documentação. Resultados antigos permanecem como histórico; para o estado atual, priorize os workflows indicados nesta seção e o documento `docs/PLANO-MELHORIAS-FUTURAS.md`.

### Implementações recentes confirmadas

- **Header da página Contato:** implementado em `src/pages/contato/layouts/ContatoHero.jsx`; reutiliza `OptimizedImage` com variantes WebP do retrato de Sobre, dimensões `clamp(4.5em, 6.5vw, 8em)`, recorte circular e alt descritivo. Desktop: título à esquerda e retrato à direita. Mobile: retrato à esquerda e título à direita. O cenário `contact-hero-responsive-layout` passou no desktop 1365×900 e mobile 390×844 no run UI/UX `48377658598`.
- **Contraste do formulário:** corrigido no commit `0085d5b44579c10bf91f23a92732d407ec558e60`, removendo a opacidade dos quatro marcadores. A auditoria Axe mais recente (run `48377583987`) não encontrou violações. O achado de 3,33:1 citado em registros históricos foi resolvido; não o tratar como pendência atual.
- **SEO por rota:** metadados, canonical, Open Graph/Twitter, JSON-LD e sitemap permanecem aprovados. O aviso atual de SEO é que o conteúdo do corpo React depende de JavaScript e não está integralmente pré-renderizado no HTML inicial.

### Evidências de validação mais recentes

| Verificação | Run / commit | Resultado |
|---|---|---|
| Unit Tests, ESLint e build | [48377658511](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48377658511), commit `54c3362` | **Sucesso** |
| Acessibilidade e SEO | [48377583987](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48377583987), commit `b79c68a` | **Sucesso**; Axe sem violações |
| UI/UX e geometria | [48377658598](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48377658598), commit `54c3362` | **Falha** no reenvio do formulário; header responsivo passou |
| Lighthouse multirrota | [48377584810](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48377584810), commit `b79c68a` | **Falha** nos gates desktop de Home e Sobre |
| Cobertura de JavaScript | [48377583896](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48377583896), commit `b79c68a` | **Sucesso**; cobertura disponível para análise, não para remoção automática de código |

Preview READY associado ao HEAD documental: [https://portfolio-cqskxnnuy-kleber-goncalves-s-projects.vercel.app/](https://portfolio-cqskxnnuy-kleber-goncalves-s-projects.vercel.app/). Ele é um Preview da branch, não produção.

### Performance — matriz mais recente

Três execuções por rota e viewport; valores abaixo são medianas observadas nos artefatos. Gate desktop: 60/100.

| Rota | Mobile Performance / LCP | Desktop Performance / LCP |
|---|---:|---:|
| `/` | 84 / 4,064 s | 59 / 7,799 s |
| `/projetos` | 75 / 4,765 s | 60 / 4,754 s |
| `/sobre` | 70 / 7,370 s | 59 / 7,443 s |
| `/contato` | 88 / 3,383 s | 62 / 3,980 s |

- **Home desktop:** LCP é o retrato principal `/_optimized/hero/euNv-original.webp`; Lighthouse marcou a requisição como não descobrível no HTML inicial. O HTML ainda faz preload de `kleber-goncalves-320.webp`, diferente da imagem identificada como LCP. Em uma execução representativa: 6% TTFB, 35% atraso de início da requisição, 1% transferência e 57% atraso de renderização. Investigar correspondência de preload/srcSet e, separadamente, renderização.
- **Sobre desktop e mobile:** LCP é o retrato `euNvEnvt-640.webp`; a auditoria ainda marcou a requisição como não descobrível no documento inicial, apesar do preload responsivo já presente no HTML gerado. Em uma execução desktop representativa, aproximadamente 6% TTFB, 27% atraso de requisição, menos de 1% transferência e 67% atraso de renderização. Verificar a correspondência real entre preload, `srcSet`, `sizes` e `currentSrc`.
- **Projetos:** LCP é o parágrafo de descrição do cabeçalho, com cerca de 90% de atraso de renderização em uma execução desktop. Investigar montagem lazy, prontidão, transição e entrada sem remover animações sem evidência.
- **Contato:** mediana 62 desktop e 88 mobile. O diagnóstico de descoberta do recurso LCP foi aprovado nas amostras.

### UI/UX e acessibilidade

- A auditoria UI/UX percorreu 12 combinações de carregamento direto (quatro rotas × desktop 1365×900, mobile 390×844 e mobile compacto 360×800), oito navegações SPA e 28 checagens funcionais. Nos 12 cenários diretos houve um `main` e um H1 visíveis, nenhuma imagem sem `alt` e nenhuma largura de documento maior que o viewport.
- **Investigação de retry do Contato (26/12/2026):** a reanálise do log de [Route UI/UX Audit — run 51988680910](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/51988680910) mostrou que o timeout ocorria na espera pela notificação de sucesso, antes do preenchimento da segunda tentativa. `ContactToast` usa `createPortal` e renderiza em `document.body`, mas a automação procurava os estados `[role="status"]` e `[role="alert"]` dentro do elemento `form`. Portanto, essa falha era do seletor do teste e não comprova que o botão permanecia desabilitado após o reset. No commit `1f0adf8acbb95f5b0cb920e1c7de53f695a8cfe0`, a auditoria passou a localizar as notificações por `[data-contact-toast]` no escopo da página, validar o reset dos quatro campos e executar nova tentativa. `Contato.test.jsx` ganhou um teste que confirma o primeiro sucesso, o reset, a reabilitação, uma segunda requisição e a notificação de erro simulada. Unit Tests [run 51989343587](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/51989343587) passou com 107 testes, 0 erros de lint (6 avisos), build aprovado e zero vulnerabilidades em `npm audit` completo/produção. A validação Playwright [run 51989343630](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/51989343630) ainda está em execução; não declarar a auditoria de navegador aprovada até o resultado final.
- A checagem nova do header do Contato passou em ambos os viewports de interação: retrato à direita do H1 no desktop e à esquerda no mobile, dimensões `clamp()`, círculo e texto alternativo.
- A auditoria Axe mais recente não encontrou violações nos estados examinados. Alguns nós aparecem como `incomplete` (por exemplo, candidatos a contraste/ARIA); isso não equivale a violação confirmada e merece revisão manual.
- A medição geométrica registrou um botão/controle desktop de menu com 0×0 na Home. O cenário não reprovou por isso; conferir se o elemento invisível permanece fora da ordem de foco.
- A validação manual por teclado/leitor de tela e a execução física no Samsung Galaxy A14 4G permanecem pendentes.

### Cobertura JavaScript e manutenção

- A cobertura de runtime registra código não executado em caminhos específicos. Pacotes como GSAP/ScrollTrigger, Motion, DotLottie e Lenis aparecem entre os grupos a investigar. Cobertura incompleta não prova código morto; mapear os imports e estados antes de reduzir dependências.
- O relatório estimou aproximadamente 240,7 KiB gzip de JavaScript carregado na primeira tela de Contato. Confirmar a composição e o potencial de divisão por rota antes de propor mudanças.
- O aviso estático de SEO é a dependência do JavaScript para renderizar o corpo React. Avaliar SSG/pré-renderização com análise de custo-benefício; metadados estáticos já estão implementados.
- **Página 404:** o wildcard de `src/App.jsx` agora renderiza `src/pages/not-found/NotFound.jsx`; o build também gera `dist/404.html` com `noindex,nofollow`. O teste UI/UX inclui a presença da página, metadados e links internos na mesma aba. O status HTTP efetivo precisa continuar sendo conferido no Preview/deploy da Vercel, pois a tela React isoladamente não prova o código HTTP.
- **Dependências e CI:** na auditoria da branch `feat/pagina-curriculo`, `npm audit` e `npm audit --omit=dev` reportaram zero vulnerabilidades no run Unit Tests `51987616144`. O workflow de testes passou a exibir advisories detalhados; a revisão das permissões mínimas dos workflows e a adoção de atualização automatizada continuam como trabalho preventivo separado.

### Promoção à produção e verificações pós-merge — 09/12/2026

PR #39 integrou a branch de auditoria em `dev`; PR #40 integrou `dev` em `main`. O deployment de produção da revisão `bd53540afefe5987ce655413d89ea446ca1245bd` foi confirmado READY na Vercel.

| Verificação | Run | Resultado |
|---|---|---|
| Unit Tests | [48382980288](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980288) | Sucesso. |
| Acessibilidade e SEO | [48382980148](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980148) | Sucesso; 81 verificações aprovadas, 1 aviso e nenhum grupo de violação Axe. |
| Lighthouse multirrota | [48382980257](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980257) | Sucesso; Sobre permaneceu abaixo de 60/100 no desktop. |
| UI/UX multirrota | [48382980170](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980170) | Falha nas checagens de retry após sucesso simulado, desktop e mobile; causa não confirmada. |

Medições Lighthouse: três execuções por rota/viewport; medianas dos artifacts do run `48382980257`.

| Rota | Mobile Performance / LCP | Desktop Performance / LCP |
|---|---:|---:|
| `/` | 81 / 4,326 s | 60 / 7,791 s |
| `/projetos` | 79 / 4,739 s | 61 / 4,739 s |
| `/sobre` | 73 / 7,381 s | 59 / 7,441 s |
| `/contato` | 85 / 3,665 s | 67 / 3,383 s |

A auditoria Axe não encontrou grupos de violações. Permaneceram avisos de revisão: o corpo React ainda depende de JavaScript no HTML inicial e houve um viewport sem botão visível com nome acessível “Abrir menu”. A auditoria automatizada não substitui teste físico, navegação por teclado e leitor de tela.

**Pendências atuais:** investigar retry após sucesso no formulário; continuar otimizando LCP da Home e Sobre (mediana desktop de Sobre 59); acompanhar LCP de Projetos; concluir inspeção manual no Samsung Galaxy A14 4G e revisão de acessibilidade.

## Atividade na branch `feat/pagina-curriculo` — 26/12/2026

- **Escopo:** evolução da página Currículo, estabilização técnica e auditorias. `main` e `dev` não foram alteradas nesta execução.
- **Currículo:** os 15 documentos das quatro pastas e o PDF principal estão versionados; os caminhos dos PDFs e prévias estão configurados no código.
- **404:** existe página dedicada no React e o build gera `dist/404.html`; os links internos da 404 usam `target="_self"` para permanecer na mesma aba. O workflow UI/UX cobre esses destinos.
- **SEO:** a configuração e o sitemap contemplam sete rotas públicas. A página 404 usa metadados próprios e `noindex,nofollow`, ficando fora do sitemap.
- **Dependências:** a auditoria completa e a auditoria de produção retornaram zero vulnerabilidades no run Unit Tests `51987616144`. O CI imprime os detalhes de advisories para facilitar futuras triagens.
- **Validação automatizada:** Unit Tests run `51988680985` passou em 106 testes, lint (0 erros; 6 avisos), build e auditorias npm completa/produção com zero vulnerabilidades. Os resultados finais de UI/UX, Lighthouse e Acessibilidade/SEO devem ser consultados pelos runs vinculados aos commits testados; ainda não foram confirmados como concluídos nesta atualização.
- **Preview Vercel:** deployment `dpl_9aVjnYxNqt2v3v2TXN2JdbXZJsHs` estava READY no commit `f68a6c1f7b5b014c88014a942d6755af62f01432`; use o alias da branch `https://portfolio-kg-git-feat-pagina-16a68a-kleber-goncalves-s-projects.vercel.app` para abrir a versão mais recente. O status HTTP de uma URL inexistente ainda precisa de confirmação direta no deploy.

## 15. Prioridades de continuidade

O backlog detalhado e os critérios de conclusão estão em **[`docs/PLANO-MELHORIAS-FUTURAS.md`](PLANO-MELHORIAS-FUTURAS.md)**.

Ordem técnica recomendada:
1. Diagnosticar a recuperação do formulário de Contato e validar envio, falha e nova tentativa em desktop/mobile.
2. Corrigir a descoberta e o atraso de renderização do LCP da Home desktop; comparar medianas e preservar a animação.
3. Investigar o preload e o LCP de Sobre, incluindo mobile.
4. Investigar o LCP do parágrafo do cabeçalho de Projetos.
5. Mapear e reduzir JavaScript inicial por rota somente quando houver economia medida.
6. Executar validação manual no Samsung Galaxy A14 4G e revisar acessibilidade por teclado/leitor de tela.
7. Revisar periodicamente o conteúdo e a privacidade dos 15 documentos das pastas e do currículo principal, já versionados em `public/documentos/` e configurados em `curriculoData.js`. A página 404 está implementada; validar o status HTTP no Preview da Vercel. Manter no roadmap a pré-renderização SSG/SSR, a revisão manual de acessibilidade/dispositivo físico e a revisão das permissões de CI.

Não repetir correções já concluídas: contraste dos marcadores e header responsivo de Contato.

## 16. Regras para registrar futuras alterações neste contexto

- Descreva o que mudou, por que mudou e quais arquivos/decisões foram afetados.
- Marque o estado como **implementado**, **parcial**, **planejado**, **bloqueado** ou **removido**.
- Para correções de bugs, anote o comportamento anterior, a correção e o teste que comprova o resultado.
- Para performance, inclua URL/branch/commit do workflow, dispositivo/viewport, métrica e comparação relevante.
- Para novas rotas, componentes ou dependências, atualize arquitetura e testes.
- Remova informações obsoletas em vez de acumular afirmações contraditórias.
- A seção automatizada informa a revisão, scripts, dependências, workflows, diretórios e commits recentes. Ela não consegue deduzir todas as decisões de produto; atualizações narrativas importantes continuam fazendo parte da revisão do código.

## Snapshot automatizado

<!-- BEGIN AUTO-GENERATED SECTION -->

## Snapshot automatizado do repositório

> Esta seção é gerada por `scripts/update-ai-context.mjs`. Não edite manualmente o conteúdo entre os marcadores.

- **Commit de código analisado:** `bc5442c72dc53964bfa8d7d9e0911c665366ff76`
- **Data do commit analisado:** 2027-01-01T15:49:40-03:00
- **Mensagem do commit:** Merge branch 'feat/pagina-curriculo' of https://github.com/kleber-goncalves/portfolio-kg into feat/pagina-curriculo
- **Branch de referência desta execução:** feat/pagina-curriculo
- **Versão declarada do projeto:** portfolio-kg@0.0.0
- **Scripts npm declarados:** 7
- **Dependências de runtime:** 16
- **Dependências de desenvolvimento:** 12
- **Workflows encontrados:** 21
- **Scripts de automação encontrados:** 21

### Scripts npm

| Comando | Definição |
|---|---|
| `npm run dev` | `vite --host` |
| `npm run build` | `vite build && node scripts/generate-seo-routes.mjs` |
| `npm run lint` | `eslint .` |
| `npm run preview` | `vite preview` |
| `npm run test` | `vitest run` |
| `npm run test:watch` | `vitest` |
| `npm run test:coverage` | `vitest run --coverage` |

### Dependências instaladas no projeto

| Pacote | Versão declarada |
|---|---|
| `@gsap/react` | `^2.1.2` |
| `@lottiefiles/dotlottie-react` | `^0.19.16` |
| `@tailwindcss/vite` | `^4.3.3` |
| `@thesvg/react` | `^3.3.1` |
| `gsap` | `^3.15.0` |
| `lenis` | `^1.3.26` |
| `lucide-react` | `^1.37.0` |
| `motion` | `^13.3.0` |
| `react` | `^19.2.8` |
| `react-dom` | `^19.2.8` |
| `react-router-dom` | `^7.18.5` |
| `swiper` | `^14.2.0` |
| `tailwindcss` | `^4.3.3` |
| `thesvg` | `^3.3.1` |
| `uisfx` | `^0.4.0` |
| `zod` | `^4.6.7` |

### Dependências de desenvolvimento

| Pacote | Versão declarada |
|---|---|
| `@eslint/js` | `^10.0.1` |
| `@types/react` | `^19.2.17` |
| `@types/react-dom` | `^19.2.3` |
| `@vitejs/plugin-react` | `^6.0.4` |
| `@vitest/coverage-v8` | `^5.0.5` |
| `eslint` | `^10.8.0` |
| `eslint-plugin-react-hooks` | `^7.1.1` |
| `eslint-plugin-react-refresh` | `^0.5.3` |
| `globals` | `^17.7.0` |
| `jsdom` | `^29.1.1` |
| `vite` | `^8.2.6` |
| `vitest` | `^5.0.5` |

### Workflows do GitHub Actions

- `.github/workflows/accessibility-seo.yml` — Accessibility and SEO Audit
- `.github/workflows/ai-context.yml` — AI Context — Synchronize
- `.github/workflows/analyze-js-performance.yml` — Analyze JavaScript Bundle
- `.github/workflows/analyze-js-runtime-coverage.yml` — Analyze Unused JavaScript
- `.github/workflows/deploy-vercel.yml` — Deploy application to Vercel
- `.github/workflows/desktop-scroll-performance.yml` — Desktop Scroll Interaction Performance
- `.github/workflows/lighthouse-experience-modes.yml` — Lighthouse Experience Mode Comparison
- `.github/workflows/lighthouse-performance.yml` — Lighthouse Performance Route Matrix
- `.github/workflows/logo-loop-performance.yml` — LogoLoop Visibility Performance
- `.github/workflows/menu-desktop-reduced.yml` — Menu Desktop Reduced Visibility
- `.github/workflows/menu-mobile-overlay.yml` — Menu Mobile Overlay And Scroll Lock
- `.github/workflows/minha-trajetoria-scroll.yml` — Minha Trajetoria Scroll Progress
- `.github/workflows/mobile-ui-sfx-slider.yml` — Mobile UI Sound Interactions
- `.github/workflows/optimize-project-images.yml` — Optimize project images
- `.github/workflows/projects-lcp-ab.yml` — Projects LCP Entrance A/B
- `.github/workflows/projects-preloader-ab.yml` — Projects Preloader LCP A/B
- `.github/workflows/route-uiux-audit.yml` — Route UI UX Audit
- `.github/workflows/socials-panel-performance.yml` — Socials Panel First Open Performance
- `.github/workflows/test-code-splitting.yml` — Deferred Section and Project Code Splitting
- `.github/workflows/ui-sfx-refresh.yml` — UI Sound Preference and Refresh
- `.github/workflows/unit-tests.yml` — Unit Tests

### Scripts de automação

- `scripts/analyze-js-bundle.mjs`
- `scripts/analyze-js-runtime-coverage.mjs`
- `scripts/audit-accessibility-seo.mjs`
- `scripts/audit-route-uiux.mjs`
- `scripts/check-reduced-mode-scroll.mjs`
- `scripts/generate-seo-routes.mjs`
- `scripts/lhci-set-experience-mode.cjs`
- `scripts/measure-desktop-scroll-performance.mjs`
- `scripts/measure-home-carousel-performance.mjs`
- `scripts/optimize-project-images.mjs`
- `scripts/summarize-lighthouse-modes.mjs`
- `scripts/test-code-splitting.mjs`
- `scripts/test-logo-loop-performance.mjs`
- `scripts/test-menu-desktop-reduced.mjs`
- `scripts/test-menu-mobile-overlay.mjs`
- `scripts/test-minha-trajetoria-scroll.mjs`
- `scripts/test-mobile-socials-ui-sfx.mjs`
- `scripts/test-mobile-ui-sfx-slider.mjs`
- `scripts/test-socials-panel-performance.mjs`
- `scripts/test-ui-sfx-refresh.mjs`
- `scripts/update-ai-context.mjs`

### Diretórios principais de `src/`

- `src/components/`
- `src/data/`
- `src/docs/`
- `src/generated/`
- `src/hooks/`
- `src/layouts/`
- `src/pages/`
- `src/styles/`
- `src/utils/`

### Oito commits recentes até o commit analisado

| Commit | Data | Mensagem |
|---|---|---|
| `bc5442c` | 2027-01-01 | Merge branch 'feat/pagina-curriculo' of https://github.com/kleber-goncalves/portfolio-kg into feat/pagina-curriculo |
| `e6d216d` | 2027-01-01 | fix: remover vídeos desnecessários do projeto Hauy Conecta |
| `cbbcb10` | 2027-01-01 | docs(ai-context): atualizar snapshot automaticamente |
| `6a40ac6` | 2027-01-01 | refactor: ajustar estilos da moldura de vídeo e adicionar novos vídeos de projeto |
| `2d11c29` | 2026-12-31 | docs(ai-context): atualizar snapshot automaticamente |
| `73da0e6` | 2026-12-31 | fix: show notebook frame on mobile |
| `f558e45` | 2026-12-31 | docs(ai-context): atualizar snapshot automaticamente |
| `ff13c2c` | 2026-12-31 | Merge branch 'feat/pagina-curriculo' of https://github.com/kleber-goncalves/portfolio-kg into feat/pagina-curriculo |

<!-- END AUTO-GENERATED SECTION -->


## Continuidade — apresentação visual dos projetos (28/12/2026)

- A frente continua em `feat/pagina-curriculo`; não alterar `main` ou `dev` sem autorização.
- Foram preparados `src/components/ui/image-frame.jsx` e `src/components/ui/image-gallery.jsx`, reutilizando `OptimizedImage` e os tokens visuais existentes. Ambos têm testes de renderização server-side.
- O estudo de caso Hauy Conecta possui uma capa com fallback para `study.coverUrl` e uma galeria com cinco slots: categorias, biblioteca de tutoriais, detalhe de tutorial, Assistente e estado offline.
- As imagens são descobertas automaticamente em `src/pages/projetos/assets/hauy-conecta/` por `src/pages/projetos/data/hauyConectaVisuals.js`. Consultar o README da pasta para nomes-base e extensões aceitas. Basta colocar a captura com o nome esperado; não editar os imports da página.
- `scripts/optimize-project-images.mjs` agora percorre também os assets do Hauy e grava variantes em `public/_optimized/projetos/hauy-conecta/` com metadados em `src/generated/imageMetadata.json`.
- `.github/workflows/optimize-project-images.yml` inclui a branch `feat/pagina-curriculo` e a pasta de assets. O commit de artefatos não usa `[skip ci]`, para disparar o deploy que publica os WebP; Unit Tests ignora pushes do bot.
- As quatro capturas internas e a captura offline ainda estão pendentes. Manter placeholders até que imagens reais sejam adicionadas; não criar mockups para preencher a galeria.
- Próximo passo após esta implementação: conferir Unit Tests, Optimize project images e Deploy Preview; depois o usuário adicionará as capturas reais e será feita revisão visual/responsiva.


## Continuidade — ajuste editorial do estudo Hauy (28/12/2026)

- Após revisar o Preview e a referência FABRIC de Dennis Snellenberg, a página `src/pages/projetos/estudos/HauyConecta.jsx` foi condensada para leitura visual rápida.
- Hero: frase curta, metadados e ações; a capa fica em destaque. Galeria usa legendas curtas.
- Jornada e seis recursos são escaneáveis, sem parágrafos explicativos repetidos.
- IA, detalhes de PWA/offline, acessibilidade, arquitetura/stack e limitações completas usam disclosures nativos acessíveis.
- Equipe, PRs, métricas de validação com data explícita e limitações essenciais permanecem identificados; não afirmar adoção ou impacto medido.
- As capturas internas continuam pendentes e devem ser adicionadas em `src/pages/projetos/assets/hauy-conecta/` com os nomes do README; manter placeholders até lá.
- Próximo passo: conferir Unit Tests, Route UI UX Audit, Accessibility/SEO e Lighthouse para o novo commit, depois revisar a página no Preview em desktop/mobile.


### Terceiro estudo de caso — My Sales

**Estado:** apresentação inicial implementada em feat/pagina-curriculo e Preview READY. No commit 1f96d92021fe0d71d07b8d14447d28c99afa2a1f: 22 arquivos/138 testes aprovados, ESLint com zero erros e seis avisos preexistentes, build aprovado e sitemap com oito URLs. UI/UX, Accessibility/SEO e Lighthouse continuam pendentes.

- **Rota:** /projetos/my-sales.
- **Página:** src/pages/projetos/estudos/MySales.jsx; diagramas de fluxo/arquitetura e exemplos de endpoints, sem interface fictícia.
- **Conteúdo factual:** src/pages/projetos/data/mySalesCase.js.
- **Testes:** src/pages/projetos/data/mySalesCase.test.js.
- **Catálogo:** projeto 03 com estudoDeCaso publicado e rota dedicada; status de desenvolvimento permanece a-confirmar. Dashboard de Vendas segue independente.
- **Repositório:** https://github.com/kleber-goncalves/my_sales; não há demo pública documentada.
- **Escopo:** API REST com módulos de usuários, clientes, produtos e pedidos; Node.js, TypeScript, Express, TypeORM, PostgreSQL e Redis.
- **Limites expostos:** rotas GET de usuários/produtos/clientes sem AuthMiddleware; CORS global sem allowlist; criação de pedido e redução de estoque sem transação explícita; falta de invalidação do cache de produtos no fluxo de pedido; schema de pedido sem validar estrutura interna dos itens; testes limitados.
- **Projeto separado:** Dashboard de Vendas (DNC) continua outro repositório React com dados mockados; não declarar integração com My Sales.
- **Preview:** deployment dpl_Ce331vEuZWwD1KnHg8RK55kTyhZK READY, URL https://portfolio-3d8sor4t2-kleber-goncalves-s-projects.vercel.app; /projetos/my-sales respondeu HTTP 200 e entregou canonical/description/Open Graph próprios.


## Continuidade — quarto estudo de caso GTA VI (28/12/2026)

- A rota \`/projetos/gta-vi\` foi adicionada em \`feat/pagina-curriculo\`; não alterar \`main\` ou \`dev\` sem autorização.
- Página: \`src/pages/projetos/estudos/GtaVI.jsx\`; dados: \`src/pages/projetos/data/gtaViCase.js\`; capa: \`src/pages/projetos/assets/gta-vi/frame-0001.webp\`; metadados visuais: \`src/pages/projetos/data/gtaViVisuals.js\`; teste: \`src/pages/projetos/data/gtaViCase.test.js\`.
- O estudo apresenta o projeto como landing page estática de estudo pessoal, não como produto oficial ou full-stack. HTML/CSS/JavaScript e GSAP/ScrollTrigger via CDN; sem backend.
- A capa usa um frame real da sequência mobile do repositório original; não são criados screenshots internos nem mockups fictícios.
- A rotina mobile pré-carrega 263 frames WebP (aprox. 6,28 MiB) e 12 imagens estáticas (aprox. 2,69 MiB), cerca de 8,97 MiB pelos tamanhos versionados. Reduced motion só evita a timeline depois do preload.
- Pontos de evolução documentados: preload inicial pesado, reduced motion, reconfiguração após resize, alt/foco visível e ausência de testes/workflow no repositório original.
- O registro do projeto 06 em \`src/data/projetos.js\` passa a ter \`estudoDeCaso: "publicado"\` e \`rotaEstudoDeCaso: "/projetos/gta-vi"\`; status, natureza, links e tecnologias permanecem.
- A rota foi adicionada ao App, whitelist, preloader e SEO; sitemap esperado passa a nove URLs.
- O My Sales agora passa \`heroContent={<></>}\` ao \`InteriorPageLayout\`, removendo o H1 padrão duplicado e mantendo o H1 próprio do estudo.
- Necessário executar Unit Tests, lint, build, Preview, UI/UX, Accessibility/SEO/Axe e Lighthouse. Não declarar validação concluída antes dos resultados.
- A demonstração e o repositório originais são fontes externas; nenhuma alteração foi feita no repositório GTA-VI.


### Validação CI — GTA VI e matriz atualizada (28/12/2026)

- Commit de implementação: \`5da562b3f603d9a0d5c6e7ead109d7f30c76683c\`; correção de teste: \`ccc420bddb78af4c98dc838f86011753931ea2af\`.
- Preview Vercel: \`https://portfolio-1ua0dnzro-kleber-goncalves-s-projects.vercel.app/projetos/gta-vi\`; deployment READY; a rota respondeu HTTP 200 com metadados específicos. O HTML retornado pelo fetch é a shell SPA, portanto não equivale a inspeção visual renderizada.
- Unit Tests run \`52393374237\`: 23 arquivos e 143 testes aprovados; ESLint zero erros e seis avisos; build aprovado; sitemap com nove URLs.
- Code splitting run \`52393230761\`: concluído com sucesso no commit de implementação.
- A implementação de GTA VI não modifica o repositório original do estudo nem \`main\`/\`dev\`.
- UI/UX run \`52393374153\`, Accessibility/SEO run \`52393374240\` e Lighthouse run \`52393374188\` precisam ter o estado atualizado consultado; não registrar aprovação enquanto estiverem em execução.
- Antes do estudo GTA VI, auditorias no commit My Sales \`1f96d92021fe0d71d07b8d14447d28c99afa2a1f\` apontaram dois H1 visíveis no My Sales (corrigido com Hero customizado) e o retry de Contato expirando em desktop/mobile. Lighthouse mobile passou; o gate desktop falhou em Home, Hauy, AgiPerto, Sobre e Currículo. Estes itens não devem ser atribuídos automaticamente ao GTA VI.


## Ajuste do diagrama de arquitetura — Hauy Conecta (30/12/2026)

- A disposição anterior em uma única linha foi corrigida na branch `feat/pagina-curriculo`.
- O fluxo principal permanece horizontal: Interface React → Dados e busca → API + Gemini.
- Validação e registro e PWA + Workbox ficam em ramificações abaixo da interface; as setas fixas representam o envio de dúvidas e o acesso a recursos offline.
- Build e publicação fica em uma região visual própria, sem conexão com os serviços de execução, pois representa CI/CD e entrega.
- `src/components/ui/panel-flow.jsx` aceita regiões visuais e inclui seus limites no enquadramento automático. Os cards continuam reposicionáveis, mas as conexões permanecem predefinidas e não editáveis.
- A documentação detalhada da arquitetura, das interações e dos critérios de validação está na seção 23 de `docs/PLANO-CATALOGO-PROJETOS-E-ESTUDOS-DE-CASO.md`.
- Validar Unit Tests, ESLint, build, Preview visual, UI/UX, Accessibility/SEO/Axe e Lighthouse para o commit desta alteração. Manter a branch isolada; sem merge em `main`/`dev` ou deploy de produção sem autorização.
