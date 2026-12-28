# Diretrizes — Apresentação visual e conteúdo técnico progressivo

**Atualizado em:** 28/12/2026  
**Projeto:** KLEBER DEV — portfolio-kg  
**Branch de referência:** feat/pagina-curriculo  
**Estado:** diretriz editorial aplicada como piloto ao estudo de caso Hauy Conecta; auditorias do redesign pendentes.

## 1. Objetivo

Reduzir o esforço necessário para entender cada projeto sem empobrecer a apresentação profissional. A página deve permitir que alguém com pouco tempo compreenda rapidamente **o que foi construído**, veja evidências visuais e encontre os links principais. Quem desejar aprofundar deve conseguir entender **como foi construído**, quais decisões foram tomadas e quais evidências sustentam as afirmações.

A premissa não é chamar o visitante de preguiçoso nem presumir que ninguém lê. É reconhecer que recrutadores, clientes e visitantes frequentemente percorrem vários projetos e precisam encontrar valor antes de investir tempo em uma leitura longa.

## 2. Referência observada

A página [FABRIC — Dennis Snellenberg](https://dennissnellenberg.com/work/fabric) foi analisada como referência de apresentação visual. Ela usa identificação e metadados concisos, acesso ao site publicado e imagens demonstrativas como conteúdo central. O trabalho é mostrado antes de qualquer explicação extensa.

**O que aproveitar:**
- protagonismo das imagens reais do projeto;
- identificação rápida do trabalho;
- metadados compactos;
- link claro para visitar o projeto;
- sequência visual que permite observar diferentes partes da interface;
- navegação simples para outros trabalhos.

**O que não copiar automaticamente:**
- identidade visual, composição ou animações específicas do site de referência;
- ausência total de contexto técnico em todos os projetos;
- quantidade ou proporção de imagens sem considerar o conteúdo e o desempenho do KLEBER DEV.

A referência é uma inspiração de hierarquia e ritmo de leitura, não uma especificação de layout.

## 3. Decisão editorial do KLEBER DEV

Adotar um modelo híbrido com duas camadas complementares:

### Camada A — Entendimento rápido e visual

Deve responder em poucos segundos:
- Qual é o projeto?
- O que ele faz ou demonstra?
- Qual foi o trabalho realizado?
- Como posso ver o resultado?

Conteúdo prioritário:
1. imagem principal ou composição de telas representativa;
2. nome e categoria/natureza do projeto;
3. resumo curto, preferencialmente de uma a três frases;
4. poucos metadados úteis, como papel, stack principal e ano quando confirmados;
5. ações evidentes: **Abrir projeto** e **Ver repositório**, quando os links existirem.

### Camada B — Aprofundamento técnico progressivo

Deve responder, para quem quiser continuar:
- Qual problema ou necessidade motivou o trabalho?
- Qual foi o escopo e qual foi a contribuição individual?
- Como a solução foi organizada?
- Quais decisões e desafios foram relevantes?
- Como foi validada?
- Quais são os resultados comprovados e as limitações?

Apresentar esse conteúdo com:
- títulos objetivos e seções curtas;
- listas e cartões para informações comparáveis;
- diagramas para arquitetura e fluxos;
- imagens com legendas curtas para demonstrar estados e funcionalidades;
- detalhes expansíveis para conteúdo secundário, quando isso melhorar a navegação.

Não esconder autoria, escopo, limitações relevantes ou avisos que mudem a interpretação do projeto. Elementos expansíveis são uma forma de organizar detalhes, não de ocultar fatos importantes.

## 4. Dois níveis de página, sem duplicar o catálogo

Nem todo projeto precisa de um estudo de caso. A profundidade deve ser escolhida conforme a relevância profissional, a complexidade e a qualidade das evidências disponíveis.

| Tipo de apresentação | Quando usar | Conteúdo esperado |
|---|---|---|
| **Projeto demonstrativo** | Trabalho cujo principal valor está na interface, experiência, interação ou demonstração funcional | Imagem principal, resumo curto, galeria, tecnologias relevantes, papel/escopo e links |
| **Estudo de caso** | Trabalho com decisões técnicas, arquitetura, desafios, colaboração, validações ou aprendizados que mereçam explicação | Camada visual completa + contexto, objetivo, contribuição, solução, arquitetura, decisões, testes, evidências e limitações |

Os dois tipos devem compartilhar a mesma linguagem visual e os mesmos princípios de navegação. Não precisam ter a mesma extensão nem a mesma estrutura de conteúdo.

Hauy Conecta e AgiPerto permanecem estudos de caso selecionados. A proposta não é removê-los nem convertê-los em galerias superficiais: é tornar sua leitura inicial mais visual e escaneável, preservando o aprofundamento técnico.

## 5. Hierarquia sugerida para uma página de projeto

A ordem abaixo é uma orientação de conteúdo, não uma decisão final de layout:

1. **Abertura visual:** imagem/telas mais representativas, nome do projeto e resumo curto.
2. **Ações e metadados:** demo, repositório, papel, categoria, tecnologias centrais e status confirmado.
3. **Galeria demonstrativa:** telas e estados que mostrem o produto em uso; legendas curtas e informativas.
4. **Visão geral:** necessidade atendida, objetivo e escopo em linguagem direta.
5. **Destaques:** três a cinco pontos que realmente diferenciam o trabalho, sem transformar a seção em lista de marketing.
6. **Aprofundamento técnico:** arquitetura, decisões, desafios e implementação, quando houver conteúdo relevante.
7. **Validação e evidências:** testes, auditorias, métricas e resultados com contexto e fonte.
8. **Limitações e próximos passos:** o que não foi implementado, o que não foi validado e o que permanece como hipótese.
9. **Navegação de continuidade:** retorno ao catálogo e acesso a outro projeto.

Para projetos demonstrativos, as etapas 4 a 8 podem ser condensadas ou omitidas quando não houver conteúdo relevante comprovado. Não criar texto artificial apenas para preencher um template.

## 6. Diretrizes para imagens

- Priorizar capturas reais da aplicação, páginas, fluxos e estados relevantes.
- Mostrar telas em contexto suficiente para que o visitante entenda o produto; evitar imagens decorativas sem função demonstrativa.
- Usar uma imagem de abertura forte e uma galeria com variedade, não várias capturas quase idênticas.
- Não apresentar mockup conceitual como se fosse uma captura real ou funcionalidade implementada.
- Escrever alt útil para imagens informativas; usar alt vazio somente quando a imagem for puramente decorativa.
- Adicionar legendas curtas quando o estado ou a funcionalidade não forem autoexplicativos.
- Preparar variantes responsivas, dimensões explícitas e formatos otimizados; aplicar lazy loading às imagens abaixo da primeira dobra.
- Evitar carregar a galeria inteira no primeiro carregamento. A escolha de carrossel, grade ou visualização ampliada deve considerar acessibilidade, touch e custo de JavaScript.

## 7. Regras de escrita e densidade

- Começar pelo resultado e pelo valor do projeto, não por uma longa introdução.
- Preferir linguagem concreta, frases curtas e termos técnicos explicados pelo contexto.
- Um parágrafo deve desenvolver uma ideia central.
- Evitar repetir na narrativa o que já está visível em metadados, imagens ou diagramas.
- Converter listas extensas de tecnologias em uma seleção das tecnologias realmente centrais; o restante pode ficar em detalhes técnicos.
- Usar números somente com unidade, período, contexto e fonte.
- Diferenciar claramente implementação, experimento, hipótese, objetivo e trabalho futuro.
- Não inventar impacto, usuários, métricas, autoria exclusiva, validação de mercado ou certificações.
- Não retirar limitações importantes apenas para deixar a página mais atraente.

## 8. Catálogo: papel dos cartões

O cartão do catálogo deve funcionar como ponto de decisão, não como uma mini documentação. Em uma passada de olhos, deve permitir:
- reconhecer visualmente o projeto;
- identificar seu nome e área;
- entender em uma frase o que ele apresenta;
- perceber se há demonstração ou estudo de caso;
- escolher entre abrir a demonstração, consultar o repositório ou aprofundar.

Evitar acumular descrição longa, muitas tags, status redundantes e múltiplas chamadas concorrentes no mesmo cartão. A revisão precisa respeitar filtros, paginação, ordem, seleção de destaques e identidade visual já implementados.

## 9. Acessibilidade, responsividade e desempenho

- Galerias e controles devem funcionar por teclado e touch, com foco visível e nomes acessíveis.
- Não usar hover como única forma de revelar informação ou ação.
- Respeitar prefers-reduced-motion e os modos Full/Reduced já existentes.
- Manter contraste, hierarquia semântica e textos alternativos.
- Garantir que imagens não provoquem overflow em telas pequenas.
- Medir impacto no carregamento inicial, LCP, quantidade de imagens/requests e JavaScript adicionado.
- Preferir HTML/CSS e componentes já disponíveis no projeto antes de adicionar dependências.
- Não introduzir carrossel, modal ou animação apenas por estética; cada interação precisa melhorar a compreensão ou navegação.

## 10. Plano de trabalho proposto

1. **Inventário visual:** analisar o catálogo atual, cartões, páginas de projeto e estudos de caso; identificar excesso de texto, ausência de imagens e redundâncias.
2. **Curadoria de conteúdo:** classificar cada projeto como demonstrativo ou candidato a estudo de caso; selecionar imagens e revisar resumos factuais.
3. **Hierarquia e protótipo:** propor a estrutura visual para o cartão e para uma página demonstrativa, sem alterar os estudos existentes inicialmente.
4. **Validação com um projeto piloto:** escolher um projeto com imagens disponíveis e escopo claro; implementar somente após aprovação da análise.
5. **Evolução dos estudos de caso:** adaptar a camada inicial de Hauy Conecta e AgiPerto para leitura rápida, preservando a documentação técnica.
6. **Revisão responsiva e de qualidade:** testar desktop, mobile e compacto; teclado, touch, Full/Reduced, acessibilidade, imagens, performance e navegação.
7. **Expansão gradual:** aplicar o padrão aos demais projetos conforme prioridade e material disponível.

## 11. Critérios de aceite

- O projeto é identificável e compreensível sem ler longos blocos de texto.
- O resultado visual aparece antes do aprofundamento técnico.
- Há ações claras para abrir a demonstração e o repositório, quando disponíveis.
- O conteúdo técnico continua acessível e organizado em blocos escaneáveis.
- A profundidade corresponde ao tipo e à relevância do projeto.
- Autoria, escopo, limitações e resultados não são distorcidos ou omitidos.
- Imagens representam o projeto real, têm alternativas acessíveis e não prejudicam o carregamento.
- Catálogo e páginas individuais permanecem responsivos, acessíveis e coerentes com a identidade KLEBER DEV.
- Nenhuma mudança é considerada concluída sem testes e revisão visual correspondentes.

## 12. Restrições desta decisão

- Esta documentação não autoriza redesign ou implementação imediata.
- Não alterar main ou dev; continuar na branch feat/pagina-curriculo até nova orientação.
- Não transformar todos os 42 projetos em estudos de caso.
- Não eliminar os estudos Hauy Conecta e AgiPerto nem reduzir seu conteúdo técnico a uma galeria.
- Não copiar literalmente o layout ou a identidade do portfólio de referência.
- Não adicionar dependências, bibliotecas ou sistemas de conteúdo sem necessidade demonstrada.


## 13. Piloto editorial — Hauy Conecta (28/12/2026)

A página /projetos/hauy-conecta aplica o modelo com uma narrativa reduzida e imagens contextualizadas. A intenção não é exibir todos os dados existentes sobre o projeto, mas responder rapidamente às perguntas que importam ao visitante.

### Mensagens preservadas como eixo da página

- **Por que ele foi criado?** Contexto escolar e necessidade de apoio digital claro e acessível.
- **Da dúvida à solução.** O percurso que a pessoa realiza dentro do portal.
- **Uma central. Seis recursos.** O que a pessoa encontra ao acessar o produto.
- **O que os resultados não significam.** Transparência sobre a pesquisa inicial e limites da solução.

### Composição

- Desktop: texto e imagem lado a lado, alternando sua posição nos blocos narrativos.
- Mobile: fluxo de uma coluna, com texto, imagem e legenda agrupados.
- A seção de recursos usa uma lista concisa ao lado de capturas da biblioteca, do Assistente e do uso offline.
- Abertura e encerramento apresentam as ações principais sem repetir uma lista de metadados ao longo da página.
- Placeholders são permitidos enquanto as capturas reais não forem fornecidas, desde que não sejam apresentados como imagens reais do produto.

### Curadoria

Não expor na narrativa principal: arquitetura extensa, lista completa de tecnologias, relação de pull requests, lista nominal de equipe, métricas internas de CI/pré-renderização e detalhes de implementação offline. Esses registros continuam preservados nas fontes técnicas. A página deve manter contexto acadêmico/em equipe e limites que alteram a interpretação dos resultados.

O piloto só pode ser considerado validado após conferir os workflows do commit, o Preview atualizado e os layouts desktop/mobile.


## 14. Piloto editorial — AgiPerto (28/12/2026)

AgiPerto tem uma estrutura de produto diferente de Hauy Conecta e não deve receber uma cópia literal do estudo anterior.

### Narrativa

- **A proposta:** aproximar a descoberta de serviços e profissionais por meio de um diretório organizado. Capelinha/MG é referência do protótipo; a hipótese de demanda continua não validada.
- **Jornada do visitante:** descobrir, conhecer, comparar e iniciar contato externo pelo WhatsApp.
- **Dois públicos:** quem procura um serviço e quem administra seu próprio perfil/serviços.
- **Camada técnica:** mostrar o fluxo React → Vercel Functions → Apps Script → Sheets/Drive e resumir os controles implementados de senha, comunicação assinada e autorização server-side.
- **Limites:** deixar claro que o projeto é acadêmico, utiliza dados fictícios, não realiza contratação e não possui auditoria independente de segurança.

### Produção versus Preview

A URL pública apresenta a vitrine. A área profissional com cadastro, sessão e gestão integrada foi preparada no ambiente Preview e com dados fictícios. A página de estudo de caso não deve sugerir que essas operações estejam ativas na vitrine de produção.

### Imagens

A imagem public/preview.png do repositório original serve como capa real de apresentação. Não foram identificadas capturas das telas internas no inventário do repositório; portanto, catálogo, filtros, detalhes, perfil, contato e painel permanecem placeholders até que as capturas reais sejam fornecidas.

### Apresentação

Desktop pode usar composição em duas colunas, com imagens junto dos respectivos textos. Mobile deve reduzir para uma coluna. A arquitetura e a segurança ficam resumidas em blocos curtos, sem reproduzir a documentação de engenharia como se fosse o conteúdo principal.


## 15. Piloto editorial — My Sales (28/12/2026)

My Sales é uma API backend e exige uma linguagem visual diferente de projetos com interface própria. O estudo deve demonstrar engenharia de software através de fluxos e diagramas, não por screenshots fictícios.

### Conteúdo central

- Problema/proposta: organizar o fluxo comercial em usuários, clientes, produtos e pedidos.
- Jornada: validar cliente e produtos, conferir estoque, gravar o pedido e reduzir as quantidades.
- Módulos e endpoints reais por recurso.
- Arquitetura em camadas e separação entre conta de acesso (User) e cadastro comercial (Customer).
- Persistência PostgreSQL/TypeORM e uso de Redis para cache de produtos e rate limiting.
- Controles presentes no código e limitações identificadas na revisão.

### Composição

- Diagramas de arquitetura e relacionamento feitos com HTML/CSS, acessíveis e responsivos.
- Exemplos de endpoints e payloads retirados das rotas/controllers/services.
- Cards para módulos, controles e pontos de evolução.
- Não usar screenshots simuladas de dashboard nem associar My Sales ao Dashboard de Vendas (DNC).

### Limites que precisam permanecer visíveis

- Rotas GET de usuários, produtos e clientes sem AuthMiddleware e CORS global sem allowlist.
- Pedido e atualização de estoque sem transação explícita no serviço.
- Atualização de estoque do pedido sem invalidação da chave Redis da lista de produtos.
- Schema de pedido com validação incompleta da estrutura interna de products.
- Testes encontrados não equivalem a cobertura completa nem a CI de release.
- Não existe demonstração pública da API registrada no projeto.
