import { Link } from "react-router-dom";
import DocumentoCard from "../components/DocumentoCard";
import DocumentoPdfAcoes from "../components/DocumentoPdfAcoes";
import DocumentoPreview from "../components/DocumentoPreview";
import {
    cursosComplementares,
    curriculoPdf,
    formacaoBackEnd,
    formacaoFrontEnd,
    projetosPraticos,
} from "../data/curriculoData";

function formatarData(data) {
    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
}

function CurriculoConteudo() {
    return (
        <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-14 px-5 pb-20 b-md:gap-20 b-md:px-10 b-md:pb-28">
            <section aria-labelledby="curriculo-pdf-title">
                <article className="flex flex-col gap-4 rounded-xl border border-champagne/30 bg-carbon p-5 b-md:p-7">
                    <div className="w-full max-w-3xl">
                        <DocumentoPreview arquivo={curriculoPdf} titulo="Currículo profissional" />
                    </div>
                    <div className="flex flex-col gap-4 b-md:flex-row b-md:items-end b-md:justify-between">
                        <div className="max-w-2xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">Documento principal</p>
                            <h2 id="curriculo-pdf-title" className="mt-2 font-space text-xl font-semibold text-ivory b-md:text-2xl">
                                Currículo profissional em PDF
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-steel">
                                Versão para consulta e compartilhamento, além do conteúdo detalhado desta página.
                            </p>
                        </div>
                        <div className="w-full b-md:w-auto b-md:min-w-[18rem]">
                            <DocumentoPdfAcoes
                                arquivo={curriculoPdf}
                                titulo="Currículo profissional"
                                mostrarMensagemQuandoIndisponivel
                            />
                        </div>
                    </div>
                </article>
            </section>

            <section aria-label="Resumo das formações" className="grid gap-3 sm:grid-cols-2">
                <article className="rounded-xl border border-graphite bg-carbon p-5 b-md:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">Formação Front-end</p>
                    <p className="mt-3 font-space text-3xl font-semibold text-ivory b-md:text-4xl">108h</p>
                    <p className="mt-2 text-sm text-steel">Escola DNC · concluída em 2026</p>
                    <span className="mt-4 inline-flex rounded-full border border-emerald-700/50 bg-emerald-950/30 px-3 py-1 text-xs text-emerald-300">
                        Concluída
                    </span>
                </article>

                <article className="rounded-xl border border-graphite bg-carbon p-5 b-md:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">Formação Back-end</p>
                    <p className="mt-3 font-space text-3xl font-semibold text-ivory b-md:text-4xl">Em andamento</p>
                    <p className="mt-2 text-sm text-steel">Node.js e Express.js · módulos concluídos</p>
                    <span className="mt-4 inline-flex rounded-full border border-amber-700/50 bg-amber-950/30 px-3 py-1 text-xs text-amber-200">
                        Formação não concluída
                    </span>
                </article>
            </section>

            <nav aria-label="Navegação nesta página" className="flex flex-wrap gap-2 border-b border-graphite pb-5">
                {[
                    ["#formacao-frontend", "Front-end"],
                    ["#formacao-backend", "Back-end"],
                    ["#cursos-complementares", "Complementares"],
                    ["#projetos-praticos", "Projetos práticos"],
                ].map(([href, label]) => (
                    <a
                        key={href}
                        href={href}
                        className="inline-flex min-h-10 items-center rounded-full border border-graphite px-4 py-2 text-sm text-steel transition-colors hover:border-champagne/70 hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                    >
                        {label}
                    </a>
                ))}
            </nav>

            <section id="formacao-frontend" aria-labelledby="formacao-frontend-title" className="scroll-mt-24">
                <div className="mb-6 max-w-3xl">
                    <DocumentoPreview
                        arquivo={formacaoFrontEnd.arquivo}
                        titulo="Certificado geral da formação Front-end — 108 horas"
                    />
                </div>
                <div className="mb-6 flex flex-col gap-3 b-md:flex-row b-md:items-end b-md:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">Formação concluída</p>
                        <h2 id="formacao-frontend-title" className="mt-2 font-space text-2xl font-semibold text-ivory b-md:text-4xl">
                            {formacaoFrontEnd.titulo}
                        </h2>
                        <p className="mt-2 text-sm text-steel">
                            {formacaoFrontEnd.instituicao} · conclusão em {formatarData(formacaoFrontEnd.dataConclusao)}
                        </p>
                    </div>
                    <p className="font-space text-3xl font-semibold text-champagne">{formacaoFrontEnd.cargaHoraria}h</p>
                </div>

                <p className="max-w-3xl text-sm leading-7 text-steel">{formacaoFrontEnd.descricao}</p>
                <p className="mt-3 break-all text-xs leading-5 text-steel">
                    <span className="text-ivory/80">Código do certificado geral: </span>
                    <code>{formacaoFrontEnd.codigoValidacao}</code>
                </p>

                <div className="mt-4">
                    <DocumentoPdfAcoes
                        arquivo={formacaoFrontEnd.arquivo}
                        titulo="Certificado geral da formação Front-end — 108 horas"
                    />
                </div>

                <div className="mt-6 rounded-xl border border-graphite bg-carbon/50 p-4 b-md:p-5">
                    <details>
                        <summary className="flex min-h-11 cursor-pointer list-inside items-center gap-2 font-medium text-ivory marker:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne">
                            Consultar módulos e certificados ({formacaoFrontEnd.modulos.length})
                        </summary>
                        <p className="mt-3 text-xs leading-5 text-steel">{formacaoFrontEnd.observacao}</p>
                        <div className="mt-4 grid gap-3 lg:grid-cols-2">
                            {formacaoFrontEnd.modulos.map((documento) => (
                                <DocumentoCard key={documento.id} documento={documento} instituicao={formacaoFrontEnd.instituicao} />
                            ))}
                        </div>
                    </details>
                </div>
            </section>

            <section id="formacao-backend" aria-labelledby="formacao-backend-title" className="scroll-mt-24">
                <div className="mb-6 flex flex-col gap-3 b-md:flex-row b-md:items-end b-md:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">Formação em andamento</p>
                        <h2 id="formacao-backend-title" className="mt-2 font-space text-2xl font-semibold text-ivory b-md:text-4xl">
                            {formacaoBackEnd.titulo}
                        </h2>
                        <p className="mt-2 text-sm text-steel">{formacaoBackEnd.instituicao}</p>
                    </div>
                    <span className="w-fit rounded-full border border-amber-700/50 bg-amber-950/30 px-3 py-1.5 text-xs text-amber-200">
                        Em andamento
                    </span>
                </div>

                <p className="max-w-3xl text-sm leading-7 text-steel">{formacaoBackEnd.descricao}</p>
                <div className="mt-6 grid gap-3 lg:grid-cols-2">
                    {formacaoBackEnd.modulos.map((documento) => (
                        <DocumentoCard key={documento.id} documento={documento} instituicao={formacaoBackEnd.instituicao} />
                    ))}
                </div>
            </section>

            <section id="cursos-complementares" aria-labelledby="cursos-complementares-title" className="scroll-mt-24">
                <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">Aprendizado complementar</p>
                    <h2 id="cursos-complementares-title" className="mt-2 font-space text-2xl font-semibold text-ivory b-md:text-4xl">
                        Cursos complementares
                    </h2>
                    <p className="mt-2 max-w-3xl text-sm leading-7 text-steel">
                        Atividades adicionais que complementam a formação técnica e o desenvolvimento profissional.
                    </p>
                </div>
                <div className="grid gap-3 lg:grid-cols-2">
                    {cursosComplementares.map((documento) => (
                        <DocumentoCard key={documento.id} documento={documento} />
                    ))}
                </div>
            </section>

            <section id="projetos-praticos" aria-labelledby="projetos-praticos-title" className="scroll-mt-24">
                <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">Experiência aplicada</p>
                    <h2 id="projetos-praticos-title" className="mt-2 font-space text-2xl font-semibold text-ivory b-md:text-4xl">
                        Projetos práticos
                    </h2>
                    <p className="mt-2 max-w-3xl text-sm leading-7 text-steel">
                        Projetos com documentação de participação ou conclusão, separados dos certificados de cursos.
                    </p>
                </div>

                {projetosPraticos.map((projeto) => (
                    <article key={projeto.id} className="rounded-xl border border-graphite bg-carbon p-5 b-md:p-7">
                        <div className="mb-5 max-w-3xl">
                            <DocumentoPreview arquivo={projeto.arquivo} titulo={projeto.titulo} />
                        </div>
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="max-w-3xl">
                                <h3 className="font-space text-lg font-semibold text-ivory b-md:text-xl">{projeto.titulo}</h3>
                                <p className="mt-2 text-sm text-champagne">{projeto.organizacao}</p>
                                <p className="mt-4 text-sm leading-7 text-steel">{projeto.descricao}</p>
                                <p className="mt-3 text-xs leading-5 text-steel">{projeto.observacao}</p>
                                <div className="mt-4">
                                    <DocumentoPdfAcoes
                                        arquivo={projeto.arquivo}
                                        titulo={projeto.titulo}
                                    />
                                </div>
                            </div>
                            <div className="shrink-0 rounded-lg border border-graphite px-4 py-3">
                                <p className="font-space text-2xl font-semibold text-ivory">{projeto.cargaHoraria}h</p>
                                <time dateTime={projeto.dataConclusao} className="mt-1 block text-xs text-steel">
                                    {formatarData(projeto.dataConclusao)}
                                </time>
                            </div>
                        </div>
                    </article>
                ))}
            </section>

            <section aria-label="Navegação complementar" className="flex flex-col gap-3 border-t border-graphite pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-2xl text-sm leading-6 text-steel">
                    Quer conhecer minha trajetória e os projetos que desenvolvo? Acesse as outras áreas do portfólio.
                </p>
                <div className="flex flex-wrap gap-3">
                    <Link to="/sobre" className="inline-flex min-h-11 items-center rounded-full border border-graphite px-4 py-2 text-sm text-ivory transition-colors hover:border-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne">
                        Sobre
                    </Link>
                    <Link to="/contato" className="inline-flex min-h-11 items-center rounded-full bg-champagne px-4 py-2 text-sm font-semibold text-obsidian transition-colors hover:bg-champagne/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne">
                        Entrar em contato
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default CurriculoConteudo;
