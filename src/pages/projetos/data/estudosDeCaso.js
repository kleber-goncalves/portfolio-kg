import { projetosPorId } from "../../../data/projetos";

export const ESTUDOS_DE_CASO_IDS = Object.freeze([
    "hauy-conecta",
    "agiperto",
    "my-sales",
    "gta-vi",
]);

export function isEstudoDeCasoPublicado(projeto) {
    return Boolean(
        projeto
        && projeto.estudoDeCaso === "publicado"
        && typeof projeto.rotaEstudoDeCaso === "string"
        && projeto.rotaEstudoDeCaso.startsWith("/projetos/"),
    );
}

export function getEstudosDeCaso() {
    return ESTUDOS_DE_CASO_IDS
        .map((id) => projetosPorId[id])
        .filter(isEstudoDeCasoPublicado);
}
