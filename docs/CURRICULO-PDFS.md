# Documentos, pastas e prévias da página Currículo

A página /curriculo organiza a formação e os comprovantes em quatro pastas interativas:

- **Front-end:** certificado geral de 108 horas e seis certificados de módulos (7 folhas).
- **Back-end:** dois certificados de módulos concluídos; a formação permanece em andamento.
- **Projetos práticos:** comprovante do projeto Salve Vet.
- **Formação complementar:** cinco cursos adicionais (16 horas).

As quatro pastas reúnem **15 documentos**: 7 de Front-end, 2 de Back-end, 1 de projeto prático e 5 complementares. O currículo profissional é um documento separado, exibido em um card de destaque no início da página.

O card combina uma prévia vertical A4 da primeira página, metadados do documento e os controles para abrir/baixar o PDF original. O PDF e a prévia WebP estão versionados em `public/documentos/curriculo/`, e os caminhos já estão configurados em `curriculoPdf`. No mobile, o card usa uma composição em coluna: prévia centralizada acima das informações, com largura máxima de 11rem; a partir do breakpoint desktop, retorna à composição horizontal.

## Como a interface funciona

1. A pasta fechada usa uma silhueta vetorial responsiva: a parte traseira integra uma aba elevada com subida diagonal e curvas, enquanto a face frontal tem um recorte superior curvo que desce em diagonal antes de seguir horizontalmente. As laterais e a base usam curvas próprias, e o contorno acompanha o mesmo caminho SVG. A paleta de caramelo e marrom, o relevo e as sombras existentes foram preservados. A categoria, a quantidade de documentos e o status permanecem na face frontal.
2. Em telas acima de 720 px, a apresentação usa GlassFolderCards: passar o ponteiro sobre a pasta antecipa a abertura e revela parcialmente as folhas; essa prévia não libera a seleção dos documentos.
3. Em telas de até 720 px, a apresentação usa MobileDocumentList no lugar das pastas tridimensionais. As categorias aparecem em um accordion de toque; somente uma categoria fica expandida por vez e seus documentos são apresentados em linhas independentes, com áreas de toque próprias.
4. As duas apresentações consomem a mesma estrutura produzida por prepararPastasCurriculo.js. Os objetos originais dos documentos não são duplicados nem alterados; tocar em uma linha mobile ou selecionar uma folha desktop envia o mesmo documento para a modal compartilhada.
5. No desktop, ao clicar na pasta, as folhas sobem em leque da região central para a direita, seguindo a ordem da lista. A ordem das folhas é preservada; o primeiro documento permanece na frente e os seguintes ficam atrás, conforme o z-index definido.
6. No desktop, a altura de cada folha acompanha sua posição na lista: documentos posteriores sobem progressivamente mais (8,5% da altura da própria folha por posição). Ao passar o mouse ou focar uma folha, somente sua camada visual sobe; a área externa do botão permanece estável durante o movimento.
7. No mobile, os documentos são montados somente quando a categoria correspondente é expandida. As imagens de prévia usam loading lazy e decoding async; a lista evita perspectiva, folhas sobrepostas, filtros de sombra 3D e animações de abertura de documentos.
8. Quando existe previewUrl, a imagem real do certificado é usada na miniatura mobile e na folha desktop; sem imagem, a interface usa um ícone/placeholder identificado, sem inventar o conteúdo do certificado.
9. Ao selecionar um documento, abre-se a mesma modal específica do currículo. No desktop, a prévia fica em uma coluna lateral e as informações na outra. No celular, a prévia ocupa a largura disponível e respeita a proporção horizontal do certificado, sem uma altura fixa pequena; título, descrição, metadados, código de validação e observações permanecem completos. Quando existe imagem, um controle permite abrir uma segunda modal de visualização ampliada, quase em tela cheia, com suporte ao gesto de pinça do dispositivo.
10. No modal, **Abrir PDF** abre o original em outra aba e **Baixar PDF** baixa o arquivo. Quando o PDF ainda não tem URL configurada, a interface informa que ele está pendente e não cria links fictícios. O modal pode ser fechado pelo botão, pelo backdrop ou por Escape.

