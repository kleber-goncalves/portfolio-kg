import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";

// Camada global da aplicação
import SmoothScroll from "./components/SmoothScroll";
import ButtonReset from "./components/buttonReset";
import CursorTrail from "./components/CursorTrail";
import Preloader from "./components/Preloader";
import RouteTransitionPreloader from "./components/RouteTransitionPreloader";
import { getExperienceMode } from "./utils/experienceMode";
import useRouteSeo from "./hooks/useRouteSeo";
import { scrollToTarget } from "./utils/lenisControl";
import { attachUiSfxHoverListeners } from "./utils/uiSfx";
import { markProjectsRuntimeAudit, startProjectsRuntimeAudit } from "./utils/projectsRuntimeAudit";
import { markSobreRuntimeAudit, startSobreRuntimeAudit } from "./utils/sobreRuntimeAudit";
import { NAVIGATION_ITEMS } from "./data/navigation";

const MenuDesktop = lazy(() => import("./components/MenuDesktop"));

// As páginas são carregadas sob demanda para não enviar todo o conteúdo
// de rotas secundárias no primeiro carregamento da Home.
const Home = lazy(() => import("./pages/home/Home"));
const Projetos = lazy(() => {
    const startedAt = performance.now();
    markProjectsRuntimeAudit("projects-route:chunk-import-start");

    return import("./pages/projetos/Projetos").then((module) => {
        markProjectsRuntimeAudit("projects-route:chunk-import-end", {
            durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
        });
        return module;
    });
});
const Sobre = lazy(() => {
    const startedAt = performance.now();
    markSobreRuntimeAudit("sobre-route:chunk-import-start");
    return import("./pages/sobre/Sobre").then((module) => {
        markSobreRuntimeAudit("sobre-route:chunk-import-end", {
            durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
        });
        return module;
    });
});
const Contato = lazy(() => import("./pages/contato/Contato"));
const Curriculo = lazy(() => import("./pages/curriculo/Curriculo"));
const NotFound = lazy(() => import("./pages/not-found/NotFound"));
const HauyConectaCaseStudy = lazy(() => import("./pages/projetos/estudos/HauyConecta"));
const AgiPertoCaseStudy = lazy(() => import("./pages/projetos/estudos/AgiPerto"));
const MySalesCaseStudy = lazy(() => import("./pages/projetos/estudos/MySales"));
const GtaViCaseStudy = lazy(() => import("./pages/projetos/estudos/GtaVI"));

function RouteScrollReset() {
    const { pathname } = useLocation();
    const previousPathname = useRef(pathname);

    useEffect(() => {
        // Não interfere no scroll/restauração inicial do navegador.
        if (previousPathname.current === pathname) return;

        previousPathname.current = pathname;
        scrollToTarget(0, { immediate: true });
    }, [pathname]);

    return null;
}

function RouteFallback() {
    return <div role="status" aria-label="Carregando página" className="min-h-[50vh] bg-obsidian px-5 py-24 text-sm text-steel"></div>;
}

