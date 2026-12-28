# Capturas do AgiPerto

Adicione nesta pasta capturas reais da interface. O módulo
\`src/pages/projetos/data/agipertoVisuals.js\` identifica os arquivos pelos
nomes-base, sem exigir imports manuais na página.

| Nome-base | Captura esperada |
| --- | --- |
| \`agiperto-cover\` | Capa/tela inicial do projeto (substitui o fallback público) |
| \`agiperto-catalogo\` | Catálogo público de serviços |
| \`agiperto-filtros\` | Busca com filtros por categoria e município |
| \`agiperto-detalhe-servico\` | Detalhes de um serviço |
| \`agiperto-perfil-profissional\` | Perfil público de um profissional |
| \`agiperto-contato\` | Preparação do contato/orçamento pelo WhatsApp |
| \`agiperto-dashboard\` | Painel profissional em ambiente Preview |

## Como adicionar

1. Capture telas reais do projeto, sem dados pessoais ou credenciais.
2. Para a área profissional, use somente dados fictícios do ambiente Preview.
3. Salve cada arquivo com o nome-base da tabela.
4. Use uma extensão por nome-base: \`.png\`, \`.jpg\`, \`.jpeg\`,
   \`.webp\` ou \`.avif\`.
5. Envie as imagens para a branch \`feat/pagina-curriculo\`.

O workflow **Optimize project images** gera variantes WebP responsivas em
\`public/_optimized/projetos/agiperto/\` e atualiza
\`src/generated/imageMetadata.json\`. Os originais permanecem nesta pasta.

Não use imagens de profissionais reais ou dados pessoais nos exemplos. A
página deve comunicar que a área profissional é um fluxo de demonstração e
não está habilitada na vitrine pública de produção.
