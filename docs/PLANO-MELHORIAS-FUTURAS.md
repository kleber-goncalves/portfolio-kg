# Plano de melhorias futuras — KLEBER DEV

**Atualizado em:** 28/12/2026  
**Branch de referência da release:** `main` (produção histórica em `bd53540`; confirmar o deploy atual antes de usar como evidência).  
**Branch de trabalho da frente atual:** `feat/pagina-curriculo`.  
**Estado:** backlog técnico e de produto. A frente de revisão do catálogo e estudos de caso está planejada e documentada, mas ainda não foi implementada.

Este documento transforma os achados da auditoria multirrota e as oportunidades de produto em um plano de trabalho. Ele não autoriza mudanças em lote: cada item deve ser investigado, implementado isoladamente e validado antes de avançar.

## 1. Regras para trabalhar neste backlog

1. Confirmar HEAD e branch antes de cada etapa. Para a frente atual de catálogo/estudos de caso, trabalhar em `feat/pagina-curriculo`, mantendo `main` e `dev` intactas. Não abrir PR, fazer merge ou publicar sem autorização explícita. Para trabalhos futuros fora desta frente, confirmar com o usuário a branch adequada; não presumir que o branch padrão é o mesmo desta tarefa.
2. Distinguir evidência de hipótese. Um relatório de laboratório orienta a investigação, mas não comprova sozinho a causa-raiz.
3. Não remover animações, dependências ou recursos apenas porque aparecem como não executados em um percurso de cobertura. Primeiro verificar referências, estados não percorridos e impacto real.
4. Preservar a identidade visual e os comportamentos existentes. Evitar otimizações que apenas transfiram custo ou prejudiquem acessibilidade, fluidez ou UX.
5. Executar testes unitários, lint, build e workflows relevantes em cada mudança. Comparar Lighthouse com o mesmo viewport, configuração e número de execuções.
6. Separar resultados de Chromium/Lighthouse de testes manuais em dispositivos físicos.
7. Atualizar `docs/AI_CONTEXT.md` e `docs/PLANO-AUDITORIA-QUALIDADE-MULTIRROTA.md` quando a evidência ou o estado de uma tarefa mudar.

## 1.1 Frente ativa — Catálogo de Projetos e estudos de caso (28/12/2026)

**Estado:** Fase 0 concluída; fonte compartilhada de dados e integração inicial Home/catálogo implementadas em `feat/pagina-curriculo`. Testes, lint e build ainda precisam ser executados.

- **Plano de continuidade:** [Plano de Catálogo e Estudos de Caso](./PLANO-CATALOGO-PROJETOS-E-ESTUDOS-DE-CASO.md).
- **Diretriz editorial nova:** [Apresentação visual + conteúdo técnico progressivo](./DIRETRIZES-APRESENTACAO-VISUAL-PROJETOS.md). O objetivo é reduzir a carga de leitura inicial sem eliminar profundidade: imagens e resumo primeiro; detalhes técnicos organizados em uma segunda camada.
- **Fonte canônica:** `src/data/projetos.js`, com 42 registros, IDs únicos, numeração 01–42, `projetosPorId` e campos separados de categoria, natureza, status e tipo.
- **Categorias atuais:** Full-stack (4), Front-end (23), Back-end (5), Mobile (1), Dados & Banco de Dados (3), Redes & Infraestrutura (1), Cloud & DevOps (1), Ferramentas & Bibliotecas (4).
- **Home:** os seis destaques derivam metadados da fonte compartilhada; imagens e seleção visual continuam isoladas no módulo lazy. O link GitHub do Dashboard de Vendas foi corrigido pela fonte canônica.
- **Catálogo:** filtros, paginação de dez itens, metadados e fallback textual das tecnologias foram preservados. Natureza e status só aparecem quando confirmados.
- **AgiPerto:** incluído como projeto 19, acadêmico e em estado de protótipo. **Wallaby Tutorial:** identificado corretamente como repositório pessoal de estudos JavaScript com referência ao tutorial oficial.
- **Validação CI:** Unit Tests run `51998482081` passou no commit `c4d4133b2db63e067a91f1bcb4294f8e6e545875`: 16 arquivos/115 testes aprovados, incluindo os 8 testes de catálogo; ESLint com 0 erros e 6 avisos; build de produção aprovado; auditorias completa e de produção com zero vulnerabilidades. O HEAD atual recebeu depois apenas sincronização documental automática.
- **Pontos pendentes:** conferir os relatórios Route UI/UX, Lighthouse e Accessibility/SEO ainda em execução; validar filtros e layouts visualmente; verificar links externos e concluir valores `a-confirmar`. A URL da CAFENA permanece inalterada por decisão do usuário.
- **Estudos de caso:** Hauy Conecta e AgiPerto (prioridade alta); My Sales e GTA VI (intermediária); Techshed em avaliação após revisão técnica.
- **Techshed:** revisão estática da branch `feat/dashboard-admin` (commit `858827ae02e33ba25ca36b817ff3ae81c34b175c`) registrada em [relatório específico](./REVISAO-TECHSHED-FEAT-DASHBOARD-ADMIN.md). O painel e as APIs de produto estão implementados; permanecem pendências de validação de upload, sincronização de roles, README e arquitetura em camadas.
- **Branch:** permanecer em `feat/pagina-curriculo`; não alterar `main` ou `dev`.

