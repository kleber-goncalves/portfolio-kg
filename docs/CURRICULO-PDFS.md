# Documentos, pastas e prévias da página Currículo

A página /curriculo organiza a formação e os comprovantes em quatro pastas interativas:

- **Front-end:** certificado geral de 108 horas e seis certificados de módulos (7 folhas).
- **Back-end:** dois certificados de módulos concluídos; a formação permanece em andamento.
- **Projetos práticos:** comprovante do projeto Salve Vet.
- **Formação complementar:** dois cursos adicionais.

O currículo profissional em PDF fica em um bloco separado no início da página.

## Como a interface funciona

1. A pasta fechada usa uma silhueta vetorial responsiva: a parte traseira integra uma aba elevada com subida diagonal e curvas, enquanto a face frontal tem um recorte superior curvo que desce em diagonal antes de seguir horizontalmente. As laterais e a base usam curvas próprias, e o contorno acompanha o mesmo caminho SVG. A paleta de caramelo e marrom, o relevo e as sombras existentes foram preservados. A categoria, a quantidade de documentos e o status permanecem na face frontal.
2. Em dispositivos com mouse, passar o ponteiro sobre a pasta antecipa a abertura e revela parcialmente as folhas; essa prévia não libera a seleção dos documentos.
3. Ao clicar na pasta (ou tocar nela em dispositivos móveis), a abertura se completa e as folhas sobem em leque da região central para a direita, seguindo a ordem da lista. A rotação também progride no sentido horário.
4. A ordem das folhas é preservada em todas as interações: o primeiro documento permanece na frente e os seguintes ficam atrás, conforme a ordem da lista. O hover não altera o z-index nem a posição de profundidade de um documento.
5. A altura de cada folha acompanha sua posição na lista: os documentos posteriores sobem progressivamente mais (8,5% da altura da própria folha por posição). Assim, em uma pasta com vários documentos, o arquivo 4 aparece acima do arquivo 3, e assim sucessivamente.
6. Ao passar o mouse ou focar uma folha, somente sua camada visual sobe para receber destaque. O botão externo mantém estáveis a área de interação, a posição de profundidade e o z-index durante esse movimento, evitando que a própria animação faça o ponteiro alternar entre folhas. Borda, contorno e sombra reforçam o destaque; o rótulo aparece na região superior da folha.
7. Cada folha corresponde a um documento. Quando existe previewUrl, a imagem real do certificado é usada na folha; sem imagem, aparece um placeholder identificado, sem inventar o conteúdo do certificado.
8. Ao clicar em uma folha, abre-se um modal específico do currículo. No desktop, a prévia fica em uma coluna lateral e as informações na outra; em celulares, a composição passa para uma coluna com a prévia reduzida. O tamanho da prévia acompanha o viewport para evitar rolagem na maioria das telas, sem cortar título, descrição, metadados, código de validação ou observações.
9. No modal, **Abrir PDF** abre o original em outra aba e **Baixar PDF** baixa o arquivo. Quando o PDF ainda não tem URL configurada, a interface informa que ele está pendente e não cria links fictícios.
10. Somente uma pasta fica aberta por vez. O modal é independente e pode ser fechado com o botão de fechar, clicando fora ou pressionando Escape.

O componente reutilizável da pasta fica em src/components/ui/glass-folder-cards.jsx e seu CSS em src/components/ui/glass-folder-cards.css. A silhueta traseira e a face frontal são desenhadas com SVG Path responsivo; os gradientes usam identificadores únicos por instância, evitando colisões entre as pastas. O modal reutilizável, baseado no elemento nativo dialog e estilizado no padrão dos componentes de UI do projeto, fica em src/components/ui/dialog.jsx e src/components/ui/dialog.css. A implementação usa React JSX, Tailwind e lucide-react já presentes no projeto; não exige TypeScript, CLI do shadcn ou novas dependências.

A animação usa transforms CSS, sem canvas procedural, geração de arte por requestAnimationFrame ou parallax por ponteiro. Todas as folhas são mantidas no componente; não há limite fixo de quatro arquivos.

## Onde colocar os arquivos

Mantenha os PDFs originais dentro de public/documentos/ e, quando existir, coloque a imagem de prévia em uma pasta preview:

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
3. Para documentos horizontais, use aproximadamente 1400–1600 px de largura; reduza mais se a leitura continuar nítida.
4. Mantenha fundo branco e qualidade suficiente para que nomes, datas e selos não fiquem borrados.
5. Salve a imagem na pasta preview e configure previewUrl no objeto correspondente.
6. Confirme que o PDF original e a imagem mostram o mesmo documento.

Não substitua o PDF pela imagem: o PDF é sempre a fonte original para consulta e download.

## Comportamento dos controles

- **Abrir PDF:** abre o documento original em uma nova aba.
- **Baixar PDF:** usa o atributo download; o comportamento é mais confiável para arquivos da própria origem. URLs externas podem ignorar esse atributo conforme as políticas do navegador e os cabeçalhos do servidor.
- **Prévia da folha:** mostra a imagem configurada em previewUrl. Todas as folhas são renderizadas; imagens usam carregamento tardio e decodificação assíncrona.
- **Modal:** usa a classe específica curriculo-documento-dialog, sem alterar o Dialog reutilizável das demais páginas. No desktop, organiza prévia e detalhes lado a lado; no celular, usa uma coluna e uma prévia com altura reduzida. A superfície mantém rolagem interna apenas como fallback para viewports muito baixos ou conteúdos longos. Nenhuma descrição, observação ou código é truncado. Exibe os botões de PDF somente quando o caminho original está configurado.
- **Acessibilidade:** a abertura da pasta e cada folha são botões reais, utilizáveis por teclado. O modal usa o elemento nativo dialog, que controla a camada modal, o foco e Escape; há também botão explícito de fechar.
- **Movimento reduzido:** as transições CSS são desativadas quando o sistema solicita prefers-reduced-motion.

## Antes de publicar

1. Confirme que o PDF e a imagem correspondem ao mesmo certificado.
2. Abra o PDF original e confira legibilidade, páginas e orientação.
3. Verifique se a imagem não cortou bordas, nomes, datas, assinaturas institucionais ou códigos.
4. Remova dados pessoais desnecessários para divulgação pública, como CPF, endereço residencial completo, assinatura pessoal e informações privadas.
5. Confirme que os arquivos não exigem autenticação para serem acessados por recrutadores.
6. Execute os testes, lint, build e auditorias; valide os caminhos no Preview da Vercel.
7. Faça um teste físico em desktop e celular para conferir a seleção das folhas, o modal e as ações do PDF.

Não coloque credenciais, links privados ou documentos que não tenham sido preparados para acesso público.
