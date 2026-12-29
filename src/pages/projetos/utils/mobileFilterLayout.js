/**
 * Calcula quais filtros cabem na barra mobile, reservando espaço para o
 * botão de opções adicionais e mantendo o filtro ativo sempre visível.
 */
export function getMobileFilterLayout({
    filters,
    availableWidth,
    itemWidths,
    activeValue,
    overflowButtonWidth = 40,
    gap = 8,
}) {
    if (!Array.isArray(filters) || filters.length === 0) {
        return { visibleFilters: [], overflowFilters: [] };
    }

    if (!Number.isFinite(availableWidth) || availableWidth <= 0) {
        return {
            visibleFilters: filters.slice(0, 2),
            overflowFilters: filters.slice(2),
        };
    }

    const getWidth = (item) => Math.max(0, Number(itemWidths?.[item.value]) || 0);
    const totalFiltersWidth = filters.reduce((total, item) => total + getWidth(item), 0)
        + Math.max(0, filters.length - 1) * gap;

    if (totalFiltersWidth <= availableWidth) {
        return { visibleFilters: [...filters], overflowFilters: [] };
    }

    const chipsAvailableWidth = Math.max(0, availableWidth - overflowButtonWidth - gap);
    const selected = [];
    let occupiedWidth = 0;

    const addIfFits = (item) => {
        if (!item || selected.some((current) => current.value === item.value)) return;

        const nextWidth = occupiedWidth + (selected.length > 0 ? gap : 0) + getWidth(item);
        if (nextWidth <= chipsAvailableWidth) {
            selected.push(item);
            occupiedWidth = nextWidth;
        }
    };

    // O filtro ativo tem prioridade; "Todos" continua visível quando houver espaço.
    addIfFits(filters.find((item) => item.value === activeValue));
    addIfFits(filters.find((item) => item.value === "Todos"));
    filters.forEach(addIfFits);

    const visibleValues = new Set(selected.map((item) => item.value));
    return {
        visibleFilters: filters.filter((item) => visibleValues.has(item.value)),
        overflowFilters: filters.filter((item) => !visibleValues.has(item.value)),
    };
}
