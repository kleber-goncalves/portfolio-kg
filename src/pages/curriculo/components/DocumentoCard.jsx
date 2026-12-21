function formatarData(data) {
    if (!data) return null;

    const [ano, mes, dia] = data.split("-").map(Number);
    return new Intl.DateTimeFormat("pt-BR").format(new Date(ano, mes - 1, dia));
}

function DocumentoCard({ documento, instituicao }) {
    const nomeInstituicao = documento.instituicao ?? instituicao;

    return (
        <article className="flex h-full flex-col gap-3 rounded-xl border border-graphite bg-carbon/70 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="max-w-xl font-space text-base font-semibold leading-snug text-ivory">
                    {documento.titulo}
                </h3>
                {Number.isFinite(documento.cargaHoraria) && (
                    <span className="shrink-0 rounded-full border border-graphite px-2.5 py-1 text-xs font-medium text-champagne">
                        {documento.cargaHoraria}h
                    </span>
                )}
            </div>

            {documento.descricao && (
                <p className="text-sm leading-6 text-steel">{documento.descricao}</p>
            )}

            <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-graphite/80 pt-3 text-xs text-steel">
                {nomeInstituicao && <span>{nomeInstituicao}</span>}
                {documento.dataConclusao && <time dateTime={documento.dataConclusao}>{formatarData(documento.dataConclusao)}</time>}
            </div>

            {documento.codigoValidacao && (
                <p className="break-all text-xs leading-5 text-steel">
                    <span className="text-ivory/80">Código de validação: </span>
                    <code>{documento.codigoValidacao}</code>
                </p>
            )}

            {documento.arquivo && (
                <a
                    href={documento.arquivo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-champagne/50 px-4 py-2 text-sm font-medium text-champagne transition-colors hover:border-champagne hover:bg-champagne/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                >
                    Abrir certificado (PDF)
                    <span aria-hidden="true">↗</span>
                </a>
            )}
        </article>
    );
}

export default DocumentoCard;