function App() {
    const location = useLocation();
    const { pathname } = location;
    useRouteSeo(pathname);

    useEffect(() => {
        if (pathname !== "/projetos") return;

        startProjectsRuntimeAudit({
            pathname,
            navigationType: performance.getEntriesByType("navigation")[0]?.type ?? "unknown",
        });
    }, [pathname]);
    useEffect(() => {
        if (pathname !== "/sobre") return;
        startSobreRuntimeAudit({
            pathname,
            navigationType: performance.getEntriesByType("navigation")[0]?.type ?? "unknown",
        });
    }, [pathname]);

    const [routeTransition, setRouteTransition] = useState(null);
    const [routeEntranceKey, setRouteEntranceKey] = useState(0);
    const [lastRenderedRoutePathname, setLastRenderedRoutePathname] = useState(pathname);
    const previousRoutePathname = useRef(pathname);
    const routeTransitionSequence = useRef(0);
    const routeEntranceStartedRef = useRef(null);
    const [globalPreloaderComplete, setGlobalPreloaderComplete] = useState(false);
    const handleGlobalPreloaderComplete = useCallback(() => setGlobalPreloaderComplete(true), []);

    useLayoutEffect(() => {
        if (previousRoutePathname.current === pathname) return;

        previousRoutePathname.current = pathname;
        setLastRenderedRoutePathname(pathname);
        routeTransitionSequence.current += 1;

        setRouteTransition({
            id: routeTransitionSequence.current,
            pathname,
            ready: false,
            entranceStarted: false,
        });
    }, [pathname]);

    const handleRouteReady = useCallback((pathname) => {
        if (pathname === "/projetos") {
            markProjectsRuntimeAudit("projects-route:ready-callback");
        }
        if (pathname === "/sobre") markSobreRuntimeAudit("sobre-route:ready-callback");

        setRouteTransition((current) => {
            if (!current || current.pathname !== pathname || current.ready) {
                return current;
            }

            return { ...current, ready: true };
        });
    }, []);

    const handleRouteTransitionExitStart = useCallback((id) => {
        if (routeTransitionSequence.current !== id) return;
        if (routeEntranceStartedRef.current === id) return;

        routeEntranceStartedRef.current = id;
        setRouteTransition((current) => (current?.id === id ? { ...current, entranceStarted: true } : current));
        setRouteEntranceKey((current) => current + 1);
    }, []);

    const handleRouteTransitionComplete = useCallback((id) => {
        if (routeTransitionSequence.current !== id) return;

        setRouteTransition((current) => (current?.id === id ? null : current));
    }, []);

    const [experienceMode] = useState(() => getExperienceMode() || "full");
    const [homeMenuVisible, setHomeMenuVisible] = useState(false);
    const [routeNavigationStatus, setRouteNavigationStatus] = useState(() => ({
        pathname: location.pathname,
        visible: true,
    }));
    const [routeNavigationElement, setRouteNavigationElement] = useState(null);
    const [menuHasBeenShown, setMenuHasBeenShown] = useState(false);
    const normalizedPathname = location.pathname.replace(/\/+$/, "") || "/";
    const isNotFoundPath = !["/", "/projetos", "/projetos/hauy-conecta", "/projetos/agiperto", "/projetos/my-sales", "/projetos/gta-vi", "/sobre", "/curriculo", "/contato"].includes(normalizedPathname);
    const isHomePath = normalizedPathname === "/";
    const isRouteTransitioning = (Boolean(routeTransition) && !routeTransition.entranceStarted) || lastRenderedRoutePathname !== pathname;
    const routeNavigationVisible = routeNavigationStatus.pathname === location.pathname ? routeNavigationStatus.visible : true;
    const showDesktopMenu = !isNotFoundPath && (isHomePath ? homeMenuVisible : !routeNavigationVisible);

    const handleHomeMenuVisibilityChange = useCallback((visible) => {
        setHomeMenuVisible(visible);
        if (visible) setMenuHasBeenShown(true);
    }, []);

    const handleRouteNavigationElementChange = useCallback((element) => {
        setRouteNavigationElement(element);
    }, []);

    useEffect(() => attachUiSfxHoverListeners(), []);

    useEffect(() => {
        if (isHomePath || isNotFoundPath || !routeNavigationElement) return undefined;

        const pathname = location.pathname;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry) return;

                setRouteNavigationStatus({
                    pathname,
                    visible: entry.isIntersecting,
                });

                if (!entry.isIntersecting) setMenuHasBeenShown(true);
            },
            { threshold: 0.01 },
        );

        observer.observe(routeNavigationElement);
        return () => observer.disconnect();
    }, [isHomePath, isNotFoundPath, location.pathname, routeNavigationElement]);

    return (
        <>
            <Preloader onComplete={handleGlobalPreloaderComplete} />
            <RouteTransitionPreloader key={routeTransition?.id ?? "idle"} transition={routeTransition} onExitStart={handleRouteTransitionExitStart} onComplete={handleRouteTransitionComplete} />
            <CursorTrail />

            <SmoothScroll>
                <div className="relative z-[1] w-full">
                    <Link
                        to="#main-content"
                        onClick={(event) => {
                            event.preventDefault();
                            const target = document.getElementById("main-content");
                            target?.scrollIntoView({ behavior: "auto", block: "start" });
                            target?.focus();
                        }}
                        className="sr-only fixed left-4 top-4 z-[10000] bg-champagne px-4 py-3 font-space text-sm font-semibold text-obsidian focus:not-sr-only focus:outline focus:outline-2 focus:outline-offset-4 focus:outline-champagne"
                    >
                        Pular para o conteúdo principal
                    </Link>

                    <ButtonReset />
                    <RouteScrollReset />

                    <Suspense fallback={<RouteFallback />}>
                        <Routes>
                            <Route path="/" element={<Home experienceMode={experienceMode} entranceKey={routeEntranceKey} isRouteTransitioning={isRouteTransitioning} onMenuVisibilityChange={handleHomeMenuVisibilityChange} onRouteReady={handleRouteReady} />} />
                            <Route path="/projetos" element={<Projetos experienceMode={experienceMode} entranceKey={routeEntranceKey} isRouteTransitioning={isRouteTransitioning} onRouteReady={handleRouteReady} onRouteNavigationElementChange={handleRouteNavigationElementChange} />} />
                            <Route path="/projetos/hauy-conecta" element={<HauyConectaCaseStudy entranceKey={routeEntranceKey} isRouteTransitioning={isRouteTransitioning} onRouteReady={handleRouteReady} onRouteNavigationElementChange={handleRouteNavigationElementChange} />} />
                            <Route path="/projetos/agiperto" element={<AgiPertoCaseStudy entranceKey={routeEntranceKey} isRouteTransitioning={isRouteTransitioning} onRouteReady={handleRouteReady} onRouteNavigationElementChange={handleRouteNavigationElementChange} />} />
                            <Route path="/projetos/my-sales" element={<MySalesCaseStudy entranceKey={routeEntranceKey} isRouteTransitioning={isRouteTransitioning} onRouteReady={handleRouteReady} onRouteNavigationElementChange={handleRouteNavigationElementChange} />} />
                            <Route path="/projetos/gta-vi" element={<GtaViCaseStudy entranceKey={routeEntranceKey} isRouteTransitioning={isRouteTransitioning} onRouteReady={handleRouteReady} onRouteNavigationElementChange={handleRouteNavigationElementChange} />} />
                            <Route path="/sobre" element={<Sobre experienceMode={experienceMode} entranceKey={routeEntranceKey} isRouteTransitioning={isRouteTransitioning} onRouteReady={handleRouteReady} onRouteNavigationElementChange={handleRouteNavigationElementChange} />} />
                            <Route path="/curriculo" element={<Curriculo entranceKey={routeEntranceKey} isRouteTransitioning={isRouteTransitioning} onRouteReady={handleRouteReady} onRouteNavigationElementChange={handleRouteNavigationElementChange} />} />
                            <Route path="/contato" element={<Contato entranceKey={routeEntranceKey} isRouteTransitioning={isRouteTransitioning} onRouteReady={handleRouteReady} onRouteNavigationElementChange={handleRouteNavigationElementChange} />} />
                            <Route path="*" element={<NotFound entranceKey={routeEntranceKey} isRouteTransitioning={isRouteTransitioning} isGlobalPreloaderComplete={globalPreloaderComplete} onRouteReady={handleRouteReady} />} />
                        </Routes>
                    </Suspense>

                    {menuHasBeenShown && !isNotFoundPath && (
                        <Suspense fallback={null}>
                            <MenuDesktop items={NAVIGATION_ITEMS} showMenu={showDesktopMenu} />
                        </Suspense>
                    )}
                </div>
            </SmoothScroll>
        </>
    );
}

export default App;
