/**
 * Camada de acesso do catálogo: preserva os imports existentes e centraliza
 * a seleção exclusiva entre todos os projetos, estudos de caso e categorias.
 * A fonte canônica dos metadados fica em src/data/projetos.js.
 */
import { isEstudoDeCasoPublicado } from "./estudosDeCaso";

export { CATEGORIAS_PROJETOS, projetosCatalogo, projetosPorId } from "../../../data/projetos";

export const FILTRO_ESTUDOS_DE_CASO = "Projetos de estudo";

export function filtrarProjetosCatalogo(projetos, filtroAtivo) {
    if (filtroAtivo === "Todos") return projetos;

    if (filtroAtivo === FILTRO_ESTUDOS_DE_CASO) {
        return projetos.filter(isEstudoDeCasoPublicado);
    }

    return projetos.filter((projeto) => projeto.categoria === filtroAtivo);
}
