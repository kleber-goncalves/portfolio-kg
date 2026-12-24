import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import useResponsive from "../../../hooks/useResponsive";
import Dialog from "../../../components/ui/dialog";
import DocumentoPdfAcoes from "../components/DocumentoPdfAcoes";
import DocumentoPreview from "../components/DocumentoPreview";
import { requestUiSound } from "../../../utils/uiSfxEvents";
import { curriculoPdf } from "../data/curriculoData";
import { secoesCurriculo } from "../data/curriculoSecoes";
import { prepararPastasCurriculo } from "../utils/prepararPastasCurriculo";

const GlassFolderCards = lazy(() => import("../../../components/ui/glass-folder-cards"));
const MobileDocumentList = lazy(() => import("../components/MobileDocumentList"));
const DOCUMENTS_PREFETCH_MARGIN = "500px 0px";

function DocumentsLayoutReady({ onReady, children }) {
    useEffect(() => {
        onReady?.();
    }, [onReady]);

    return children;
}

function deveCarregarDocumentosImediatamente() {
    if (typeof window === "undefined") return true;

    return (
        window.location.hash === "#curriculo-documentos-title" ||
        typeof window.IntersectionObserver === "undefined"
    );
}

function DocumentosPlaceholder({ isMobileLayout }) {
    return (
        <div
            aria-hidden="true"
            className={
                isMobileLayout
                    ? "grid w-full grid-cols-1 gap-3"
                    : "grid w-full grid-cols-2 justify-items-center gap-x-5 gap-y-7"
            }
        >
            {[0, 1, 2, 3].map((item) => (
                <div
                    key={item}
                    className={
                        isMobileLayout
                            ? "min-h-[6.75rem] w-full animate-pulse rounded-2xl border border-champagne/15 bg-neutral-900/50"
                            : "aspect-[340/326] w-full max-w-[340px] animate-pulse rounded-2xl border border-champagne/15 bg-neutral-900/50"
                    }
                />
            ))}
        </div>
    );
}

const pastasCurriculo = prepararPastasCurriculo(secoesCurriculo);

function formatarData(data) {
    if (!data) return "";

    const [ano, mes, dia] = data.split("-").map(Number);
    return new Intl.DateTimeFormat("pt-BR").format(new Date(ano, mes - 1, dia));
}

