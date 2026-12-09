# Auditoria de qualidade após a separação das páginas

## Objetivo

Estabelecer uma linha de base verificável de Performance, SEO, Acessibilidade e UI/UX para todas as rotas do portfólio, sem alterar a aplicação antes de identificar os problemas.

## Rotas cobertas

A fonte única das rotas é `src/data/seoRoutes.json`:

| Rota | Página |
|---|---|
| `/` | Home |
| `/projetos` | Projetos |
| `/sobre` | Sobre |
| `/contato` | Contato |

Quando possível, os testes devem consumir essa configuração, evitando manter uma segunda lista independente de rotas.

## Matriz de testes

### Performance

- Lighthouse mobile: 4 rotas, 3 execuções por rota.
- Lighthouse desktop: 4 rotas, 3 execuções por rota.
- Os artefatos mobile e desktop são separados para facilitar comparação.
- O diagnóstico de JavaScript cobre cada rota em quatro cenários: desktop inicial, desktop percorrido, mobile inicial e mobile percorrido.
- A primeira linha de base mantém o limite mínimo de Performance em 60/100. O limite deve ser revisto somente depois de coletar e interpretar os resultados de todas as rotas.

### SEO

- A auditoria estática verifica o HTML gerado de cada rota, incluindo title, description, canonical, Open Graph, Twitter Cards, JSON-LD de WebPage e presença no sitemap.
- Lighthouse SEO é executado em mobile e desktop nas quatro rotas.
- O teste de navegação SPA percorre os links do site e confirma que title, description, canonical, Open Graph, Twitter title e JSON-LD acompanham a rota, sem duplicação de metadados.

### Acessibilidade

- Axe percorre página inteira e estado de menu aberto em desktop e mobile para cada rota.
- Lighthouse Accessibility é executado em mobile e desktop para todas as rotas.
- As verificações semânticas existentes continuam ativas: landmarks, H1, nomes acessíveis de links/botões, rótulos de navegação e botões de ícone.
- Falhas WCAG devem ser corrigidas na interface; não devem ser ocultadas por exclusões ou redução arbitrária do escopo.
- Os testes automatizados não substituem navegação somente por teclado, leitores de tela, zoom/reflow e avaliação humana.

### UI/UX e responsividade

- Carregamento direto de todas as rotas em desktop 1365×900, mobile 390×844 e mobile compacto 360×800.
- Verificação de overflow horizontal, landmarks, H1 visível, atributos alt, metadados, erros JavaScript não tratados e falhas de recursos da mesma origem.
- Navegação SPA de Home → Projetos → Sobre → Contato → Home em desktop e pelo menu mobile.
- Capturas de tela completas por rota e viewport ficam disponíveis nos artefatos do GitHub Actions.
- Alvos interativos menores que 24×24 px são registrados para revisão, sem reprovação automática: critérios WCAG de tamanho de alvo possuem exceções contextuais.
- Erros de console são registrados para triagem. Uma captura de tela e uma medição geométrica não substituem a revisão humana de hierarquia, legibilidade, estética e facilidade de uso.

## Workflows envolvidos

- `.github/workflows/lighthouse-performance.yml`: matriz de Performance Lighthouse.
- `.github/workflows/accessibility-seo.yml`: Lighthouse de Acessibilidade/SEO e Axe.
- `.github/workflows/analyze-js-runtime-coverage.yml`: cobertura de JavaScript em todas as rotas e cenários.
- `.github/workflows/route-uiux-audit.yml`: carregamento de rotas, responsividade, navegação SPA e screenshots.

## Interpretação dos indicadores

- LCP, FCP, TBT, CLS, Speed Index, transferência e quantidade de recursos devem ser analisados por rota e dispositivo.
- TBT de laboratório não deve ser apresentado como INP. INP precisa de dados de campo ou instrumentação de eventos reais.
- LCP medido em laboratório ajuda a comparar cenários, mas não substitui a classificação de Core Web Vitals em dados de campo.
- Código não executado durante um cenário de cobertura não é automaticamente código morto. Interações e estados alternativos precisam ser exercitados antes de remover ou dividir módulos.

## Problemas já conhecidos antes desta matriz

- A auditoria Axe anterior registrou contraste de texto `#656565` sobre `#0D0D0D`, com razão aproximada de 3,33:1, abaixo de 4,5:1 para texto normal. Esse achado deve continuar visível até ser corrigido e revalidado.
- O Lighthouse mobile anterior da Home apresentou LCP de laboratório próximo a 3,8–3,9 s. A matriz ampliada permitirá verificar se o comportamento se repete nas páginas separadas.

Esses dados são referências históricas; não devem ser misturados com medições de novos commits ou apresentados como resultado da matriz atual.

## Sequência de trabalho

1. Executar a matriz completa e guardar os artefatos.
2. Classificar falhas por severidade, rota e viewport.
3. Corrigir primeiro erros funcionais, acessibilidade e problemas que prejudiquem conteúdo ou navegação.
4. Otimizar performance com base nos gargalos medidos, não apenas em números isolados de cobertura.
5. Reexecutar a matriz e comparar os resultados com a linha de base.
6. Revisar manualmente screenshots e fluxos com teclado antes de considerar a auditoria encerrada.

