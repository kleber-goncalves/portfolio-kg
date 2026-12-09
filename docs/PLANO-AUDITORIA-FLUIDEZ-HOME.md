# Plano de auditoria de fluidez da Home

> **Status:** AUDITORIA INTEGRAL EXECUTADA — Swiper Core confirmado por A/B; Hero/Stack mobile permanece em investigação
> **Data de registro:** 30/11/2026
> **Repositório:** kleber-goncalves/portfolio-kg
> **Branch original da auditoria:** `feat/auditoria-multirota` (histórica; integrada em `dev` pelo PR #39 e em `main` pelo PR #40).
> **Commit-base verificado para esta rodada:** 7b2a70355c7e9872ad7d79c1dd4a4e3bd7bfeff4
> **Rota sob análise:** /
> **Preview de referência:** https://portfolio-9y9zx2p0u-kleber-goncalves-s-projects.vercel.app/
> **Escopo desta rodada:** percurso integral da Home após a saída do preloader, mobile e desktop, com recorte por Hero/Stack, Projetos e footer.

> **Estado de integração (09/12/2026):** a implementação desta auditoria está na produção. PR #39 integrou a branch de auditoria em `dev`; PR #40 integrou `dev` em `main`. O deployment `dpl_6pfYu3dpZV8s8D7LeeeHabwrKJzK` está READY no commit `bd53540`. Este plano conserva as medições e limitações originais.

## 1. Objetivo

Investigar e melhorar a fluidez percebida enquanto a pessoa navega pela Home **depois que o preloader inicial terminou e saiu da tela**.

A separação por páginas tinha como expectativa reduzir o trabalho necessário para montar a Home. A auditoria deve verificar se isso se traduz em uma navegação mais leve e estável, principalmente em aparelhos móveis de menor capacidade.

O objetivo não é simplesmente reduzir o tempo até o primeiro conteúdo aparecer. O foco é evitar quedas de quadros, pausas perceptíveis e trabalho excessivo na thread principal durante a rolagem, a montagem de componentes e a entrada no carrossel de projetos.

## 2. Regras e limites

1. A investigação original foi realizada em `feat/auditoria-multirota`, branch agora histórica e integrada na produção.
2. Para novas mudanças de código, use `dev` por padrão; alteração direta em `main` exige autorização explícita.
3. Preservar identidade visual, conteúdo, interação, animações e comportamento responsivo sempre que possível.
4. Não reduzir indiscriminadamente a duração das animações GSAP. Duração, quantidade de trabalho por quadro e custo de layout são fatores diferentes.
5. Não atribuir a lentidão ao Lenis, ao GSAP, ao preloader ou ao aparelho sem uma medição que sustente essa conclusão.
6. Não remover ScrollTrigger.refresh() antes de identificar quais gatilhos dependem da atualização e validar o resultado.
7. Instrumentação temporária deve ser removida ou isolada do bundle de produção após a investigação.
8. Distinguir resultados de Lighthouse/PageSpeed, testes sintéticos em Chromium e testes em aparelhos físicos.
9. Registrar baseline antes de cada otimização e repetir o mesmo percurso/condições depois dela.
10. Não declarar melhoria por percepção isolada ou por uma execução única.

## 3. Arquitetura da Home a considerar

A composição atual relevante está organizada assim:

- **src/App.jsx:** declara a rota Home e mantém a camada global de preloader, cursor e rolagem.
- **src/pages/home/Home.jsx:** monta HeroSectionTransition, DeferredProjects e o footer compartilhado.
- **src/pages/home/components/DeferredProjects.jsx:** observa a proximidade da seção de projetos com IntersectionObserver e usa rootMargin de 1000px para iniciar o carregamento antecipado.
- **src/pages/home/layouts/ProjetosTeste2.jsx:** seleciona a composição desktop ou mobile usando useResponsive; ambos os módulos são carregados com React.lazy.
- **src/pages/home/layouts/ProjetoCarouselMobile.jsx:** monta Swiper com EffectCoverflow, registra ScrollTrigger, cria uma timeline vinculada à rolagem e chama ScrollTrigger.refresh(true) após dois requestAnimationFrame.
- **src/pages/home/components/ProjetoCard.jsx:** cada card cria um IntersectionObserver e anima a imagem selecionada com GSAP.
- **src/components/OptimizedImage.jsx:** aplica metadados globais, srcSet, sizes, dimensões reservadas e política de carregamento.

Fluxo que deverá ser instrumentado:

1. O observador de DeferredProjects detecta a proximidade da seção.
2. O módulo ProjetosTeste2 é solicitado/carregado.
3. A composição mobile é escolhida e ProjetoCarouselMobile é montado.
4. Swiper cria a estrutura dos slides e os ProjetoCard são montados.
5. O efeito GSAP/ScrollTrigger do carrossel é criado.
6. O componente agenda dois frames e chama ScrollTrigger.refresh(true).
7. O carrossel informa que está pronto por meio de onReady.

A sequência é uma hipótese de pontos de trabalho, não a afirmação de que todos esses passos causam a travadinha. Os tempos reais e a sobreposição com a rolagem precisam ser medidos.

## 4. Evidências já disponíveis

### 4.1 PageSpeed apresentado em 28/11/2026

O relatório enviado pelo usuário para a preview mobile apresentou:

| Indicador | Resultado |
|---|---:|
| Desempenho | 93 |
| Acessibilidade | 100 |
| Práticas recomendadas | 100 |
| SEO | 100 |
| First Contentful Paint | 1,5 s |
| Largest Contentful Paint | 3,2 s |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 2,5 s |

Esses resultados são bons para o carregamento medido, mas não comprovam estabilidade dos quadros durante uma rolagem prolongada ou durante a montagem do carrossel. TBT igual a zero não exclui pausas curtas nem quedas de FPS fora da janela de tarefas usada pelo Lighthouse.

### 4.2 Reflow forçado reportado pelo PageSpeed

O diagnóstico enviado apresentou 51 ms de tempo total associado ao reflow forçado e as seguintes origens:

| Origem identificada | Tempo reportado |
|---|---:|
| ProjetoCarouselMobile — uma chamada | 7 ms |
| ProjetoCarouselMobile — outra chamada | 22 ms |
| ProjetoCarouselMobile — outra chamada | 1 ms |
| GSAP | 19 ms |
| useResponsive | 1 ms |

O relatório associa os pontos de reflow a trechos do bundle principal e do chunk do carrossel. Os valores são evidências para direcionar a inspeção, mas não provam isoladamente uma única pausa de 51 ms nem identificam, por si só, a operação DOM que deve ser removida.

### 4.3 Oportunidade de entrega de imagem

O PageSpeed também reportou:

- Imagem: captura do projeto GTA VI.
- Recurso transferido: 58,9 KiB.
- Economia estimada: 14,4 KiB.
- Dimensão intrínseca reportada no diagnóstico: 806 × 453.
- Dimensão exibida reportada: 765 × 361.
- Arquivo selecionado no relatório: variante GTA-960.webp.

O componente usa metadados com srcSet e sizes, e os cards mobile têm largura de 89vw. A próxima verificação deverá comparar largura real do card, largura exibida, currentSrc e variante baixada no mesmo viewport do PageSpeed. A correção de imagens é uma frente de rede/decodificação separada da investigação de reflow e FPS.

### 4.4 Comparação anterior entre main e a branch

Em uma comparação controlada anterior, com três execuções por versão e condições equivalentes de Chromium mobile (390 × 844, DPR 3, CPU 4× e rede limitada), as medianas registradas foram:

| Métrica | main | feat/auditoria-multirota |
|---|---:|---:|
| Performance | 85 | 76 |
| FCP | 2,381 ms | 2,435 ms |
| LCP | 3,565 ms | 4,647 ms |
| Speed Index | 3,835 ms | 4,425 ms |
| TBT | 80 ms | 140 ms |
| CLS | 0,0159 | 0 |

A decomposição do LCP apontou aumento predominante no tempo de renderização do elemento, e não na descoberta da imagem ou no TTFB. Essa comparação é evidência de diferença no carregamento inicial sob aquele protocolo; ela **não** demonstra uma regressão de FPS durante a rolagem e não deve ser misturada diretamente ao score 93 do PageSpeed enviado em outra execução/ambiente.

### 4.5 Teste sintético de rolagem anterior

No teste de distância fixa, as medianas/medidas agregadas registradas foram muito próximas:

- P95 do intervalo entre frames: 16,8 ms em ambas as versões.
- P99: 33,3 ms em ambas.
- Frames acima de 20 ms: 2,61% em main e 2,69% na branch.
- Tarefas longas médias: 3,33 em ambas.

Esse resultado não comprova perda geral de fluidez na branch. O teste também não isolou o instante exato de montagem do carrossel. A próxima rodada deve medir a janela específica em que a seção de projetos é carregada e montada.

## 5. Constatações de código e hipóteses

### 5.1 O que já foi comparado

- O conteúdo de src/components/SmoothScroll.jsx é idêntico entre main e feat/auditoria-multirota. A implementação de Lenis não deve ser tratada como causa introduzida pela separação sem uma nova evidência.
- A lógica central de ProjetoCarouselMobile foi preservada após a movimentação de diretório; as diferenças encontradas nessa comparação foram essencialmente caminhos de importação.
- ProjetoCard recebeu mudanças nas classes e dimensões dos controles, mas sua lógica de animação da imagem e observação de visibilidade permaneceu equivalente.
- O preloader mudou: a espera mínima desktop passou a 3000 ms, há uma espera mínima mobile de 650 ms e saídas diferentes por viewport. Isso afeta o momento de revelação da página; não prova lentidão de rolagem depois que o overlay saiu.
- No mobile, o preloader reduz/desativa diversas animações decorativas via CSS. Ainda assim, a aplicação por trás do overlay pode estar carregando módulos e montando componentes. A instrumentação deve registrar se a montagem do carrossel ocorre antes, durante ou depois da saída do preloader.

### 5.2 Hipóteses a verificar, em ordem de prioridade

**H1 — Pico de trabalho na montagem do carrossel.**  
O carregamento lazy de ProjetosTeste2 e ProjetoCarouselMobile, a criação dos seis slides, os observers dos cards e a inicialização do Swiper podem concentrar trabalho quando o usuário se aproxima da seção. Confirmar com marcas temporais e gravação de performance.

**H2 — Recalcular geometria com ScrollTrigger.**  
ProjetoCarouselMobile chama ScrollTrigger.refresh(true) depois da montagem. O PageSpeed reportou reflows associados ao chunk do carrossel e ao GSAP. É necessário verificar quais leituras geométricas e quais gatilhos são atualizados durante essa operação, se há atualizações concorrentes e se a chamada é realmente necessária naquele momento.

**H3 — Animações vinculadas à rolagem.**  
A timeline do carrossel usa scrub e anima opacity, transform e scale. Essas propriedades costumam ser preferíveis a propriedades que alteram o fluxo, mas o custo real depende da quantidade de elementos, composição, dispositivo e trabalho simultâneo. A hipótese deve ser testada com A/B temporário, sem assumir que mudar a duração resolve o problema.

**H4 — CursorTrail executando em dispositivos touch.**  
CursorTrail mantém um loop de requestAnimationFrame; o CSS esconde os elementos em dispositivos com hover:none/pointer:coarse, mas o efeito JavaScript não apresenta uma guarda equivalente para impedir o loop. Isso aparenta trabalho desnecessário em touch e é uma oportunidade de baixo risco, embora ainda não esteja demonstrado como causa da travadinha do carrossel.

**H5 — Entrega e decodificação das imagens dos projetos.**  
O diagnóstico do GTA VI sugere transferência acima do necessário para a dimensão exibida. Verificar currentSrc, sizes, dimensões e tempo de decodificação. Tratar como oportunidade paralela, não como explicação automática dos reflows.

**H6 — Duração do preloader.**  
A duração maior deve ser tratada como decisão de apresentação/revelação. Não usar a redução do tempo do preloader como correção de FPS após sua saída. Verificar apenas se trabalho pesado da Home está sendo executado simultaneamente às animações do splash.

## 6. Plano de execução

### Etapa 0 — Reconfirmar baseline

- Confirmar o commit e a URL Preview da branch.
- Definir o viewport e o dispositivo de referência.
- Reproduzir a travadinha no mesmo percurso: saída do preloader, rolagem do Hero/Stack e aproximação do início do carrossel.
- Executar pelo menos três repetições, sem cache e com cache aquecido identificados separadamente.
- Registrar se o problema aparece em dispositivo físico, emulação ou ambos.

### Etapa 1 — Instrumentar a janela de montagem

Adicionar instrumentação temporária e não intrusiva, preferencialmente em script de teste e marcas de performance, cobrindo:

- Entrada do IntersectionObserver de DeferredProjects.
- Início e conclusão do carregamento do módulo da seção.
- Montagem do ProjetoCarouselMobile.
- Inicialização do Swiper.
- Montagem dos ProjetoCard.
- Início e fim da solicitação de refresh do ScrollTrigger.
- Callback onReady do carrossel.
- Início/fim do preloader e início da navegação/rolagem monitorada.

Coletar durante uma janela curta antes, durante e depois da montagem:

- Intervalos entre frames via requestAnimationFrame.
- Frames acima de 16,7 ms, 20 ms, 33,3 ms e 50 ms.
- P50, P95, P99 e maior intervalo entre frames.
- Long tasks via PerformanceObserver, incluindo duração e janela temporal.
- Eventos de scroll e marcas de montagem.
- Trace do Chrome Performance para identificar Layout, Recalculate Style, Paint, Raster, decodificação de imagem, scripts e forced reflow.

A instrumentação deve ser ligada apenas em contexto de auditoria e não deve permanecer como custo permanente de produção.

### Etapa 2 — Isolar o trabalho responsável

Executar variações controladas, uma por vez:

1. Baseline sem alteração.
2. Mesmo percurso com animação de entrada do carrossel temporariamente desativada.
3. Mesmo percurso isolando a chamada de refresh, mantendo o layout e os demais gatilhos constantes.
4. Mesmo percurso com a inicialização do Swiper isolada, quando viável sem alterar a geometria da página.
5. Comparar o trecho de montagem com a rolagem depois que a seção já está estável.

Não combinar várias alterações em uma única execução. Cada variante precisa demonstrar o que mudou e o que permaneceu constante.

### Etapa 3 — Aplicar otimizações comprovadas

A ordem dependerá dos resultados da instrumentação:

- Consolidar ou reposicionar atualizações de ScrollTrigger somente quando for comprovado que existem refreshes redundantes ou mal sincronizados; preservar os gatilhos necessários.
- Reduzir o trabalho simultâneo de montagem do Swiper/cards quando a gravação apontar custo de React, layout ou inicialização.
- Ajustar os observers e animações dos cards apenas quando contribuírem de modo mensurável.
- Impedir que CursorTrail inicie seu loop em dispositivos sem ponteiro preciso, caso a guarda seja confirmada no código final.
- Corrigir a seleção de imagens responsivas e os tamanhos declarados com base no viewport real.
- Ajustar scrub, stagger, duração ou quantidade de animações apenas quando o A/B mostrar melhoria real de quadros sem degradar a identidade visual.

### Etapa 4 — Revalidar

- Repetir as mesmas três ou mais execuções e o mesmo percurso usado no baseline.
- Comparar os resultados por janela: antes da seção, montagem e depois da montagem.
- Executar novamente PageSpeed/Lighthouse na Home.
- Conferir que as imagens selecionadas são adequadas ao viewport.
- Validar navegação horizontal do Swiper, botões, links, indicadores, leitores de tela e modo Reduced.
- Fazer teste físico em celular de referência, pois a emulação Chromium não representa perfeitamente GPU, temperatura, memória e taxa de atualização do aparelho.

### Etapa 5 — Documentar e fechar

Registrar os arquivos alterados, motivo técnico, antes/depois das métricas, limitações, testes executados e status dos Actions. Só considerar concluída a auditoria quando a travadinha localizada tiver sido reproduzida, associada a uma causa com evidência e reavaliada depois da correção.

## 7. Critérios de sucesso

- A janela de montagem do carrossel está identificada temporalmente.
- O trace permite distinguir download/parse do chunk, montagem React/Swiper, refresh do ScrollTrigger, layout e animação.
- A quantidade e a duração de frames perdidos durante a montagem diminuem em comparação com o baseline, usando o mesmo aparelho, viewport e percurso.
- Não surgem tarefas longas novas nem regressões relevantes em FCP, LCP, CLS ou interação.
- A navegação vertical e horizontal permanece correta, com a identidade visual e o comportamento Full/Reduced preservados.
- A oportunidade de 14,4 KiB do GTA VI é reavaliada separadamente e a variante baixada corresponde melhor à dimensão exibida.

Não será usado um único score de Lighthouse como critério de fluidez. A conclusão deve combinar trace, intervalos entre frames, tarefas longas, comportamento visual e repetição do teste.

## 8. Execução da Etapa 2 — instrumentação e capturas corrigidas (28/11/2026)

**Status:** instrumentação implementada e validada; seis capturas corrigidas concluídas: três no preview local e três no deployment Preview da Vercel.

### 8.1 Instrumentação

A camada temporária registra:

- Início, saída e remoção visual do preloader.
- Disparo do IntersectionObserver de `DeferredProjects`, início/fim do import de `ProjetosTeste2` e solicitação/resolução do chunk `ProjetoCarouselMobile`.
- Avaliação do módulo, início do `useLayoutEffect`, inicialização do Swiper (`onBeforeInit` e `onSwiper`) e momento em que os seis slides e imagens estão presentes no DOM.
- Criação da timeline GSAP, pedido de `ScrollTrigger.refresh(true)`, retorno síncrono, eventos reais globais `refreshInit`/`refresh` e callback de prontidão.
- Intervalos RAF, Long Tasks, Long Animation Frames, atribuição do forced style/layout por script, Resource Timing e estado final das imagens.

Os marcos passam por `src/utils/homePerformanceAudit.js`, que apenas encaminha eventos para `window.__HOME_PERF_AUDIT__` quando o coletor existe. Sem o coletor injetado, não instala observadores nem loop de frames. A coleta Playwright só inicia com `?perfAudit=1`.

### 8.2 Protocolo e validação

- Viewport 390 × 844, DPR 3, CPU 4×, latência de 150 ms, download 200 KiB/s e upload 96 KiB/s.
- Três execuções no preview local de produção e três execuções no preview publicado da Vercel.
- `npm run build`: PASS.
- `npm test`: 66/66 testes PASS.
- `npm run lint`: 0 erros; 6 avisos de hooks não corrigidos nesta etapa.
- Deployment Preview do commit de instrumentação: READY.
- As seis capturas terminaram sem erros JavaScript.

**Correção da instrumentação:** a primeira versão do relatório somava apenas o campo de forced style/layout no nível superior do Long Animation Frame. No Chromium usado, o valor relevante estava nos registros `scripts[].forcedStyleAndLayoutDuration`. O agregador foi corrigido para somar e atribuir esses valores por script. Os números abaixo são da nova rodada com a agregação corrigida, não da primeira saída.

### 8.3 Resultados corrigidos

| Métrica (mediana de 3 execuções) | Preview local | Preview Vercel |
|---|---:|---:|
| Intersection de Projetos → carrossel pronto | 1.300 ms | 1.221 ms |
| P95 do intervalo entre frames | 16,8 ms | 16,8 ms |
| P99 do intervalo entre frames | 116,7 ms | 99,9 ms |
| Frames acima de 20 ms | 3 | 2 |
| Long Tasks por execução | 1 | 1 |
| Duração da Long Task | 91–103 ms | 88–89 ms |
| Forced style/layout atribuído a scripts | 48,9–90,3 ms (mediana 59,8 ms) | 50,9–54,3 ms (mediana 52,3 ms) |
| Parte atribuída ao bundle principal | 48,6–88,5 ms | 49,5–52,3 ms |
| Parte atribuída ao callback GSAP | 0,3–1,8 ms | 0,5–2,0 ms |
| Swiper init (`onBeforeInit` → `onSwiper`) | 45,6 ms | 39,6 ms |
| Import de Projetos durante o preloader | 230,2 ms | 211,9 ms |
| Pedido de refresh → evento `refreshInit` | 207,8 ms | 214,1 ms |
| Execução do refresh (`refreshInit` → `refresh`) | 2,8 ms | 3,7 ms |

**Leitura principal:**

1. A tarefa longa foi reproduzida em 6/6 execuções, na janela de montagem/inicialização do carrossel. O P95 próximo de 16,8 ms não mostra o problema sozinho; o P99 chegou a 116,7 ms local e 99,9 ms na preview. Portanto, o custo é concentrado em poucos quadros, o que explica por que uma média ou o score geral do Lighthouse pode parecer bom mesmo quando a entrada do carrossel apresenta uma travadinha.
2. A atribuição de Long Animation Frame coloca a maior parte do forced style/layout no bundle principal da aplicação (aprox. 49–89 ms local; 50–52 ms na preview). A participação atribuída ao callback do GSAP foi bem menor (aprox. 0,3–2 ms). Isso não prova que GSAP nunca contribua, mas nesta janela não sustenta reduzir primeiro a duração das animações.
3. O `ScrollTrigger.refresh(true)` não aparece como causa primária do bloqueio capturado: o evento `refreshInit` ocorre cerca de 208–214 ms após o pedido, mas a execução entre `refreshInit` e `refresh` dura em torno de 3 ms. O intervalo maior corresponde à espera/scheduling do modo seguro, não a 214 ms de trabalho síncrono.
4. O import de Projetos começou cerca de 212–230 ms antes de `preloader:hidden`, devido ao `rootMargin: 1000px`. Logo, parte da preparação é antecipada enquanto o splash está visível. Isso quantifica a sobreposição, mas não comprova que o preloader seja responsável por uma perda de fluidez depois que sai.
5. Na captura da DOM após o carrossel ficar pronto, 2 dos 6 previews de imagem estavam carregados; os quatro restantes continuavam lazy. O relatório agora registra `currentSrc`, `sizes`, `srcSet`, estado de carregamento e dimensões naturais para permitir uma análise de seleção de imagem independente da medição de FPS.

**Conclusão provisória:** há evidência repetida de uma pausa localizada no trabalho de commit/layout React da montagem do carrossel/Swiper. Não há evidência nesta rodada para atribuir o bloqueio principal à execução do `ScrollTrigger.refresh(true)` ou ao callback GSAP, nem para mudar a duração do `scrub` por tentativa.

### 8.4 Próxima etapa

1. Capturar um trace de performance mais detalhado e identificar qual leitura geométrica/operação de layout ocorre no bundle principal durante a montagem.
2. Fazer A/B isolando um único fator por vez na montagem React/Swiper, mantendo GSAP, scrub e refresh inalterados no primeiro teste.
3. Comparar três execuções por variante, com o mesmo aparelho/viewport e protocolo.
4. Só depois avaliar se alguma sequência de animação contribui materialmente para o custo.
5. Repetir o teste em aparelho físico; CPU throttling no Chromium não reproduz completamente GPU, aquecimento, memória ou taxa de atualização do celular.

Nenhuma otimização visual ou de animação foi aprovada nesta etapa. A próxima intervenção deve mirar a operação que gera forced layout durante a montagem, se o trace mais detalhado confirmar a atribuição.

## 9. Execução da Etapa 3 — A/B de montagem do carrossel (28/11/2026)

**Status:** quatro variantes diagnósticas comparadas em três rodadas intercaladas (12 capturas no total). Build de produção aprovado; todas as capturas terminaram sem erros JavaScript.

### 9.1 Variantes controladas

Todas mantiveram a mesma seção, preloader, timeline GSAP, `scrub: 1`, callbacks de prontidão, espera de dois `requestAnimationFrame` e chamada `ScrollTrigger.refresh(true)`. O parâmetro `perfVariant` só é lido quando o coletor foi injetado por `?perfAudit=1`; fora desse contexto, o componente sempre escolhe `full`.

| Variante | Motor do carrossel | Conteúdo dos cartões |
|---|---|---|
| `full` | Swiper original | `ProjetoCard` real |
| `swiper-off` | trilha estática horizontal | `ProjetoCard` real |
| `cards-lite` | Swiper original | cartões diagnósticos simplificados |
| `static-lite` | trilha estática horizontal | cartões diagnósticos simplificados |

Os cartões simplificados retiram, para fins de diagnóstico, a montagem de `ProjetoCard`, incluindo `OptimizedImage`, controles/estados por cartão, IntersectionObserver individual e tween de imagem. Eles não substituem o cartão visual definitivo e não são uma alteração da experiência normal.

A ordem foi intercalada entre as três rodadas para reduzir o viés de aquecimento:

- Rodada 1: `full` → `swiper-off` → `cards-lite` → `static-lite`.
- Rodada 2: `swiper-off` → `cards-lite` → `static-lite` → `full`.
- Rodada 3: `cards-lite` → `static-lite` → `full` → `swiper-off`.

### 9.2 Resultados — mediana de 3 execuções por variante

Protocolo: viewport 390 × 844, DPR 3, CPU 4×, latência 150 ms, download 200 KiB/s, upload 96 KiB/s. Preview local de produção, mesma sessão Chromium e configuração de rede/CPU.

| Métrica | `full` | `swiper-off` | `cards-lite` | `static-lite` |
|---|---:|---:|---:|---:|
| Forced style/layout atribuído | 55,9 ms | 39,0 ms | 32,4 ms | 28,9 ms |
| P95 de intervalo entre frames | 16,8 ms | 16,8 ms | 16,8 ms | 16,8 ms |
| P99 de intervalo entre frames | 116,6 ms | 66,6 ms | 66,7 ms | 33,4 ms |
| Frames acima de 20 ms | 3 | 2 | 2 | 2 |
| Long Tasks por janela (mediana) | 1 | 1 | 1 | 0 |
| Intersection de Projetos → pronto | 1.317 ms | 1.267 ms | 1.241 ms | 1.201 ms |
| Módulo do carrossel → início de `useLayoutEffect` | 99,8 ms | 49,0 ms | 64,6 ms | 11,3 ms |
| Inicialização do Swiper | 43,9 ms | — | 30,1 ms | — |
| Execução de `ScrollTrigger.refresh` | 3,0 ms | 2,5 ms | 2,4 ms | 2,6 ms |

### 9.3 Interpretação

1. **O Swiper contribui.** Mantendo os cartões reais, desligar o Swiper reduziu o forced style/layout mediano de 55,9 ms para 39,0 ms (aprox. 30,2%) e o P99 de 116,6 ms para 66,6 ms.
2. **A árvore completa de cartões também contribui.** Mantendo o Swiper, trocar `ProjetoCard` pela versão diagnóstica leve reduziu o forced style/layout para 32,4 ms (aprox. 42,0% abaixo do original). A inicialização do Swiper caiu de 43,9 ms para 30,1 ms (aprox. 31,4%), indicando que a complexidade do DOM/estilo dos slides também interfere no custo de inicialização.
3. **A combinação explica a maior parte do pico observado.** Com motor e cartões simplificados, o forced style/layout mediano foi 28,9 ms (aprox. 48,3% abaixo do original), P99 33,4 ms e nenhuma Long Task mediana nessa janela.
4. **Há custo residual.** Mesmo em `static-lite`, ainda aparecem aproximadamente 28,9 ms de forced style/layout atribuído sobretudo ao bundle principal. Portanto, não devemos afirmar que Swiper ou ProjetoCard explica 100% do reflow; a próxima análise deve localizar a operação restante no caminho de renderização/layout do React.
5. **A chamada de refresh continua pequena.** Em todas as variantes a execução de `ScrollTrigger.refresh(true)` ficou aproximadamente entre 2,4 e 3,0 ms. Não há motivo, nesta evidência, para removê-la.
6. **O GSAP foi preservado no experimento.** As quatro variantes mantiveram a timeline e o refresh. Os resultados não sustentam reduzir duração, scrub ou identidade visual como primeira intervenção.

A atribuição no pacote instalado do Swiper reforça a hipótese: com `slidesPerView="auto"`, o código percorre os slides e consulta `getComputedStyle()`, largura, paddings e margens para calcular os tamanhos e as grades; também lê dimensões do contêiner. Essa rotina é compatível com forced layout quando ocorre após alterações do DOM/estilo. A leitura do código da biblioteca é evidência do mecanismo; a contribuição quantitativa, por sua vez, vem do A/B acima.

**Conclusão da Etapa 3:** a pausa não é responsabilidade exclusiva do GSAP nem do `ScrollTrigger.refresh`. O A/B mostra contribuições do cálculo de slides do Swiper e da montagem dos cartões reais. A variante estática simplificada é apenas uma referência diagnóstica: não é proposta de substituir a interface.

### 9.4 Validações e limites

- `npm run build`: PASS no commit da instrumentação intercalada.
- `npm test`: 66/66 PASS em validação imediatamente anterior; as últimas mudanças após esse teste foram apenas no runner de auditoria/documentação.
- ESLint: 0 erros; 5 avisos de hooks não relacionados a esta etapa.
- Deployment Preview do commit `6c2521f0ed2ae26fea0b41ff72f53d4a33ffed66`: READY, check Vercel success.
- 12 amostras A/B, todas sem erros JavaScript.
- A taxa de 60 Hz usada para estimar intervalos é uma referência de laboratório; não substitui a observação em aparelho físico.

### 9.5 Próxima etapa

1. Isolar a estratégia de dimensionamento do Swiper: comparar `slidesPerView="auto"` com uma largura/quantidade de slides previsível que preserve a apresentação do coverflow.
2. No `ProjetoCard`, separar em A/B o custo de `OptimizedImage`, IntersectionObserver por cartão e tween GSAP da imagem; não retirar tudo de uma vez.
3. Manter a mesma timeline externa, scrub e refresh para que as variantes comparem somente a operação investigada.
4. Escolher a menor mudança que preserve aparência, acessibilidade, gestos e responsividade, depois validar em aparelho físico.

Nenhuma otimização definitiva foi aplicada nesta etapa. As variantes diagnósticas continuam atrás do coletor e o modo normal permanece `full`.

## 11. Execução da Etapa 4 — dimensionamento do Swiper e decomposição de ProjetoCard (28/11/2026)

**Status:** experiências diagnósticas concluídas; nenhuma otimização definitiva aprovada.

### 11.1 Dimensionamento previsível do Swiper

Foi adicionada a variante temporária `fixed-size`, que substitui `slidesPerView="auto"` por um valor numérico calculado para produzir a mesma largura-alvo de 89vw. A classe fixa de largura do `SwiperSlide` é removida somente nessa variante, permitindo que o próprio Swiper aplique a largura calculada.

| Viewport | Variante | Forced layout (mediana) | P99 dos frames | Frames >20ms | Long Tasks | Inicialização Swiper |
|---|---|---:|---:|---:|---:|---:|
| 390 × 844 | `full` (auto) | 65,4 ms | 100 ms | 3 | 1 | 42,4 ms |
| 390 × 844 | `fixed-size` | 58,2 ms | 100 ms | 1 | 1 | 44,6 ms |
| 440 × 956 | `full` (auto) | 56,7 ms | 116,8 ms | 2 | 1 | 43,8 ms |
| 440 × 956 | `fixed-size` | 54,1 ms | 116,7 ms | 2 | 1 | 42,7 ms |

Três execuções por variante em cada viewport; CPU 4×, latência 150 ms, download 200 KiB/s, upload 96 KiB/s, DPR 3.

**Equivalência visual:** em 390 px, largura renderizada 347,09 px versus alvo 347,10 px; em 440 px, 391,59 px versus alvo 391,60 px. Todos os gestos sintéticos avançaram o slide.

**Interpretação:** a variante numérica preserva a geometria e o gesto, mas não oferece uma redução consistente de custo. A diferença de forced layout foi modesta e o P99 praticamente não mudou; em 440 px, o P99 ficou virtualmente idêntico. Portanto, `fixed-size` não foi promovida ao modo normal. A Home continua em `slidesPerView="auto"`.

### 11.2 Decomposição dos recursos de ProjetoCard

Foram comparadas cinco variantes com Swiper, cartões reais, imagens responsivas e GSAP externo mantidos. Três execuções por variante; 15 amostras válidas no relatório final.

| Variante | Forced layout (mediana) | P99 dos frames | Frames >20ms | Long Tasks |
|---|---:|---:|---:|---:|
| `full` | 84,2 ms | 166,6 ms | 4 | 1 |
| `card-no-observer` | 103,8 ms | 150,0 ms | 4 | 1 |
| `card-no-image-tween` | 93,1 ms | 133,2 ms | 4 | 1 |
| `card-no-image-load-state` | 84,7 ms | 166,7 ms | 3 | 1 |
| `card-optional-work-off` | 99,3 ms | 150,1 ms | 4 | 1 |

Os contadores de instrumentação confirmaram os fatores efetivamente ativados/desativados. No modo original, seis observers e seis tweens foram iniciados. No modo combinado, os dois contadores ficaram em zero. As imagens tiveram duas atualizações de estado `onLoad` por janela de captura no cenário original; na variante sem estado, zero. As 15 amostras terminaram sem erros JavaScript e sem falha no gesto de arraste.

**Interpretação:** retirar o IntersectionObserver por cartão, o tween GSAP da imagem ou ambos não produziu melhora consistente no forced layout ou no número de Long Tasks. A variante sem atualização de estado no `onLoad` também ficou praticamente igual ao original. Não há fundamento para retirar esses recursos da experiência normal.

### 11.3 Observação sobre OptimizedImage

O componente `OptimizedImage` chama `setLoadedSrc()` em `onLoad`, ainda que não exista `placeholderSrc` no uso dos cartões da Home. O teste confirmou que só duas imagens atualizaram o estado durante a janela medida, e suprimiu essas atualizações sem alterar `src`, `srcSet`, `sizes`, dimensões, lazy loading ou callbacks externos.

O resultado de forced layout foi 84,2 ms no original e 84,7 ms sem a atualização. Isso não demonstra um ganho de performance. A possibilidade de condicionar o estado ao uso real de placeholder pode ser uma limpeza de responsabilidade do componente, mas não deve ser anunciada como correção da pausa.

### 11.4 Conclusão da Etapa 4

1. Não adotar `fixed-size`: preserva largura e gesto, mas o ganho de desempenho não foi consistente.
2. Não remover observers dos cartões: o A/B não demonstrou benefício.
3. Não remover tweens GSAP das imagens: além de preservar identidade visual, sua remoção não resolveu a Long Task.
4. Não alterar `OptimizedImage` em produção por motivo de performance com base nesse A/B.
5. O refresh do ScrollTrigger permaneceu na faixa de poucos milissegundos de execução; não é alvo de otimização nesta etapa.
6. As Long Tasks continuaram em todas as variantes (mediana 1). O gargalo remanescente não está explicado apenas pelos três recursos internos dos cartões.

### 11.5 Validações

- `npm run lint`: 0 erros e 4 avisos de hooks existentes em outros componentes.
- `npm test`: 66/66 PASS (6 arquivos).
- `npm run build`: PASS; geração de SEO das rotas e sitemap concluída.
- A coleta final: 15/15 amostras, zero erros JavaScript e zero falhas no arraste.
- Uma tentativa anterior foi encerrada pelo limite de duração do sandbox; o conjunto completo foi reexecutado em uma sessão nova. Os dados parciais da tentativa interrompida não foram usados na tabela final.

## 13. Atribuição da Long Task e inspeção das leituras geométricas (28/11/2026)

**Status:** origem funcional estreitada até a inicialização do Swiper; não foi aplicada otimização definitiva.

### 13.1 Reprodução com atribuição

Nova reprodução local do build de produção, viewport 390 × 844, DPR 3, CPU 4×, latência 150 ms, download 200 KiB/s e upload 96 KiB/s. Três execuções da variante original:

| Métrica | Mediana |
|---|---:|
| Intersection de Projetos → carrossel pronto | 1.297 ms |
| Inicialização do Swiper | 40,6 ms |
| Forced style/layout atribuído na janela | 50,3 ms |
| P99 dos intervalos RAF | 99,9 ms |
| Frames acima de 20 ms | 1 |
| Long Tasks | 1 |
| Execução do refresh (refreshInit → refresh) | 2,5 ms |

As três execuções avançaram o carrossel por gesto e terminaram sem erros JavaScript. Em uma delas o forced layout foi 80,4 ms; as outras ficaram próximas de 50 ms, reforçando que o custo varia entre execuções, mas a Long Task permaneceu presente.

### 13.2 Atribuição por Long Animation Frame

Nos quadros longos, o navegador atribuiu o maior trabalho ao bundle principal, invocado por MessagePort.onmessage. A função GSAP no mesmo quadro teve participação pequena:

- Callback do bundle principal: cerca de 89–95 ms de execução no quadro longo, com aproximadamente 48,5–54,2 ms de forced style/layout.
- Callback GSAP: aproximadamente 9,5–9,7 ms de execução, com cerca de 0,9–1,4 ms de forced style/layout.

Isso reforça que reduzir a duração da animação GSAP não é a primeira intervenção sustentada por evidência.

### 13.3 Mapeamento da pilha de chamadas

Foi feito um build local diagnóstico com sourcemaps e inspeção das APIs geométricas durante a montagem. As pilhas capturadas mostram chamadas do Swiper nesta sequência funcional:

1. swiper-react.mjs — mountSwiper(), chamado pelo useIsomorphicLayoutEffect do wrapper React.
2. swiper-core.mjs — init() e mount(), que consultam direção/estilos do contêiner e wrapper.
3. updateSize() / measureSize() / contentBoxSize(), que consultam dimensões e estilos computados do contêiner.
4. updateSlides(), que percorre os slides e consulta getComputedStyle(slide); no modo slidesPerView=auto, calcula tamanho, padding, margens e box-sizing de cada slide, podendo consultar também clientWidth e offsetWidth.

As pilhas instrumentadas confirmaram consultas repetidas a getComputedStyle do Swiper, wrapper e slides, além de uma leitura de offsetWidth. O sourcemap local mapeou essas funções para os arquivos originais da dependência Swiper. O código fonte confirma o mecanismo de medição; a instrumentação de getters registra chamadas, mas por si só não prova que cada leitura causou flush síncrono. A atribuição quantitativa do forced layout vem do Long Animation Frame.

### 13.4 A/B isolando o Coverflow

Foi adicionada apenas no sandbox uma variante temporária swiper-no-coverflow, mantendo Swiper, seis cartões, imagens, gestos e demais recursos. Três execuções por variante, em ordem intercalada:

| Métrica | full | swiper-no-coverflow |
|---|---:|---:|
| Forced layout (mediana) | 54,9 ms | 52,9 ms |
| P99 dos frames | 116,6 ms | 100,1 ms |
| Frames >20 ms | 2 | 2 |
| Long Tasks | 1 | 1 |
| Inicialização Swiper | 42,1 ms | 38,4 ms |
| Refresh execution | 2,5 ms | 2,8 ms |

Todos os gestos avançaram e não houve erros JavaScript. A diferença de forced layout foi pequena (2 ms), e a Long Task permaneceu. A retirada diagnóstica do Coverflow não explica nem resolve a pausa; não remover o efeito visual.

### 13.5 Conclusão técnica

A evidência aponta para a montagem do Swiper dentro do commit/layout React, especialmente a sequência mount → init → updateSize → updateSlides e as leituras de estilos/dimensões dos slides. A estratégia slidesPerView=auto inclui medições individuais de cada slide, mas o A/B anterior com largura numérica não mostrou melhora de fluidez consistente. O Coverflow também não é a causa principal.

Não é correto afirmar que uma única chamada isolada foi provada como causa de todo o bloqueio. O resultado mais preciso é: o custo se concentra no ciclo de inicialização/medição do Swiper disparado pelo wrapper React; o próximo teste deve isolar o custo do commit React versus a inicialização imperativa do Swiper, sem retirar o efeito visual.

### 13.6 Resultado da ação proposta

A separação entre o commit/layout React e o Swiper.init() foi testada na Etapa 15 por meio de uma variante diagnóstica com Swiper Core. A Etapa 16 decompôs o caminho React/GSAP/ScrollTrigger e apontou contribuição relevante do wrapper Swiper React no intervalo de montagem. Consulte as seções 15 e 16; a validação física ainda está pendente.

## 14. Estado atual e próxima ação

**Estado:** etapas de instrumentação e diagnóstico 2 a 7 concluídas. A Etapa 15 separou o commit React da inicialização do Swiper Core; a Etapa 16 isolou as fases e apontou o wrapper swiper/react como contribuinte relevante para o custo adicional de montagem. A validação manual no aparelho, informada pelo usuário em 28/11/2026, foi satisfatória.

**Decisão atual:** Swiper Core com inicialização adiada passa a ser o caminho mobile padrão. O wrapper swiper/react fica disponível exclusivamente para auditorias A/B explícitas, por exemplo ?perfAudit=1&perfVariant=full. Preservados Coverflow, os seis cartões, os efeitos GSAP, scrub, contador, som e ScrollTrigger.refresh(). Não reduzir animações nem remover recursos visuais.

**Próxima ação:** monitorar a versão Core no uso real e repetir as medições de fluidez e as verificações globais das quatro rotas após a alteração. Se surgir regressão, comparar novamente com a variante full sem reverter preventivamente os efeitos visuais.

**Registro histórico da etapa (28/11/2026):** naquele momento, `main` e `dev` estavam fora do escopo e ainda não havia merge ou PR. Posteriormente, a auditoria foi integrada por PR #39 em `dev` e promovida à produção por PR #40 em `main` (09/12/2026).

## 15. Execução da Etapa 6 — separar commit React e inicialização do Swiper (28/11/2026)

### 15.1 Variante experimental

Foi criada a variante diagnóstica core-init-next-frame em src/pages/home/layouts/ProjetoCarouselMobile.jsx.

- O React monta os mesmos seis slides e os mesmos ProjetoCard.
- O markup usa as classes Swiper equivalentes (swiper, swiper-wrapper, swiper-slide).
- O Swiper Core é construído com init: false e inicializado após dois callbacks requestAnimationFrame, permitindo uma oportunidade de pintura entre o commit dos slides e a inicialização.
- Mantidos EffectCoverflow, slidesPerView: auto, centralização, spaceBetween: 16, grabCursor, velocidade de 500 ms, som no primeiro gesto, contador, GSAP, scrub e ScrollTrigger.refresh(true).
- O caminho padrão full continua usando Swiper/SwiperSlide de swiper/react; a variante Core só existe quando o coletor está presente (?perfAudit=1&perfVariant=core-init-next-frame).
- A limpeza cancela os frames pendentes, destrói a instância Core e remove os listeners de refresh.

Também foram adicionados marcadores para construção da instância, espera até o frame separado, início/fim de init() e primeiro frame posterior. O script scripts/measure-home-carousel-performance.mjs passou a resumir cada janela separadamente.

### 15.2 Protocolo A/B

- **Ambiente:** vite preview local, build de produção do próprio commit de trabalho.
- **Execuções:** 3 por variante, total de 6; ordem alternada por rodada (full/Core, Core/full, full/Core).
- **Viewport:** 390 × 844, DPR 3.
- **CPU:** throttling 4×.
- **Rede:** latência 150 ms, download 200 KiB/s, upload 96 KiB/s.
- **Variantes:** full (wrapper React atual) e core-init-next-frame (Core imperativo adiado).
- A comparação não foi executada em aparelho físico. Ela isola as estratégias em Chromium sob emulação; a validação física continua pendente.

### 15.3 Medianas das três execuções

| Métrica | full | core-init-next-frame | Variação |
|---|---:|---:|---:|
| Projetos → carrossel pronto | 1.451,3 ms | 1.422,6 ms | −2,0% |
| Inicialização Swiper medida | 44,0 ms | 21,7 ms | −50,7% |
| Forced style/layout na janela completa | 57,2 ms | 34,6 ms | −39,5% |
| P95 entre frames | 16,8 ms | 16,8 ms | igual |
| P99 entre frames | 116,6 ms | 50,0 ms | −57,1% |
| Frames acima de 20 ms | 3 | 3 | igual em contagem mediana |
| Long Tasks na janela | 1 | 1 | sem redução |

Medições adicionais exclusivas da variante Core:

- Construção da instância com init: false: 4,9 ms.
- Espera até a chamada de init(): 17,6 ms.
- Execução síncrona de SwiperCore.init(): 22,8 ms.
- init() até o primeiro frame seguinte: 18,0 ms; P99 da janela: 33,3 ms; uma amostra de frame acima de 20 ms.
- Execução efetiva do ScrollTrigger.refresh(): aproximadamente 2,9 ms.

### 15.4 Integridade visual e interação

- As seis amostras de cada variante registraram zero erros JavaScript.
- Os seis testes de gesto avançaram corretamente do slide 0 para o slide 1.
- Ambas as variantes renderizaram seis slides.
- A largura medida foi 347,09 px para o slide, diante do alvo de 347,10 px, nas duas estratégias.
- Os efeitos do Coverflow, os cartões reais e os seis observers/tweens de imagem permaneceram ativos.

### 15.5 Interpretação e limites

A inicialização adiada apresentou melhora na janela completa; portanto, a hipótese de que o wrapper React e o init() síncrono concentravam parte do custo foi sustentada. A queda de P99 e forced layout foi consistente nas três amostras Core.

A melhora, porém, é **parcial**:

1. Uma Long Task permanece em ambas as variantes.
2. A janela anterior à inicialização Core ainda registra forced layout mediano de aproximadamente 34,6 ms, atribuído pelo Long Animation Frame ao bundle principal da aplicação.
3. A chamada síncrona de SwiperCore.init() ainda dura aproximadamente 22,8 ms, e o quadro posterior também pode ultrapassar 20 ms.
4. O tempo total até a seção ficar pronta melhora pouco (cerca de 29 ms); a maior vantagem aparece na distribuição dos quadros e na quantidade de layout forçado.

Assim, o experimento não prova que toda a pausa percebida foi removida, nem autoriza substituir permanentemente swiper/react. Ele demonstra que separar os ciclos melhora o pico de trabalho observado, mas ainda há custo no callback principal/React-layout e um frame caro após init().

### 15.6 Validações

- npm run build: PASS.
- npm run lint: 0 erros; 4 avisos preexistentes em MenuDesktop.jsx, MenuMobile.jsx, logoLoop.jsx e MinhaTrajetoria.jsx. O aviso novo do hook experimental foi resolvido incluindo useCoreDeferredInit nas dependências.
- npm test: 66/66 testes em 6 arquivos PASS.
- git diff --check: PASS.
- Nenhuma alteração em package.json/lockfile; Playwright e dependências Linux foram instalados apenas no sandbox de auditoria.

**Decisão registrada ao fim da Etapa 15 (antes da decomposição da Etapa 16 e da validação manual):** manter a variante Core apenas como ferramenta diagnóstica até completar a investigação. Essa decisão foi supersedida pelas Etapas 16 e 17; o estado vigente é Core como caminho mobile padrão, com swiper/react reservado ao A/B explícito. Não reduzir animações nem remover GSAP/ScrollTrigger.


## 16. Execução da Etapa 7 — decomposição do commit React, GSAP e ScrollTrigger (28/11/2026)

### 16.1 Instrumentação adicionada

Foram acrescentados marcadores de auditoria, todos encaminhados pelo coletor ativado por ?perfAudit=1:

- ProjetoCard.jsx: início e conclusão da execução da função de render de cada cartão.
- OptimizedImage.jsx: início e conclusão da função de render das imagens identificadas com auditLabel="project-card".
- ProjetoCarouselMobile.jsx: início/fim da conexão dos listeners de refresh; entrada no gsap.context; callback de contexto; início/fim dos quatro gsap.set; criação da timeline que registra o ScrollTrigger; população dos tweens; conclusão do contexto.
- measure-home-carousel-performance.mjs: separa a janela do primeiro render dos seis cartões, a janela das seis imagens, o intervalo entre o último render de imagem/cartão e o useLayoutEffect pai, as fases GSAP/ScrollTrigger e a inicialização/primeiro frame do Swiper.

A cronometria de cada componente foi calculada no runner a partir dos timestamps dos marcadores, fora dos componentes. Não foi colocado performance.now() diretamente no render React.

### 16.2 Protocolo A/B

- 3 execuções por variante, total de 6, com ordem alternada: full/Core, Core/full, full/Core.
- Build de produção servido por vite preview local.
- Viewport 390 × 844, DPR 3, CPU 4×, latência 150 ms, download 200 KiB/s e upload 96 KiB/s.
- Variantes full (Swiper React) e core-init-next-frame (markup de slides montado pelo React e Swiper Core inicializado depois).
- Os seis cartões e as seis imagens foram marcados em cada execução inicial.

### 16.3 Resultados — mediana de três execuções

| Métrica | full | core-init-next-frame | Variação aproximada |
|---|---:|---:|---:|
| Projetos → carrossel pronto | 1.480,6 ms | 1.445,4 ms | −2,4% |
| Janela forced style/layout da montagem | 56,1 ms | 35,3 ms | −37,1% |
| P99 entre frames | 116,7 ms | 66,5 ms | −43,0% |
| Long Tasks na janela | 1 | 1 | sem redução |
| Último render de ProjetoCard → useLayoutEffect | 67,1 ms | 38,5 ms | −42,6% |
| Último render de OptimizedImage → useLayoutEffect | 67,0 ms | 37,4 ms | −44,2% |
| gsap.set | 9,1 ms | 9,0 ms | praticamente igual |
| Criação da timeline/ScrollTrigger | 4,1 ms | 4,0 ms | praticamente igual |
| gsap.context completo | 14,5 ms | 14,2 ms | praticamente igual |
| ScrollTrigger.refresh() efetivo | 2,6 ms | 2,9 ms | praticamente igual |
| Inicialização Swiper medida | 42,2 ms | 20,1 ms | −52,4% |

A execução isolada das funções de render dos seis ProjetoCard e das seis OptimizedImage totalizou poucos milissegundos. O tempo decorrido entre marcadores de início/fim de toda a lista é maior porque inclui o agendamento e o processamento dos descendentes pelo React; esse intervalo não deve ser confundido com tempo de CPU somado das funções dos componentes.

### 16.4 Atribuição dos Long Animation Frames

Nos seis ensaios, o frame longo da montagem incluiu um script do bundle principal (index-*.js) invocado por MessagePort.onmessage. No pacote scheduler instalado, esse callback está ligado a performWorkUntilDeadline, mecanismo usado para executar trabalho agendado pelo React.

- Em full, o script MessagePort do bundle principal apresentou duração entre aproximadamente 92 e 110 ms nas amostras que continham a Long Animation Frame da montagem; o forced style/layout associado ao script ficou entre aproximadamente 49 e 69 ms.
- Em core-init-next-frame, a duração correspondente ficou entre aproximadamente 56 e 71 ms; forced style/layout entre aproximadamente 32 e 39 ms.
- A callback GSAP apareceu como FrameRequestCallback separada em capturas anteriores, com duração próxima de 5 ms e forced style/layout desprezível (aproximadamente 0,1–0,3 ms).

Essa atribuição reforça que o trabalho caro está no callback do bundle principal/Scheduler que engloba a montagem/commit React e os efeitos síncronos do componente; não aponta a duração da animação GSAP como causa principal.

**Limite de atribuição:** o navegador entrega forcedStyleAndLayoutDuration por script/Long Animation Frame, não por cada marcador interno. Como o mesmo callback de 60–110 ms cruza o fim do render dos cartões, o commit DOM, o useLayoutEffect e parte da inicialização, não é correto distribuir os 32–69 ms de forced layout entre essas subfases como se fossem medições independentes. Os marcadores delimitam o tempo decorrido de cada fase, mas não fornecem uma pilha de chamadas por leitura geométrica.

### 16.5 Interpretação

1. O intervalo entre a conclusão dos renders dos cartões/imagens e o useLayoutEffect pai foi cerca de 29 ms menor na variante Core. Como os cartões, imagens, GSAP e geometria foram preservados, isso aponta para custo do wrapper swiper/react e sua integração/montagem dos slides no ciclo React.
2. O gsap.context, gsap.set e a criação do ScrollTrigger tiveram duração praticamente igual nas duas variantes. Não há evidência para reduzir as animações ou remover o Coverflow.
3. O callback MessagePort/Scheduler continua sendo a origem observada da Long Animation Frame; na variante Core, a janela ainda contém uma Long Task e forced layout.
4. A separação Core melhora o pico, mas não remove por completo os quadros perdidos. A montagem com wrapper React parece contribuir para uma parte substancial do custo adicional.

**Conclusão:** a hipótese mais forte passa a ser o custo de integração do wrapper swiper/react no commit/montagem dos slides, e não o GSAP/ScrollTrigger em si. Isso é uma indicação consistente de A/B, não prova de que uma única leitura de estilo isolada explique toda a pausa.

### 16.6 Validações e decisão

- npm run build: PASS.
- npm run lint: 0 erros; 4 avisos preexistentes em MenuDesktop.jsx, MenuMobile.jsx, logoLoop.jsx e MinhaTrajetoria.jsx.
- npm test: 66/66 PASS.
- git diff --check: PASS.
- Em todas as seis execuções, os seis slides foram renderizados, os gestos avançaram e não houve erros JavaScript.

**Decisão registrada ao fim da Etapa 16 (antes da validação manual):** manter core-init-next-frame apenas como variante diagnóstica até comparar visualmente no aparelho físico. Essa decisão foi posteriormente atualizada pela Etapa 17, depois que o usuário realizou os testes na preview e informou resultado satisfatório. A decisão vigente é adotar Swiper Core como padrão mobile; consulte a seção 17.


## 17. Promoção do Swiper Core para o fluxo mobile padrão (28/11/2026)

### 17.1 Validação manual no aparelho

Após a disponibilização da variante core-init-next-frame na preview, o usuário realizou os próprios testes no aparelho e informou resultado satisfatório. A validação manual foi considerada suficiente para promover o fluxo, mantendo a instrumentação A/B para comparação futura.

**Limite do registro:** não foi fornecido um relatório numérico do aparelho (FPS, modelo, versão do navegador ou gravação); portanto, o resultado é registrado como validação funcional/visual informada pelo usuário, não como benchmark quantitativo independente.

### 17.2 Alteração aplicada

A função getCarouselDiagnosticVariant agora seleciona core-init-next-frame quando não existe coletor de auditoria. O mesmo padrão é usado como fallback se a auditoria estiver ativa sem um perfVariant válido.

- A navegação normal monta os slides com React, constrói Swiper Core com init:false e inicializa após a oportunidade de pintura já validada.
- O modo swiper/react é mantido para A/B explícito com ?perfAudit=1&perfVariant=full.
- Os demais perfVariants diagnósticos permanecem disponíveis somente quando o coletor de auditoria está ativo.
- O markup, a largura dos slides, o Coverflow, a centralização, o espaço entre slides, a velocidade de 500 ms, os gestos, o contador, o som e a sequência GSAP/ScrollTrigger foram preservados.
- Não houve alteração de main ou dev.

### 17.3 Verificações técnicas

- npm run build: PASS; geradas as quatro rotas SEO.
- npm run lint: 0 erros; permanecem 4 avisos preexistentes de dependências de Hooks em MenuDesktop.jsx, MenuMobile.jsx, logoLoop.jsx e MinhaTrajetoria.jsx.
- npm test: 66/66 testes em 6 arquivos PASS.
- git diff --check: PASS.
- Smoke Playwright local, viewport 390×844 e DPR 3: visitante sem parâmetros selecionou core-init-next-frame; os modos explícitos full e core-init-next-frame também foram selecionados corretamente. Nas três variantes, seis slides foram montados, o Swiper foi inicializado, a classe Coverflow estava presente, a largura dos slides ficou em ~347,09 px (89vw) e não houve erros JavaScript.
- A/B pós-promoção em uma execução por variante confirmou o funcionamento dos dois modos. Essa amostra única é smoke test, não deve ser comparada como novo benchmark estatístico.
- A validação manual no aparelho foi realizada pelo usuário na preview antes desta promoção. A nova implantação Preview da branch ainda será a confirmação integrada da alteração padrão.

**Decisão:** Swiper Core é o fluxo mobile padrão. swiper/react permanece apenas como controle experimental A/B; não deve ser selecionado para visitantes sem auditoria.


## 18. Auditoria integral pós-preloader — Home (30/11/2026)

### 18.1 Protocolo e ambiente

A auditoria percorreu a Home inteira após a remoção do preloader, incluindo Hero/Stack, Projetos e footer. O objetivo foi separar a fluidez da montagem do carrossel da experiência de rolagem nas demais partes da página.

- **Preview:** https://portfolio-9y9zx2p0u-kleber-goncalves-s-projects.vercel.app/
- **Branch:** feat/auditoria-multirota; HEAD analisado 7b2a70355c7e9872ad7d79c1dd4a4e3bd7bfeff4 (snapshot de documentação; código da aplicação permanece no commit 2ac7cebe4b2fa56237ed6b8b9803a3c65c390b29).
- **Mobile:** viewport 390×844, DPR 3, CPU 4×, latência 150 ms, download 200 KiB/s e upload 96 KiB/s. Três percursos completos com gestos verticais touch simulados por Chromium/CDP.
- **Desktop:** viewport 1440×900, DPR 1, CPU sem throttling artificial e rede sem throttling. Três percursos completos com rolagem.
- A coleta de frames começou depois da saída do preloader e de uma espera de estabilização de 800 ms. As medianas abaixo são de três execuções em navegador automatizado; não são medições de FPS de um aparelho físico.
- O scroll chegou ao fim da página em 3/3 execuções mobile e 3/3 desktop. A altura final mobile foi 3.044 px; a altura final desktop foi verificada em cada execução, sem falha de navegação.

### 18.2 Resultados por seção

Intervalo entre callbacks de requestAnimationFrame; menor é melhor. P95 representa a experiência predominante e P99 expõe os picos raros.

| Ambiente / seção | P95 | P99 | Maior intervalo observado (mediana) |
|---|---:|---:|---:|
| Mobile — página inteira | 16,8 ms | 33,4 ms | 116,6 ms |
| Mobile — Hero/Stack | 16,8 ms | 66,6 ms | 116,6 ms |
| Mobile — Projetos | 16,8 ms | 33,3 ms | 33,4 ms |
| Mobile — footer | 16,8 ms | 16,8 ms | 33,4 ms |
| Desktop — página inteira | 16,8 ms | 33,3 ms | 33,4 ms |
| Desktop — Hero/Stack | 16,8 ms | 33,4 ms | 33,4 ms |
| Desktop — Projetos | 16,7 ms | 16,8 ms | 16,8 ms |
| Desktop — footer | 16,8 ms | 16,8 ms | 33,3 ms |

**Leitura:** o P95 permanece próximo de um quadro de 60 Hz nas duas plataformas. No mobile, porém, o P99 do Hero/Stack sobe para 66,6 ms e há picos acima de 100 ms. Projetos e footer permanecem mais estáveis. Isso indica que o principal foco remanescente não é a montagem do carrossel, mas o trecho Hero/Stack no mobile.

### 18.3 Long Tasks, Long Animation Frames e estabilidade

- **Mobile:** mediana de 4 Long Tasks por percurso, maior tarefa mediana de 70 ms; mediana de 5 Long Animation Frames, com P95 e máximo medianos de 105,9 ms.
- Nos três maiores Long Animation Frames armazenados por execução, os scripts do bundle principal index-*.js concentraram a maior parte dos tempos e do forced style/layout. Também apareceram scripts de ProjetoCarouselMobile, GSAP e Footer. A soma mediana do forced style/layout reportado nos scripts desses três frames foi 102,5 ms.
- **Limite de atribuição:** esses dados identificam trabalho síncrono do bundle principal e leituras/recalculos de layout na janela dos frames longos, mas não provam que um componente isolado seja a causa. O navegador não fornece uma atribuição completa de cada leitura geométrica aos marcadores React/GSAP.
- **Desktop:** nenhuma Long Task foi observada nos três percursos; houve uma Long Animation Frame mediana, com máximo mediano de 50 ms.
- CLS observado: 0 nas três execuções de cada viewport.
- Não houve erro JavaScript, falha de requisição nem overflow horizontal em nenhum dos seis percursos.
- **Imagens mobile:** 10 elementos encontrados, 6 carregados e nenhum quebrado. Quatro imagens de cartões fora da área visível continuaram sem src selecionado, comportamento compatível com o carregamento diferido; não foram classificadas como falhas.
- **Imagens desktop:** 9/9 carregadas, sem falhas.
- O Swiper mobile inicializou seis slides em 3/3 execuções. No desktop, a versão de layout não usa o Swiper mobile; a ausência dessa instância é esperada.

### 18.4 Revalidação A/B do carrossel no preview

Foi repetido o A/B no mesmo preview, com três execuções por variante, ordem intercalada e condições mobile 390×844, DPR 3, CPU 4×, latência 150 ms e download de 200 KiB/s.

| Métrica (mediana) | swiper/react (Full) | Swiper Core |
|---|---:|---:|
| Projetos até carrossel pronto | 1.268,5 ms | 1.221,6 ms |
| Inicialização do Swiper | 44,3 ms | 23,0 ms |
| Forced style/layout na montagem | 56,2 ms | 38,9 ms |
| P95 de frame na janela de montagem | 16,7 ms | 16,8 ms |
| P99 de frame na janela de montagem | 116,7 ms | 50,1 ms |
| Frames acima de 20 ms | 1 | 2 |
| Long Tasks na janela da montagem | 1 | 1 |

A variante Core reduziu a inicialização em aproximadamente 48%, o forced style/layout em aproximadamente 31%, o P99 em aproximadamente 57% e o tempo até o carrossel ficar pronto em aproximadamente 47 ms. O P95 ficou praticamente igual; a contagem de frames acima de 20 ms variou em números absolutos muito pequenos (1 contra 2), e uma Long Task permaneceu em ambas.

**Decisão:** manter Swiper Core como padrão mobile. A comparação atual reforça a decisão da Etapa 17, sem afirmar que o carrossel eliminou todos os picos do percurso completo.

### 18.5 Hipótese remanescente e limites

O código de SeclogsMobile.jsx contém três faixas LogoLoop, cada uma com animação própria por requestAnimationFrame, além de timelines GSAP/ScrollTrigger. As faixas já usam pauseDuringScroll, mas sua contribuição para os picos do Hero/Stack ainda não foi isolada de forma confiável.

Uma tentativa adicional de A/B pausando apenas o movimento das faixas não foi concluída pelo ambiente temporário e, portanto, **não entra nas conclusões**. Não se deve atribuir a causa às LogoLoop, ao GSAP, ao Lenis ou ao próprio React sem novo teste controlado.

A otimização de entrega de imagem estimada pelo PageSpeed em aproximadamente 14,4 KiB para a captura do GTA VI continua sendo uma oportunidade separada. Ela não foi alterada nesta rodada e não explica, por si só, os picos de frame observados durante a rolagem.

### 18.6 Estado e próximos passos

- **Carrossel mobile:** melhoria confirmada por A/B e validação funcional/visual informada pelo usuário em aparelho físico. Core permanece padrão no preview.
- **Home inteira:** auditoria automatizada concluída, mas a fluidez total ainda não pode ser declarada resolvida. O Hero/Stack mobile é o foco remanescente.
- **Próxima investigação:** isolar o custo das três LogoLoop e dos ScrollTrigger de SeclogsMobile sem remover a identidade visual; medir antes/depois no mesmo percurso.
- **Validação física pendente:** repetir o percurso completo no aparelho do usuário após eventual otimização. O teste automatizado em Chromium não substitui essa etapa.
- **Oportunidade separada:** revisar a imagem GTA VI e o dimensionamento responsivo para endereçar a economia estimada de 14,4 KiB.
- Na data desta rodada (30/11/2026), esta etapa era somente uma auditoria e ainda não havia merge. Posteriormente, a implementação foi integrada por PR #39 e publicada na `main` pelo PR #40; consulte a Etapa 25 da auditoria multirrota.
