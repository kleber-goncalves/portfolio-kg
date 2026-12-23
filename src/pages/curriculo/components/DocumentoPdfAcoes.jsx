import { ArrowUpRight, Download } from "lucide-react";
import MagneticExternalLink from "../../../components/MagneticExternalLink";
import { getPdfFilename, getPdfUrl } from "../utils/pdfDocument";

function DocumentoPdfAcoes({
    arquivo,
    titulo,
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

    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
                <MagneticExternalLink href={url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${titulo} em uma nova aba`} Icon={ArrowUpRight}>
                    Abrir currículo em PDF
                </MagneticExternalLink>

                <MagneticExternalLink href={url} download={nomeArquivo} accent="black" textColor="black" hoverTextColor="white" className="bg-ivory px-5 py-3" borderColor="transparent" Icon={Download}>
                    Baixar currículo em PDF
                </MagneticExternalLink>
            </div>

            {urlExterna && <p className="text-xs leading-5 text-steel">Em links externos, o download pode depender das permissões do servidor de origem.</p>}
        </div>
    );
}

export default DocumentoPdfAcoes;
