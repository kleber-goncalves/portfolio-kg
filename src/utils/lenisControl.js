let lenisInstance = null;
let modalScrollLockCount = 0;
let shouldResumeLenisAfterModal = false;

/**
 * Observa o fim de uma rolagem nativa do viewport.
 * O timeout serve como fallback para navegadores sem suporte a scrollend.
 */
function waitForNativeScrollEnd(onComplete, fallbackDelay) {
    let completed = false;
    let fallbackTimeoutId = null;

    const finish = () => {
        if (completed) return;

        completed = true;
        window.removeEventListener("scrollend", finish);
        document.removeEventListener("scrollend", finish);

        if (fallbackTimeoutId !== null) {
            window.clearTimeout(fallbackTimeoutId);
        }

        onComplete();
    };

    window.addEventListener("scrollend", finish);
    document.addEventListener("scrollend", finish);
    fallbackTimeoutId = window.setTimeout(finish, fallbackDelay);

    return finish;
}

/**
 * Pausa o Lenis enquanto um ou mais modais estiverem abertos.
 * O contador também cobre a inicialização tardia do Lenis durante um modal.
 */
/**
 * Retorna a posição visual atual do scroll.
 * Quando Lenis está ativo, sua posição animada é a referência principal.
 */
export function getSmoothScrollPosition() {
    if (typeof window === "undefined") {
        return { x: 0, y: 0 };
    }

    const nativeY = window.scrollY
        ?? document.documentElement.scrollTop
        ?? 0;
    const lenisY = Number(lenisInstance?.scroll);

    return {
        x: window.scrollX ?? 0,
        y: Number.isFinite(lenisY) ? lenisY : nativeY,
    };
}

export function pauseSmoothScrollForModal() {
    if (modalScrollLockCount === 0) {
        // Se o Lenis ainda não foi inicializado, assumimos que ele deve
        // funcionar normalmente quando a camada modal for fechada.
        shouldResumeLenisAfterModal = lenisInstance
            ? !lenisInstance.isStopped
            : true;
    }

    modalScrollLockCount += 1;
    lenisInstance?.stop();

    let released = false;

    return () => {
        if (released) return false;
        released = true;

        modalScrollLockCount = Math.max(0, modalScrollLockCount - 1);
        if (modalScrollLockCount > 0) return false;

        const shouldResume = shouldResumeLenisAfterModal;
        shouldResumeLenisAfterModal = false;
        return shouldResume;
    };
}

/**
 * Restaura a posição sem animação.
 * Com Lenis ativo, usa scrollTo(immediate) para sincronizar o estado interno
 * e o scroll nativo. Sem Lenis (ou se ele já estava pausado), escreve direto
 * no elemento raiz para não herdar scroll-behavior:smooth do CSS global.
 */
export function restoreScrollPosition(x, y, { resumeLenis = false } = {}) {
    if (typeof document === "undefined" || typeof window === "undefined") return;

    const scrollingElement = document.scrollingElement || document.documentElement;

    // Atribuição direta não herda scroll-behavior:smooth do CSS global.
    // Primeiro restauramos o scroll nativo; depois o Lenis retoma já sincronizado.
    scrollingElement.scrollLeft = x;
    scrollingElement.scrollTop = y;

    if (resumeLenis && lenisInstance) {
        lenisInstance.start();
        lenisInstance.scrollTo(y, {
            immediate: true,
            force: true,
        });
    }
}

/**
 * Define a instância de Lenis usada pela aplicação.
 * Se ela for criada enquanto um modal estiver aberto, começa pausada.
 */
export function setLenisInstance(instance) {
    lenisInstance = instance;

    if (modalScrollLockCount > 0) {
        lenisInstance?.stop();
    }
}

export function stopSmoothScroll() {
    lenisInstance?.stop();
}

export function startSmoothScroll() {
    if (modalScrollLockCount > 0) return;
    lenisInstance?.start();
}

export function clearLenisInstance(instance) {
    if (lenisInstance === instance) {
        lenisInstance = null;
    }
}

/**
 * Navega usando o motor de rolagem ativo.
 *
 * Quando Lenis existe, a navegação programática também passa por ele.
 * Sem Lenis (por exemplo, na experiência reduzida), usa a rolagem nativa.
 */
export function scrollToTarget(
    target,
    {
        duration = 1.4,
        offset = 0,
        immediate = false,
        lock = false,
        force = false,
        behavior = "smooth",
        block = "start",
        onComplete,
    } = {},
) {
    // A página de fundo não deve receber navegação enquanto um modal estiver aberto.
    if (modalScrollLockCount > 0) return true;

    if (lenisInstance && typeof lenisInstance.scrollTo === "function") {
        // O menu para o Lenis enquanto está aberto; retomamos antes de navegar.
        lenisInstance.start();
        lenisInstance.scrollTo(target, {
            duration,
            offset,
            immediate,
            lock,
            force,
            ...(typeof onComplete === "function" ? { onComplete } : {}),
        });
        return true;
    }

    if (typeof target === "number") {
        const scrollBehavior = immediate ? "auto" : behavior;
        const currentScrollY = window.scrollY
            ?? document.documentElement.scrollTop
            ?? 0;
        const isAlreadyAtTarget = Math.abs(currentScrollY - target) < 1;
        const completeImmediately = immediate
            || scrollBehavior === "auto"
            || isAlreadyAtTarget;

        if (typeof onComplete === "function" && !completeImmediately) {
            // Registra o observador antes de iniciar a animação de rolagem.
            waitForNativeScrollEnd(
                onComplete,
                Math.max(1800, duration * 1000 + 1200),
            );
        }

        window.scrollTo({
            top: target,
            behavior: scrollBehavior,
        });

        if (typeof onComplete === "function" && completeImmediately) {
            onComplete();
        }

        return true;
    }

    const element = typeof target === "string"
        ? document.querySelector(target)
        : target;

    if (!element || typeof element.scrollIntoView !== "function") {
        return false;
    }

    const scrollBehavior = immediate ? "auto" : behavior;

    if (typeof onComplete === "function" && !immediate && scrollBehavior !== "auto") {
        waitForNativeScrollEnd(
            onComplete,
            Math.max(1800, duration * 1000 + 1200),
        );
    }

    element.scrollIntoView({
        behavior: scrollBehavior,
        block,
    });

    if (typeof onComplete === "function" && (immediate || scrollBehavior === "auto")) {
        onComplete();
    }

    return true;
}