## Escopo de Git

Todo o trabalho desta auditoria deve permanecer em `feat/auditoria-multirota` até revisão e aprovação. Não fazer alterações diretas em `main` ou `dev`.


## Etapa 19 — Auditoria e correções da página Projetos (03/12/2026)

### Escopo e arquivos alterados

A análise específica da rota `/projetos` foi realizada na branch `feat/auditoria-multirota`. A linha de base histórica de 25/11/2026 foi preservada, sem sobrescrever medições antigas.

Arquivos de aplicação e auditoria alterados:

- `src/pages/projetos/layouts/ProjetoCatalogo.jsx`
- `scripts/audit-route-uiux.mjs`

Commits de implementação:

- `f6dcce8` — corrigir contraste durante a entrada dos cards e melhorar semântica do catálogo.
- `e60c31d` — corrigir a normalização de espaços no teste de rótulos.
- `bf9f6c7` — tentativa de alinhar o nome acessível dos filtros ao texto visível.
- `65b8290` — remover o `aria-label` manual para que o nome venha do conteúdo nativo do botão.
- `eb238cf` — tornar o teste UI/UX capaz de consultar o nome acessível calculado pelo papel do botão.

A sincronização automática de contexto/documentação criou commits `docs(ai-context)` posteriores. O HEAD da branch deve ser consultado antes de qualquer nova alteração.

### Achados e correções

1. **Contraste durante a animação dos cards:** os cards mobile começavam com opacidade zero, deixando textos e chips temporariamente com contraste insuficiente enquanto entravam na tela. A opacidade inicial do reveal foi alterada para 0,9, tanto no estado inicial do componente quanto no `gsap.set`. O deslocamento vertical e a animação permanecem preservados; não foi removida a identidade visual.
2. **Nome acessível dos filtros:** o `aria-label` manual foi removido. O nome acessível passa a ser calculado a partir do conteúdo nativo do botão (categoria e contagem formatada), sem sufixo adicional que possa divergir do texto visível. Cada filtro continua referenciando a lista com `aria-controls="lista-projetos"`.
3. **Anúncio de atualizações:** a região viva foi retirada do contêiner que contém os dez cards. O resumo de resultados passou a ser o único anúncio, com `role="status"`, `aria-live="polite"` e `aria-atomic="true"`.
4. **Regressão automatizada:** o teste UI/UX consulta o nome acessível calculado pelo papel do botão via Playwright `getByRole`, rejeita `aria-label` manual e verifica o vínculo com a lista e a semântica do resumo.

### Validação executada

- `npm test`: **66 testes aprovados em 6 arquivos**.
- `npm run lint`: **0 erros e 4 avisos** de dependências de hooks em componentes existentes; os avisos não são do catálogo de Projetos.
- `npm run build`: aprovado; as quatro páginas/rotas SEO e o sitemap foram gerados.
- UI/UX funcional de Projetos: na execução anterior, os testes de filtro, paginação, quantidade de itens e estado `aria-pressed` passaram em desktop 1365×900 e mobile 390×844. A checagem final do nome acessível foi refinada após o Lighthouse ainda apontar sete incompatibilidades: a versão atual remove o `aria-label` manual e testa o nome nativo por `getByRole`. A nova execução está identificada pelo workflow `47181763066` e ainda precisa concluir para confirmar a correção final.
- Geometria/capturas: desktop 1365×900, mobile 390×844 e mobile compacto 360×800; sem overflow horizontal, com um H1 e um main visíveis, imagens com alt e nenhum controle do catálogo abaixo de 24 px.
- Na primeira rodada Lighthouse posterior à correção de opacidade (commit `f6dcce8`), as três medições mobile de Projetos marcaram Acessibilidade **100/100** e zero achados de `color-contrast`. Na rodada seguinte, ainda foram encontrados sete casos de `label-content-name-mismatch`. A tentativa de alinhamento por `aria-label` não resolveu o alerta; em `65b8290`, o atributo manual foi removido e a auditoria de Acessibilidade/SEO `47181601228` passou a revalidar o nome acessível nativo.
- A auditoria UI/UX global continua com status de falha por um timeout no teste de recuperação do formulário de **Contato**, em desktop e mobile. Os testes de Projetos passaram; não atribuir essa falha ao catálogo.
- No momento do registro, os workflows de Acessibilidade/SEO `47181601228` e Performance `47181601280` (aplicação após remoção do `aria-label`) e UI/UX `47181763066` (teste nativo final) ainda estão em execução. Não declarar encerrada a validação final dos rótulos até coletar os relatórios dessas rodadas.

### Performance: gargalo ainda aberto