## 2. Estado conhecido na auditoria pós-merge de 09/12/2026

O código promovido foi auditado no commit funcional `bc47c462...`, incorporado na release da `main` pelo PR #40. A implantação correspondente ao merge commit `bd53540` foi confirmada READY na Vercel.

### Performance Lighthouse

Três execuções por rota e viewport; medianas dos artifacts do run [Lighthouse Performance Route Matrix 48382980257](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980257). O gate desktop é 60/100.

| Rota | Mobile: Performance / LCP | Desktop: Performance / LCP | Situação desktop |
|---|---:|---:|---|
| Home `/` | 81 / 4,326 s | 60 / 7,791 s | Atinge o gate; LCP ainda alto |
| Projetos `/projetos` | 79 / 4,739 s | 61 / 4,739 s | Acima do gate; LCP continua sendo oportunidade |
| Sobre `/sobre` | 73 / 7,381 s | 59 / 7,441 s | Abaixo do gate |
| Contato `/contato` | 85 / 3,665 s | 67 / 3,383 s | Acima do gate |

Os resultados são medianas de laboratório, não dados de campo nem garantia de experiência física.

### Qualidade funcional, acessibilidade e SEO

- [Unit Tests — run 48382980288](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980288): sucesso.
- [Accessibility and SEO — run 48382980148](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980148): sucesso; 81 checks aprovados, 1 aviso e zero grupos de violações Axe nos estados examinados. O relatório aponta o corpo React dependente de JavaScript no HTML inicial e um viewport sem botão visível chamado “Abrir menu”; investigar manualmente.
- [Route UI/UX Audit — run 48382980170](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980170): falha nas checagens de retry do formulário em desktop/mobile depois de sucesso simulado. Teste do header, validação dos campos e habilitação inicial passou. Causa-raiz não determinada.
- [Analyze JavaScript Bundle — run 48382980217](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980217), [Runtime Coverage — run 48382980185](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980185), [Optimize Images — run 48382980276](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980276) e [Code Splitting — run 48382980364](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980364): sucesso.
- A auditoria Axe não encontrou violações nos estados examinados; isso não substitui revisão manual por teclado, leitor de tela e teste físico.
- A automação não enviou mensagem real ao Basin. A sequência de retry que falhou utiliza respostas simuladas.
- A validação física completa no Samsung Galaxy A14 4G permanece pendente.

### Principais elementos LCP e evidências atuais

- **Home desktop:** LCP mediano 7,791 s. O retrato principal continua sendo o elemento LCP; corrigir a descoberta inicial e investigar o atraso de renderização.
- **Sobre:** LCP mediano 7,441 s, performance desktop 59. Continua prioridade por combinar LCP alto e score abaixo do gate.
- **Projetos:** LCP mediano 4,739 s; o elemento LCP observado anteriormente era o parágrafo de descrição do cabeçalho. Revalidar o elemento no artifact antes de atribuir a causa.
- **Contato:** LCP mediano 3,665 s mobile e 3,383 s desktop; manter como referência.

