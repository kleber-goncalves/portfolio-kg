import { useId } from "react";
import DocumentoPdfAcoes from "./DocumentoPdfAcoes";
import DocumentoPreview from "./DocumentoPreview";

function formatarData(data) {
    if (!data) return "";

    const dataLocal = new Date(data + "T12:00:00");

    if (Number.isNaN(dataLocal.getTime())) return data;

    return new Intl.DateTimeFormat("pt-BR").format(dataLocal);
}

function obterMetadados(documento) {
    return [
        Number.isFinite(documento.cargaHoraria) ? documento.cargaHoraria + "h" : "",
        formatarData(documento.dataConclusao),
    ].filter(Boolean).join(" · ");
}

function GlassFolderCard({
    secao,
    aberta,
    onToggle,
    documentoSelecionadoId,
    onSelecionarDocumento,
}) {
    const idGerado = useId();
    const tituloId = "pasta-titulo-" + idGerado;
    const painelId = "pasta-painel-" + idGerado;
    const documentoSelecionado = secao.documentos.find(
        (documento) => documento.id === documentoSelecionadoId,
    );

    return (
        <article className={"glass-folder-card" + (aberta ? " is-open" : "")}>
            <h3 id={tituloId} className="sr-only">{secao.titulo}</h3>

            <button
                type="button"
                className="glass-folder-card__trigger"
                aria-expanded={aberta}
                aria-controls={painelId}
                aria-labelledby={tituloId}
                onClick={onToggle}
            >
                <span className="glass-folder-card__scene" aria-hidden="true">
                    <span className="glass-folder-card__sheet glass-folder-card__sheet--back" />
                    <span className="glass-folder-card__sheet glass-folder-card__sheet--middle" />
                    <span className="glass-folder-card__folder-back" />
                    <span className="glass-folder-card__folder-tab" />
                    <span className="glass-folder-card__folder-front" />
                    <span className="glass-folder-card__folder-glint" />
                </span>

                <span className="glass-folder-card__summary">
                    <span className="glass-folder-card__eyebrow">{secao.identificacao}</span>
                    <span className="glass-folder-card__title">{secao.titulo}</span>
                    <span className="glass-folder-card__meta">{secao.resumo}</span>
                    <span className="glass-folder-card__status">{secao.status}</span>
                    <span className="glass-folder-card__toggle">
                        {aberta ? "Recolher documentos" : "Abrir pasta"}
                        <span className="glass-folder-card__toggle-symbol" aria-hidden="true">
                            {aberta ? "−" : "+"}
                        </span>
                    </span>
                </span>
            </button>

            <div
                id={painelId}
                className="glass-folder-card__content"
                hidden={!aberta}
            >
                <p className="glass-folder-card__description">{secao.descricao}</p>

                <ul className="glass-folder-card__documents" aria-label={"Documentos de " + secao.titulo}>
                    {secao.documentos.map((documento, indice) => {
                        const selecionado = documentoSelecionadoId === documento.id;
                        const pdfDisponivel = Boolean(documento.arquivo && documento.arquivo.url);

                        return (
                            <li key={documento.id}>
                                <button
                                    type="button"
                                    className={"glass-folder-card__document" + (selecionado ? " is-selected" : "")}
                                    aria-pressed={selecionado}
                                    onClick={() => onSelecionarDocumento(documento.id)}
                                >
                                    <span className="glass-folder-card__document-index" aria-hidden="true">
                                        {String(indice + 1).padStart(2, "0")}
                                    </span>
                                    <span className="glass-folder-card__document-copy">
                                        <span className="glass-folder-card__document-title">{documento.titulo}</span>
                                        <span className="glass-folder-card__document-meta">{obterMetadados(documento) || "Documento"}</span>
                                    </span>
                                    <span className="glass-folder-card__document-status">
                                        {pdfDisponivel ? "PDF disponível" : "PDF pendente"}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>

                {documentoSelecionado && (
                    <article className="glass-folder-card__detail" aria-live="polite">
                        <div className="glass-folder-card__detail-preview">
                            <DocumentoPreview
                                arquivo={documentoSelecionado.arquivo}
                                titulo={documentoSelecionado.titulo}
                                className="glass-folder-card__preview"
                            />
                        </div>

                        <div className="glass-folder-card__detail-copy">
                            <p className="glass-folder-card__detail-eyebrow">Documento selecionado</p>
                            <h4 className="glass-folder-card__detail-title">{documentoSelecionado.titulo}</h4>

                            <div className="glass-folder-card__detail-meta">
                                {documentoSelecionado.instituicao && (
                                    <span>{documentoSelecionado.instituicao}</span>
                                )}
                                {documentoSelecionado.dataConclusao && (
                                    <time dateTime={documentoSelecionado.dataConclusao}>
                                        {formatarData(documentoSelecionado.dataConclusao)}
                                    </time>
                                )}
                                {Number.isFinite(documentoSelecionado.cargaHoraria) && (
                                    <span>{documentoSelecionado.cargaHoraria} horas</span>
                                )}
                            </div>

                            {documentoSelecionado.descricao && (
                                <p className="glass-folder-card__detail-description">
                                    {documentoSelecionado.descricao}
                                </p>
                            )}

                            {documentoSelecionado.observacao && (
                                <p className="glass-folder-card__detail-description">
                                    {documentoSelecionado.observacao}
                                </p>
                            )}

                            {documentoSelecionado.codigoValidacao && (
                                <p className="glass-folder-card__validation">
                                    <span>Código de validação: </span>
                                    <code>{documentoSelecionado.codigoValidacao}</code>
                                </p>
                            )}

                            <DocumentoPdfAcoes
                                arquivo={documentoSelecionado.arquivo}
                                titulo={documentoSelecionado.titulo}
                                mostrarMensagemQuandoIndisponivel
                            />

                            <button
                                type="button"
                                className="glass-folder-card__clear-selection"
                                onClick={() => onSelecionarDocumento(null)}
                            >
                                Fechar detalhes
                            </button>
                        </div>
                    </article>
                )}
            </div>
        </article>
    );
}

export default GlassFolderCard;