No relatório de linha de base, o elemento LCP de `/projetos` é o parágrafo de descrição do cabeçalho (`[data-route-entrance="description"]`). A decomposição observada foi aproximadamente 453 ms de TTFB, zero de atraso/tempo de carregamento do recurso e cerca de 4,29 s de atraso de renderização (aproximadamente 90% do LCP).

Na primeira rodada após as correções, o LCP mobile permaneceu na faixa aproximada de 4,71–4,79 s. A pontuação de Performance variou entre 74 e 75. Essa rodada não basta para concluir que a alteração de acessibilidade causou regressão de performance; os resultados finais do commit `bf9f6c7` devem ser consultados separadamente.

**Próximo experimento:** isolar a animação de entrada da rota `/projetos` em um A/B controlado, mantendo os mesmos viewports, rede, CPU e sequência de navegação. Avaliar `useRouteEntrance` e o momento de liberação do conteúdo, sem alterar globalmente o Preloader ou remover animações antes de obter evidência. O elemento LCP é texto, portanto a investigação prioritária é de renderização, não de compressão de imagens dos cards.

### Preview e integridade de branches

- O build/testes locais de produção do GitHub Actions passaram.
- A Vercel recusou a criação manual de um novo Preview devido ao limite diário da API (`api-deployments-free-per-day`, recurso limitado por 24 horas). Não há confirmação de um Preview correspondente ao commit final `bf9f6c7`; o Preview anterior pertence a um commit mais antigo e não deve ser apresentado como a versão atual.
- Nenhum deploy de produção foi feito.
- `main` e `dev` não foram alteradas. Não houve PR nem merge.


### Revisão nativa do nome acessível (03/12/2026)

A última implementação remove o `aria-label` dos filtros. O navegador e as tecnologias assistivas passam a calcular o nome pelo conteúdo real do botão (categoria e contagem). O teste Playwright consulta esse nome via `getByRole`, aceita apenas a correspondência com o rótulo visível e garante que não foi introduzido outro `aria-label` redundante.

A execução automatizada específica desta revisão ainda está em andamento; até sua conclusão, o problema de `label-content-name-mismatch` fica **em revalidação**, não marcado como resolvido.


## Etapa 20 — Experimentos A/B de entrada e Preloader na página Projetos (09/12/2026)

### Objetivo

Investigar o LCP persistentemente alto da rota `/projetos`, cujo elemento candidato é o parágrafo de descrição do cabeçalho (`[data-route-entrance="description"]`). A linha de base de 03/12 indicava LCP mobile e desktop próximo de 4,74 s, com aproximadamente 90% do LCP classificado como atraso de renderização.

Foram executados dois experimentos separados. Nenhuma alteração foi aplicada ao comportamento padrão da experiência; as variantes dependem de parâmetros explícitos de auditoria e são restritas à rota `/projetos`.

### A/B 1 — animação GSAP da descrição

- Commit de implementação: `21ceb3d` — `test(perf): isolar animação do LCP em Projetos`.
- Variante normal: animações completas.
- Variante estática: apenas o parágrafo de descrição fica fora do timeline GSAP; preloader, título, demais movimentos e conteúdo continuam iguais.
- Coleta: três pares intercalados por viewport; mobile e desktop. Artefatos do workflow `48353420745`.
- Parâmetro diagnóstico: `?auditProjectsDescription=static`.

**Resultado:** não houve ganho de LCP consistente. A diferença mediana pareada (estático menos normal) foi aproximadamente 0 ms no mobile e -19 ms no desktop, variações pequenas diante de LCP próximo de 4,7–4,8 s. O atraso de renderização permaneceu elevado.

**Decisão:** manter a animação da descrição. O teste não sustenta removê-la nem encurtá-la como estratégia de otimização do LCP.

### A/B 2 — Preloader global

- Commits de implementação e correção do teste: `e388161` e `72aeac9`.
- Variante normal: Preloader atual, sem alteração.
- Variante sem Preloader: o componente retorna antes de iniciar o preparo, bloquear o `body` ou renderizar o overlay; a lógica de entrada GSAP da rota continua ativa.
- A condição só é ativada em `/projetos` com `?auditProjectsPreloader=off`; demais rotas e acessos normais mantêm o Preloader.
- Coleta: três pares intercalados por viewport; mobile e desktop. Workflow independente `48355158732`, concluído com sucesso.
- A normalização de `/projetos/` foi corrigida em `72aeac9` antes de aceitar a execução final. A primeira execução no commit `e388161` foi descartada por esse defeito no teste de caminho.

#### Medições — mobile

| Métrica | Preloader normal (mediana) | Sem Preloader (mediana) | Diferença mediana pareada (off − normal) |
|---|---:|---:|---:|
| LCP | 4.745,9 ms | 4.737,0 ms | ~0 ms |
| FCP | 3.298,5 ms | 2.603,8 ms | -393 ms |
| TBT | 30,5 ms | 43,0 ms | +13 ms |
| Atraso de renderização do LCP | 656,4 ms | 666,5 ms | +23 ms |