## 3. Prioridade P0 — confiabilidade e gates de performance

### P0.1 — Recuperação do formulário após uma tentativa

**Estado:** correção do seletor do toast implementada; teste unitário de nova tentativa aprovado; auditoria Playwright mais recente concluída com falha no passo de habilitação da segunda tentativa. A causa final ainda não foi comprovada.

**Evidência:** a reanálise de [Route UI/UX Audit — run 51988680910](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/51988680910) mostrou timeout de 12 segundos ao aguardar a notificação de sucesso, antes de o teste tentar preencher novamente o formulário. `ContactToast` é renderizado por `createPortal` em `document.body`, fora de `form`; a automação procurava a notificação por role dentro do formulário. O timeout não era evidência de que o botão de nova tentativa permanecia desabilitado.

**Correção e evidência atual (26/12/2026):** o script localiza `[data-contact-toast="success"]` e `[data-contact-toast="error"]` no escopo da página, confirma o reset dos quatro campos e tenta percorrer uma segunda submissão. [Unit Tests — run 51989343587](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/51989343587) terminou com sucesso: 107 testes, ESLint com 0 erros e 6 avisos, build concluído e `npm audit` completo/de produção com 0 vulnerabilidades. Porém, [Route UI/UX Audit — run 51989343630](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/51989343630) terminou com falha em desktop e mobile no passo `form-retry-enabled-after-reset`, depois de preencher novamente os campos. A execução não confirmou a segunda requisição/alerta de erro no navegador. O teste unitário usa valores diferentes na segunda tentativa, enquanto o Playwright reaproveita os mesmos valores; isso é uma diferença a investigar, não uma causa comprovada. A falha anterior de escopo do portal foi corrigida, mas a nova execução ainda não validou a recuperação do formulário.

**Arquivos para investigar:**
- `src/pages/contato/Contato.jsx`
- `src/pages/contato/components/MagneticSubmitButton.jsx`
- `src/pages/contato/utils/contactSubmission.js`
- `scripts/audit-route-uiux.mjs`
- testes em `src/pages/contato/__tests__/`

**Plano e estado:**
1. **Concluído:** reproduzido o timeout no log; identificada a divergência entre o local do portal e o escopo do seletor.
2. **Concluído na auditoria:** inclusão de checagem explícita de reset dos quatro campos, estado do botão e contagem de requisições.
3. **Concluído:** separada a falha de seletor do teste de qualquer suposta falha no estado React. Não houve alteração desnecessária em `Contato.jsx`, no contrato do Basin ou nos estados visuais do formulário.
4. **Concluído em teste unitário:** cenário de sucesso seguido por uma nova tentativa, com segundo POST e erro simulado.
5. **Pendente:** reproduzir no navegador a segunda tentativa com valores diferentes e com os mesmos valores da primeira tentativa; comparar React state, validação nativa, valores dos campos, `disabled` do botão e contagem de requisições. Não alterar `Contato.jsx` antes de localizar a causa.

**Critério de conclusão:** o Playwright deve confirmar, em desktop e mobile, a primeira resposta de sucesso, reset dos quatro campos, reabilitação do botão, uma segunda requisição simulada e a notificação correspondente. A suíte unitária já cobre esse fluxo; a tarefa só pode ser considerada validada após o run UI/UX terminar com sucesso.

### P0.2 — Descoberta e renderização do LCP da Home no desktop

**Estado:** pendente.  
**Evidência:** mediana desktop 60/100, LCP 7,791 s; a requisição do retrato LCP não foi considerada descoberta no HTML inicial.

**Plano:**
1. Inspecionar o HTML produzido pelo build e identificar o preload efetivo.
2. Alinhar URL, `imagesrcset`, `imagesizes` e variante escolhida pelo `OptimizedImage` em `src/pages/home/layouts/HeroDesktop.jsx`.
3. Evitar preload de imagem diferente da escolhida pelo navegador; conferir que a mesma variante não seja baixada duas vezes.
4. Investigar o atraso de renderização separadamente do atraso de requisição. Verificar entrada GSAP, transformações, overlay e disponibilidade do Hero, sem alterar vários mecanismos de uma vez.
5. Repetir três execuções desktop e comparar também o mobile, onde a imagem já foi considerada descobrível.