A apresentação desktop usa o componente src/components/ui/glass-folder-cards.jsx e seu CSS em src/components/ui/glass-folder-cards.css. A silhueta traseira e a face frontal são desenhadas com SVG Path responsivo; os gradientes usam identificadores únicos por instância, evitando colisões entre as pastas. A apresentação mobile usa src/pages/curriculo/components/MobileDocumentList.jsx e MobileDocumentList.css, com accordion de uma categoria por vez e cards de documentos independentes. As miniaturas dos documentos usam uma coluna compacta (aproximadamente 4,25–5,25rem, ajustada para telas muito estreitas), preservando espaço para os títulos e metadados; a imagem mantém a proporção horizontal de 1,414:1 e não é recortada. CurriculoConteudo.jsx seleciona a apresentação pelo matchMedia de 720 px e usa importação dinâmica com React.lazy/Suspense para carregar apenas o código e o CSS da interface ativa; as duas árvores não são montadas simultaneamente. O modal reutilizável, baseado no elemento nativo dialog e estilizado no padrão dos componentes de UI do projeto, fica em src/components/ui/dialog.jsx e src/components/ui/dialog.css. A implementação usa React JSX, Tailwind e lucide-react já presentes no projeto; não exige TypeScript, CLI do shadcn ou novas dependências.

As animações da apresentação desktop usam Motion (`motion/react`), aproveitando a dependência `motion` já instalada no projeto. Os parâmetros atuais são configurados separadamente no componente `glass-folder-cards.jsx`:

- **Capa da pasta:** spring com `stiffness: 260`, `damping: 24` e `mass: 2.8`.
- **Deslocamento das folhas:** spring com `stiffness: 200`, `damping: 32` e `mass: 3.7`, com atraso de 22 ms por posição. No fechamento, a sequência é invertida: as folhas externas recolhem primeiro.
- **Elevação individual da folha:** spring com `stiffness: 220`, `damping: 32` e `mass: 3.7`.

A prévia ao passar o ponteiro também usa estado Motion e não libera a seleção dos documentos. O movimento da folha é aplicado ao botão de interação; a elevação individual e a prévia deslocam somente a camada visual interna. Assim, a área de clique permanece estável, preservando a correção contra oscilação de hover entre folhas.

A face frontal é envolvida por `.glass-folder-card__face-layer`, uma camada isolada e plana com empilhamento próprio. Essa separação impede que a rotação 3D da capa dispute a ordem de profundidade com os documentos durante a abertura e o recolhimento. A detecção de ponteiro fino limita o spring ao desktop; dispositivos sem ponteiro de desktop mantêm a transição tween anterior. As propriedades `transform` são controladas pelo Motion, sem transições CSS concorrentes. Todas as folhas permanecem montadas; não há limite fixo de quatro arquivos nem necessidade de `AnimatePresence`.

## Onde colocar os arquivos

Mantenha os PDFs originais dentro de public/documentos/ e as respectivas prévias em uma pasta preview:

    public/
    └── documentos/
        ├── curriculo/
        │   ├── Curriculo-Kleber-Goncalves.pdf
        │   └── preview/
        │       └── Curriculo-Kleber-Goncalves.webp
        ├── certificados/
        │   ├── frontend/
        │   │   ├── Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.pdf
        │   │   └── preview/
        │   │       └── Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.png
        │   ├── backend/
        │   └── complementares/
        └── projetos/

O PDF e a imagem de teste atualmente presentes no repositório são:

- PDF: public/documentos/certificados/frontend/Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.pdf
- Prévia: public/documentos/certificados/frontend/preview/Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.png

Os caminhos públicos correspondentes são:

- /documentos/certificados/frontend/Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.pdf
- /documentos/certificados/frontend/preview/Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.png