O FCP foi antecipado na variante sem Preloader, mas o LCP praticamente não se moveu. O TBT mediano ficou ligeiramente maior sem Preloader, e um dos três testes off registrou TBT de 238 ms; isso reforça que a diferença do FCP não deve ser convertida automaticamente em conclusão sobre fluidez.

#### Medições — desktop

| Métrica | Preloader normal (mediana) | Sem Preloader (mediana) | Diferença mediana pareada (off − normal) |
|---|---:|---:|---:|
| LCP | 4.758,0 ms | 4.738,6 ms | -19 ms |
| FCP | 3.294,8 ms | 2.909,9 ms | -385 ms |
| TBT | 41,5 ms | 38,0 ms | -8 ms |
| Atraso de renderização do LCP | 654,4 ms | 652,0 ms | -2 ms |

Um único par desktop apresentou um outlier na variante sem Preloader: LCP de 6.672 ms, FCP de 6.372 ms, TBT de 0 ms e atraso de renderização de 6.218 ms. O relatório não registrou aviso de execução. Os outros dois testes off tiveram LCP de 4.739 ms e 4.737 ms. A causa do outlier não foi identificada; ele foi preservado no registro e não foi descartado silenciosamente. A mediana pareada continua indicando apenas ~19 ms de diferença, insuficiente para sustentar ganho real de LCP.

**Decisão:** não remover nem alterar o Preloader global com base nesta auditoria. A variante sem Preloader antecipa o FCP em aproximadamente 0,39 s nos dois viewports, mas não resolve o LCP; é um trade-off distinto e não prova que o Preloader seja responsável pelo atraso do maior conteúdo.

### Interpretação conjunta

Os dois experimentos reduziram, um por vez, as duas causas inicialmente suspeitas — animação do parágrafo e Preloader — sem produzir melhora material do LCP. Em todas as variantes, o elemento LCP continuou sendo o parágrafo de descrição do cabeçalho.

A evidência aponta agora para a fase de disponibilização/montagem inicial do conteúdo da rota, e não para a animação GSAP desse parágrafo nem exclusivamente para o overlay de carregamento. Isso ainda é uma direção de investigação, não uma causa-raiz comprovada.

### Próximo experimento recomendado

Instrumentar a rota `/projetos` para registrar, com `performance.mark/measure`:

1. início da navegação e resposta do documento;
2. início/fim do carregamento e avaliação do chunk da rota;
3. primeiro commit/montagem do componente `Projetos`;
4. execução de `onRouteReady("/projetos")`;
5. início/fim da saída do `RouteTransitionPreloader`, quando aplicável;
6. primeiro paint e evento LCP, incluindo o elemento candidato.

Em seguida, testar separadamente o fluxo inicial de `Suspense`/lazy route e o momento de liberação do conteúdo, sem remover animações. Evitar modificar `Preloader`, `RouteTransitionPreloader` e `useRouteEntrance` simultaneamente, pois isso impediria atribuir qualquer ganho a uma causa específica.

### Validação e integridade do repositório

- Workflow Unit Tests `48355158520`: sucesso — **74 testes em 8 arquivos**, lint com zero erros e quatro avisos anteriores de dependências de hooks, build aprovado.
- Lighthouse Performance Route Matrix `48355158923`: **sucesso** em todas as rotas no commit `72aeac9`, atendendo aos gates configurados.
- A/B Preloader `48355158732`: **sucesso**, com artefatos mobile e desktop publicados.
- UI/UX `48355158811`: falha apenas nos timeouts de recuperação do formulário de Contato em desktop e mobile. Os testes específicos de Projetos (sete filtros, nome acessível, região de status, paginação e estado ativo) passaram.
- Acessibilidade/SEO `48355166605`: zero erros estáticos de SEO. Axe sem grupos de violações em `/projetos` desktop/mobile, incluindo menu aberto. As violações restantes são `color-contrast` nos quatro elementos do formulário em `/contato`.
- Preview Vercel da branch `feat/auditoria-multirota`: READY no commit de documentação `4415b840`; URL: `https://portfolio-j1kqux3sc-kleber-goncalves-s-projects.vercel.app`.
- Nenhuma alteração foi feita em `main` ou `dev`; nenhum PR, merge ou deploy de produção foi realizado.


## Etapa 22 — Instrumentação de runtime da montagem do catálogo e do Preloader (09/12/2026)

### Objetivo e escopo

Foi adicionada uma instrumentação temporária e opt-in à branch `feat/auditoria-multirota` para medir o engasgo percebido durante a montagem da lista no mobile e observar o Preloader global na entrada direta em Projetos. O modo normal da aplicação não inicia o coletor nem seus observers.

Ativação exclusivamente em `/projetos`:

`?auditProjectsRuntime=1`

O coletor completo é importado dinamicamente apenas quando o parâmetro está ativo. A coleta automática termina após aproximadamente 20 segundos e publica o resultado em `window.__PROJECTS_RUNTIME_AUDIT__`, além de registrar um resumo no console.

### Eventos e métricas registrados