**Critério de conclusão:** o HTML permite descobrir antecipadamente o recurso LCP correto, a imagem não sofre download duplicado e a mediana desktop alcança ao menos o gate de 60/100 sem regressão visual, funcional ou mobile. O objetivo é melhorar o resultado real, não apenas atingir o número mínimo.

### P0.3 — Descoberta e renderização do LCP da página Sobre

**Estado:** pendente.  
**Evidência:** mediana desktop 59/100 e LCP 7,441 s; o retrato `euNvEnvt-640.webp` ainda foi classificado como não descobrível no HTML inicial, embora exista um preload responsivo.

**Plano:**
1. Conferir o HTML da rota gerado em `dist/sobre/index.html`.
2. Comparar preload, `srcSet`, `sizes`, breakpoint e `currentSrc` real.
3. Verificar se o navegador seleciona o mesmo recurso indicado pelo preload.
4. Separar o efeito do carregamento da imagem do atraso de renderização do elemento.
5. Repetir as medições mobile e desktop, mantendo o crop e a identidade visual.

**Critério de conclusão:** preload e imagem efetiva correspondem, sem transferência duplicada; mediana desktop atinge ao menos 60/100 e mobile não apresenta regressão.

## 4. Prioridade P1 — desempenho, acessibilidade e validação real

### P1.1 — Investigar o LCP do cabeçalho de Projetos

**Estado:** oportunidade de otimização, sem falha de gate desktop na última matriz.  
**Evidência:** LCP mediano desktop de 4,739 s; o elemento é o parágrafo de descrição, com cerca de 90% de atraso de renderização em uma execução representativa.

Investigar import lazy, commit React, `onRouteReady`, `RouteTransitionPreloader` e `useRouteEntrance` com marcas de performance. Fazer uma mudança por hipótese e repetir a matriz. Não remover a animação apenas por ser candidata.

**Critério:** reduzir a espera de conteúdo visível e a mediana LCP sem causar flash, deslocamento, regressão de navegação ou quebra da entrada animada.

### P1.2 — Reduzir o JavaScript inicial por rota

**Estado:** diagnóstico pendente; não há código declarado como morto.  
**Plano:**
1. Usar os relatórios de bundle e cobertura para mapear a cadeia de imports de cada rota.
2. Identificar dependências globais carregadas por páginas que não as usam na primeira interação.
3. Avaliar imports condicionais/lazy para GSAP/ScrollTrigger, Motion, DotLottie, Lenis e UI SFX somente quando isso preservar o comportamento.
4. Verificar se há mistura de imports estáticos e dinâmicos impedindo divisão efetiva de chunks.
5. Medir bytes gzip, número de requests, tempo de interação e regressões em Full/Reduced.

**Critério:** redução comprovada no JS inicial das rotas alvo, sem remover funcionalidade, quebrar animações ou criar atraso perceptível na primeira interação.

### P1.3 — Validação física no Samsung Galaxy A14 4G

**Estado:** pendente; Lighthouse mobile não substitui teste físico.  
**Percurso recomendado:** abrir diretamente as sete rotas públicas; testar o endereço inexistente/404; navegar entre páginas; rolar Hero/Stack e catálogo; testar filtros/paginação; abrir/fechar menu; alternar Full/Reduced; testar envio e nova tentativa do formulário com endpoint interceptado quando em ambiente de teste.

Registrar versão do navegador, viewport, modo de experiência, comportamento visual, travamentos perceptíveis, erros de console e rede. Não afirmar FPS real sem ferramenta de medição adequada.

**Critério:** os cinco percursos principais e a página 404 funcionam, sem overflow, travamentos impeditivos, foco perdido ou falhas de navegação.

### P1.4 — Revisão manual de acessibilidade

