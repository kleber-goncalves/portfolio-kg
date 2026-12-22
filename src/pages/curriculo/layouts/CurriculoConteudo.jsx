import { useState } from "react";
import Dialog from "../../../components/ui/dialog";
import GlassFolderCards from "../../../components/ui/glass-folder-cards";
import DocumentoPdfAcoes from "../components/DocumentoPdfAcoes";
import DocumentoPreview from "../components/DocumentoPreview";
import { curriculoPdf } from "../data/curriculoData";
import { secoesCurriculo } from "../data/curriculoSecoes";
import { prepararPastasCurriculo } from "../utils/prepararPastasCurriculo";

const pastasCurriculo = prepararPastasCurriculo(secoesCurriculo);

function formatarData(data) {
    if (!data) return "";

    const [ano, mes, dia] = data.split("-").map(Number);
    return new Intl.DateTimeFormat("pt-BR").format(new Date(ano, mes - 1, dia));
}

function CurriculoConteudo() {
    const [pastaAbertaId, setPastaAbertaId] = useState(null);
    const [documentoSelecionado, setDocumentoSelecionado] = useState(null);

    return (
        <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-10 px-5 pb-20 b-md:gap-16 b-md:px-10 b-md:pb-28">
            <section aria-labelledby="curriculo-pdf-title">
                <article className="flex flex-col gap-4 rounded-xl border border-champagne/30 bg-carbon p-4 b-md:p-6">
                    <DocumentoPreview
                        arquivo={curriculoPdf}
                        titulo="Currículo profissional"
                        className="max-w-2xl"
                    />

                    <div className="flex flex-col gap-4 b-md:flex-row b-md:items-center b-md:justify-between b-md:gap-6">
                        <div className="flex min-w-0 items-start gap-4">
                            <span
                                aria-hidden="true"
                                className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-lg border border-champagne/40 bg-champagne/10 font-space text-sm font-bold text-champagne"
                            >
                                PDF
                            </span>
                            <div className="min-w-0">
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                                    Documento principal
                                </p>
                                <h2 id="curriculo-pdf-title" className="mt-1 font-space text-lg font-semibold text-ivory b-md:text-xl">
                                    Currículo profissional
                                </h2>
                                <p className="mt-1 max-w-2xl text-sm leading-6 text-steel">
                                    Arquivo completo para consulta e compartilhamento. Os certificados e comprovantes estão organizados nas pastas abaixo.
                                </p>
                            </div>
                        </div>

                        <div className="b-md:min-w-[17rem]">
                            <DocumentoPdfAcoes
                                arquivo={curriculoPdf}
                                titulo="Currículo profissional"
                                mostrarMensagemQuandoIndisponivel
                            />
                        </div>
                    </div>
                </article>
            </section>

            <section aria-labelledby="curriculo-documentos-title" className="scroll-mt-24">
                <header className="mb-30 max-w-3xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                        Formação e trajetória
                    </p>
                    <h2 id="curriculo-documentos-title" className="mt-2 font-space text-2xl font-semibold text-ivory b-md:text-4xl">
                        Documentos por área
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-steel">
                        Abra uma pasta para revelar as folhas dos certificados. Clique em uma delas para consultar os detalhes e acessar o documento original.
                    </p>
                </header>

                <GlassFolderCards
                    folders={pastasCurriculo}
                    openFolderId={pastaAbertaId}
                    onOpenFolderChange={setPastaAbertaId}
                    onFileSelect={(file) => setDocumentoSelecionado(file.documento ?? file)}
                />
            </section>


            <Dialog
                open={Boolean(documentoSelecionado)}
                onOpenChange={(aberto) => {
                    if (!aberto) setDocumentoSelecionado(null);
                }}
                title={documentoSelecionado ? "Detalhes de " + documentoSelecionado.titulo : "Detalhes do documento"}
                className="curriculo-documento-dialog"
            >
                {documentoSelecionado && (
                    <div className="curriculo-documento-dialog__layout">
                        <DocumentoPreview
                            arquivo={documentoSelecionado.arquivo}
                            titulo={documentoSelecionado.titulo}
                            className="curriculo-documento-dialog__preview"
                            previewClassName="curriculo-documento-dialog__preview-frame"
                            mostrarQuandoIndisponivel
                        />

                        <section
                            className="curriculo-documento-dialog__details"
                            aria-labelledby="curriculo-documento-titulo"
                        >
                            <div className="curriculo-documento-dialog__heading">
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                                    Documento selecionado
                                </p>
                                <h2
                                    id="curriculo-documento-titulo"
                                    className="mt-2 font-space text-xl font-semibold leading-snug text-ivory sm:text-2xl"
                                >
                                    {documentoSelecionado.titulo}
                                </h2>
                                <p className="mt-2 text-sm leading-6 text-steel">
                                    {documentoSelecionado.instituicao || documentoSelecionado.organizacao || ""}
                                    {documentoSelecionado.dataConclusao && " · " + formatarData(documentoSelecionado.dataConclusao)}
                                    {Number.isFinite(documentoSelecionado.cargaHoraria) && " · " + documentoSelecionado.cargaHoraria + " horas"}
                                </p>
                            </div>

                            {documentoSelecionado.descricao && (
                                <p className="curriculo-documento-dialog__description text-sm leading-6 text-steel">
                                    {documentoSelecionado.descricao}
                                </p>
                            )}

                            {(documentoSelecionado.observacao || documentoSelecionado.codigoValidacao) && (
                                <div className="curriculo-documento-dialog__metadata">
                                    {documentoSelecionado.observacao && (
                                        <p className="rounded-lg border border-graphite bg-obsidian/60 p-3 text-sm leading-6 text-steel">
                                            {documentoSelecionado.observacao}
                                        </p>
                                    )}

                                    {documentoSelecionado.codigoValidacao && (
                                        <p className="break-all text-xs leading-5 text-steel">
                                            <span className="text-ivory/80">Código de validação: </span>
                                            <code>{documentoSelecionado.codigoValidacao}</code>
                                        </p>
                                    )}
                                </div>
                            )}

                            <div className="curriculo-documento-dialog__actions">
                                <DocumentoPdfAcoes
                                    arquivo={documentoSelecionado.arquivo}
                                    titulo={documentoSelecionado.titulo}
                                    mostrarMensagemQuandoIndisponivel
                                />
                            </div>
                        </section>
                    </div>
                )}
            </Dialog>
        </div>
    );
}

export default CurriculoConteudo;
