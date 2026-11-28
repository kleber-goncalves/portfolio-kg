# Plano de auditoria de fluidez da Home

> **Status:** PLANEJADO — instrumentação e diagnóstico antes de otimizações
> **Data de registro:** 28/11/2026
> **Repositório:** kleber-goncalves/portfolio-kg
> **Branch de trabalho:** feat/auditoria-multirota
> **Commit-base verificado:** 711eb68a46e39e346bfe7ac8a62e23b744930517
> **Rota sob análise:** /
> **Preview de referência:** https://portfolio-jfap511ch-kleber-goncalves-s-projects.vercel.app/
> **Escopo inicial:** Home, com prioridade para a experiência mobile e para a entrada na seção de projetos/carrossel.

## 1. Objetivo

Investigar e melhorar a fluidez percebida enquanto a pessoa navega pela Home **depois que o preloader inicial terminou e saiu da tela**.

A separação por páginas tinha como expectativa reduzir o trabalho necessário para montar a Home. A auditoria deve verificar se isso se traduz em uma navegação mais leve e estável, principalmente em aparelhos móveis de menor capacidade.

O objetivo não é simplesmente reduzir o tempo até o primeiro conteúdo aparecer. O foco é evitar quedas de quadros, pausas perceptíveis e trabalho excessivo na thread principal durante a rolagem, a montagem de componentes e a entrada no carrossel de projetos.

## 2. Regras e limites

1. Trabalhar somente em feat/auditoria-multirota.
2. Não alterar main nem dev, não fazer merge e não abrir PR sem solicitação expressa.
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

## 8. Execução da Etapa 2 — instrumentação e primeira coleta (28/11/2026)

**Status:** instrumentação implementada, build/testes aprovados e seis capturas concluídas: três no preview local de produção e três no deployment Preview da Vercel.

### 8.1 Marcos registrados

A instrumentação temporária marca:

- Início, saída e remoção visual do preloader.
- Entrada do IntersectionObserver de `DeferredProjects`.
- Início e resolução do import de `ProjetosTeste2`.
- Solicitação e resolução do chunk `ProjetoCarouselMobile`.
- Avaliação do módulo, início do `useLayoutEffect`, criação da timeline GSAP e momento em que o DOM dos slides/imagens já está disponível.
- Início da inicialização do Swiper (`onBeforeInit`) e conclusão (`onSwiper`), com fallback da quantidade de slides.
- Pedido de `ScrollTrigger.refresh(true)`, retorno síncrono da chamada e eventos globais reais `refreshInit`/`refresh`.

Os marcos passam por `src/utils/homePerformanceAudit.js`, que apenas encaminha eventos para `window.__HOME_PERF_AUDIT__` quando o coletor existe. Sem coletor injetado, não instala observadores nem loop de frames.

### 8.2 Coleta pelo Playwright

Novo script: `scripts/measure-home-carousel-performance.mjs`.

- Instala o coletor via `context.addInitScript` antes dos scripts da aplicação.
- Só ativa a coleta quando a URL usa `?perfAudit=1`.
- Mede intervalos entre frames por `requestAnimationFrame`.
- Observa `longtask` e `long-animation-frame`, incluindo atribuição a scripts e `forcedStyleAndLayoutDuration` por script.
- Registra eventos de rolagem, Resource Timing dos chunks e uma fotografia do estado das imagens no DOM (URL selecionada, sizes/srcSet, carregamento e dimensões naturais).
- Segmenta o tempo de import de Projetos que ocorre enquanto o preloader ainda está visível, o carregamento dos chunks, a montagem até o pronto, a inicialização do Swiper e o pedido/início/conclusão do refresh.
- Protocolo: 390 × 844, DPR 3, CPU 4×, latência de 150 ms, download 200 KiB/s, upload 96 KiB/s, três execuções por alvo.
- Relatórios JSON completos: `artifacts/home-carousel-performance/`.

### 8.3 Resultados medidos

