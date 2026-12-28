import { describe, expect, it } from "vitest";

import { projetosPorId } from "../../../data/projetos";
import { agipertoCaseStudy } from "./agipertoCase";

describe("estudo de caso AgiPerto", () => {
    it("está associado ao registro correto do catálogo", () => {
        const project = projetosPorId.agiperto;

        expect(project).toBeDefined();
        expect(project.numero).toBe("19");
        expect(project.natureza).toBe("academico");
        expect(project.status).toBe("prototipo");
        expect(project.rotaEstudoDeCaso).toBe("/projetos/agiperto");
        expect(project.estudoDeCaso).toBe("publicado");
        expect(project.github).toBe(agipertoCaseStudy.repositoryUrl);
        expect(project.demo).toBe(agipertoCaseStudy.demoUrl);
    });

    it("apresenta métricas geográficas e operacionais sem sugerir cobertura de mercado", () => {
        expect(agipertoCaseStudy.metrics).toHaveLength(3);
        expect(agipertoCaseStudy.metrics[0].value).toBe("10");
        expect(agipertoCaseStudy.metrics[1].value).toBe("5.571");
        expect(agipertoCaseStudy.metrics[1].description).toMatch(/não significa que existam profissionais/i);
        expect(agipertoCaseStudy.metrics[2].value).toBe("15 s");
        expect(agipertoCaseStudy.metrics[2].description).toMatch(/não é atualização em tempo real/i);
    });

    it("descreve a jornada pública sem transformar o diretório em marketplace transacional", () => {
        expect(agipertoCaseStudy.journey.map((step) => step.title)).toEqual([
            "Descobrir",
            "Conhecer",
            "Comparar",
            "Entrar em contato",
        ]);
        const productText = [
            agipertoCaseStudy.introduction,
            ...agipertoCaseStudy.features.map((feature) => feature.description),
        ].join(" ").toLowerCase();

        expect(productText).toContain("whatsapp");
        expect(productText).toContain("não recebe nem acompanha a conversa");
        expect(productText).not.toContain("pagamento integrado");
    });

    it("distingue gateway, backend de negócio e persistência", () => {
        const architectureText = agipertoCaseStudy.architecture.map((layer) => layer.description).join(" ").toLowerCase();

        expect(agipertoCaseStudy.architecture).toHaveLength(5);
        expect(architectureText).toContain("não é a autoridade das regras de negócio");
        expect(architectureText).toContain("Google Sheets");
        expect(architectureText).toContain("Google Drive");
    });

    it("documenta controles aplicados e mantém explícito que não houve auditoria independente", () => {
        const securityText = agipertoCaseStudy.securityControls.map((item) => item.description).join(" ").toLowerCase();
        const limitationsText = agipertoCaseStudy.limitations.join(" ").toLowerCase();

        expect(securityText).toContain("argon2id");
        expect(securityText).toContain("hmac-sha-256");
        expect(securityText).toContain("csrf");
        expect(securityText).toContain("propriedade do recurso");
        expect(limitationsText).toContain("auditoria independente");
        expect(limitationsText).toContain("poc-04");
        expect(limitationsText).toContain("permanece desativada");
    });

    it("atribui marcos de evolução a Pull Requests rastreáveis", () => {
        const prNumbers = agipertoCaseStudy.contributions.map((item) => item.pr);

        expect(prNumbers).toEqual([15, 72, 74, 83, 84, 85, 88]);
        expect(agipertoCaseStudy.contributions.every((item) => item.url.includes("/pull/"))).toBe(true);
    });

    it("separa a validação do workflow dos limites da cadeia de dependências", () => {
        expect(agipertoCaseStudy.validation.workflowRun).toBe(49339132222);
        expect(agipertoCaseStudy.validation.testCount).toBe(346);
        expect(agipertoCaseStudy.validation.testSuiteCount).toBe(12);
        expect(agipertoCaseStudy.validation.lintErrors).toBe(0);
        expect(agipertoCaseStudy.validation.lintWarnings).toBe(7);
        expect(agipertoCaseStudy.validation.productionAuditVulnerabilities).toBe(0);
        expect(agipertoCaseStudy.validation.fullAuditFindings).toBe(4);
        expect(agipertoCaseStudy.validation.releasePullRequest).toBe(89);
    });
});
