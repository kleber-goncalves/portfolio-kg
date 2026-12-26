import { describe, expect, it } from "vitest";

import { projetosPorId } from "../../../../data/projetos";
import { hauyConectaCaseStudy } from "./hauyConectaCase";

describe("estudo de caso Hauy Conecta", () => {
    it("está associado ao registro correto do catálogo", () => {
        const project = projetosPorId["hauy-conecta"];

        expect(project).toBeDefined();
        expect(project.rotaEstudoDeCaso).toBe("/projetos/hauy-conecta");
        expect(project.estudoDeCaso).toBe("publicado");
        expect(project.github).toBe(hauyConectaCaseStudy.repositoryUrl);
        expect(project.demo).toBe(hauyConectaCaseStudy.demoUrl);
    });

    it("mantém a pesquisa e o inventário de tutoriais descritos com contexto", () => {
        expect(hauyConectaCaseStudy.research.value).toBe("19");
        expect(hauyConectaCaseStudy.research.label).toMatch(/pesquisa diagnóstica/i);
        expect(hauyConectaCaseStudy.tutorialCount.value).toBe("08");
        expect(hauyConectaCaseStudy.offlineStrategyCount.value).toBe("03");
    });

    it("identifica o projeto como trabalho em equipe", () => {
        expect(hauyConectaCaseStudy.team).toHaveLength(5);
        expect(hauyConectaCaseStudy.mentors).toMatch(/professores/i);
    });

    it("atribui contribuições individuais por referências de PR verificáveis", () => {
        const prNumbers = hauyConectaCaseStudy.contributions.map((item) => item.pr);

        expect(prNumbers).toEqual([16, 17, 21, 22, 23, 24]);
        expect(hauyConectaCaseStudy.contributions.every((item) => item.url.includes("/pull/"))).toBe(true);
    });

    it("explicita limitações operacionais da solução offline e integrações", () => {
        const limitations = hauyConectaCaseStudy.limitations.join(" ").toLowerCase();

        expect(limitations).toContain("não sincronizam entre dispositivos");
        expect(limitations).toContain("quota");
        expect(limitations).toContain("ios/safari");
        expect(limitations).toContain("rate limit");
    });

    it("apresenta evidências de validação e publicação separadamente", () => {
        expect(hauyConectaCaseStudy.validation.workflowRun).toBe(41529815643);
        expect(hauyConectaCaseStudy.validation.prerenderedRoutes).toBe(24);
        expect(hauyConectaCaseStudy.validation.precacheEntries).toBe(40);
        expect(hauyConectaCaseStudy.validation.deployment).toBe("READY");
        expect(hauyConectaCaseStudy.validation.deploymentCommit).not.toBe(
            hauyConectaCaseStudy.validation.workflowCommit,
        );
    });
});