| Métrica (mediana de 3 execuções) | Preview local | Preview Vercel |
|---|---:|---:|
| Intersection de Projetos → carrossel pronto | 1.321 ms | 1.217 ms |
| P95 do intervalo entre frames durante esse intervalo | 16,8 ms | 16,7 ms |
| P99 do intervalo entre frames | 100,1 ms | 100,0 ms |
| Frames acima de 20 ms | 2 | 2 |
| Long Tasks no intervalo | 1 | 1 |
| Maior Long Task observada por execução | 94–105 ms | 93–96 ms |
| Long Animation Frame observado por execução | 110–131 ms | 115–122 ms |
| Forced style/layout atribuído aos scripts do Long Animation Frame | 52,3–56,0 ms | 50,8–57,4 ms |
| Swiper init (`onBeforeInit` → `onSwiper`) | ~43,6 ms | ~41,6 ms |
| Pedido de refresh → evento `refreshInit` | ~211 ms | ~214 ms |
| Execução de refresh (`refreshInit` → `refresh`) | ~2,3 ms | ~2,8 ms |

**Leitura principal:**

1. O padrão foi reproduzido nas seis execuções: uma tarefa longa de aproximadamente 93–105 ms durante a janela de montagem/inicialização do carrossel, acompanhada de um Long Animation Frame de aproximadamente 110–131 ms. Em todos os ensaios remotos e locais houve um intervalo de frame de aproximadamente 100–117 ms na janela; isso é compatível com a travadinha percebida na entrada do carrossel, embora a automação não substitua a observação de um painel físico.
2. A atribuição disponível no `long-animation-frame` localizou aproximadamente 50–57 ms de style/layout forçado no chunk de entrada React da aplicação. A parcela atribuída ao callback do GSAP ficou pequena (aproximadamente 0,2–1,6 ms de style/layout forçado). Isso **não absolve GSAP de todo custo**, mas nesta captura ele não foi o principal responsável pelo reflow prolongado.
3. O `ScrollTrigger.refresh(true)` não aparece como causa primária do bloqueio observado: o início real do refresh ocorreu cerca de 203–219 ms depois do pedido, e a execução medida ficou em aproximadamente 0,7–3 ms. O intervalo maior é a espera/scheduling da modalidade segura, não 214 ms de processamento do refresh.
4. `DeferredProjects` foi solicitado aproximadamente 162–218 ms antes de `preloader:hidden`, por causa do `rootMargin: 1000px`. Isso confirma que o import começa enquanto o splash ainda está visível. A sobreposição será medida explicitamente no relatório; por si só, não prova que o preloader causa a travadinha depois de sair.
5. A mediana P95 ficou próxima de 16,7 ms, mas o P99 perto de 100 ms. Isso mostra por que uma média ou P95 isolado poderia esconder a pausa localizada. Os intervalos foram medidos pela taxa simulada de 60 Hz e são proxies; a taxa real de atualização de aparelhos de 90/120 Hz requer medição específica.

**Conclusão provisória:** a prioridade de investigação passa a ser o trabalho de commit/layout React do carrossel e a medição de geometria que ocorre durante essa montagem. Não há evidência nesta coleta para começar reduzindo a duração das animações ou removendo `ScrollTrigger.refresh(true)`.

### 8.4 Validações

- `npm run build`: PASS.
- `npm run lint`: 0 erros; 6 avisos de hooks (registrados, não corrigidos nesta etapa de instrumentação).
- `npm test`: 66/66 testes PASS.
- Deployment Preview da Vercel para o commit de instrumentação: READY.
- Playwright: três execuções no preview local e três no preview Vercel, sem erros JavaScript.
- A instalação inicial do Chromium no sandbox exigiu instalar as dependências de sistema via Playwright; depois disso a coleta concluiu normalmente.

### 8.5 Próxima etapa

1. Usar o trace/atribuição do Long Animation Frame para localizar a operação geométrica do commit React/Swiper que causa forced layout.
2. Fazer A/B isolando apenas o trabalho de montagem/Swiper, sem mudar a animação GSAP e sem remover o refresh.
3. Repetir o protocolo de três execuções em cada variação.
4. Depois comparar em celular físico, pois CPU throttling no Chromium não reproduz exatamente GPU, aquecimento, memória ou refresh rate do aparelho.

Nenhuma otimização visual ou de animação foi aprovada ainda. A próxima intervenção deve mirar a operação que gera forced layout durante a montagem, se o trace mais detalhado confirmar o mesmo comportamento.

## 9. Estado atual e próxima ação

**Estado:** plano e pontos de instrumentação implementados na branch; a primeira captura Playwright permanece pendente. O estado medido deve ser anexado ao documento depois da execução.

**Próxima ação autorizada:** executar `scripts/measure-home-carousel-performance.mjs` contra a preview com `?perfAudit=1` e revisar o JSON gerado. Não aplicar otimizações preventivas antes de obter a coleta específica da montagem.
