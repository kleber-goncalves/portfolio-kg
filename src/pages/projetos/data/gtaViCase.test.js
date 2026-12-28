import { describe, expect, it } from "vitest";

import { projetosPorId } from "../../../data/projetos";
import { gtaViCaseStudy } from "./gtaViCase";
import { gtaViVisuals } from "./gtaViVisuals";

describe("estudo de caso GTA VI", () => {
    it("está associado ao projeto correto do catálogo", () => {
        const project = projetosPorId["gta-vi"];

        expect(project).toBeDefined();
        expect(project.numero).toBe("06");
        expect(project.natureza).toBe("estudo-pessoal");
        expect(project.status).toBe("concluido");
        expect(project.categoria).toBe("Front-end");
        expect(project.github).toBe(gtaViCaseStudy.repositoryUrl);
        expect(project.demo).toBe(gtaViCaseStudy.demoUrl);
        expect(project.estudoDeCaso).toBe("publicado");
        expect(project.rotaEstudoDeCaso).toBe("/projetos/gta-vi");
    });

    it("documenta a narrativa e as técnicas que existem no código", () => {
        expect(gtaViCaseStudy.storyBeats.map((step) => step.title)).toEqual([
            "Abertura",
            "Jason",
            "Lucia",
            "Leonida e final",
        ]);
        const motionText = gtaViCaseStudy.motionTechniques
            .map((item) => item.title + " " + item.description)
            .join(" ")
            .toLowerCase();

        expect(motionText).toContain("scroll");
        expect(motionText).toContain("parallax");
        expect(motionText).toContain("currenttime");
    });

    it("mantém os números de mídia mobile coerentes com o repositório", () => {
        expect(gtaViCaseStudy.mobileAssets.frameCount).toBe(263);
        expect(gtaViCaseStudy.mobileAssets.staticImageCount).toBe(12);
        expect(Number(gtaViCaseStudy.mobileAssets.estimatedInitialMiB)).toBeCloseTo(
            Number(gtaViCaseStudy.mobileAssets.frameSizeMiB) +
                Number(gtaViCaseStudy.mobileAssets.staticImageSizeMiB),
            2,
        );
    });

    it("expõe oportunidades de evolução sem tratá-las como auditoria concluída", () => {
        const evolutionText = gtaViCaseStudy.evolutionPoints
            .map((item) => item.title + " " + item.description)
            .join(" ")
            .toLowerCase();

        expect(gtaViCaseStudy.evolutionPoints).toHaveLength(5);
        expect(evolutionText).toContain("prefers-reduced-motion");
        expect(evolutionText).toContain("outline");
        expect(evolutionText).toContain("package.json");
    });

    it("usa um frame real e deixa explícito que o projeto não é oficial", () => {
        expect(gtaViVisuals.cover.src).toBeTruthy();
        expect(gtaViVisuals.cover.alt).toBeTruthy();
        expect(gtaViVisuals.cover.caption).toBeTruthy();
        expect(gtaViCaseStudy.scope).toMatch(/não é um produto oficial/i);
        expect(gtaViCaseStudy.scope).toMatch(/não possui backend/i);
    });
});
