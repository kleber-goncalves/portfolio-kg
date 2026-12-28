# Publicação na Vercel pelo GitHub Actions

## Objetivo

Evitar que commits exclusivamente documentais, de testes ou de automações gerem deployments desnecessários na Vercel. O GitHub Actions passa a decidir quando uma alteração da aplicação deve ser publicada.

## Como funciona

- `vercel.json` define `git.deploymentEnabled: false`, desativando deployments automáticos originados pela integração Git da Vercel.
- `.github/workflows/deploy-vercel.yml` publica via Vercel CLI apenas quando arquivos que afetam a aplicação, o build ou a configuração de deploy são alterados. O filtro inclui `vercel.json`, `src/**` (com exclusão dos padrões de teste), `public/**`, `index.html`, manifests do npm, configurações do Vite e `scripts/generate-seo-routes.mjs`.
- `main` publica em Production.
- `dev` e branches de trabalho (`feat/**`, `fix/**`, `hotfix/**`) publicam em Preview.
- Alterações em `docs/**`, arquivos Markdown, workflows, relatórios e configurações exclusivas de auditoria não acionam o workflow de publicação. Arquivos `*.test.*`, `*.spec.*` e diretórios `__tests__`, `tests` e `test` dentro de `src/` também são excluídos; se o mesmo push alterar código da aplicação fora desses caminhos, o Preview será publicado. Alterações em `vercel.json` acionam o workflow porque podem mudar a configuração do deploy.
- Os workflows de testes existentes continuam independentes. Seus `vite preview` executados em `127.0.0.1` são locais ao runner e não são deployments da Vercel.

## Pré-requisito de credencial

Criar o segredo de repositório `VERCEL_TOKEN` em:

GitHub → Settings → Secrets and variables → Actions → New repository secret.

Use um Vercel Access Token com permissão de deployment no projeto `portfolio-kg`. Não colocar o token no código, nos arquivos de documentação ou em mensagens.

Os identificadores não secretos da equipe e do projeto já estão definidos no workflow:
- Team: `team_wBicBTeQZw5FnhJ78xP6bks5`
- Project: `prj_rX5y8kUMeAONqqLBzdN60y1v8Ksu`

## Validações registradas

O secret `VERCEL_TOKEN` foi configurado e a autenticação foi validada em um Preview da branch `feat/pagina-curriculo` (commit `f984e2c`). Também foram validados os filtros para alterações exclusivamente documentais e para os padrões de teste em `src/`, sem criar deployments na Vercel.

A inclusão de `vercel.json` no filtro garante que mudanças nesse arquivo acionem o workflow; essa regra ainda deve ser observada em um push real de configuração. O deploy de Production continua pendente de integração controlada em `main` e validação explícita.

## Observações

- O Vercel CLI está fixado na versão `69.10.0`; atualizar essa versão deve ser uma mudança deliberada e validada.
- O workflow usa `vercel pull`, `vercel build` e `vercel deploy --prebuilt`.
- A desativação da integração Git está no arquivo versionado `vercel.json`. Quando esta configuração chegar a outras branches por merge, seus deployments Git automáticos também serão desativados.
- O secret `VERCEL_TOKEN` já foi configurado e sua autenticação foi validada em Preview. O segredo é pré-validado e a execução falha com uma mensagem explícita quando está ausente; nunca o coloque no código ou na documentação.