**Estado:** Axe automatizado sem grupos de violações na execução mais recente (run 48382980148); houve um aviso sobre controle “Abrir menu” em um viewport e a revisão manual permanece pendente.  
**Plano:** testar sequência de Tab/Shift+Tab, skip link, foco após SPA navigation, foco ao fechar menu, mensagens do formulário, nomes e estados dos controles e preferência de movimento reduzido. Revisar os candidatos Axe `incomplete` (contraste e ARIA) sem classificá-los antecipadamente como falhas. Investigar também o controle de menu desktop medido com 0×0 na Home e confirmar que não é focável quando invisível.

**Critério:** percurso completo operável por teclado, foco previsível e anúncios compreensíveis por tecnologia assistiva; candidatos manuais resolvidos ou documentados com justificativa.

### P1.5 — Revisar catálogo de Projetos e normalizar os dados

**Estado:** fonte compartilhada, normalização dos 42 registros e integração Home/catálogo implementadas; testes, lint e build aprovados pela CI. UI/UX executada para seis rotas; a nova rota Hauy passou nos três viewports. Revisão manual do Preview e links externos pendentes.

O catálogo possui 42 registros: Full-stack (4), Front-end (23), Back-end (5), Mobile (1), Dados & Banco de Dados (3), Redes & Infraestrutura (1), Cloud & DevOps (1) e Ferramentas & Bibliotecas (4). A fonte canônica está em `src/data/projetos.js`; `src/pages/projetos/data/projetosCatalogo.js` preserva os imports antigos por reexport. A Home deriva metadados dos seis destaques por ID e mantém seus assets lazy.

O modelo separa categoria técnica, natureza, status e tipo de projeto. AgiPerto foi incluído no número 19; projetos incompletos mantêm status explícito; valores sem confirmação permanecem como `a-confirmar`. O mapa de tecnologias recebeu aliases para JavaScript e Tailwind CSS, com fallback textual para as tecnologias sem ícone.

**Validação:** 121 testes, lint e build passaram; UI/UX percorreu seis rotas e três viewports. Hauy passou em desktop/mobile/compacto, sem overflow, e as 10 navegações SPA passaram. UI/UX reprova somente o retry do formulário Contato após sucesso (desktop/mobile), pendência preexistente e separada. Accessibility/SEO passou com 113 checks SEO, 1 aviso, 0 erros e 0 grupos de violações Axe nas seis rotas/estados examinados; avisos: o corpo React depende de JS e a Home em desktop não exibiu botão visível “Abrir menu”; a rota Hauy não apresentou esse aviso. Lighthouse móvel passou nas cinco rotas antigas (Home 79, Projetos 76, Sobre 70, Currículo 74, Contato 82). A matriz desktop antiga falhou o gate 60 em Home 58, Projetos 59, Sobre 58 e Currículo 57. Ela não incluía Hauy; os arquivos de configuração foram corrigidos para incluir Hauy como sexta rota; AgiPerto exige a sétima entrada e nova execução e o novo run `52004492276` está em andamento.

**Plano restante:** conferir o novo Lighthouse, corrigir as reprovações desktop em um trabalho de performance separado; manter retry do Contato como pendência independente; validar filtros/contagens/paginação e layouts Home desktop/mobile; completar a verificação dos links e resolver confirmações pontuais. Não alterar a URL CAFENA.

**Critério:** 42 registros sem perda, IDs/números únicos, dados coerentes, categorias técnicas consistentes, Home/catálogo alinhados, filtros e paginação operantes e checks automatizados aprovados.

## 5. Prioridade P2 — evolução do produto

### P2.1 — Apresentação visual do catálogo e profundidade progressiva nas páginas de projeto

**Estado:** em andamento em 28/12/2026; diretrizes registradas em docs/DIRETRIZES-APRESENTACAO-VISUAL-PROJETOS.md. A base reutilizável de imagens foi preparada em `src/components/ui/` na branch `feat/pagina-curriculo`. A inspiração é o formato de vitrine visual observado em FABRIC, adaptado ao KLEBER DEV: mostrar o resultado rapidamente e oferecer aprofundamento técnico sem obrigar todos os visitantes a percorrer textos longos. Não é um redesign já implementado.

**Escopo previsto:** revisar cartões do catálogo, hierarquia das páginas individuais, galeria de imagens, metadados, resumo, ações Preview/GitHub e organização dos detalhes técnicos. Projetos demonstrativos terão apresentação enxuta; estudos de caso selecionados manterão contexto, arquitetura, decisões, evidências e limitações em uma camada organizada e fácil de percorrer.

