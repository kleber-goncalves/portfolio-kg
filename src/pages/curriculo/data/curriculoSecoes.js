import {
    cursosComplementares,
    formacaoBackEnd,
    formacaoFrontEnd,
    projetosPraticos,
} from "./curriculoData";

function incluirInstituicao(documento, instituicao) {
    return {
        ...documento,
        instituicao: documento.instituicao || instituicao,
    };
}

const certificadoGeralFrontEnd = {
    id: "certificado-geral-frontend",
    titulo: "Certificado geral da formação Front-end — 108 horas",
    instituicao: formacaoFrontEnd.instituicao,
    dataConclusao: formacaoFrontEnd.dataConclusao,
    cargaHoraria: formacaoFrontEnd.cargaHoraria,
    codigoValidacao: formacaoFrontEnd.codigoValidacao,
    descricao: "Documento geral que comprova a conclusão da formação completa em desenvolvimento Front-end.",
    arquivo: formacaoFrontEnd.arquivo,
};

export const secoesCurriculo = [
    {
        id: "frontend",
        tipoDocumento: "certificado",
        titulo: formacaoFrontEnd.titulo,
        identificacao: "Formação principal",
        resumo: "108 horas · 7 documentos",
        status: "Concluída",
        descricao: formacaoFrontEnd.descricao,
        documentos: [
            certificadoGeralFrontEnd,
            ...formacaoFrontEnd.modulos.map((documento) =>
                incluirInstituicao(documento, formacaoFrontEnd.instituicao),
            ),
        ],
    },
    {
        id: "backend",
        tipoDocumento: "certificado",
        titulo: formacaoBackEnd.titulo,
        identificacao: "Formação em andamento",
        resumo: "2 certificados de módulos concluídos",
        status: "Em andamento",
        descricao: formacaoBackEnd.descricao,
        documentos: formacaoBackEnd.modulos.map((documento) =>
            incluirInstituicao(documento, formacaoBackEnd.instituicao),
        ),
    },
    {
        id: "projetos",
        tipoDocumento: "comprovante",
        titulo: "Projetos práticos",
        identificacao: "Experiência aplicada",
        resumo: "1 documento · 62 horas",
        status: "Projeto documentado",
        descricao: "Comprovantes de participação e conclusão de projetos práticos, separados dos certificados de cursos e formações.",
        documentos: projetosPraticos.map((projeto) => ({
            ...projeto,
            instituicao: projeto.organizacao,
        })),
    },
    {
        id: "complementares",
        tipoDocumento: "certificado",
        titulo: "Formação complementar",
        identificacao: "Aprendizado adicional",
        resumo: "5 cursos · 16 horas",
        status: "Cursos concluídos",
        descricao: "Atividades adicionais que complementam a formação técnica e o desenvolvimento profissional.",
        documentos: cursosComplementares,
    },
];
