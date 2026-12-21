# Publicação dos PDFs da página Currículo

A página `/curriculo` está preparada para abrir, baixar e pré-visualizar o currículo e os documentos de formação. Os PDFs não foram adicionados nesta etapa: os campos de endereço permanecem vazios para evitar links quebrados.

## Onde colocar os arquivos

Use a pasta `public/documentos/` e mantenha esta organização:

```text
public/
└── documentos/
    ├── curriculo/
    │   └── Curriculo-Kleber-Goncalves.pdf
    ├── certificados/
    │   ├── frontend/
    │   │   ├── Certificado-Desenvolvedor-Front-End-108h.pdf
    │   │   ├── Certificado-Introducao-Web-Atividade-1-2024.pdf
    │   │   ├── Certificado-Introducao-Web-Atividade-2-2025.pdf
    │   │   ├── Certificado-HTML-CSS.pdf
    │   │   ├── Certificado-JavaScript.pdf
    │   │   ├── Certificado-React.pdf
    │   │   └── Certificado-React-TypeScript.pdf
    │   ├── backend/
    │   │   ├── Certificado-Fundamentos-NodeJS.pdf
    │   │   └── Certificado-API-ExpressJS.pdf
    │   └── complementares/
    │       ├── Certificado-Principios-Arquitetura-Software.pdf
    │       └── Certificado-Acelerador-de-Carreiras-II.pdf
    └── projetos/
        └── Comprovante-Projeto-Salve-Vet.pdf
```

Os diretórios já possuem arquivos `.gitkeep` para permanecerem no repositório até os PDFs serem adicionados.

## Como ativar cada documento

Abra `src/pages/curriculo/data/curriculoData.js`. Cada documento já tem o nome sugerido do arquivo e um campo `url` vazio. Depois de colocar um PDF na pasta correspondente, preencha somente `url` com o caminho público, por exemplo:

```js
arquivo: {
    url: "/documentos/certificados/frontend/Certificado-HTML-CSS.pdf",
    nomeArquivo: "Certificado-HTML-CSS.pdf",
}
```

**Importante:** o caminho no código começa com `/documentos/`, e não com `/public/documentos/`. A pasta `public` é a origem dos arquivos estáticos e não aparece na URL.

O currículo principal está no objeto `curriculoPdf`. O certificado geral de 108 horas está em `formacaoFrontEnd.arquivo`. Os outros certificados ficam dentro de seus módulos; o comprovante da Salve Vet fica em `projetosPraticos`.

## O que a página oferece

- **Abrir em nova aba:** mantém a página do portfólio aberta.
- **Baixar PDF:** usa o atributo `download` com o nome definido em `nomeArquivo`. O comportamento é confiável para arquivos da própria origem, como os armazenados em `public/documentos/`. Em URLs externas, o navegador pode ignorar o atributo conforme as políticas de origem e os cabeçalhos do servidor.
- **Pré-visualizar:** abre um visualizador incorporado somente depois do clique. O iframe não é criado durante o carregamento inicial da página. Alguns servidores externos bloqueiam a prévia; nesse caso, a opção de abrir em nova aba continua disponível.

## Antes de publicar

1. Confirme que o PDF correto corresponde ao título do card.
2. Abra o documento e confira legibilidade, páginas e orientação.
3. Remova dados pessoais desnecessários para divulgação pública, como CPF, endereço residencial completo, assinatura e informações privadas.
4. Confirme que o arquivo não exige autenticação para ser acessado pelo recrutador.
5. Preencha o campo `url`, execute os testes e valide o link no Preview da Vercel.

Não coloque credenciais, links privados ou documentos que não tenham sido preparados para acesso público.
