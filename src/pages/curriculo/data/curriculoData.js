export const formacaoFrontEnd = {
    id: "frontend-dnc",
    titulo: "Desenvolvedor Front-End",
    instituicao: "Escola DNC",
    status: "concluida",
    dataConclusao: "2026-05-12",
    cargaHoraria: 108,
    codigoValidacao: "CERT-1778690275459-HHCJ",
    descricao: "Formação completa em desenvolvimento Front-end, com foco na criação de interfaces interativas e responsivas, usabilidade, performance e acessibilidade.",
    observacao: "Os módulos abaixo fazem parte da formação de 108 horas. Suas cargas horárias individuais não devem ser somadas novamente ao total da formação.",
    arquivo: {
        url: "/documentos/certificados/frontend/Certificado-Dev-Front-CERT-1778690275459-HHCJ.pdf",
        previewUrl: "/documentos/certificados/frontend/preview/Certificado-Dev-Front-CERT-1778690275459-HHCJ.png",
        nomeArquivo: "Certificado-Desenvolvedor-Front-End-108h.pdf",
    },
    // Ordem didática informada pelo titular; as datas individuais permanecem as impressas nos certificados.
    modulos: [
        {
            id: "introducao-web-2024",
            titulo: "Introdução ao Desenvolvimento Web — atividade 1",
            dataConclusao: "2024-12-31",
            cargaHoraria: 10,
            descricao: "Atividade introdutória com criação de uma página de captura de leads para um produto digital.",
            arquivo: {
                url: "/documentos/certificados/frontend/cestificado-introdução web-dnc.pdf",
                previewUrl: "/documentos/certificados/frontend/preview/cestificado-introdução web-dnc.png",
                nomeArquivo: "Certificado-Introducao-Web-Atividade-1-2024.pdf",
            },
        },
        {
            id: "introducao-web-2025",
            titulo: "Introdução ao Desenvolvimento Web — atividade 2",
            dataConclusao: "2025-06-02",
            cargaHoraria: 13,
            codigoValidacao: "CERT-MMKZ4B93-25280",
            descricao: "Segunda atividade introdutória, também voltada à criação de uma página de captura de leads para um produto digital.",
            arquivo: {
                url: "/documentos/certificados/frontend/Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.pdf",
                previewUrl: "/documentos/certificados/frontend/preview/Certificado-introducao-dev-web-CERT-MMKZ4B93-25280.png",
                nomeArquivo: "Certificado-Introducao-Web-Atividade-2-2025.pdf",
            },
        },
        {
            id: "html-css",
            titulo: "HTML e CSS",
            dataConclusao: "2025-07-15",
            cargaHoraria: 10,
            codigoValidacao: "CERT-MMKZ4B8N-13488",
            descricao: "CSS responsivo, Flexbox, Grid, Media Queries e conversão de protótipos em aplicações web responsivas.",
            arquivo: {
                url: "/documentos/certificados/frontend/Certificado-HTML&CSS-CERT-MMKZ4B8N-13488.pdf",
                previewUrl: "/documentos/certificados/frontend/preview/Certificado-HTML&CSS-CERT-MMKZ4B8N-13488.png",
                nomeArquivo: "Certificado-HTML-CSS.pdf",
            },
        },
        {
            id: "javascript",
            titulo: "JavaScript",
            dataConclusao: "2025-10-13",
            cargaHoraria: 9,
            codigoValidacao: "CERT-MMKZ4B8F-7021",
            descricao: "Lógica de programação, manipulação do DOM, programação assíncrona, Promises e async/await, com atividade prática de gerenciamento de tarefas.",
            arquivo: {
                url: "/documentos/certificados/frontend/Certificado-JavaScript-CERT-MMKZ4B8F-7021.pdf",
                previewUrl: "/documentos/certificados/frontend/preview/Certificado-JavaScript-CERT-MMKZ4B8F-7021.png",
                nomeArquivo: "Certificado-JavaScript.pdf",
            },
        },
        {
            id: "react",
            titulo: "React",
            dataConclusao: "2025-09-30",
            cargaHoraria: 10,
            codigoValidacao: "CERT-MMKZ4B8G-7774",
            descricao: "Conclusão de matéria focada em React.",
            arquivo: {
                url: "/documentos/certificados/frontend/Certificado-React-CERT-MMKZ4B8G-7774.pdf",
                previewUrl: "/documentos/certificados/frontend/preview/Certificado-React-CERT-MMKZ4B8G-7774.png",
                nomeArquivo: "Certificado-React.pdf",
            },
        },
        {
            id: "react-typescript",
            titulo: "React com TypeScript",
            dataConclusao: "2025-11-02",
            cargaHoraria: 12,
            codigoValidacao: "CERT-MMKZ4B8E-5930",
            descricao: "Desenvolvimento de uma interface utilizando React e TypeScript.",
            arquivo: {
                url: "/documentos/certificados/frontend/Certificado-react-typescript-CERT-MMKZ4B8E-5930.pdf",
                previewUrl: "/documentos/certificados/frontend/preview/Certificado-react-typescript-CERT-MMKZ4B8E-5930.png",
                nomeArquivo: "Certificado-React-TypeScript.pdf",
            },
        },
    ],
};