**Critério de aceite:** o visitante consegue identificar e visualizar o projeto rapidamente; o conteúdo técnico continua acessível, escaneável e correto; nenhuma informação essencial de autoria, escopo ou limitações é omitida; responsividade, acessibilidade e performance permanecem preservadas.

### P2.2 — Estudos de caso para projetos selecionados

**Estado:** dois estudos de caso implementados em `feat/pagina-curriculo`; ainda não integrados à produção. As rotas são lazy, possuem metadados SEO específicos e estão ligadas aos registros do catálogo.

**Hauy Conecta — primeiro caso:**
- Rota `/projetos/hauy-conecta`; conteúdo em `src/pages/projetos/data/hauyConectaCase.js`; página em `src/pages/projetos/estudos/HauyConecta.jsx`.
- Documenta projeto escolar em equipe, 19 respostas na pesquisa diagnóstica, oito tutoriais, busca, assistente contextual, PWA offline, acessibilidade, equipe, contribuições por PR e limitações.
- Não afirma adoção em escala nem impacto de aprendizagem medido.
- Testes dedicados: seis; CI anterior: 121 testes em 17 arquivos, zero erros de ESLint e seis avisos.
- Preview anterior: deployment `dpl_CcQ3qz4dsUmcgerdYtsA2iAs7T3X`, READY no commit `69b661ef28268e287e2ed558aaf0571bf2932052`.
- UI/UX confirmou a rota nos três viewports; falha separada no retry do formulário Contato. Accessibility/SEO: 113 checks, um aviso, zero erros e zero grupos de violações Axe. Lighthouse desktop anterior falhou em quatro rotas antigas; a matriz atualizada estava em execução no momento do último registro.

**AgiPerto — segundo caso:**
- Rota `/projetos/agiperto`; conteúdo em `src/pages/projetos/data/agipertoCase.js`; página em `src/pages/projetos/estudos/AgiPerto.jsx`; testes em `src/pages/projetos/data/agipertoCase.test.js`.
- O registro 19 do catálogo passou a usar `estudoDeCaso: "publicado"` e `rotaEstudoDeCaso: "/projetos/agiperto"`.
- O conteúdo apresenta hipótese e contexto, jornada pública, recursos de visitante/profissional, arquitetura React/Vercel Functions/Apps Script/Sheets/Drive, controles de autenticação/autorização, PRs rastreáveis, evidências de CI e limitações.
- Métricas identificadas corretamente: dez abas operacionais do Sheets; 5.571 municípios sincronizados pelo IBGE em 10/12/2026 (não representam oferta de serviços); atualização de catálogo com intervalo de 15 segundos (não é tempo real).
- A URL pública `agiperto.vercel.app` é apresentada como vitrine. O backend integrado está limitado ao Preview com dados fictícios; a Production não habilita as operações.
- Segurança: Argon2id no runtime Node do gateway, HMAC-SHA-256 e nonce na comunicação Vercel–Apps Script, cookie HttpOnly/Secure/SameSite, CSRF e validação de papel/propriedade. A POC-04 sintética continua separada e desativada; não é o login principal.
- Validação de referência do repositório: workflow #1782 (run `49339132222`) passou com 346 testes em 12 suítes, zero erros e sete avisos de ESLint, build aprovado. `npm audit --omit=dev` reportou zero vulnerabilidades; o audit completo apontou quatro advisories em ferramentas de desenvolvimento (três moderados e um crítico). A PR #89 integrou a linha validada em `main`, sem habilitar backend em Production.
- A nova rota ainda precisa passar pelos workflows do portfólio, revisão visual no Preview e conferência Lighthouse/Axe/UI-UX.

**Próximos candidatos:** My Sales (prioridade intermediária; confirmar implementação e cobertura real dos testes) e GTA VI (estudo de Front-end/motion design com GSAP). Techshed permanece em avaliação após a revisão técnica.

**Critério:** estudo compreensível sem abrir o GitHub, alegações rastreáveis, participação individual fiel e nenhuma métrica ou funcionalidade inventada.