- Timing de navegação do documento: responseStart/responseEnd, DOM interactive, DOMContentLoaded e loadEventEnd.
- Início e resolução do import lazy do chunk de Projetos.
- Commit do componente `Projetos`, chamada de `onRouteReady` e commit dos cards do catálogo.
- Quantidade de projetos em memória, categorias disponíveis, página/categoria ativa e número de cards efetivamente montados.
- Início/fim das importações de GSAP/ScrollTrigger usadas pelo reveal mobile.
- Quantidade de timelines/cards e gatilhos associados à seção de Projetos.
- Duração síncrona de `ScrollTrigger.refresh()` inicial e do refresh após atualização de filtro/página.
- Início/fim das importações globais de Lenis/GSAP/ScrollTrigger e inicialização do Lenis/ticker.
- Início, logo pronto, saída e remoção do Preloader global.
- Montagem, prontidão, início de saída e conclusão do `RouteTransitionPreloader` em navegações SPA.
- Long tasks via PerformanceObserver, quando suportado.
- Amostras de intervalos entre requestAnimationFrame, gaps superiores a 32 ms e 50 ms, maior intervalo, média e p95.
- Contagem de eventos de scroll e recursos JavaScript same-origin mais demorados.

A instrumentação de frames e long tasks só fica ativa na janela diagnóstica. O arquivo do coletor é separado do bridge leve e não é carregado na navegação normal.

### Interpretação e limitações

- Esta etapa instrumenta; não altera a quantidade de cards, paginação, animações, Preloader ou motor de scroll.
- O resultado dos 20 segundos é uma amostra da sessão e depende das interações realizadas durante o período. Para medir a primeira rolagem, o usuário precisa rolar a lista durante a coleta.
- O registro do Preloader é feito na entrada direta em Projetos; o mesmo componente global é compartilhado pelas rotas, mas a execução desta etapa ainda não representa uma matriz de medições físicas de todas as páginas.
- O contador de frames é um indicador aproximado baseado em requestAnimationFrame, não uma medição de FPS de hardware nem um rastreamento completo de frames compostos pela GPU.
- O tempo medido em torno de `ScrollTrigger.refresh()` é o tempo síncrono da chamada; trabalho posterior agendado pelo navegador pode não estar integralmente dentro dessa duração.
- O coletor dinâmico adiciona uma pequena carga somente ao modo diagnóstico; seus próprios recursos são listados no relatório para tornar esse custo visível.

### Arquivos alterados/adicionados

- `src/utils/projectsRuntimeAudit.js`: bridge opt-in e carregamento dinâmico do coletor.
- `src/utils/projectsRuntimeAuditCollector.js`: coleta de timings, long tasks, frames, scroll e recursos.
- `src/utils/test/projectsRuntimeAudit.test.js`: testes de ativação isolada por rota/parâmetro.
- `src/App.jsx`: import lazy de Projetos e marcos de prontidão/transição.
- `src/pages/projetos/Projetos.jsx`: marcos de commit e chamada `onRouteReady`.
- `src/pages/projetos/layouts/ProjetoCatalogo.jsx`: commit de cards, inicialização GSAP, contagem de triggers e duração dos refreshes.
- `src/components/Preloader.jsx`: etapas do Preloader global.
- `src/components/RouteTransitionPreloader.jsx`: fases do overlay de transição SPA.
- `src/components/SmoothScroll.jsx`: importação/inicialização do Lenis e ticker GSAP.

### Validação parcial

- O primeiro build do commit `6c3273a` falhou por um escape incorreto de expressão regular no bridge do coletor. O erro foi localizado pelo log do workflow `48365144671`; a revisão foi corrigida com normalização por `endsWith()/slice()` e inspeção de `URL.pathname`.
- No workflow `48365375487`, o build de produção foi **aprovado** após a correção; a etapa Lighthouse foi cancelada durante a execução por uma atualização posterior da branch. Não considerar essa execução como matriz Lighthouse concluída.
- Os workflows Unit Tests, Acessibilidade/SEO e UI/UX da revisão mais recente ainda precisam ser conferidos antes de declarar a instrumentação validada integralmente.
- O Preview Vercel do commit `c3d22e9` foi criado em estado `QUEUED` na última consulta; ainda não havia URL validada em estado READY para teste físico.
- Nenhuma alteração funcional de otimização foi feita. `main` e `dev` permanecem intocadas; não houve PR, merge ou deploy de produção.

### Próxima coleta

1. Quando o Preview correspondente ao commit instrumentado estiver `READY`, abrir `/projetos?auditProjectsRuntime=1`.
2. Durante os primeiros 20 segundos, deixar a lista inicial montar e fazer a primeira rolagem.
3. Exportar `window.__PROJECTS_RUNTIME_AUDIT__` do console do Chrome.
4. Comparar a sequência e duração dos eventos, long tasks e gaps de frames, distinguindo a preparação do Preloader, o chunk da rota e a criação dos gatilhos.
5. Repetir no Samsung Galaxy A14 4G. Depois, realizar medição específica do Preloader compartilhado nas demais rotas mobile.
6. Só então escolher uma alteração de performance e repetir a matriz automatizada.



