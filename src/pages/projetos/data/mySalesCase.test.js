import { describe, expect, it } from "vitest";

import { projetosPorId } from "../../../data/projetos";
import { mySalesCaseStudy } from "./mySalesCase";

describe("estudo de caso My Sales", () => {
    it("está associado ao registro correto do catálogo", () => {
        const project = projetosPorId["my-sales"];

        expect(project).toBeDefined();
        expect(project.categoria).toBe("Back-end");
        expect(project.github).toBe(mySalesCaseStudy.repositoryUrl);
        expect(project.rotaEstudoDeCaso).toBe("/projetos/my-sales");
        expect(project.estudoDeCaso).toBe("publicado");
    });

    it("descreve os quatro módulos de domínio documentados", () => {
        expect(mySalesCaseStudy.modules.map((item) => item.name)).toEqual([
            "Usuários",
            "Clientes",
            "Produtos",
            "Pedidos",
        ]);
    });

    it("mantém o fluxo de pedido coerente com a regra de estoque", () => {
        expect(mySalesCaseStudy.orderFlow).toHaveLength(4);
        expect(mySalesCaseStudy.orderFlow[1]).toMatch(/estoque/i);
        expect(mySalesCaseStudy.orderFlow[3]).toMatch(/quantidade/i);
    });

    it("expõe os limites conhecidos sem afirmar prontidão para produção", () => {
        const limitations = mySalesCaseStudy.limitations.map((item) => item.description).join(" ").toLowerCase();

        expect(mySalesCaseStudy.limitations).toHaveLength(5);
        expect(limitations).toContain("authmiddleware");
        expect(limitations).toContain("cors");
        expect(limitations).toContain("transação explícita");
        expect(limitations).toContain("schema");
        expect(limitations).toContain("invalida a chave redis");
    });
});