### P2.2 — Currículo e certificados (implementado nesta branch)

**Estado:** implementado em `feat/pagina-curriculo`; ainda não integrado à produção.

A rota `/curriculo` apresenta o currículo profissional e quatro pastas com 15 documentos: Front-end (7), Back-end (2), Projetos práticos (1) e Formação complementar (5). O PDF principal e os certificados/comprovantes estão versionados em `public/documentos/`; os caminhos de PDF e prévia estão configurados em `src/pages/curriculo/data/curriculoData.js`. A interface oferece prévias, modal, abertura e download dos arquivos originais.

**Critério de conclusão da tarefa:** conteúdo revisado, arquivos acessíveis no Preview e coerência entre documento, metadados e prévias. A implementação está feita nesta branch; a validação final de navegação e acesso aos arquivos deve acompanhar o Preview correspondente.

### P2.3 — Página 404 (implementada nesta branch; status HTTP a confirmar)

**Estado:** a experiência React e a geração de `dist/404.html` estão implementadas em `feat/pagina-curriculo`. O objeto `notFound` de `src/data/seoRoutes.json` define título, descrição e `noindex,nofollow`; o sitemap lista somente as sete rotas públicas. Os links internos da tela 404 usam `target="_self"` e o workflow UI/UX verifica os destinos e o retorno à Home na mesma aba.

**Pendência:** confirmar no Preview da Vercel se um caminho inexistente responde com HTTP 404, além de exibir a interface correta. Uma renderização React de 404 não comprova sozinha o status HTTP.

**Critério:** rota desconhecida apresenta página útil e não indexável; os links internos permanecem na mesma aba; resposta HTTP 404 confirmada e documentada no deploy.

### P2.4 — Pré-renderização do conteúdo por rota

SEO por rota já fornece title, description, canonical, Open Graph/Twitter, JSON-LD e sitemap. O aviso atual é específico ao conteúdo do corpo React depender de JavaScript. Avaliar pré-renderização/SSG antes de adotar SSR ou trocar a arquitetura.

**Critério:** decidir com base no valor de indexação, manutenção, complexidade de build e compatibilidade com animações/hidratação; não introduzir infraestrutura sem benefício demonstrável.

### P2.5 — Segurança preventiva e cadeia de dependências

A branch `feat/pagina-curriculo` foi atualizada para versões sem advisories conhecidos na auditoria atual: `npm audit` e `npm audit --omit=dev` retornaram zero vulnerabilidades no run Unit Tests `51987616144`. O workflow passou a imprimir resumo e detalhes dos advisories para triagem. Permanecem como prevenção a automação de atualizações (Dependabot ou equivalente), a revisão de permissões mínimas nos workflows e a política de atualização/rollback.

**Critério:** alertas são triados, atualizações testadas e cada workflow solicita apenas permissões necessárias.

### P2.6 — Higiene e manutenção do código

Revisar nomes de componentes com sufixos de teste (`HeroTeste2.jsx`, `ProjetosTeste2.jsx`, `Card.2-teste.jsx`) e módulos com baixa execução, como `Slider05.jsx`. Verificar imports e propósito antes de renomear/remover. Preservar mapas históricos e documentação quando ainda forem úteis.

**Critério:** arquivos consolidados têm nomes claros; código é removido apenas após busca de referências e testes.

## 6. Critérios transversais de conclusão

Uma tarefa só deve ser marcada como **concluída** quando:

- a hipótese e o comportamento anterior estiverem registrados;
- a alteração for restrita ao escopo planejado;
- build, lint e testes relevantes passarem;
- workflows da rota afetada forem conferidos;
- resultados Lighthouse forem comparados por mediana e mesma configuração, quando aplicável;
- navegação, SEO, acessibilidade e modo Reduced não regredirem;
- o preview corresponder ao commit testado;
- documentação e snapshot do AI Context estiverem atualizados.

## 7. Itens já implementados — não duplicar