### Complemento da coleta e validação após revisão do lint (09/12/2026)

O coletor foi ampliado para observar também `paint` e `largest-contentful-paint`, mantendo os candidatos LCP (instante, renderTime, loadTime, tamanho e identificação do elemento) e os tempos de first-paint/first-contentful-paint no objeto `window.__PROJECTS_RUNTIME_AUDIT__`.

A medição de commit do catálogo foi ajustada para ler `performance.now()` dentro do `useLayoutEffect`, depois do commit do React. Não se mede nem se altera `ref.current` durante o render, respeitando as regras de pureza do React.

- Workflow Unit Tests `48366405538`: **sucesso** — 78 testes em 9 arquivos; ESLint com zero erros e quatro avisos preexistentes em componentes fora da instrumentação; build de produção concluído.
- O Preview correspondente ao commit `0112b44cda552f6fdf27eff85214895d41989643` está **READY**: `https://portfolio-8wbgjf5lt-kleber-goncalves-s-projects.vercel.app`.
- A rota de diagnóstico `/projetos?auditProjectsRuntime=1` respondeu **HTTP 200** no Preview.
- Workflows Performance `48366405659`, Acessibilidade/SEO `48366405710`, UI/UX `48366405600` e análise de JavaScript `48366405840` ainda estavam em execução no momento desta atualização. Não os declarar concluídos até consultar seus resultados finais.
- A coleta no Samsung Galaxy A14 4G permanece pendente; Lighthouse mobile não substitui a medição física.



### Etapa 23 — Instrumentação de runtime da página Sobre (09/12/2026)

Foi adicionado um diagnóstico opt-in para `/sobre?auditSobreRuntime=1`. A bridge e o coletor são carregados dinamicamente somente quando essa rota é aberta com o parâmetro explícito.

A coleta registra:
- carregamento do chunk da rota e dos chunks das seções adiadas;
- interseção, montagem, atualização de ScrollTrigger e prontidão das seções;
- imagem do Hero: `currentSrc`, `srcSet`, `sizes`, dimensões naturais e Resource Timing;
- configuração de animações e contagem de ScrollTriggers por seção e no documento;
- nós desktop/mobile da linha do tempo, tempo dos cálculos geométricos e dos refreshes inicial/de redimensionamento;
- Navigation Timing, paint/FCP, candidatos LCP, long tasks, layout shifts, recursos same-origin, scroll e intervalos de requestAnimationFrame durante 20 segundos.

A instrumentação não altera valores de animação, breakpoints ou estratégia de carregamento. A referência normal é a mesma rota sem o parâmetro. O relatório fica em `window.__SOBRE_RUNTIME_AUDIT__` e pode ser finalizado automaticamente após 20 segundos ou manualmente com `window.__finishSobreRuntimeAudit__()`.


## Etapa 24 — Revalidação após header responsivo de Contato e revisão geral (09/12/2026)

### Escopo e implementação

- Branch: `feat/auditoria-multirota`.
- Commit funcional do header: `e4b8729` (`feat(contact): add responsive contact page hero`) e `b79c68a` (`feat(contact): use custom responsive contact hero`).
- Teste responsivo: `54c3362` (`test(contact): verify responsive hero portrait layout`).
- Componente específico: `src/pages/contato/layouts/ContatoHero.jsx`; integração: `src/pages/contato/Contato.jsx`.
- A composição usa o retrato otimizado da página Sobre com variantes WebP, dimensões `clamp(4.5em, 6.5vw, 8em)` e recorte circular. Desktop: título à esquerda e retrato à direita. Mobile: retrato à esquerda e título à direita.
- O workflow UI/UX confirmou o cenário `contact-hero-responsive-layout` nos viewports Desktop 1365×900 e Mobile 390×844, incluindo lado da foto, dimensões, círculo e alt.

### Validações funcionais e de layout

- [Unit Tests — run 48377658511](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48377658511): sucesso em testes unitários, ESLint e build no commit `54c3362`.
- [Route UI UX Audit — run 48377658598](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48377658598): falhou em duas checagens `form-interaction-execution`, desktop e mobile. As duas expiram no fluxo de nova tentativa do formulário depois do sucesso simulado.
- O relatório registrou 12 cenários diretos, oito navegações SPA e 28 checagens funcionais. Todos os cenários diretos mantiveram um `main` e um H1 visíveis, sem imagem sem alt e sem overflow horizontal.
- Nas duas execuções de interação, validação do nome, validação do e-mail, habilitação do botão com quatro campos válidos, envio de sucesso simulado e posicionamento responsivo do header passaram. A falha acontece depois do sucesso, quando a automação preenche o formulário novamente e aguarda até 10 segundos pelo botão habilitado.
- **Causa-raiz não confirmada:** o relatório não prova se o problema é estado do componente, reset nativo ou sincronização do teste. Não aumentar apenas o timeout; adicionar diagnóstico do DOM/validade/estado e separar falha real de corrida da automação. Nenhum envio real ao Basin ocorreu.