function CurriculoConteudo({ onDocumentsLayoutReady }) {
    const documentsMountRef = useRef(null);
    const { isMobileLayout } = useResponsive();

    const [pastaAbertaId, setPastaAbertaId] = useState(null);
    const [documentoSelecionado, setDocumentoSelecionado] = useState(null);
    const [previewAmpliada, setPreviewAmpliada] = useState(null);
    const [previewPronta, setPreviewPronta] = useState(false);
    const [deveCarregarDocumentos, setDeveCarregarDocumentos] = useState(
        deveCarregarDocumentosImediatamente,
    );
    const [layoutDocumentosPronto, setLayoutDocumentosPronto] = useState(null);

    const layoutDocumentosAtivo = isMobileLayout ? "mobile" : "desktop";
    const documentosProntos = layoutDocumentosPronto === layoutDocumentosAtivo;

    const handlePreviewReady = useCallback(() => setPreviewPronta(true), []);
    const handleDocumentsReady = useCallback(() => {
        setLayoutDocumentosPronto(layoutDocumentosAtivo);
    }, [layoutDocumentosAtivo]);

    useEffect(() => {
        if (!previewPronta) return;
        onDocumentsLayoutReady?.("/curriculo");
    }, [onDocumentsLayoutReady, previewPronta]);

    useEffect(() => {
        const section = documentsMountRef.current;

        if (!section || deveCarregarDocumentos) return undefined;

        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries.some((entry) => entry.isIntersecting)) return;

                observer.disconnect();
                setDeveCarregarDocumentos(true);
            },
            {
                rootMargin: DOCUMENTS_PREFETCH_MARGIN,
                threshold: 0,
            },
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, [deveCarregarDocumentos]);

    function handleDocumentoSelect(documento) {
        if (!documento) return;
        requestUiSound("open");
        setDocumentoSelecionado(documento);
    }

    function handlePreviewExpand(url, titulo) {
        requestUiSound("open");
        setPreviewAmpliada({ url, titulo });
    }

    function handleDocumentoDialogChange(aberto) {
        if (aberto || !documentoSelecionado) return;
        requestUiSound("close");
        setDocumentoSelecionado(null);
    }

    function handlePreviewDialogChange(aberto) {
        if (aberto || !previewAmpliada) return;
        requestUiSound("close");
        setPreviewAmpliada(null);
    }

    return (
        <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-10 px-5 pb-20 b-md:gap-16 b-md:px-10 b-md:pb-28">
            <section aria-labelledby="curriculo-pdf-title">
                <article className="relative overflow-hidden rounded-2xl border border-champagne/30 bg-carbon p-5 shadow-[0_18px_55px_rgba(0,0,0,0.2)] b-md:p-6">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full bg-champagne/5 blur-3xl"
                    />

                    <div className="relative grid grid-cols-1 items-start gap-5 b-md:grid-cols-[clamp(11rem,17vw,13rem)_minmax(0,1fr)] b-md:items-center b-md:gap-8">
                        <div data-route-entrance="visual" className="flex w-full min-w-0 justify-center">
                            <DocumentoPreview
                                arquivo={curriculoPdf}
                                titulo="Currículo profissional — primeira página"
                                className="w-full max-w-[11rem] b-md:max-w-none"
                                previewClassName="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.28)]"
                                aspectRatio="210 / 297"
                                legendaPersonalizada="Visão ilustrativa da primeira página · documento completo com 2 páginas"
                                loading="eager"
                                fetchPriority="high"
                                onReady={handlePreviewReady}
                                onExpand={(url) => handlePreviewExpand(url, "Currículo profissional — primeira página")}
                            />
                        </div>

                        <div className="flex w-full min-w-0 flex-col items-start gap-4 b-md:gap-4">


                            <div className="min-w-0">
                                <h2 id="curriculo-pdf-title" data-route-entrance="item" className="font-space text-lg font-semibold leading-tight text-ivory b-md:text-2xl">
                                    Currículo profissional
                                </h2>
                                <p data-route-entrance="item" className="mt-1 text-sm font-medium text-champagne/90 b-md:mt-2">
                                    Desenvolvedor Web Full Stack | Júnior
                                </p>
                            </div>

                            <p data-route-entrance="item" className="max-w-2xl text-sm leading-6 text-steel">
                                Formação, competências técnicas, projetos e trajetória profissional organizados em um documento pronto para consulta e compartilhamento.
                            </p>

                            <div data-route-entrance="item" className="flex flex-wrap gap-2">
                                <span className="rounded-md border border-graphite bg-obsidian/60 px-2 py-1 text-[10px] text-steel">
                                    Formato A4
                                </span>

                            </div>

                            <div data-route-entrance="item" className="w-full border-t border-white/10 pt-3 b-md:pt-4">
                                <DocumentoPdfAcoes
                                    arquivo={curriculoPdf}
                                    titulo="Currículo profissional"
                                    tipoDocumento="curriculo"
                                    mostrarMensagemQuandoIndisponivel
                                />
                            </div>
                        </div>
                    </div>
                </article>
            </section>

            <section aria-labelledby="curriculo-documentos-title" className="scroll-mt-24">
                <header className="mb-30 max-w-3xl">
                    <p data-route-entrance="item" className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                        Formação e trajetória
                    </p>
                    <h2 id="curriculo-documentos-title" data-route-entrance="item" className="mt-2 font-space text-2xl font-semibold text-ivory b-md:text-4xl">
                        Documentos por área
                    </h2>
                    <p data-route-entrance="item" className="mt-2 text-sm leading-7 text-steel">
                        {isMobileLayout
                            ? "Escolha uma categoria para ver os documentos. Toque em um item para consultar os detalhes e acessar o arquivo original."
                            : "Passe o mouse ou abra uma pasta para revelar os certificados. Selecione uma folha para consultar os detalhes e acessar o documento original."}
                    </p>
                </header>

                <div
                    ref={documentsMountRef}
                    aria-busy={deveCarregarDocumentos && !documentosProntos}
                    className="min-h-[21rem] w-full"
                >
                    {!deveCarregarDocumentos ? (
                        <DocumentosPlaceholder isMobileLayout={isMobileLayout} />
                    ) : isMobileLayout ? (
                        <Suspense
                            fallback={<DocumentosPlaceholder isMobileLayout={isMobileLayout} />}
                        >
                            <DocumentsLayoutReady onReady={handleDocumentsReady}>
                                <MobileDocumentList
                                    folders={pastasCurriculo}
                                    onFileSelect={handleDocumentoSelect}
                                />
                            </DocumentsLayoutReady>
                        </Suspense>
                    ) : (
                        <Suspense
                            fallback={<DocumentosPlaceholder isMobileLayout={isMobileLayout} />}
                        >
                            <DocumentsLayoutReady onReady={handleDocumentsReady}>
                                <GlassFolderCards
                                    folders={pastasCurriculo}
                                    openFolderId={pastaAbertaId}
                                    onOpenFolderChange={setPastaAbertaId}
                                    onFileSelect={handleDocumentoSelect}
                                />
                            </DocumentsLayoutReady>
                        </Suspense>
                    )}
                </div>
            </section>

            <Dialog
                animation="spring"
                open={Boolean(documentoSelecionado)}
                onOpenChange={handleDocumentoDialogChange}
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
                            onExpand={(url) => handlePreviewExpand(url, documentoSelecionado.titulo)}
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
                                    tipoDocumento={documentoSelecionado.tipoDocumento}
                                    mostrarMensagemQuandoIndisponivel
                                />
                            </div>
                        </section>
                    </div>
                )}
            </Dialog>

            <Dialog
                animation="spring"
                open={Boolean(previewAmpliada)}
                onOpenChange={handlePreviewDialogChange}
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
                        <figcaption className="block lg:hidden curriculo-documento-preview-dialog__caption">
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
