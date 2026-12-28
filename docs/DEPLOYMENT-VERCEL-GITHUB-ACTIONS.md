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

O secret `VERCEL_TOKEN` foi configurado e a autenticação foi validada em Preview e Production. Os filtros foram testados para alterações exclusivamente documentais e para os padrões de teste em `src/`, sem criar deployments. A alteração de `vercel.json` também acionou o workflow de deploy na branch de integração.

A configuração foi integrada em `dev` pelo PR #41 e em `main` pelo PR #42, sempre isolando os três arquivos de CI/CD das alterações funcionais da página de currículo.

A primeira publicação Production controlada foi validada em 28/12/2026:
- Commit: `34ee712d3ae77ec425815f50f11c35e1f53395fb`.
- GitHub Actions: execução #52362923600 concluída com `success`.
- Vercel: deployment `dpl_473NG8erSGghiuxQb3xqF4fJQ5GN` em estado `READY`, com alias `kleber-goncalves-dev.vercel.app`.
- Verificação HTTP do domínio de produção: `200 OK`.

O workflow está ativo na branch padrão `main` e contém `workflow_dispatch`, habilitando o acionamento manual pela interface do GitHub Actions. O teste real de publicação manual permanece não executado; a publicação automática por push em `main` foi validada com sucesso.

## Observações

- O Vercel CLI está fixado na versão `69.10.0`; atualizar essa versão deve ser uma mudança deliberada e validada.
- O workflow usa `vercel pull`, `vercel build` e `vercel deploy --prebuilt`.
- A desativação da integração Git está no arquivo versionado `vercel.json`, já integrado em `dev` e `main`. As branches cobertas por essa configuração dependem do mesmo arquivo chegar a elas por merge.
- O secret `VERCEL_TOKEN` já foi configurado e sua autenticação foi validada em Preview e Production. O segredo é pré-validado e a execução falha com uma mensagem explícita quando está ausente; nunca o coloque no código ou na documentação.
