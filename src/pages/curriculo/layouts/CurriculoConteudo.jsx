import { lazy, Suspense, useState, useSyncExternalStore } from "react";
import Dialog from "../../../components/ui/dialog";
import DocumentoPdfAcoes from "../components/DocumentoPdfAcoes";
import DocumentoPreview from "../components/DocumentoPreview";
import { curriculoPdf } from "../data/curriculoData";
import { secoesCurriculo } from "../data/curriculoSecoes";
import { prepararPastasCurriculo } from "../utils/prepararPastasCurriculo";

const GlassFolderCards = lazy(() => import("../../../components/ui/glass-folder-cards"));
const MobileDocumentList = lazy(() => import("../components/MobileDocumentList"));
const MOBILE_DOCUMENTS_QUERY = "(max-width: 720px)";

function getMobileMediaQuery() {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return null;
    }

    return window.matchMedia(MOBILE_DOCUMENTS_QUERY);
}

function subscribeToMobileViewport(callback) {
    const mediaQuery = getMobileMediaQuery();

    if (!mediaQuery) return () => {};

    mediaQuery.addEventListener("change", callback);
    return () => mediaQuery.removeEventListener("change", callback);
}

function getMobileViewportSnapshot() {
    return getMobileMediaQuery()?.matches ?? false;
}

function getServerMobileViewportSnapshot() {
    return false;
}

const pastasCurriculo = prepararPastasCurriculo(secoesCurriculo);

function formatarData(data) {
    if (!data) return "";

    const [ano, mes, dia] = data.split("-").map(Number);
    return new Intl.DateTimeFormat("pt-BR").format(new Date(ano, mes - 1, dia));
}

function CurriculoConteudo() {
    const [pastaAbertaId, setPastaAbertaId] = useState(null);
    const [documentoSelecionado, setDocumentoSelecionado] = useState(null);
    const [previewAmpliada, setPreviewAmpliada] = useState(null);
    const isMobileViewport = useSyncExternalStore(
        subscribeToMobileViewport,
        getMobileViewportSnapshot,
        getServerMobileViewportSnapshot,
    );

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
                        {isMobileViewport
                            ? "Escolha uma categoria para ver os documentos. Toque em um item para consultar os detalhes e acessar o arquivo original."
                            : "Passe o mouse ou abra uma pasta para revelar os certificados. Selecione uma folha para consultar os detalhes e acessar o documento original."}
                    </p>
                </header>

                {isMobileViewport ? (
                    <Suspense
                        fallback={
                            <p className="text-sm text-steel" role="status">
                                Carregando documentos...
                            </p>
                        }
                    >
                        <MobileDocumentList
                            folders={pastasCurriculo}
                            onFileSelect={(documento) => setDocumentoSelecionado(documento)}
                        />
                    </Suspense>
                ) : (
                    <Suspense
                        fallback={
                            <p className="text-sm text-steel" role="status">
                                Carregando pastas...
                            </p>
                        }
                    >
                        <GlassFolderCards
                            folders={pastasCurriculo}
                            openFolderId={pastaAbertaId}
                            onOpenFolderChange={setPastaAbertaId}
                            onFileSelect={(file) => setDocumentoSelecionado(file.documento ?? file)}
                        />
                    </Suspense>
                )}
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
                            onExpand={(url) => setPreviewAmpliada({
                                url,
                                titulo: documentoSelecionado.titulo,
                            })}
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

            <Dialog
                open={Boolean(previewAmpliada)}
                onOpenChange={(aberto) => {
                    if (!aberto) setPreviewAmpliada(null);
                }}
                title={previewAmpliada ? "Prévia ampliada de " + previewAmpliada.titulo : "Prévia ampliada"}
                closeLabel="Fechar prévia ampliada"
                className="curriculo-documento-preview-dialog"
            >
                {previewAmpliada && (
                    <figure className="curriculo-documento-preview-dialog__content">
                        <img
                            src={previewAmpliada.url}
                            alt={"Prévia ampliada do documento: " + previewAmpliada.titulo}
                            className="curriculo-documento-preview-dialog__image"
                            decoding="async"
                            fetchPriority="high"
                            draggable={false}
                        />
                        <figcaption className="curriculo-documento-preview-dialog__caption">
                            {previewAmpliada.titulo}
                            <span> · Use o gesto de pinça para ampliar os detalhes.</span>
                        </figcaption>
                    </figure>
                )}
            </Dialog>
        </div>
    );
}

export default CurriculoConteudo;
