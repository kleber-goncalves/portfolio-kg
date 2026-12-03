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
