# Documentos, pastas e prévias da página Currículo

A página /curriculo usa quatro pastas interativas para reduzir a quantidade de informação exibida simultaneamente:

- **Front-end:** certificado geral da formação de 108 horas e seis documentos de módulos (7 documentos).
- **Back-end:** dois certificados de módulos já concluídos; a formação continua em andamento.
- **Projetos práticos:** comprovante do projeto Salve Vet.
- **Formação complementar:** dois cursos adicionais.

O currículo profissional em PDF permanece separado, em um bloco compacto no início da página. Quando seu campo previewUrl estiver configurado junto com url, a prévia será exibida acima do título e da descrição, preservando essa ordem também em telas menores.

## Como a interface funciona

1. A pasta fechada mostra somente a área, a quantidade de documentos e o status.
2. Ao abrir uma pasta, a lista completa de documentos fica disponível. Somente uma pasta permanece aberta por vez.
3. Ao selecionar um documento, a imagem de prévia aparece acima do título e da descrição, quando configurada; os metadados e as ações ficam logo abaixo.
4. Os controles **Abrir PDF** e **Baixar PDF** atuam sobre o arquivo original. A imagem de prévia não substitui o PDF.
5. Documentos sem arquivo publicado continuam listados, mas mostram o estado de PDF pendente e não exibem ações indisponíveis.

A animação da pasta é feita com CSS. A implementação não usa canvas procedural, geração contínua de arte, parallax por ponteiro ou dependências adicionais. A folha de estilos fica em src/pages/curriculo/styles/glass-folder-cards.css e é importada uma vez pelo layout da página.

## Onde colocar os arquivos

Mantenha os PDFs originais dentro de public/documentos/ e, quando existir, coloque a imagem de prévia em uma subpasta preview:

    public/
    └── documentos/
        ├── curriculo/
        │   └── Curriculo-Kleber-Goncalves.pdf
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

- **url:** caminho público do PDF original.
- **previewUrl:** caminho público da imagem de prévia. PNG e WebP são aceitos; deixe vazio enquanto a imagem não existir.
- **nomeArquivo:** nome sugerido para o download.

O currículo principal fica no objeto curriculoPdf. O certificado geral de Front-end fica em formacaoFrontEnd.arquivo. Os seis documentos específicos ficam em formacaoFrontEnd.modulos. Os demais certificados, cursos e comprovantes permanecem nas coleções de Back-end, cursosComplementares e projetosPraticos.

A organização das quatro pastas é feita em src/pages/curriculo/data/curriculoSecoes.js. Ao adicionar um documento a uma das coleções originais, atualize a pasta correspondente se ela não o incluir automaticamente.

## Recomendações para gerar as prévias

1. Renderize a primeira página do PDF sem redesenhar seu conteúdo.
2. Exporte como WebP quando possível, preservando a proporção e sem cortar bordas ou informações. PNG também é aceito.
3. Para documentos horizontais, use aproximadamente 1400–1600 px de largura; reduza mais se a leitura continuar nítida.
4. Mantenha fundo branco e qualidade suficiente para que nomes, datas e selos não fiquem borrados.
5. Salve a prévia na subpasta preview e configure previewUrl.

Não substitua o PDF pela imagem: o PDF é sempre a fonte original para consulta e download.

## O que a página oferece

- **Abrir PDF:** abre o documento original em uma nova aba.
- **Baixar PDF:** usa o atributo download; o comportamento é mais confiável para arquivos da própria origem. URLs externas podem ignorar esse atributo conforme as políticas do navegador e os cabeçalhos do servidor.
- **Prévia:** aparece acima do título e da descrição no painel do documento selecionado, quando previewUrl estiver configurado. As imagens usam carregamento tardio e decodificação assíncrona.
- **Acessibilidade:** as pastas são botões com estado aria-expanded e aria-controls. Os documentos são botões selecionáveis com aria-pressed; os painéis fechados usam o atributo hidden, mantendo seus controles fora da navegação por teclado.
- **Movimento reduzido:** as transições são desativadas quando o sistema solicita prefers-reduced-motion.

## Antes de publicar

1. Confirme que o PDF e a imagem correspondem ao mesmo certificado.
2. Abra o PDF original e confira legibilidade, páginas e orientação.
3. Verifique se a imagem não cortou bordas, nomes, datas, assinaturas institucionais ou códigos.
4. Remova dados pessoais desnecessários para divulgação pública, como CPF, endereço residencial completo, assinatura pessoal e informações privadas.
5. Confirme que os arquivos não exigem autenticação para serem acessados por recrutadores.
6. Execute os testes, build, auditorias e valide os caminhos no Preview da Vercel.

Não coloque credenciais, links privados ou documentos que não tenham sido preparados para acesso público.