**Importante:** o caminho usado no código começa por /documentos/, nunca por /public/documentos/. A pasta public é removida da URL pública pelo Vite.

## Prévia do currículo principal

O card do currículo utiliza o mesmo componente DocumentoPreview usado pelos certificados, mas configura a proporção vertical A4 (210:297). O componente continua usando proporção horizontal como padrão; assim, as miniaturas dos certificados não são alteradas.

- **Imagem:** `/documentos/curriculo/preview/Curriculo-Kleber-Goncalves.webp`.
- **Conteúdo:** imagem WebP renderizada diretamente da primeira página do PDF original, dimensionada para a miniatura e para a modal ampliada.
- **Legenda:** informa que é a primeira página e que o documento completo contém duas páginas.
- **Ampliação:** o botão da miniatura reutiliza a modal de prévia ampliada já existente, sem criar outro visualizador.
- **Ações:** Abrir PDF e Baixar PDF usam `curriculoPdf.url`, já configurado para `/documentos/curriculo/Curriculo-Kleber-Goncalves.pdf`.

A prévia WebP da primeira página é carregada pelo campo `previewUrl` de `curriculoPdf` e não substitui o PDF original. O PDF já está publicado no repositório em `public/documentos/curriculo/Curriculo-Kleber-Goncalves.pdf`, e os campos `url` e `previewUrl` estão configurados em `src/pages/curriculo/data/curriculoData.js`. Não preencha `url` com o caminho da imagem.

## Como configurar cada documento

Abra src/pages/curriculo/data/curriculoData.js. Cada item usa um objeto arquivo:

    arquivo: {
        url: "/documentos/certificados/frontend/Certificado-HTML-CSS.pdf",
        previewUrl: "/documentos/certificados/frontend/preview/Certificado-HTML-CSS.webp",
        nomeArquivo: "Certificado-HTML-CSS.pdf",
    }

- **url:** caminho público do PDF original, usado para abrir e baixar.
- **previewUrl:** caminho público da imagem de prévia (WebP ou PNG). Enquanto a imagem não existir, deixe vazio; a folha mostrará um placeholder.
- **nomeArquivo:** nome sugerido para o download.

O currículo principal fica no objeto curriculoPdf. O certificado geral de Front-end fica em formacaoFrontEnd.arquivo. Os seis documentos específicos ficam em formacaoFrontEnd.modulos. Os demais certificados, cursos e comprovantes ficam nas coleções formacaoBackEnd, cursosComplementares e projetosPraticos.

A transformação dos documentos em folhas é feita por src/pages/curriculo/utils/prepararPastasCurriculo.js. Cada folha mantém uma referência ao objeto de documento original, sem duplicar ou alterar seus dados.

## Recomendações para gerar as prévias

1. Renderize a primeira página do PDF sem redesenhar seu conteúdo.
2. Exporte como WebP quando possível, preservando a proporção e sem cortar bordas ou informações. PNG também é aceito.
3. Para documentos horizontais, use aproximadamente 1400–1600 px de largura; para documentos A4 verticais, preserve a proporção 210:297 e ajuste a resolução ao tamanho esperado da modal.
4. Mantenha fundo branco e qualidade suficiente para que nomes, datas e selos não fiquem borrados.
5. Salve a imagem na pasta preview e configure previewUrl no objeto correspondente.
6. Confirme que o PDF original e a imagem mostram o mesmo documento.

Não substitua o PDF pela imagem: o PDF é sempre a fonte original para consulta e download.

## Comportamento dos controles

