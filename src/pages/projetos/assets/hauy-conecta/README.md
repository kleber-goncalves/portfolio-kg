# Capturas do Hauy Conecta

Adicione as capturas reais desta pasta usando um dos nomes abaixo. O módulo
\`src/pages/projetos/data/hauyConectaVisuals.js\` identifica os arquivos
automaticamente, sem precisar alterar a página ou adicionar imports.

| Nome-base | Captura esperada |
| --- | --- |
| \`hauy-conecta-cover\` | Página inicial, usada como capa do estudo de caso |
| \`hauy-conecta-categorias\` | Página de categorias |
| \`hauy-conecta-tutoriais\` | Biblioteca/listagem de tutoriais |
| \`hauy-conecta-tutorial-detalhe\` | Tutorial aberto, mostrando etapas e navegação |
| \`hauy-conecta-assistente\` | Conversa real com o Assistente Hauy |
| \`hauy-conecta-offline\` | Estado real após salvar um tutorial para uso offline |

## Como adicionar

1. Faça a captura real da tela e revise se não há dados pessoais ou informações
   que não devam ser publicadas.
2. Salve o arquivo com o nome-base da tabela.
3. Use somente uma extensão por nome-base: \`.png\`, \`.jpg\`, \`.jpeg\`,
   \`.webp\` ou \`.avif\`.
4. Envie a alteração para a branch \`feat/pagina-curriculo\`.

O workflow **Optimize project images** gera variantes WebP responsivas em
\`public/_optimized/projetos/hauy-conecta/\` e atualiza
\`src/generated/imageMetadata.json\`. O deploy subsequente publica os arquivos
otimizados. Os originais permanecem nesta pasta como fontes.

Não use arquivos já redimensionados com sufixos como \`-640\` ou \`-1280\`;
adicione a captura original e deixe o pipeline gerar as variantes.
