import { ArrowUpRight, Download } from "lucide-react";
import MagneticExternalLink from "../../../components/MagneticExternalLink";
import { getPdfFilename, getPdfUrl } from "../utils/pdfDocument";

const ROTULOS_ACOES = {
    curriculo: {
        abrir: "Abrir currículo em PDF",
        baixar: "Baixar currículo em PDF",
    },
    certificado: {
        abrir: "Abrir certificado em PDF",
        baixar: "Baixar certificado em PDF",
    },
    comprovante: {
        abrir: "Abrir comprovante em PDF",
        baixar: "Baixar comprovante em PDF",
    },
    documento: {
        abrir: "Abrir documento em PDF",
        baixar: "Baixar documento em PDF",
    },
};

function DocumentoPdfAcoes({
    arquivo,
    titulo,
    tipoDocumento = "documento",
    mostrarMensagemQuandoIndisponivel = false,
}) {
    const url = getPdfUrl(arquivo);

    if (!url) {
        if (!mostrarMensagemQuandoIndisponivel) return null;

        return (
            <p role="status" className="text-sm leading-6 text-steel">
                A versão em PDF será disponibilizada nesta seção.
            </p>
        );
    }

    const nomeArquivo = getPdfFilename(arquivo, "documento.pdf");
    const urlExterna = url.startsWith("https://");
    const rotulos = ROTULOS_ACOES[tipoDocumento] ?? ROTULOS_ACOES.documento;
    const nomeDocumento = titulo || "documento";

    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
                <MagneticExternalLink
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${nomeDocumento} em uma nova aba`}
                    Icon={ArrowUpRight}
                >
                    {rotulos.abrir}
                </MagneticExternalLink>

                <MagneticExternalLink
                    href={url}
                    download={nomeArquivo}
                    aria-label={`Baixar ${nomeDocumento} em PDF`}
                    accent="black"
                    textColor="black"
                    hoverTextColor="white"
                    className="bg-ivory px-5 py-3"
                    borderColor="transparent"
                    Icon={Download}
                >
                    {rotulos.baixar}
                </MagneticExternalLink>
            </div>

            {urlExterna && (
                <p className="text-xs leading-5 text-steel">
                    Em links externos, o download pode depender das permissões do servidor de origem.
                </p>
            )}
        </div>
    );
}

export default DocumentoPdfAcoes;
