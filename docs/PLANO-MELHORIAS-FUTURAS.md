# Plano de melhorias futuras — KLEBER DEV

**Atualizado em:** 09/12/2026  
**Branch de referência:** \`feat/auditoria-multirota\`  
**Estado:** backlog técnico e de produto — as propostas abaixo não estão implementadas, salvo quando identificadas como concluídas.

Este documento transforma os achados da auditoria multirrota e as oportunidades de produto em um plano de trabalho. Ele não autoriza mudanças em lote: cada item deve ser investigado, implementado isoladamente e validado antes de avançar.

## 1. Regras para trabalhar neste backlog

1. Confirmar o HEAD e a branch antes de cada etapa. Manter o trabalho em \`feat/auditoria-multirota\`; não alterar \`main\` ou \`dev\`, nem abrir PR ou fazer merge sem autorização.
2. Distinguir evidência de hipótese. Um relatório de laboratório orienta a investigação, mas não comprova sozinho a causa-raiz.
3. Não remover animações, dependências ou recursos apenas porque aparecem como não executados em um percurso de cobertura. Primeiro verificar referências, estados não percorridos e impacto real.
4. Preservar a identidade visual e os comportamentos existentes. Evitar otimizações que apenas transfiram custo ou prejudiquem acessibilidade, fluidez ou UX.
5. Executar testes unitários, lint, build e workflows relevantes em cada mudança. Comparar Lighthouse com o mesmo viewport, configuração e número de execuções.
6. Separar resultados de Chromium/Lighthouse de testes manuais em dispositivos físicos.
7. Atualizar \`docs/AI_CONTEXT.md\` e \`docs/PLANO-AUDITORIA-QUALIDADE-MULTIRROTA.md\` quando a evidência ou o estado de uma tarefa mudar.

## 2. Estado conhecido na auditoria de 09/12/2026

### Performance Lighthouse

Três execuções por rota e viewport. Valores abaixo são medianas observadas nos artefatos da execução; o gate configurado é 60/100.

| Rota | Mobile: Performance / LCP | Desktop: Performance / LCP | Situação desktop |
|---|---:|---:|---|
| Home \`/\` | 84 / 4,064 s | 59 / 7,799 s | Abaixo do gate |
| Projetos \`/projetos\` | 75 / 4,765 s | 60 / 4,754 s | No limite |
| Sobre \`/sobre\` | 70 / 7,370 s | 59 / 7,443 s | Abaixo do gate |
| Contato \`/contato\` | 88 / 3,383 s | 62 / 3,980 s | Acima do gate |

Os resultados variam entre execuções. As medianas devem ser usadas para comparar mudanças; não se deve escolher apenas a melhor execução.

### Principais elementos LCP e evidências

- **Home desktop:** o LCP é o retrato principal, servido como \`/_optimized/hero/euNv-original.webp\`. O relatório não considera a requisição descoberta no HTML inicial. Em uma execução representativa, a distribuição foi aproximadamente 6% TTFB, 35% atraso de início da requisição, 1% transferência e 57% atraso de renderização. O \`index.html\` contém um preload de outra variante/nome de imagem (\`kleber-goncalves-320.webp\`), portanto é necessário alinhar a descoberta antecipada ao recurso efetivamente escolhido pelo \`srcSet\`.
- **Sobre:** o LCP é o retrato \`/_optimized/hero/euNvEnvt-640.webp\`. Apesar do preload responsivo incluído no HTML gerado, o Lighthouse ainda marcou a requisição como não descoberta no documento inicial. Uma execução representativa atribuiu aproximadamente 6% ao TTFB, 27% ao atraso da requisição, menos de 1% à transferência e 67% ao atraso de renderização. A correspondência entre preload, \`srcSet\`, \`sizes\` e URL selecionada precisa ser verificada, sem presumir a causa.
- **Projetos:** o LCP é o parágrafo de descrição do cabeçalho (\`[data-route-entrance="description"]\`), não uma imagem. Uma execução desktop atribuiu cerca de 90% do LCP ao atraso de renderização. Investigar a sequência lazy route/Suspense, prontidão do conteúdo e animação de entrada antes de mexer no texto ou remover GSAP.
- **Contato:** performance mediana 88 mobile e 62 desktop; LCP mediano de 3,383 s e 3,980 s, respectivamente. A requisição LCP foi considerada descoberta no documento inicial. Manter como referência e evitar regressão ao alterar o header.

### Qualidade funcional, acessibilidade e SEO

- O workflow UI/UX percorreu 12 combinações de rota/viewport, oito navegações SPA e 28 checagens funcionais. As 12 verificações diretas confirmaram um \`main\` e um H1 visíveis, nenhuma imagem sem \`alt\` e nenhuma largura de documento maior que o viewport. Duas checagens funcionais falharam no fluxo de nova tentativa do formulário, uma no desktop e outra no mobile.
- O novo header de Contato passou no teste responsivo: desktop com o retrato à direita do título; mobile com o retrato à esquerda; imagem circular, dimensões esperadas e texto alternativo.
- A auditoria Axe mais recente não encontrou violações nas rotas e estados examinados. Há itens classificados como \`incomplete\` (candidatos a revisão manual), que não devem ser reportados como violações confirmadas.
- A auditoria estática de SEO aprovou os metadados por rota, canonical, Open Graph, Twitter Cards, JSON-LD e sitemap. Permanece um aviso: o conteúdo do corpo React depende de JavaScript e não está integralmente pré-renderizado no HTML inicial.
- A análise de cobertura mostra JavaScript não executado em percursos específicos, inclusive módulos de GSAP, Motion, DotLottie e Lenis. Isso é pista de investigação, não prova de código morto. O relatório estimou cerca de 240,7 KiB gzip de JavaScript carregado na primeira tela de Contato; confirmar a composição e a economia potencial antes de alterar imports.
- O teste geométrico registrou um controle de menu desktop com dimensão 0×0 na medição da Home. Não reprovou o cenário, mas merece conferência para garantir que controles invisíveis não permaneçam no foco do teclado.

## 3. Prioridade P0 — confiabilidade e gates de performance

### P0.1 — Recuperação do formulário após uma tentativa

**Estado:** investigação pendente.  
**Evidência:** no run [Route UI UX Audit 48377658598](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48377658598), validação de nome/e-mail, habilitação do botão, resposta de sucesso simulada e layout do header passaram. A sequência falhou ao preencher novamente o formulário após o sucesso: o teste aguardou até 10 segundos pelo botão habilitado e expirou no desktop e no mobile.

**Arquivos para investigar:**
- \`src/pages/contato/Contato.jsx\`
- \`src/pages/contato/components/MagneticSubmitButton.jsx\`
- \`src/pages/contato/utils/contactSubmission.js\`
- \`scripts/audit-route-uiux.mjs\`
- testes em \`src/pages/contato/__tests__/\`

**Plano:**
1. Reproduzir o envio de sucesso e o preenchimento subsequente sem requisição real ao Basin.
2. Registrar os valores dos quatro campos, \`form.checkValidity()\`, estado visual/DOM de \`disabled\`, texto do botão, estados de validação e quantidade de POSTs.
3. Separar eventual falha do estado React de uma corrida/sincronização do Playwright. Não resolver apenas aumentando o timeout.
4. Cobrir três percursos: primeiro envio com sucesso, primeiro envio com falha e nova tentativa após sucesso/falha.
5. Garantir que um envio pendente não gere requisições duplicadas e que a mensagem de erro/sucesso seja anunciada corretamente.

**Critério de conclusão:** a nova tentativa com dados válidos habilita o botão, executa exatamente uma segunda requisição simulada e apresenta o estado de erro/sucesso correspondente; testes, lint, build e UI/UX aprovados em desktop e mobile.

### P0.2 — Descoberta e renderização do LCP da Home no desktop

**Estado:** pendente.  
**Evidência:** mediana desktop 59/100, LCP 7,799 s; a requisição do retrato LCP não foi considerada descoberta no HTML inicial.

**Plano:**
1. Inspecionar o HTML produzido pelo build e identificar o preload efetivo.
2. Alinhar URL, \`imagesrcset\`, \`imagesizes\` e variante escolhida pelo \`OptimizedImage\` em \`src/pages/home/layouts/HeroDesktop.jsx\`.
3. Evitar preload de imagem diferente da escolhida pelo navegador; conferir que a mesma variante não seja baixada duas vezes.
4. Investigar o atraso de renderização separadamente do atraso de requisição. Verificar entrada GSAP, transformações, overlay e disponibilidade do Hero, sem alterar vários mecanismos de uma vez.
5. Repetir três execuções desktop e comparar também o mobile, onde a imagem já foi considerada descobrível.

**Critério de conclusão:** o HTML permite descobrir antecipadamente o recurso LCP correto, a imagem não sofre download duplicado e a mediana desktop alcança ao menos o gate de 60/100 sem regressão visual, funcional ou mobile. O objetivo é melhorar o resultado real, não apenas atingir o número mínimo.

### P0.3 — Descoberta e renderização do LCP da página Sobre

**Estado:** pendente.  
**Evidência:** mediana desktop 59/100 e LCP 7,443 s; o retrato \`euNvEnvt-640.webp\` ainda foi classificado como não descobrível no HTML inicial, embora exista um preload responsivo.

**Plano:**
1. Conferir o HTML da rota gerado em \`dist/sobre/index.html\`.
2. Comparar preload, \`srcSet\`, \`sizes\`, breakpoint e \`currentSrc\` real.
3. Verificar se o navegador seleciona o mesmo recurso indicado pelo preload.
4. Separar o efeito do carregamento da imagem do atraso de renderização do elemento.
5. Repetir as medições mobile e desktop, mantendo o crop e a identidade visual.

**Critério de conclusão:** preload e imagem efetiva correspondem, sem transferência duplicada; mediana desktop atinge ao menos 60/100 e mobile não apresenta regressão.

## 4. Prioridade P1 — desempenho, acessibilidade e validação real

### P1.1 — Investigar o LCP do cabeçalho de Projetos

**Estado:** oportunidade de otimização, sem falha de gate desktop na última matriz.  
**Evidência:** LCP mediano desktop de 4,754 s; o elemento é o parágrafo de descrição, com cerca de 90% de atraso de renderização em uma execução representativa.

Investigar import lazy, commit React, \`onRouteReady\`, \`RouteTransitionPreloader\` e \`useRouteEntrance\` com marcas de performance. Fazer uma mudança por hipótese e repetir a matriz. Não remover a animação apenas por ser candidata.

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
**Percurso recomendado:** abrir diretamente cada rota; navegar entre páginas; rolar Hero/Stack e catálogo; testar filtros/paginação; abrir/fechar menu; alternar Full/Reduced; testar envio e nova tentativa do formulário com endpoint interceptado quando em ambiente de teste.

Registrar versão do navegador, viewport, modo de experiência, comportamento visual, travamentos perceptíveis, erros de console e rede. Não afirmar FPS real sem ferramenta de medição adequada.

**Critério:** os quatro percursos principais funcionam, sem overflow, travamentos impeditivos, foco perdido ou falhas de navegação.

### P1.4 — Revisão manual de acessibilidade

**Estado:** Axe automatizado sem violações na execução mais recente; revisão manual pendente.  
**Plano:** testar sequência de Tab/Shift+Tab, skip link, foco após SPA navigation, foco ao fechar menu, mensagens do formulário, nomes e estados dos controles e preferência de movimento reduzido. Revisar os candidatos Axe \`incomplete\` (contraste e ARIA) sem classificá-los antecipadamente como falhas. Investigar também o controle de menu desktop medido com 0×0 na Home e confirmar que não é focável quando invisível.

**Critério:** percurso completo operável por teclado, foco previsível e anúncios compreensíveis por tecnologia assistiva; candidatos manuais resolvidos ou documentados com justificativa.

### P1.5 — Revisar precisão do catálogo de Projetos

**Estado:** manutenção de conteúdo.  
Verificar descrições, tecnologias, status e links de demonstração/repositório, principalmente nos projetos com documentação externa limitada. Não inventar resultados, métricas ou participação individual.

**Critério:** cada registro tem descrição fiel, tecnologias consistentes e links válidos; a listagem paginada continua independente dos destaques da Home.

## 5. Prioridade P2 — evolução do produto

### P2.1 — Estudos de caso para projetos selecionados

Criar páginas ou seções de estudo de caso para os projetos mais relevantes. Cada caso pode apresentar contexto, problema, objetivo, papel desempenhado, decisões de arquitetura, tecnologias, dificuldades, cuidados de segurança/acessibilidade, resultado verificável, imagens e links.

**Critério:** cada estudo de caso diferencia fatos comprovados de objetivos e aprendizados; não publica métricas ou alegações sem evidência.

### P2.2 — Currículo em PDF

Adicionar acesso claro para visualizar/baixar um currículo consistente com o portfólio, com formação, competências, experiência, projetos e links. O conteúdo precisa ser revisado antes da diagramação. O PDF deve ter texto selecionável, ordem de leitura adequada, links funcionais e boa leitura em celular.

**Critério:** versão web e PDF mantêm informações consistentes; arquivo abre e pode ser baixado; documento é legível e acessível.

### P2.3 — Página 404

Substituir o redirecionamento genérico do wildcard de \`src/App.jsx\` por uma experiência de endereço não encontrado, com retorno para Home e navegação principal. Avaliar também o comportamento HTTP/rewrites na Vercel: uma tela React de 404 não garante, sozinha, status HTTP 404.

**Critério:** rota desconhecida apresenta página 404 útil, não é indexada como conteúdo válido e o comportamento de status/roteamento está documentado e testado no deploy.

### P2.4 — Pré-renderização do conteúdo por rota

SEO por rota já fornece title, description, canonical, Open Graph/Twitter, JSON-LD e sitemap. O aviso atual é específico ao conteúdo do corpo React depender de JavaScript. Avaliar pré-renderização/SSG antes de adotar SSR ou trocar a arquitetura.

**Critério:** decidir com base no valor de indexação, manutenção, complexidade de build e compatibilidade com animações/hidratação; não introduzir infraestrutura sem benefício demonstrável.

### P2.5 — Segurança preventiva e cadeia de dependências

Avaliar Dependabot ou mecanismo equivalente, auditoria periódica de dependências, política de correções, permissões mínimas nos workflows e revisão de actions/segredos usados pelo CI. A auditoria atual não comprovou vulnerabilidade específica; esta é uma iniciativa preventiva.

**Critério:** alertas são triados, atualizações testadas e cada workflow solicita apenas permissões necessárias.

### P2.6 — Higiene e manutenção do código

Revisar nomes de componentes com sufixos de teste (\`HeroTeste2.jsx\`, \`ProjetosTeste2.jsx\`, \`Card.2-teste.jsx\`) e módulos com baixa execução, como \`Slider05.jsx\`. Verificar imports e propósito antes de renomear/remover. Preservar mapas históricos e documentação quando ainda forem úteis.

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

- **Header responsivo do Contato:** implementado em \`src/pages/contato/layouts/ContatoHero.jsx\`. Desktop: título à esquerda e retrato circular à direita; mobile: retrato à esquerda e título à direita. Utiliza \`OptimizedImage\`, variantes WebP, \`clamp(4.5em, 6.5vw, 8em)\` e texto alternativo. A auditoria responsiva passou nos dois viewports.
- **Contraste dos números do formulário:** corrigido ao remover a opacidade de \`text-steel/70\`; a auditoria Axe mais recente não encontrou violações.
- **Metadados SEO por rota e sitemap:** implementados e aprovados na auditoria estática, mantendo o aviso conhecido de conteúdo React dependente de JavaScript.

Não reimplementar esses itens sem nova evidência de regressão.

## 8. Governança do backlog

Atualize o estado de cada item para **planejado**, **em investigação**, **implementado**, **validado**, **bloqueado** ou **descartado**. Ao finalizar um item, registre commit, run de validação, métricas, preview e limitações. Não acumule alterações de várias prioridades em um único commit sem uma razão técnica clara.