import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight} from "lucide-react";
import { useLocation } from "react-router-dom";

import useRouteEntrance from "../../hooks/useRouteEntrance";
import NotFoundScramble from "./components/NotFoundScramble";
import MagneticExternalLink from "../../components/MagneticExternalLink";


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
                <section aria-labelledby="not-found-title" className="mx-auto flex min-h-screen w-full page-container flex-col justify-center px-5 py-8 b-md:px-10 b-md:py-10">
                    <div className="grid flex-1 items-center gap-10 py-12 b-md:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] b-md:gap-16 b-md:py-16">
                        <div className="relative min-w-0">
                            <h1 id="not-found-title" data-route-entrance="title" className="font-bebas text-[clamp(9rem,30vw,20rem)] leading-[0.72] tracking-[-0.045em] text-ivory">
                                <span className="sr-only">404</span>
                                <NotFoundScramble text="404" runKey={isRouteTransitioning || !isGlobalPreloaderComplete ? null : entranceKey} magneticActive={isMagneticEnabled} />
                            </h1>
                        </div>

                        <div className="flex min-w-0 flex-col items-start">
                            <h2 data-route-entrance="description" className="max-w-xl font-space text-3xl font-semibold leading-[1.05] tracking-tight text-ivory b-md:text-5xl c-lg:text-6xl">
                                Este caminho não existe.
                            </h2>

                            <p data-route-entrance="content" className="mt-5 max-w-lg text-sm leading-6 text-steel b-md:mt-6 b-md:text-base b-md:leading-7">
                                A página pode ter sido movida ou o endereço digitado está incorreto. Você pode voltar ao início ou continuar explorando o portfólio.
                            </p>

                            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row" data-route-entrance="item">
                                <MagneticExternalLink href="/" target="_self" Icon={ArrowUpRight}>
                                    Voltar ao início
                                </MagneticExternalLink>

                                <MagneticExternalLink href="/projetos" target="_self" Icon={ArrowUpRight}>
                                   
                                    Explorar projetos
                                </MagneticExternalLink>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 border-t border-graphite pt-4 sm:flex-row sm:items-center sm:justify-between" data-route-entrance="item">
                        <span className="font-space text-[9px] uppercase tracking-[0.18em] text-steel">Endereço solicitado</span>
                        <code className="max-w-full break-all font-mono text-[10px] text-warm-bronze">{pathname}</code>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default NotFound;
