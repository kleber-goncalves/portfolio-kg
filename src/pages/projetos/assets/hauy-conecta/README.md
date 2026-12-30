# Capturas e demonstrações do Hauy Conecta

Adicione as capturas reais desta pasta usando um dos nomes abaixo. O módulo
`src/pages/projetos/data/hauyConectaVisuals.js` identifica os arquivos
automaticamente, sem precisar alterar a página ou adicionar imports.

## Capturas de tela

| Nome-base | Captura esperada |
| --- | --- |
| `hauy-conecta-cover` | Página inicial, usada como prévia da demonstração principal |
| `hauy-conecta-categorias` | Página de categorias |
| `hauy-conecta-tutoriais` | Biblioteca/listagem de tutoriais |
| `hauy-conecta-tutorial-detalhe` | Tutorial aberto, mostrando etapas e navegação |
| `hauy-conecta-assistente` | Conversa real com o Assistente Hauy |
| `hauy-conecta-offline` | Estado real após salvar um tutorial para uso offline |

## Vídeos de demonstração

Os vídeos ficam separados em `videos/` e são carregados como URLs estáticas
pelo módulo visual. Use estes nomes exatos:

| Arquivo | O que demonstrar | Duração sugerida |
| --- | --- | --- |
| `hauy-conecta-overview.mp4` | Página inicial, pesquisa, abertura e navegação de um tutorial | 35–45 s |
| `hauy-conecta-assistente.mp4` | Pergunta enviada ao Assistente e tutoriais relacionados na resposta | 15–20 s |
| `hauy-conecta-offline.mp4` | Salvar um tutorial e consultá-lo depois de ficar sem conexão | 15–20 s |

A página já apresenta os espaços de mídia e os players nativos. Enquanto os MP4s
não forem adicionados, ela mostra uma prévia identificada como pendente, sem
exibir um botão de reprodução que não funcionaria.

Consulte [o guia de gravação](./videos/README.md) antes de produzir os arquivos.

## Posters das demonstrações

A pasta `posters/` contém capas vetoriais ilustrativas para os vídeos do Assistente Hauy e do Acesso Offline. Elas são carregadas separadamente pelo módulo visual e usadas como poster nativo do elemento `video`, sem entrar no workflow de otimização de capturas.

As capas são ilustrações conceituais, não screenshots da aplicação. Quando uma captura real com o mesmo nome-base for adicionada na pasta principal, a página prioriza essa captura e mantém o SVG como fallback.

## Como adicionar capturas

1. Faça a captura real da tela e revise se não há dados pessoais ou informações
   que não devam ser publicadas.
2. Salve o arquivo com o nome-base da tabela.
3. Use somente uma extensão por nome-base: `.png`, `.jpg`, `.jpeg`,
   `.webp` ou `.avif`.
4. Envie a alteração para a branch `feat/pagina-curriculo`.

O workflow **Optimize project images** gera variantes WebP responsivas em
`public/_optimized/projetos/hauy-conecta/` e atualiza
`src/generated/imageMetadata.json`. O deploy subsequente publica os arquivos
otimizados. Os originais permanecem nesta pasta como fontes.

Não use arquivos já redimensionados com sufixos como `-640` ou `-1280`;
adicione a captura original e deixe o pipeline gerar as variantes.
