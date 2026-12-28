export const mySalesCaseStudy = {
    title: "My Sales — API de gestão de vendas",
    subtitle: "Uma API modular para organizar usuários, clientes, produtos e pedidos.",
    repositoryUrl: "https://github.com/kleber-goncalves/my_sales",
    introduction:
        "Projeto pessoal de estudo em back-end, desenvolvido com Node.js, TypeScript e Express para praticar organização modular, regras de negócio, persistência relacional e fundamentos de autenticação.",
    modules: [
        {
            name: "Usuários",
            routes: ["POST /users", "GET /users", "POST /sessions", "GET/PATCH /profiles"],
        },
        {
            name: "Clientes",
            routes: ["GET /customers", "POST /customers", "GET /customers/:id", "PATCH/DELETE /customers/:id"],
        },
        {
            name: "Produtos",
            routes: ["GET /products", "POST /products", "GET /products/:id", "PUT/DELETE /products/:id"],
        },
        {
            name: "Pedidos",
            routes: ["POST /orders", "GET /orders/:id"],
        },
    ],
    orderFlow: [
        "Verificar a existência do cliente e dos produtos enviados.",
        "Comparar a quantidade solicitada com o estoque cadastrado.",
        "Registrar o pedido e os itens com preço recuperado do produto.",
        "Atualizar a quantidade disponível de cada produto.",
    ],
    architecture: [
        "Express e middlewares recebem e encaminham as requisições HTTP.",
        "Controllers traduzem a requisição em chamadas de serviços e respostas.",
        "Services concentram operações e regras de negócio.",
        "Repositories e TypeORM consultam e persistem entidades no PostgreSQL.",
        "Redis apoia o cache da listagem de produtos e o rate limiting.",
    ],
    limitations: [
        {
            title: "Sem demonstração pública",
            description:
                "O repositório disponibiliza o código-fonte, mas não foi encontrada uma API pública de demonstração ou documentação OpenAPI publicada.",
        },
        {
            title: "Política de acesso precisa de revisão",
            description:
                "A revisão do código identificou rotas GET de usuários, produtos e clientes sem AuthMiddleware. O CORS também é habilitado globalmente sem uma allowlist explícita de origens.",
        },
        {
            title: "Pedido e estoque",
            description:
                "A criação do pedido e a atualização do estoque aparecem como gravações sequenciais, sem transação explícita no serviço. Concorrência e atomicidade precisam ser tratadas antes de uso com dados reais.",
        },
        {
            title: "Cache e consistência",
            description:
                "O fluxo de criação de pedido reduz o estoque no PostgreSQL, mas não invalida a chave Redis da listagem de produtos. Enquanto a chave permanecer armazenada, a listagem pode exibir quantidades anteriores.",
        },
        {
            title: "Validação e cobertura",
            description:
                "O schema de criação de pedido exige o campo products, mas não descreve a estrutura interna dos itens. Os testes encontrados cobrem alguns cenários de cadastro, não todos os módulos e fluxos.",
        },
    ],
};