### Acessibilidade e SEO

- [Accessibility and SEO Audit — run 48377583987](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48377583987): todas as etapas concluíram com sucesso, incluindo Lighthouse mobile/desktop e Axe.
- O relatório Axe não encontrou violações nas rotas e estados examinados. Alguns candidatos aparecem como `incomplete` (contraste e atributos ARIA); são pontos para inspeção manual, não violações comprovadas.
- A correção anterior dos marcadores de Contato (`text-steel/70` para `text-steel`, commit `0085d5b`) está validada: a pendência histórica de contraste dos quatro números foi resolvida e não deve continuar marcada como pendente.
- A auditoria estática de SEO aprovou os metadados por rota, canonical, Open Graph/Twitter, JSON-LD e sitemap. Permanece um aviso: o conteúdo principal React depende de JavaScript e não está totalmente pré-renderizado no HTML estático.
- A verificação geométrica registrou um controle de menu desktop da Home com dimensão 0×0; não gerou falha. Revisar se está fora da ordem de foco quando invisível.

### Performance — matriz de 09/12/2026

Três execuções por rota e viewport. Valores medianos observados nos artefatos; gate desktop 60/100.

| Rota | Mobile Performance | Mobile LCP | Desktop Performance | Desktop LCP |
|---|---:|---:|---:|---:|
| `/` | 84 | 4,064 s | 59 | 7,799 s |
| `/projetos` | 75 | 4,765 s | 60 | 4,754 s |
| `/sobre` | 70 | 7,370 s | 59 | 7,443 s |
| `/contato` | 88 | 3,383 s | 62 | 3,980 s |

- [Lighthouse Performance Route Matrix — run 48377584810](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48377584810): workflow terminou com falha porque Home e Sobre ficaram abaixo do gate desktop. Projetos atingiu o limite de 60; Contato ficou acima.
- Home desktop: o LCP é o retrato `/_optimized/hero/euNv-original.webp`, e Lighthouse indicou que não foi descoberto no HTML inicial. O HTML inclui preload de `kleber-goncalves-320.webp`, diferente do retrato selecionado. Um relatório representativo distribuiu LCP em aproximadamente 6% TTFB, 35% atraso da requisição, 1% transferência e 57% atraso de renderização.
- Sobre: o LCP é o retrato `euNvEnvt-640.webp`; Lighthouse também marcou a requisição como não descobrível no HTML inicial, apesar do preload responsivo existente. Em uma execução representativa, cerca de 6% TTFB, 27% atraso de requisição, menos de 1% de transferência e 67% atraso de renderização.
- Projetos: o elemento LCP é o parágrafo de descrição do header; uma execução desktop atribuiu aproximadamente 90% do LCP ao atraso de renderização.
- Contato: a requisição LCP foi considerada descobrível no documento inicial, com mediana 62 desktop e 88 mobile.
- Não remover animações com base nesses resultados isolados. Alinhar descoberta de recursos e investigar montagem/renderização com experimentos separados.

### JavaScript e runtime coverage

- [Analyze Unused JavaScript — run 48377583896](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48377583896): relatório de cobertura gerado com sucesso.
- O relatório aponta partes não executadas em percursos específicos, incluindo módulos GSAP/ScrollTrigger, Motion, DotLottie e Lenis. Cobertura de runtime não equivale a código morto; usar como mapa de investigação.
- A primeira tela de Contato foi estimada em aproximadamente 240,7 KiB gzip de JavaScript carregado no percurso do relatório. Avaliar divisão por rota e imports globais antes de qualquer remoção.

### Próximas etapas

1. Investigar o estado do formulário depois de `form.reset()` e a reabilitação do botão, com instrumentação do DOM e testes de sucesso/falha/reenvio.
2. Corrigir o preload/descovery da imagem LCP da Home desktop, confirmando a variante realmente selecionada.
3. Investigar o preload e o atraso de renderização da imagem LCP de Sobre.
4. Investigar o atraso de renderização do parágrafo LCP de Projetos.
5. Revisar o JavaScript inicial por rota, preservando funcionalidades e medindo economia real.
6. Fazer inspeção manual por teclado/leitor de tela e teste físico no Samsung Galaxy A14 4G.
7. Consultar `docs/PLANO-MELHORIAS-FUTURAS.md` para as oportunidades de produto e manutenção.

### Integridade do trabalho

