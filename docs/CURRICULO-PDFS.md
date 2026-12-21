# Publicação dos PDFs e prévias WebP da página Currículo

A página `/curriculo` separa o documento original da imagem usada na prévia dos cards:

- **PDF:** arquivo completo, utilizado para abrir em nova aba e baixar.
- **WebP:** imagem leve da primeira página, exibida acima do título e da descrição do card.

As prévias são carregadas com `loading="lazy"` e `decoding="async"`. O espaço reservado mantém a proporção horizontal aproximada de 1,414:1. Se a prévia ainda não foi adicionada, a página mostra uma mensagem no lugar da imagem, sem gerar requisição quebrada.

## Onde colocar os arquivos

Mantenha os dois arquivos lado a lado, com o mesmo nome-base:

```text
public/
└── documentos/
    ├── curriculo/
    │   ├── Curriculo-Kleber-Goncalves.pdf
    │   └── Curriculo-Kleber-Goncalves.webp
    ├── certificados/
    │   ├── frontend/
    │   │   ├── Certificado-Introducao-Web-Atividade-2-2025.pdf
    │   │   └── Certificado-Introducao-Web-Atividade-2-2025.webp
    │   ├── backend/
    │   └── complementares/
    └── projetos/
```

O PDF de teste já está em:

`public/documentos/certificados/frontend/Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.pdf`

O endereço público correspondente é:

`/documentos/certificados/frontend/Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.pdf`

**Importante:** o caminho do código começa por `/documentos/`, nunca por `/public/documentos/`. A pasta `public` é removida da URL pública pelo Vite.

## Como configurar cada documento

Abra `src/pages/curriculo/data/curriculoData.js`. Cada item contém:

```js
arquivo: {
    url: "/documentos/certificados/frontend/Certificado-HTML-CSS.pdf",
    previewUrl: "/documentos/certificados/frontend/Certificado-HTML-CSS.webp",
    nomeArquivo: "Certificado-HTML-CSS.pdf",
}
```

- `url`: caminho público do PDF.
- `previewUrl`: caminho público da imagem WebP. Enquanto o arquivo não existir, deixe o campo vazio.
- `nomeArquivo`: nome sugerido para o download.

O currículo principal está no objeto `curriculoPdf`. O certificado geral de 108 horas está em `formacaoFrontEnd.arquivo`. Os demais certificados ficam nos seus módulos, cursos complementares e projeto prático.

## Recomendações para gerar as prévias

1. Renderize a primeira página do PDF sem redesenhar seu conteúdo.
2. Exporte como WebP, preservando a proporção e sem cortar bordas ou informações.
3. Use aproximadamente 1400–1600 px de largura para documentos horizontais; reduza mais se a leitura continuar nítida.
4. Mantenha fundo branco e qualidade suficiente para que nomes, datas e selos não fiquem borrados.
5. Salve o WebP com o mesmo nome-base do PDF e configure `previewUrl`.

Não substitua o PDF pela imagem: o PDF é sempre a fonte original para consulta e download.

## O que a página oferece

- **Abrir PDF:** abre o documento original em uma nova aba.
- **Baixar PDF:** usa o atributo `download`; o comportamento é confiável para arquivos da própria origem, como os armazenados em `public/documentos/`. URLs externas podem ignorar esse atributo conforme as políticas do navegador e os cabeçalhos do servidor.
- **Prévia WebP:** aparece acima do título e da descrição de cada card quando `previewUrl` estiver configurado. Se a imagem falhar ao carregar, a interface mostra um espaço alternativo informativo.
- **Desempenho:** as imagens utilizam carregamento tardio e decodificação assíncrona. Não é criado um visualizador PDF incorporado.

## Antes de publicar

1. Confirme que o PDF e a imagem correspondem ao mesmo certificado.
2. Abra o PDF original e confira legibilidade, páginas e orientação.
3. Verifique se a imagem não cortou bordas, nomes, datas, assinaturas institucionais ou códigos.
4. Remova dados pessoais desnecessários para divulgação pública, como CPF, endereço residencial completo, assinatura pessoal e informações privadas.
5. Confirme que os arquivos não exigem autenticação para serem acessados por recrutadores.
6. Execute testes, build, auditorias e valide os caminhos no Preview da Vercel.

Não coloque credenciais, links privados ou documentos que não tenham sido preparados para acesso público.
