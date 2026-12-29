import { describe, expect, it } from "vitest";
import {
    CATEGORIAS_PROJETOS,
    FILTRO_ESTUDOS_DE_CASO,
    filtrarProjetosCatalogo,
    projetosCatalogo,
    projetosPorId,
} from "./projetosCatalogo";
import {
    ESTUDOS_DE_CASO_IDS,
    getEstudosDeCaso,
    isEstudoDeCasoPublicado,
} from "./estudosDeCaso";

const categoriasTecnicas = CATEGORIAS_PROJETOS.filter(
    (categoria) => categoria !== "Todos",
);

const naturezasPermitidas = [
    "academico",
    "exercicio-curso",
    "estudo-pessoal",
    "projeto-pessoal",
    "referencia-de-estudo",
    "a-confirmar",
];

const statusPermitidos = [
    "concluido",
    "em-desenvolvimento",
    "nao-concluido",
    "prototipo",
    "a-confirmar",
];

describe("catálogo compartilhado de projetos", () => {
    it("mantém os 42 projetos com IDs únicos", () => {
        const ids = projetosCatalogo.map((projeto) => projeto.id);

        expect(projetosCatalogo).toHaveLength(42);
        expect(new Set(ids).size).toBe(42);
    });

    it("mantém numeração única e contínua de 01 a 42", () => {
        const numeros = projetosCatalogo.map((projeto) => projeto.numero);

        expect(new Set(numeros).size).toBe(42);
        expect(numeros).toEqual(
            Array.from({ length: 42 }, (_, index) =>
                String(index + 1).padStart(2, "0"),
            ),
        );
    });

    it("usa categorias técnicas conhecidas e separa natureza/status", () => {
        for (const projeto of projetosCatalogo) {
            expect(categoriasTecnicas).toContain(projeto.categoria);
            expect(naturezasPermitidas).toContain(projeto.natureza);
            expect(statusPermitidos).toContain(projeto.status);
            expect(projeto.tipoProjeto).toEqual(expect.any(String));
            expect(projeto.tipoProjeto.length).toBeGreaterThan(0);
            expect(projeto).toHaveProperty("estudoDeCaso");
        }
    });

    it("inclui AgiPerto como projeto 19, acadêmico e protótipo", () => {
        const agiperto = projetosPorId.agiperto;

        expect(agiperto).toBeDefined();
        expect(agiperto.numero).toBe("19");
        expect(agiperto.categoria).toBe("Full-stack");
        expect(agiperto.natureza).toBe("academico");
        expect(agiperto.status).toBe("prototipo");
        expect(agiperto.github).toBe(
            "https://github.com/kleber-goncalves/home-service",
        );
        expect(agiperto.demo).toBe("https://agiperto.vercel.app/");
    });

    it("descreve Techshed conforme o estado documentado da branch administrativa", () => {
        const techshed = projetosPorId.techshed;

        expect(techshed.categoria).toBe("Full-stack");
        expect(techshed.status).toBe("em-desenvolvimento");
        expect(techshed.estudoDeCaso).toBe("avaliar");
        expect(techshed.descricao).toMatch(/painel administrativo/i);
        expect(techshed.tecnologias).toContain("Prisma");
        expect(techshed.tecnologias).toContain("PostgreSQL");
    });

    it("identifica Wallaby como repositório pessoal de estudos, sem reivindicar autoria do tutorial", () => {
        const wallaby = projetosPorId["wallaby-tutorial"];

        expect(wallaby.natureza).toBe("estudo-pessoal");
        expect(wallaby.descricao).toMatch(/repositório pessoal/i);
        expect(wallaby.descricao).toMatch(/tutorial oficial/i);
        expect(wallaby.descricao).toMatch(/não se trata de um tutorial original/i);
    });

    it("mantém os projetos confirmados como não concluídos no catálogo", () => {
        for (const id of [
            "jogo-forca-v2",
            "landing-dnc",
            "landing-gestao-projetos",
            "api-gerenciamento-tarefas",
        ]) {
            expect(projetosPorId[id].status).toBe("nao-concluido");
        }
    });

    it("trata Todos, Projetos de estudo e categorias como filtros independentes", () => {
        const todos = filtrarProjetosCatalogo(projetosCatalogo, "Todos");
        const estudos = filtrarProjetosCatalogo(projetosCatalogo, FILTRO_ESTUDOS_DE_CASO);
        const frontEnd = filtrarProjetosCatalogo(projetosCatalogo, "Front-end");
        const backEnd = filtrarProjetosCatalogo(projetosCatalogo, "Back-end");

        expect(todos).toBe(projetosCatalogo);
        // O filtro preserva a ordem original do catálogo (01, 03, 06, 19).
        expect(estudos.map((projeto) => projeto.id)).toEqual([
            "hauy-conecta",
            "my-sales",
            "gta-vi",
            "agiperto",
        ]);
        expect(frontEnd).toEqual(
            projetosCatalogo.filter((projeto) => projeto.categoria === "Front-end"),
        );
        expect(backEnd).toEqual(
            projetosCatalogo.filter((projeto) => projeto.categoria === "Back-end"),
        );
        expect(estudos).toHaveLength(4);
        expect(frontEnd).toContainEqual(projetosPorId["gta-vi"]);
        expect(backEnd).toContainEqual(projetosPorId["my-sales"]);
        expect(frontEnd).not.toContainEqual(projetosPorId["hauy-conecta"]);
        expect(backEnd).not.toContainEqual(projetosPorId["agiperto"]);
    });

    it("mantém os quatro estudos de caso publicados ligados aos projetos corretos", () => {
        const estudos = getEstudosDeCaso();
        const idsPublicados = projetosCatalogo
            .filter(isEstudoDeCasoPublicado)
            .map((projeto) => projeto.id)
            .sort();

        expect(ESTUDOS_DE_CASO_IDS).toEqual([
            "hauy-conecta",
            "agiperto",
            "my-sales",
            "gta-vi",
        ]);
        expect(estudos.map((projeto) => projeto.id)).toEqual(ESTUDOS_DE_CASO_IDS);
        expect(idsPublicados).toEqual([...ESTUDOS_DE_CASO_IDS].sort());

        for (const projeto of estudos) {
            expect(projeto.estudoDeCaso).toBe("publicado");
            expect(projeto.rotaEstudoDeCaso).toMatch(/^\/projetos\//);
        }
    });

    it("disponibiliza uma consulta indexada por ID sem duplicar registros", () => {
        for (const projeto of projetosCatalogo) {
            expect(projetosPorId[projeto.id]).toBe(projeto);
        }

        expect(Object.keys(projetosPorId)).toHaveLength(42);
    });
});
