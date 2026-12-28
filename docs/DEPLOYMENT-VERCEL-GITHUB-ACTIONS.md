# Publicação na Vercel pelo GitHub Actions

## Objetivo

Evitar que commits exclusivamente documentais, de testes ou de automações gerem deployments desnecessários na Vercel. O GitHub Actions passa a decidir quando uma alteração da aplicação deve ser publicada.

## Como funciona

- `vercel.json` define `git.deploymentEnabled: false`, desativando deployments automáticos originados pela integração Git da Vercel.
- `.github/workflows/deploy-vercel.yml` publica via Vercel CLI apenas quando arquivos que afetam a aplicação ou o build são alterados.
- `main` publica em Production.
- `dev` e branches de trabalho (`feat/**`, `fix/**`, `hotfix/**`) publicam em Preview.
- Alterações em `docs/**`, arquivos Markdown, workflows, relatórios e configurações exclusivas de auditoria não acionam o workflow de publicação. Arquivos `*.test.*`, `*.spec.*` e diretórios `__tests__`, `tests` e `test` dentro de `src/` também são excluídos; se o mesmo push alterar código da aplicação fora desses caminhos, o Preview será publicado.
- Os workflows de testes existentes continuam independentes. Seus `vite preview` executados em `127.0.0.1` são locais ao runner e não são deployments da Vercel.

## Pré-requisito de credencial

Criar o segredo de repositório `VERCEL_TOKEN` em:

GitHub → Settings → Secrets and variables → Actions → New repository secret.

Use um Vercel Access Token com permissão de deployment no projeto `portfolio-kg`. Não colocar o token no código, nos arquivos de documentação ou em mensagens.

Os identificadores não secretos da equipe e do projeto já estão definidos no workflow:
- Team: `team_wBicBTeQZw5FnhJ78xP6bks5`
- Project: `prj_rX5y8kUMeAONqqLBzdN60y1v8Ksu`

## Primeiro teste após cadastrar o segredo

Executar manualmente o workflow `Deploy application to Vercel` na branch `feat/pagina-curriculo`. O resultado esperado é um Preview correspondente ao SHA selecionado.

Depois, validar:
1. Um push que altere `src/**` fora dos padrões excluídos cria um Preview.
2. Um commit exclusivamente documental não cria deployment.
3. Um commit exclusivamente de testes/auditorias não cria deployment.
4. Um push em `main` publica em Production apenas quando a branch receber essas alterações após o fluxo normal de integração.

## Observações

- O Vercel CLI está fixado na versão `69.10.0`; atualizar essa versão deve ser uma mudança deliberada e validada.
- O workflow usa `vercel pull`, `vercel build` e `vercel deploy --prebuilt`.
- A desativação da integração Git está no arquivo versionado `vercel.json`. Quando esta configuração chegar a outras branches por merge, seus deployments Git automáticos também serão desativados.
- Até cadastrar e validar `VERCEL_TOKEN`, o workflow não conseguirá publicar. O segredo é pré-validado e a execução falha com uma mensagem explícita em vez de aparentar sucesso.