- Preview Vercel READY utilizado como referência da auditoria, no commit documental `c23016e` anterior a estas atualizações: [portfolio-cqskxnnuy-kleber-goncalves-s-projects.vercel.app](https://portfolio-cqskxnnuy-kleber-goncalves-s-projects.vercel.app/). É um Preview da branch, não produção.
- Todas as mudanças desta etapa de documentação permanecem na branch `feat/auditoria-multirota`.
- `main` e `dev` não foram alteradas; não houve PR, merge nem deploy de produção.


## Etapa 25 — Integração na main e auditorias pós-merge (09/12/2026)

### Integração e publicação

- **PR #39:** [feat: atualizar portfólio e consolidar auditoria multirrota](https://github.com/kleber-goncalves/portfolio-kg/pull/39), integração da feature em `dev`, merged em 09/12/2026; merge commit `bc47c462a02ad174c3fa25f26a1fc6aa50dd365e`.
- **PR #40:** [release: integrar dev em main](https://github.com/kleber-goncalves/portfolio-kg/pull/40), integração de `dev` em `main`, merged em 09/12/2026; merge commit `bd53540afefe5987ce655413d89ea446ca1245bd`.
- Na verificação de release, `dev` estava em `f2c8e4fd480605fbc3ce577afef1d784d3616996`, `main` em `bd53540afefe5987ce655413d89ea446ca1245bd`; ambas compartilhavam a árvore `bca2e3481fdf9dca3bb284815545e3aba59cda7b`.
- **Produção Vercel:** deployment `dpl_6pfYu3dpZV8s8D7LeeeHabwrKJzK`, READY, branch `main`, SHA `bd53540afefe5987ce655413d89ea446ca1245bd`. URL: https://portfolio-7qq3910i0-kleber-goncalves-s-projects.vercel.app/.

### Checks executados sobre o código promovido

Os workflows abaixo executaram no commit funcional `bc47c462...`, incorporado pelo PR #40 com a mesma árvore de aplicação. Não confundir essa revisão de código com commits documentais de sincronização/merge posteriores.

| Verificação | Run | Resultado |
|---|---|---|
| Unit Tests | [48382980288](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980288) | Sucesso. |
| Acessibilidade e SEO | [48382980148](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980148) | Sucesso; 81 checks aprovados, 1 aviso e nenhum grupo de violação Axe. |
| Lighthouse Performance Route Matrix | [48382980257](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980257) | Sucesso; medianas abaixo. |
| Route UI/UX Audit | [48382980170](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980170) | Falha limitada ao retry do formulário após sucesso simulado, desktop e mobile. |
| Analyze JavaScript Bundle | [48382980217](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980217) | Sucesso. |
| Analyze Unused JavaScript | [48382980185](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980185) | Sucesso; relatório disponível. |
| Optimize project images | [48382980276](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980276) | Sucesso. |
| Deferred Section and Project Code Splitting | [48382980364](https://github.com/kleber-goncalves/portfolio-kg/actions/runs/48382980364) | Sucesso. |

### Performance — Lighthouse

Três execuções por rota e viewport; medianas nos artifacts do run `48382980257`.

| Rota | Mobile Performance | Mobile LCP | Desktop Performance | Desktop LCP |
|---|---:|---:|---:|---:|
| `/` | 81 | 4,326 s | 60 | 7,791 s |
| `/projetos` | 79 | 4,739 s | 61 | 4,739 s |
| `/sobre` | 73 | 7,381 s | 59 | 7,441 s |
| `/contato` | 85 | 3,665 s | 67 | 3,383 s |

O workflow terminou com sucesso, mas a mediana desktop de Sobre foi 59. Os LCPs de Home e Sobre continuam altos; analisar cada rota individualmente.

### Acessibilidade e SEO

- Axe: zero grupos de violações nos estados examinados nas quatro rotas e estados de menu analisados.
- O relatório estático registrou 81 verificações aprovadas e um aviso. O corpo React continua dependente de JavaScript no HTML inicial; considerar pré-renderização/SSG como investigação.
- Houve um aviso de ausência de botão visível chamado “Abrir menu” em um viewport; revisar manualmente visibilidade e ordem de foco.
- A revisão manual com teclado/leitor de tela e o teste físico em aparelho continuam necessários.

### UI/UX — falha conhecida do formulário

No run `48382980170`, o header responsivo do Contato passou: desktop com retrato circular à direita do título e mobile com retrato à esquerda. A validação dos campos e habilitação inicial do botão também passaram.

Duas checagens `form-interaction-execution` falharam após o envio de sucesso simulado, quando a automação tentou preencher o formulário novamente. O `page.waitForFunction` expirou após 10 segundos aguardando o botão habilitado, em desktop e mobile. **A causa-raiz não está confirmada**; pode envolver reset do formulário, estado React ou sincronização da automação. Não resolver apenas elevando o timeout. Os testes usam respostas simuladas e não fizeram envio real ao Basin.

### Pendências

1. Investigar o retry do formulário com diagnóstico de valores, validade nativa, estado do botão e quantidade de POSTs simulados.
2. Continuar a otimização do LCP de Home e Sobre, preservando identidade visual e comparando medianas.
3. Investigar o LCP do parágrafo de descrição de Projetos sem remover animações sem evidência.
4. Concluir teste físico no Samsung Galaxy A14 4G e inspeção manual de acessibilidade.
5. Não inferir código morto somente por cobertura incompleta nem declarar fluidez integral da Home resolvida apenas pelo workflow.