- **Abrir PDF:** abre o documento original em uma nova aba.
- **Baixar PDF:** usa o atributo download; o comportamento é mais confiável para arquivos da própria origem. URLs externas podem ignorar esse atributo conforme as políticas do navegador e os cabeçalhos do servidor.
- **Prévia desktop/mobile:** o currículo principal aparece acima das informações em telas mobile, com largura limitada para manter legibilidade; no desktop, imagem e texto ficam lado a lado. A lista mobile só monta as linhas da categoria expandida; as miniaturas usam carregamento tardio e decodificação assíncrona. A largura reservada à miniatura foi reduzida em telas pequenas para evitar comprimir os títulos.
- **Modal:** usa a classe específica curriculo-documento-dialog, sem alterar a composição das demais páginas. No desktop, organiza prévia e detalhes lado a lado; no celular, a prévia ocupa a largura disponível e mantém a proporção de aproximadamente 1,414:1, sem altura fixa pequena. A superfície mantém rolagem interna quando o conteúdo ultrapassa o viewport. Nenhuma descrição, observação ou código é truncado. Exibe os botões de PDF somente quando o caminho original está configurado.
- **Ampliação:** quando há uma imagem de prévia, o controle no canto da imagem abre uma segunda modal quase em tela cheia. Ela mantém a proporção original, usa a largura disponível e permite o gesto de pinça para ampliar detalhes. Fechar essa camada retorna à modal do documento selecionado. PDFs ainda não configurados continuam sem miniatura e não exibem um controle de ampliação fictício.
- **Acessibilidade:** a abertura da pasta e cada folha são botões reais, utilizáveis por teclado. O modal usa o elemento nativo dialog, que controla a camada modal, o foco e Escape; há também botão explícito de fechar.
- **Movimento reduzido:** o hook `useReducedMotion` do Motion reduz a duração das animações para um valor praticamente instantâneo quando o sistema solicita `prefers-reduced-motion`; o CSS também desativa as transições decorativas.

## Efeitos sonoros da interface

A página reutiliza o motor global `uisfx` configurado em `src/utils/uiSfx.js`; os componentes solicitam os efeitos por `src/utils/uiSfxEvents.js`, sem criar instâncias adicionais do player.

- **Pastas desktop:** o componente controla os cues junto aos estados visuais. `expand` ao entrar no hover (prévia) e ao abrir completamente por clique; `collapse` somente quando a prévia fecha por saída do ponteiro, perda do foco de teclado ou quando um clique fecha a pasta sem hover/foco ativo. Ao fechar por clique enquanto o ponteiro permanece sobre a pasta, ela retorna à prévia e toca `collapse` somente quando o ponteiro sair. Uma pasta aberta por clique permanece aberta ao retirar o ponteiro.
- **Categorias mobile:** `expand` ao expandir e `collapse` ao recolher. O hover automático não toca em ponteiros touch.
- **Seleção de documento:** `open` ao abrir a modal de detalhes, tanto no desktop quanto no mobile.
- **Ampliação de prévia:** `open` ao abrir a modal ampliada.
- **Modais:** `close` ao fechar pelo botão, pelo Escape ou pelo backdrop. O fechamento é tratado pelo callback controlado da página para evitar eventos duplicados.
- **Ações de PDF:** continuam usando `MagneticExternalLink`, que já fornece `press` e `hover`; não adicionar outro cue nesses botões.

A preferência de áudio e o volume continuam sob controle do sistema global. O som respeita o desbloqueio por interação real e a opção de desativação. Não há efeitos por folha individual, evitando excesso de sons ao percorrer documentos.

## Antes de publicar

1. Confirme que o PDF e a imagem correspondem ao mesmo certificado.
2. Abra o PDF original e confira legibilidade, páginas e orientação.
3. Verifique se a imagem não cortou bordas, nomes, datas, assinaturas institucionais ou códigos.
4. Remova dados pessoais desnecessários para divulgação pública, como CPF, endereço residencial completo, assinatura pessoal e informações privadas.
5. Confirme que os arquivos não exigem autenticação para serem acessados por recrutadores.
6. Execute os testes, lint, build e auditorias; valide os caminhos no Preview da Vercel.
7. Faça um teste físico em desktop e celular para conferir a seleção das folhas, o modal e as ações do PDF.

Não coloque credenciais, links privados ou documentos que não tenham sido preparados para acesso público.