- **Header responsivo do Contato:** implementado em `src/pages/contato/layouts/ContatoHero.jsx`. Desktop: título à esquerda e retrato circular à direita; mobile: retrato à esquerda e título à direita. Utiliza `OptimizedImage`, variantes WebP, `clamp(4.5em, 6.5vw, 8em)` e texto alternativo. A auditoria responsiva passou nos dois viewports.
- **Contraste dos números do formulário:** corrigido ao remover a opacidade de `text-steel/70`; a auditoria Axe mais recente não encontrou violações.
- **Metadados SEO por rota e sitemap:** sete rotas públicas configuradas, com sitemap alinhado; página 404 separada com metadados próprios e `noindex,nofollow`. O build gera `dist/404.html`; a confirmação do status HTTP 404 no Preview permanece registrada em P2.3.
- **Currículo e certificados:** rota `/curriculo`, currículo principal e 15 documentos nas quatro pastas, com PDFs e prévias versionados/configurados em `public/documentos/`.
- **Página 404:** rota curinga renderiza `NotFound.jsx`; links internos permanecem na mesma aba e o workflow UI/UX cobre esse comportamento.
- **Correções de dependências:** auditoria completa e de produção sem vulnerabilidades no run Unit Tests `51987616144`; CI inclui relatório detalhado do `npm audit`.

Não reimplementar esses itens sem nova evidência de regressão.

## 8. Estado de integração e produção

- PR #39 integrou a branch de auditoria em `dev`; PR #40 promoveu `dev` para `main`. Ambos estão merged.
- Produção Vercel: deployment `dpl_6pfYu3dpZV8s8D7LeeeHabwrKJzK`, READY, commit `bd53540afefe5987ce655413d89ea446ca1245bd`.
- URL: https://portfolio-7qq3910i0-kleber-goncalves-s-projects.vercel.app/
- A produção `main` continua no deployment da release de 09/12/2026. As implementações de Currículo/404 e as correções de dependências descritas neste documento estão na branch `feat/pagina-curriculo` e não devem ser tratadas como publicadas em produção antes de integração explícita.
- O backlog continua ativo; a integração não significa que todos os itens P0/P1 estejam resolvidos.

## 9. Governança do backlog

Atualize o estado de cada item para **planejado**, **em investigação**, **implementado**, **validado**, **bloqueado** ou **descartado**. Ao finalizar um item, registre commit, run de validação, métricas, preview e limitações. Não acumule alterações de várias prioridades em um único commit sem uma razão técnica clara.

### Registro de implementação — base de imagens dos estudos de caso (28/12/2026)

- Criados `src/components/ui/image-frame.jsx` e `src/components/ui/image-gallery.jsx`, com composição inspirada no shadcn e identidade visual KLEBER DEV.
- `ImageFrame` usa o `OptimizedImage` existente, mantém proporção/placeholder quando não há arquivo e suporta `alt`, legenda, `sizes`, `loading`, `fetchPriority` e ajuste de object-fit.
- `ImageGallery` fornece grade responsiva composável, sem dependência nova, carrossel ou estado desnecessário.
- O Hauy Conecta recebeu uma capa com fallback para `study.coverUrl` e cinco posições nomeadas para capturas internas.
- `src/pages/projetos/data/hauyConectaVisuals.js` descobre automaticamente imagens adicionadas à pasta `src/pages/projetos/assets/hauy-conecta/` pelos nomes documentados no README da pasta.
- O pipeline `scripts/optimize-project-images.mjs` e o workflow `Optimize project images` foram estendidos para as capturas do Hauy; o commit gerado não usa mais `[skip ci]`, permitindo que a Vercel publique os artefatos otimizados.
- As capturas internas ainda não foram adicionadas. Os placeholders devem permanecer até receberem imagens reais; não substituí-los por mockups.


### Registro — redução de densidade textual no estudo Hauy (28/12/2026)

- Estado: implementado na branch `feat/pagina-curriculo`, sujeito à validação visual e aos workflows.
- A página adota abertura curta, foco na capa/galeria, números com rótulos concisos, jornada sem parágrafos e cartões de recursos sem descrições longas.
- Detalhes técnicos extensos foram agrupados em disclosures nativos e acessíveis; natureza acadêmica, equipe, PRs, validação datada e limitações centrais continuam encontráveis na página.
- Não substituir evidências por textos promocionais nem remover as limitações documentadas.
