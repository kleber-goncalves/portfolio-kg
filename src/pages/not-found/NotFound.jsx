import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, FolderOpen, House } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import useRouteEntrance from "../../hooks/useRouteEntrance";
import NotFoundScramble from "./components/NotFoundScramble";
import NotFoundMagneticNumber from "./components/NotFoundMagneticNumber";


function NotFound({
    entranceKey = 0,
    isRouteTransitioning = false,
    isGlobalPreloaderComplete = false,
    onRouteReady,
}) {
    const { pathname } = useLocation();
    const pageRef = useRef(null);
    const [completedEntranceKey, setCompletedEntranceKey] = useState(null);

    const handleEntranceComplete = useCallback(() => {
        setCompletedEntranceKey(entranceKey);
    }, [entranceKey]);

    const isMagneticEnabled =
        !isRouteTransitioning &&
        isGlobalPreloaderComplete &&
        completedEntranceKey === entranceKey;

    useRouteEntrance(
        pageRef,
        entranceKey,
        isRouteTransitioning,
        handleEntranceComplete,
    );

    useEffect(() => {
        onRouteReady?.(pathname);
    }, [onRouteReady, pathname]);


    return (
        <div ref={pageRef} className="min-h-screen w-full bg-obsidian text-ivory">
            <main id="main-content" tabIndex={-1} className="flex min-h-screen w-full outline-none">
                <section
                    aria-labelledby="not-found-title"
                    className="mx-auto flex min-h-screen w-full page-container flex-col justify-center px-5 py-8 b-md:px-10 b-md:py-10"
                >
                    <div className="flex items-center justify-between gap-4 border-b border-graphite pb-4" data-route-entrance="header">
                        <span className="font-space text-[9px] uppercase tracking-[0.2em] text-steel b-md:text-[10px]">
                            System message <span className="text-bronze">//</span> route not found
                        </span>
                        <span className="shrink-0 font-space text-[9px] uppercase tracking-[0.16em] text-steel b-md:text-[10px]">
                            HTTP STATUS <strong className="ml-1 text-warm-bronze">404</strong>
                        </span>
                    </div>

                    <div className="grid flex-1 items-center gap-10 py-12 b-md:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] b-md:gap-16 b-md:py-16">
                        <div className="relative min-w-0">
                            <p
                                data-route-entrance="visual"
                                className="mb-4 font-space text-[9px] uppercase tracking-[0.24em] text-bronze b-md:text-[10px]"
                            >
                                Error code / 404
                            </p>
                            <h1
                                id="not-found-title"
                                data-route-entrance="title"
                                className="font-bebas text-[clamp(9rem,30vw,20rem)] leading-[0.72] tracking-[-0.045em] text-ivory"
                            >
                                <span className="sr-only">404</span>
                                <NotFoundMagneticNumber active={isMagneticEnabled}>
                                    <NotFoundScramble
                                        text="404"
                                        runKey={isRouteTransitioning || !isGlobalPreloaderComplete ? null : entranceKey}
                                    />
                                </NotFoundMagneticNumber>
                            </h1>
                            <div aria-hidden="true" className="mt-8 flex items-center gap-3">
                                <span className="h-px w-12 bg-bronze" />
                                <span className="font-space text-[9px] uppercase tracking-[0.2em] text-steel">
                                    Nothing here
                                </span>
                            </div>
                        </div>

                        <div className="flex min-w-0 flex-col items-start">
                            <span className="mb-4 inline-flex items-center gap-2 border border-graphite px-3 py-2 font-space text-[9px] uppercase tracking-[0.16em] text-steel" data-route-entrance="visual">
                                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-bronze" />
                                Navigation error
                            </span>

                            <h2
                                data-route-entrance="description"
                                className="max-w-xl font-space text-3xl font-semibold leading-[1.05] tracking-tight text-ivory b-md:text-5xl c-lg:text-6xl"
                            >
                                Este caminho não existe.
                            </h2>

                            <p
                                data-route-entrance="content"
                                className="mt-5 max-w-lg text-sm leading-6 text-steel b-md:mt-6 b-md:text-base b-md:leading-7"
                            >
                                A página pode ter sido movida ou o endereço digitado está incorreto.
                                Você pode voltar ao início ou continuar explorando o portfólio.
                            </p>

                            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row" data-route-entrance="item">
                                <Link
                                    to="/"
                                    data-ui-sfx-hover
                                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-bronze px-5 py-3 font-space text-[10px] font-semibold uppercase tracking-[0.12em] text-obsidian transition-colors duration-300 hover:bg-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                                >
                                    <House aria-hidden="true" className="h-4 w-4" />
                                    Voltar ao início
                                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                                </Link>

                                <Link
                                    to="/projetos"
                                    data-ui-sfx-hover
                                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-sm border border-graphite px-5 py-3 font-space text-[10px] font-semibold uppercase tracking-[0.12em] text-ivory transition-colors duration-300 hover:border-bronze hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
                                >
                                    <FolderOpen aria-hidden="true" className="h-4 w-4" />
                                    Explorar projetos
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 border-t border-graphite pt-4 sm:flex-row sm:items-center sm:justify-between" data-route-entrance="item">
                        <span className="font-space text-[9px] uppercase tracking-[0.18em] text-steel">
                            Endereço solicitado
                        </span>
                        <code className="max-w-full break-all font-mono text-[10px] text-warm-bronze">
                            {pathname}
                        </code>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default NotFound;