export const formacaoBackEnd = {
    id: "backend-dnc",
    titulo: "Formação em Back-end",
    instituicao: "Escola DNC",
    status: "em-andamento",
    descricao: "Formação em andamento. Os documentos abaixo comprovam módulos já concluídos, não a conclusão do curso completo.",
    modulos: [
        {
            id: "fundamentos-node",
            titulo: "Fundamentos de Node.js",
            dataConclusao: "2026-05-27",
            cargaHoraria: 14,
            codigoValidacao: "CERT-1779995076395-FOW1",
            descricao: "Conclusão de matéria focada em Fundamentos de Node.js.",
            arquivo: {
                url: "/documentos/certificados/backend/Certificado-fundamento-node-CERT-1779995076395-FOW1.pdf",
                previewUrl: "/documentos/certificados/backend/preview/Certificado-fundamento-node-CERT-1779995076395-FOW.png",
                nomeArquivo: "Certificado-Fundamentos-NodeJS.pdf",
            },
        },
        {
            id: "api-express",
            titulo: "Desenvolvimento de API com Express.js",
            dataConclusao: "2026-07-05",
            cargaHoraria: 16,
            codigoValidacao: "CERT-1783363523823-NT3R",
            descricao: "Desenvolvimento de APIs, estruturação da lógica, implementação de rotas e interfaces de comunicação entre sistemas.",
            arquivo: {
                url: "/documentos/certificados/backend/Certificado-Desenvolvimento-API-com-ExpressJs-CERT-1783363523823-NT3R.pdf",
                previewUrl: "/documentos/certificados/backend/preview/Certificado-Desenvolvimento-API-com-ExpressJs-CERT-1783363523823-NT3R.png",
                nomeArquivo: "Certificado-API-ExpressJS.pdf",
            },
        },
    ],
};

export const cursosComplementares = [
    {
        id: "introducao-nodejs",
        titulo: "Introdução à Node.js",
        instituicao: "Escola DNC",
        dataConclusao: "2025-05-22",
        cargaHoraria: 3,
        codigoValidacao: "CERT-MMKZ4B9B-33501",
        descricao: "Materia focada em desenvolver aplicações back-end com NodeJS, explorando seu modelo assincrono e orientado a eventos.",
        arquivo: {
            url: "/documentos/certificados/complementares/Certificado-indrocuçao-node-CERT-MMKZ4B9B-33501.pdf",
            previewUrl: "/documentos/certificados/complementares/preview/Certificado-indrocuçao-node-CERT-MMKZ4B9B-33501.png",
            nomeArquivo: "Certificado-Introducao-Nodejs.pdf",
        },
    },
    {
        id: "arquitetura-software",
        titulo: "Princípios de Arquitetura de Software",
        instituicao: "Escola DNC",
        dataConclusao: "2025-05-22",
        cargaHoraria: 4,
        codigoValidacao: "CERT-MMKZ4B9B-33533",
        descricao: "Estruturação de aplicações escaláveis, boas práticas de arquitetura e organização de código.",
        arquivo: {
            url: "/documentos/certificados/complementares/Certificado-arquitetura-sofware-CERT-MMKZ4B9B-33533.pdf",
            previewUrl: "/documentos/certificados/complementares/preview/Certificado-arquitetura-sofware-CERT-MMKZ4B9B-33533.png",
            nomeArquivo: "Certificado-Principios-Arquitetura-Software.pdf",
        },
    },
    {
        id: "jornada-orientacao-carreira",
        titulo: "Jornada de Orientação de Carreira",
        instituicao: "Escola DNC",
        dataConclusao: "2025-11-02",
        cargaHoraria: 3,
        codigoValidacao: "CERT-MMKZ4B8E-5870",
        descricao: "Atividade de orientação de carreira.",
        arquivo: {
            url: "/documentos/certificados/complementares/Certificado-jornada-carreira-CERT-MMKZ4B8E-5870.pdf",
            previewUrl: "/documentos/certificados/complementares/preview/Certificado-jornada-carreira-CERT-MMKZ4B8E-5870.png",
            nomeArquivo: "Certificado-Jornada-Orientacao-Carreira.pdf",
        },
    },
    {
        id: "preparatorio-para-mercado",
        titulo: "Preparatório para o Mercado",
        instituicao: "Escola DNC",
        dataConclusao: "2025-11-03",
        cargaHoraria: 3,
        codigoValidacao: "CERT-MMKZ4B8E-5807",
        descricao: "Ativida preparatoria para o mercado.",
        arquivo: {
            url: "/documentos/certificados/complementares/Certificado-preparatorio-mercado-CERT-MMKZ4B8E-5807.pdf",
            previewUrl: "/documentos/certificados/complementares/preview/Certificado-preparatorio-mercado-CERT-MMKZ4B8E-5807.png",
            nomeArquivo: "Certificado-Preparatorio-para-Mercado.pdf",
        },
    },
    {
        id: "acelerador-carreiras",
        titulo: "Acelerador de Carreiras II",
        instituicao: "Escola DNC",
        dataConclusao: "2025-11-04",
        cargaHoraria: 3,
        codigoValidacao: "CERT-MMKZ4B8E-5786",
        descricao: "Atividade preparatória para aumento de performance.",
        arquivo: {
            url: "/documentos/certificados/complementares/Certificado-acelerador-de-carreira-CERT-MMKZ4B8E-5786.pdf",
            previewUrl: "/documentos/certificados/complementares/preview/Certificado-acelerador-de-carreira-CERT-MMKZ4B8E-5786.png",
            nomeArquivo: "Certificado-Acelerador-de-Carreiras-II.pdf",
        },
    },
];

export const projetosPraticos = [
    {
        id: "salve-vet",
        titulo: "Projeto de Desenvolvimento de Site para Serviços Veterinários",
        organizacao: "Parceria com a empresa Salve Vet",
        dataConclusao: "2025-04-01",
        cargaHoraria: 62,
        descricao: "Projeto prático de desenvolvimento de um site para serviços veterinários, realizado em parceria com a Salve Vet.",
        observacao: "O certificado comprova a conclusão do projeto em parceria. Ele não representa, por si só, vínculo empregatício.",
        arquivo: {
            url: "/documentos/projetos/projeto-salve-pet-dnc.pdf",
            previewUrl: "/documentos/projetos/preview/projeto-salve-pet-dnc.png",
            nomeArquivo: "Comprovante-Projeto-Salve-Vet.pdf",
        },
    },
];

// O PDF original e sua prévia WebP da primeira página ficam em public/documentos/curriculo/.
export const curriculoPdf = {
    url: "/documentos/curriculo/Curriculo-Kleber-Goncalves.pdf",
    previewUrl: "/documentos/curriculo/preview/Curriculo-Kleber-Goncalves.webp",
    nomeArquivo: "Curriculo-Kleber-Goncalves.pdf",
};
