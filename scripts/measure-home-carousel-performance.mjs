import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.HOME_PERF_URL
    || "https://portfolio-jfap511ch-kleber-goncalves-s-projects.vercel.app/";
const runs = Math.max(1, Number.parseInt(process.env.HOME_PERF_RUNS || "3", 10));
const variants = (process.env.HOME_PERF_VARIANTS || process.env.HOME_PERF_VARIANT || "full")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
const allowedVariants = new Set([
    "full",
    "fixed-size",
    "swiper-off",
    "cards-lite",
    "static-lite",
    "card-no-observer",
    "card-no-image-tween",
    "card-no-image-load-state",
    "card-effects-off",
    "card-optional-work-off",
    "core-init-next-frame",
]);
for (const variant of variants) {
    assert.ok(allowedVariants.has(variant), "Variante desconhecida: " + variant);
}
const viewport = {
    width: Math.max(320, Number.parseInt(process.env.HOME_PERF_VIEWPORT_WIDTH || "390", 10)),
    height: Math.max(640, Number.parseInt(process.env.HOME_PERF_VIEWPORT_HEIGHT || "844", 10)),
};
const deviceScaleFactor = 3;
const cpuThrottleRate = Number(process.env.HOME_PERF_CPU_RATE || 4);
const networkLatencyMs = Number(process.env.HOME_PERF_NETWORK_LATENCY_MS || 150);
const downloadBytesPerSecond = Number(process.env.HOME_PERF_DOWNLOAD_BPS || 200 * 1024);
const uploadBytesPerSecond = Number(process.env.HOME_PERF_UPLOAD_BPS || 96 * 1024);
const useThrottle = process.env.HOME_PERF_THROTTLE !== "0";

function percentile(values, p) {
    if (!values.length) return null;
    const sorted = [...values].sort((a, b) => a - b);
    const index = Math.min(
        sorted.length - 1,
        Math.max(0, Math.ceil((p / 100) * sorted.length) - 1),
    );
    return sorted[index];
}

function median(values) {
    if (!values.length) return null;
    const sorted = [...values].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2
        ? sorted[middle]
        : (sorted[middle - 1] + sorted[middle]) / 2;
}

function overlap(entry, start, end) {
    const entryEnd = entry.startTime + entry.duration;
    return Math.max(0, Math.min(end, entryEnd) - Math.max(start, entry.startTime));
}

function summarizeFrames(frames) {
    const intervals = frames.map((frame) => frame.deltaMs);
    const droppedFrames = intervals.reduce(
        (total, interval) => total + Math.max(0, Math.floor(interval / (1000 / 60)) - 1),
        0,
    );

    return {
        samples: intervals.length,
        medianMs: median(intervals),
        p95Ms: percentile(intervals, 95),
        p99Ms: percentile(intervals, 99),
        maxMs: intervals.length ? Math.max(...intervals) : null,
        over16_7ms: intervals.filter((value) => value > 16.7).length,
        over20ms: intervals.filter((value) => value > 20).length,
        over33_3ms: intervals.filter((value) => value > 33.3).length,
        over50ms: intervals.filter((value) => value > 50).length,
        over20msPct: intervals.length
            ? (intervals.filter((value) => value > 20).length / intervals.length) * 100
            : null,
        estimatedDroppedFrames: droppedFrames,
    };
}

function findEvent(events, name, after = -Infinity) {
    return events.find((event) => event.name === name && event.at >= after) ?? null;
}

function summarizeWindow(snapshot, startEvent, endEvent) {
    if (!startEvent || !endEvent || endEvent.at < startEvent.at) {
        return { available: false };
    }

    const start = startEvent.at;
    const end = endEvent.at;
    const frames = snapshot.frames.filter((frame) => frame.at >= start && frame.at <= end);
    const longTasks = snapshot.longTasks
        .map((entry) => ({ ...entry, overlapMs: overlap(entry, start, end) }))
        .filter((entry) => entry.overlapMs > 0);
    const longAnimationFrames = snapshot.longAnimationFrames
        .map((entry) => ({ ...entry, overlapMs: overlap(entry, start, end) }))
        .filter((entry) => entry.overlapMs > 0);
    const forcedStyleAndLayoutByScript = new Map();

    for (const frame of longAnimationFrames) {
        for (const script of frame.scripts ?? []) {
            const durationMs = script.forcedStyleAndLayoutDuration ?? 0;
            if (durationMs <= 0) continue;

            const sourceURL = script.sourceURL ?? "unknown";
            const sourceFunctionName = script.sourceFunctionName ?? "anonymous";
            const key = sourceURL + " :: " + sourceFunctionName;
            const current = forcedStyleAndLayoutByScript.get(key) ?? {
                sourceURL,
                sourceFunctionName,
                durationMs: 0,
            };
            current.durationMs += durationMs;
            forcedStyleAndLayoutByScript.set(key, current);
        }
    }
    const forcedStyleAndLayoutAttribution = [...forcedStyleAndLayoutByScript.values()]
        .sort((a, b) => b.durationMs - a.durationMs);

    return {
        available: true,
        startEvent: startEvent.name,
        endEvent: endEvent.name,
        durationMs: end - start,
        frames: summarizeFrames(frames),
        longTaskCount: longTasks.length,
        longTaskTotalOverlapMs: longTasks.reduce((sum, entry) => sum + entry.overlapMs, 0),
        longestLongTaskMs: longTasks.reduce((max, entry) => Math.max(max, entry.overlapMs), 0),
        longAnimationFrameCount: longAnimationFrames.length,
        forcedStyleAndLayoutMs: forcedStyleAndLayoutAttribution.reduce(
            (sum, entry) => sum + entry.durationMs,
            0,
        ),
        forcedStyleAndLayoutAttribution,
        longTasks,
        longAnimationFrames,
    };
}

async function installAuditCollector(context) {
    await context.addInitScript(() => {
        if (new URLSearchParams(window.location.search).get("perfAudit") !== "1") return;

        const state = {
            startedAt: performance.now(),
            events: [],
            frames: [],
            longTasks: [],
            longAnimationFrames: [],
            scrollEvents: 0,
            scrollDistancePx: 0,
            lastScrollY: window.scrollY,
            stopped: false,
            mark(name, detail = {}) {
                const event = {
                    name,
                    at: performance.now(),
                    detail,
                };
                this.events.push(event);

                try {
                    performance.mark("home-audit:" + name);
                } catch {
                    // A marca customizada não deve interromper a aplicação.
                }
            },
            stop() {
                this.stopped = true;
                this.mark("audit:frame-monitor-stopped");
            },
            snapshot() {
                return {
                    startedAt: this.startedAt,
                    events: this.events,
                    frames: this.frames,
                    longTasks: this.longTasks,
                    longAnimationFrames: this.longAnimationFrames,
                    scrollEvents: this.scrollEvents,
                    scrollDistancePx: this.scrollDistancePx,
                    stopped: this.stopped,
                    images: Array.from(document.querySelectorAll("#projetos img")).map((image) => ({
                        alt: image.alt,
                        src: image.src,
                        currentSrc: image.currentSrc,
                        srcSet: image.srcset,
                        sizes: image.sizes,
                        loading: image.loading,
                        complete: image.complete,
                        naturalWidth: image.naturalWidth,
                        naturalHeight: image.naturalHeight,
                    })),
                    resources: performance.getEntriesByType("resource")
                        .filter((entry) =>
                            entry.initiatorType === "img" ||
                            /ProjetosTeste2|ProjetoCarouselMobile|ProjetoDesktop|gsap|swiper/i.test(entry.name)
                        )
                        .map((entry) => ({
                            name: entry.name,
                            initiatorType: entry.initiatorType,
                            startTime: entry.startTime,
                            duration: entry.duration,
                            responseStart: entry.responseStart,
                            responseEnd: entry.responseEnd,
                            transferSize: entry.transferSize,
                            encodedBodySize: entry.encodedBodySize,
                            decodedBodySize: entry.decodedBodySize,
                        })),
                };
            },
        };

        window.__HOME_PERF_AUDIT__ = state;

        let previousFrame = null;
        const collectFrame = (timestamp) => {
            if (state.stopped) return;

            if (previousFrame !== null) {
                state.frames.push({
                    at: timestamp,
                    deltaMs: timestamp - previousFrame,
                });
            }

            previousFrame = timestamp;
            requestAnimationFrame(collectFrame);
        };
        requestAnimationFrame(collectFrame);

        window.addEventListener("scroll", () => {
            const currentY = window.scrollY;
            state.scrollEvents += 1;
            state.scrollDistancePx += Math.abs(currentY - state.lastScrollY);
            state.lastScrollY = currentY;
        }, { passive: true });

        if (typeof PerformanceObserver !== "undefined") {
            try {
                const longTaskObserver = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        state.longTasks.push({
                            name: entry.name,
                            startTime: entry.startTime,
                            duration: entry.duration,
                        });
                    }
                });
                longTaskObserver.observe({ type: "longtask", buffered: true });
            } catch {
                // Long Tasks pode não estar habilitado em todos os Chromium.
            }

            try {
                const longAnimationFrameObserver = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        state.longAnimationFrames.push({
                            startTime: entry.startTime,
                            duration: entry.duration,
                            blockingDuration: entry.blockingDuration ?? null,
                            renderStart: entry.renderStart ?? null,
                            styleAndLayoutStart: entry.styleAndLayoutStart ?? null,
                            forcedStyleAndLayoutDuration: entry.forcedStyleAndLayoutDuration ?? 0,
                            scripts: (entry.scripts ?? []).map((script) => ({
                                invoker: script.invoker ?? null,
                                invokerType: script.invokerType ?? null,
                                sourceURL: script.sourceURL ?? null,
                                sourceFunctionName: script.sourceFunctionName ?? null,
                                duration: script.duration ?? null,
                                forcedStyleAndLayoutDuration: script.forcedStyleAndLayoutDuration ?? null,
                            })),
                        });
                    }
                });
                longAnimationFrameObserver.observe({ type: "long-animation-frame", buffered: true });
            } catch {
                // Long Animation Frames é complementar; os intervalos RAF continuam disponíveis.
            }
        }
    });
}

async function applyThrottling(context, page) {
    if (!useThrottle) return null;

    const client = await context.newCDPSession(page);
    await client.send("Network.enable");
    await client.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: networkLatencyMs,
        downloadThroughput: downloadBytesPerSecond,
        uploadThroughput: uploadBytesPerSecond,
        connectionType: "cellular3g",
    });
    await client.send("Emulation.setCPUThrottlingRate", {
        rate: cpuThrottleRate,
    });
    return client;
}

async function scrollTowardProjects(page, client) {
    const initial = await page.evaluate(() => ({
        scrollY: window.scrollY,
        viewportHeight: window.innerHeight,
    }));

    await page.evaluate(() => {
        window.__HOME_PERF_AUDIT__?.mark("test:scroll-to-projects-start", {
            scrollY: window.scrollY,
        });
    });

    let gestures = 0;
    let previousY = initial.scrollY;

    while (gestures < 30) {
        const state = await page.evaluate(() => ({
            scrollY: window.scrollY,
            viewportHeight: window.innerHeight,
            projectsTop: document.querySelector("#projetos")?.getBoundingClientRect().top ?? null,
        }));

        if (state.projectsTop === null || state.projectsTop <= state.viewportHeight * 0.35) {
            break;
        }

        if (client) {
            await client.send("Input.synthesizeScrollGesture", {
                x: Math.round(viewport.width / 2),
                y: Math.round(viewport.height * 0.78),
                yDistance: -420,
                speed: 750,
                gestureSourceType: "touch",
            });
        } else {
            await page.mouse.wheel(0, 420);
        }

        await page.waitForTimeout(100);
        let nextY = await page.evaluate(() => window.scrollY);

        if (nextY <= previousY + 1) {
            await page.mouse.wheel(0, 420);
            await page.waitForTimeout(100);
            nextY = await page.evaluate(() => window.scrollY);
        }

        previousY = nextY;
        gestures += 1;
    }

    await page.evaluate(() => {
        window.__HOME_PERF_AUDIT__?.mark("test:scroll-to-projects-end", {
            scrollY: window.scrollY,
        });
    });

    return {
        initialScrollY: initial.scrollY,
        finalScrollY: previousY,
        gestures,
    };
}

async function inspectSwiperLayout(page) {
    return page.locator("#projetos .swiper").evaluate((element) => {
        const swiper = element.swiper;
        if (!swiper) return { available: false };

        const slide = swiper.slides?.[0];
        const card = slide?.querySelector("article");
        const slideRect = slide?.getBoundingClientRect();
        const cardRect = card?.getBoundingClientRect();

        return {
            available: true,
            activeIndex: swiper.activeIndex,
            slideCount: swiper.slides?.length ?? 0,
            containerWidth: Number(swiper.width?.toFixed(2) ?? 0),
            slidesPerView: swiper.params.slidesPerView,
            calculatedSlideWidth: Number(swiper.slidesSizesGrid?.[0]?.toFixed(2) ?? 0),
            renderedSlideWidth: Number(slideRect?.width?.toFixed(2) ?? 0),
            renderedCardWidth: Number(cardRect?.width?.toFixed(2) ?? 0),
            targetCardWidth: Number((window.innerWidth * 0.89).toFixed(2)),
        };
    });
}

async function validateSwiperSwipe(page, client, useSwiper) {
    if (!useSwiper) return { available: false, reason: "swiper-not-used" };
    if (!client) return { available: false, reason: "CDP-client-unavailable" };

    const locator = page.locator("#projetos .swiper");
    const box = await locator.boundingBox();
    if (!box) return { available: false, reason: "swiper-not-visible" };

    const before = await locator.evaluate((element) => element.swiper?.activeIndex ?? null);
    if (!Number.isInteger(before)) return { available: false, reason: "swiper-instance-unavailable" };

    const startX = Math.round(box.x + box.width * 0.78);
    const endX = Math.round(box.x + box.width * 0.22);
    const y = Math.round(box.y + Math.min(box.height * 0.45, 220));

    await client.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ id: 1, x: startX, y, radiusX: 8, radiusY: 8, force: 1 }],
    });

    for (let step = 1; step <= 10; step += 1) {
        const progress = step / 10;
        await client.send("Input.dispatchTouchEvent", {
            type: "touchMove",
            touchPoints: [{
                id: 1,
                x: Math.round(startX + (endX - startX) * progress),
                y,
                radiusX: 8,
                radiusY: 8,
                force: 1,
            }],
        });
        await page.waitForTimeout(18);
    }

    await client.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
    });
    await page.waitForTimeout(650);

    const after = await locator.evaluate((element) => element.swiper?.activeIndex ?? null);
    return {
        available: true,
        before,
        after,
        advanced: Number.isInteger(after) && after > before,
    };
}

async function runSample(browser, run, variant) {
    const context = await browser.newContext({
        viewport,
        deviceScaleFactor,
        isMobile: true,
        hasTouch: true,
        reducedMotion: "no-preference",
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));

    try {
        const client = await applyThrottling(context, page);
        await installAuditCollector(context);

        const url = new URL(baseUrl);
        url.searchParams.set("perfAudit", "1");
        url.searchParams.set("perfVariant", variant);

        await page.goto(url.toString(), {
            waitUntil: "domcontentloaded",
            timeout: 90000,
        });

        await page.waitForFunction(
            () => window.__HOME_PERF_AUDIT__?.events?.some((event) => event.name === "preloader:hidden"),
            null,
            { timeout: 45000 },
        );
        await page.locator("#projetos").waitFor({ state: "attached", timeout: 30000 });
        await page.waitForTimeout(700);

        const scroll = await scrollTowardProjects(page, client);

        await page.waitForFunction(
            () => window.__HOME_PERF_AUDIT__?.events?.some(
                (event) => event.name === "carousel:on-ready",
            ),
            null,
            { timeout: 60000 },
        );

        await page.waitForTimeout(1500);

        const snapshot = await page.evaluate(() => {
            const audit = window.__HOME_PERF_AUDIT__;
            audit?.stop?.();
            return audit?.snapshot?.() ?? null;
        });

        assert.ok(snapshot, "O coletor de performance não foi inicializado.");
        const events = snapshot.events;
        const preloaderHidden = findEvent(events, "preloader:hidden");
        const projectsIntersection = findEvent(events, "projects:intersection");
        const projectsImportStart = findEvent(events, "projects:module-import-start");
        const projectsImportResolved = findEvent(events, "projects:module-import-resolved");
        const carouselChunkRequested = findEvent(events, "carousel:chunk-requested");
        const carouselChunkLoaded = findEvent(events, "carousel:chunk-loaded");
        const carouselEvaluated = findEvent(events, "carousel:module-evaluated");
        const swiperStart = findEvent(events, "swiper:init-start");
        const swiperReady = findEvent(events, "swiper:initialized");
        const refreshRequested = findEvent(events, "scrolltrigger:refresh-requested");
        const refreshInit = refreshRequested
            ? findEvent(events, "scrolltrigger:refresh-init", refreshRequested.at)
            : null;
        const refreshComplete = refreshInit
            ? findEvent(events, "scrolltrigger:refresh-complete", refreshInit.at)
            : null;
        const carouselReady = findEvent(events, "carousel:on-ready");
        const variantActive = findEvent(events, "carousel:variant-active");
        const carouselDomReady = findEvent(events, "carousel:dom-ready");

        assert.ok(projectsIntersection, "Não foi registrado o IntersectionObserver da seção Projetos.");
        assert.ok(projectsImportStart, "Não foi registrado o início do import de ProjetosTeste2.");
        assert.ok(projectsImportResolved, "Não foi registrado o término do import de ProjetosTeste2.");
        assert.ok(carouselChunkRequested, "Não foi registrado o pedido do chunk mobile.");
        assert.ok(carouselChunkLoaded, "Não foi registrado o carregamento do chunk mobile.");
        assert.ok(variantActive, "A variante diagnóstica não foi registrada.");
        assert.equal(variantActive.detail.variant, variant, "A variante ativa difere da solicitada.");
        if (variantActive.detail.useSwiper) {
            assert.ok(swiperStart, "Não foi registrado o início da inicialização do Swiper.");
            assert.ok(swiperReady, "Não foi registrado o Swiper inicializado.");
        } else {
            assert.equal(swiperStart, null, "O Swiper não deveria inicializar nesta variante.");
            assert.equal(swiperReady, null, "O Swiper não deveria inicializar nesta variante.");
        }
        assert.ok(carouselDomReady, "Não foi registrado o momento em que o DOM ficou pronto.");
        assert.ok(refreshRequested, "Não foi registrado o pedido de ScrollTrigger.refresh(true).");
        assert.ok(carouselReady, "Não foi registrado o callback de prontidão do carrossel.");

        const layoutEffectStart = findEvent(events, "carousel:layout-effect-start");
        const gsapContextCallStart = findEvent(events, "carousel:gsap-context-call-start");
        const initialRenderCutoff = layoutEffectStart?.at ?? Infinity;
        const projectCardRenderStarts = events.filter((event) =>
            event.name === "project-card:render-start" && event.at <= initialRenderCutoff
        );
        const projectCardRenderCompletes = events.filter((event) =>
            event.name === "project-card:render-complete" && event.at <= initialRenderCutoff
        );
        const pendingCardRenders = new Map();
        for (const event of projectCardRenderStarts) {
            const key = String(event.detail?.projectNumber ?? "unknown");
            const queue = pendingCardRenders.get(key) ?? [];
            queue.push(event);
            pendingCardRenders.set(key, queue);
        }
        const projectCardRenderDurations = [];
        for (const event of projectCardRenderCompletes) {
            const key = String(event.detail?.projectNumber ?? "unknown");
            const queue = pendingCardRenders.get(key) ?? [];
            const startEvent = queue.shift();
            if (startEvent) projectCardRenderDurations.push(event.at - startEvent.at);
        }
        const firstProjectCardRender = projectCardRenderStarts[0] ?? null;
        const lastProjectCardRender = projectCardRenderCompletes.at(-1) ?? null;
        const optimizedImageRenderStarts = events.filter((event) =>
            event.name === "optimized-image:project-card:render-start" && event.at <= initialRenderCutoff
        );
        const optimizedImageRenderCompletes = events.filter((event) =>
            event.name === "optimized-image:project-card:render-complete" && event.at <= initialRenderCutoff
        );
        const optimizedImageRenderDurations = optimizedImageRenderCompletes.map((completeEvent, index) => {
            const startEvent = optimizedImageRenderStarts[index];
            return startEvent ? completeEvent.at - startEvent.at : null;
        }).filter(Number.isFinite);
        const firstOptimizedImageRender = optimizedImageRenderStarts[0] ?? null;
        const lastOptimizedImageRender = optimizedImageRenderCompletes.at(-1) ?? null;
        const segments = {
            projectCardRenderBodies: summarizeWindow(snapshot, firstProjectCardRender, lastProjectCardRender),
            projectCardLastRenderToLayoutEffect: summarizeWindow(snapshot, lastProjectCardRender, layoutEffectStart),
            optimizedImageRenderBodies: summarizeWindow(snapshot, firstOptimizedImageRender, lastOptimizedImageRender),
            optimizedImageLastRenderToLayoutEffect: summarizeWindow(snapshot, lastOptimizedImageRender, layoutEffectStart),
            layoutEffectPreGsap: summarizeWindow(snapshot, layoutEffectStart, gsapContextCallStart),
            scrollTriggerListenerSetup: summarizeWindow(
                snapshot,
                findEvent(events, "carousel:refresh-listeners-attach-start"),
                findEvent(events, "carousel:refresh-listeners-attached"),
            ),
            gsapContextCallback: summarizeWindow(
                snapshot,
                findEvent(events, "carousel:gsap-context-callback-start"),
                findEvent(events, "carousel:gsap-context-callback-complete"),
            ),
            gsapSet: summarizeWindow(
                snapshot,
                findEvent(events, "carousel:gsap-set-start"),
                findEvent(events, "carousel:gsap-set-complete"),
            ),
            scrollTriggerTimelineCreation: summarizeWindow(
                snapshot,
                findEvent(events, "carousel:scrolltrigger-timeline-create-start"),
                findEvent(events, "carousel:scrolltrigger-timeline-created"),
            ),
            gsapTweenPopulation: summarizeWindow(
                snapshot,
                findEvent(events, "carousel:gsap-tween-population-start"),
                findEvent(events, "carousel:gsap-timeline-populated"),
            ),
            gsapContextTotal: summarizeWindow(
                snapshot,
                findEvent(events, "carousel:gsap-context-call-start"),
                findEvent(events, "carousel:gsap-context-call-complete"),
            ),
            gsapContextCompleteToSwiperConstruction: summarizeWindow(
                snapshot,
                findEvent(events, "carousel:gsap-context-call-complete"),
                findEvent(events, "swiper:core-construction-start"),
            ),
            projectsImportDuringPreloader: summarizeWindow(snapshot, projectsImportStart, preloaderHidden),
            afterPreloaderUntilProjects: summarizeWindow(snapshot, preloaderHidden, projectsIntersection),
            projectsModuleLoad: summarizeWindow(snapshot, projectsImportStart, projectsImportResolved),
            carouselChunkLoad: summarizeWindow(snapshot, carouselChunkRequested, carouselChunkLoaded),
            carouselMountUntilReady: summarizeWindow(snapshot, carouselEvaluated ?? carouselChunkLoaded, carouselReady),
            carouselModuleToLayoutEffect: summarizeWindow(snapshot, carouselEvaluated ?? carouselChunkLoaded, findEvent(events, "carousel:layout-effect-start")),
            carouselLayoutEffectToDomReady: summarizeWindow(snapshot, findEvent(events, "carousel:layout-effect-start"), carouselDomReady),
            swiperInitialization: variantActive.detail.useSwiper
                ? summarizeWindow(snapshot, swiperStart, swiperReady)
                : { available: false, reason: "swiper-disabled-by-diagnostic-variant" },
            coreSwiperConstruction: summarizeWindow(
                snapshot,
                findEvent(events, "swiper:core-construction-start"),
                findEvent(events, "swiper:core-instance-created"),
            ),
            coreSwiperDeferredWait: summarizeWindow(
                snapshot,
                findEvent(events, "swiper:core-init-deferred"),
                findEvent(events, "swiper:core-init-start"),
            ),
            coreSwiperInitialization: summarizeWindow(
                snapshot,
                findEvent(events, "swiper:core-init-start"),
                findEvent(events, "swiper:core-init-returned"),
            ),
            coreSwiperInitToNextFrame: summarizeWindow(
                snapshot,
                findEvent(events, "swiper:core-init-returned"),
                findEvent(events, "swiper:core-next-frame-after-init"),
            ),
            swiperInitToDomReady: summarizeWindow(
                snapshot,
                swiperReady,
                carouselDomReady,
            ),
            reactCommitToCoreInitialization: summarizeWindow(
                snapshot,
                findEvent(events, "carousel:layout-effect-start"),
                findEvent(events, "swiper:core-init-start"),
            ),
            scrollTriggerRefreshRequestToInit: summarizeWindow(snapshot, refreshRequested, refreshInit),
            scrollTriggerRefreshExecution: summarizeWindow(snapshot, refreshInit, refreshComplete),
            scrollTriggerRefresh: summarizeWindow(snapshot, refreshRequested, refreshComplete),
            projectsStartToCarouselReady: summarizeWindow(snapshot, projectsIntersection, carouselReady),
            preloaderHiddenToCarouselReady: summarizeWindow(snapshot, preloaderHidden, carouselReady),
        };

        const swiperLayout = variantActive.detail.useSwiper
            ? await inspectSwiperLayout(page)
            : { available: false, reason: "swiper-disabled-by-diagnostic-variant" };
        const swipeValidation = await validateSwiperSwipe(page, client, variantActive.detail.useSwiper);
        const cardDiagnostics = {
            observerSetupCount: events.filter((event) => event.name === "project-card:observer-setup").length,
            observerSkippedCount: events.filter((event) => event.name === "project-card:observer-skipped").length,
            imageTweenStartCount: events.filter((event) => event.name === "project-card:image-tween-start").length,
            imageTweenSkippedCount: events.filter((event) => event.name === "project-card:image-tween-skipped").length,
            imageLoadStateUpdateCount: events.filter((event) => event.name === "optimized-image:project-card:load-state-update").length,
            imageLoadStateSkippedCount: events.filter((event) => event.name === "optimized-image:project-card:load-state-skipped").length,
        };
        const usesRealCards = !["cards-lite", "static-lite"].includes(variant);
        const projectsCount = carouselDomReady.detail.slideCount;
        const expectedObserverCount = usesRealCards && !["card-no-observer", "card-effects-off", "card-optional-work-off"].includes(variant) ? projectsCount : 0;
        const expectedImageTweenCount = usesRealCards && !["card-no-image-tween", "card-effects-off", "card-optional-work-off"].includes(variant) ? projectsCount : 0;

        assert.equal(cardDiagnostics.observerSetupCount, expectedObserverCount, "Quantidade de observers por cartão inesperada.");
        assert.equal(cardDiagnostics.imageTweenStartCount, expectedImageTweenCount, "Quantidade de tweens de imagem inesperada.");
        if (["card-no-image-load-state", "card-optional-work-off"].includes(variant)) {
            assert.equal(cardDiagnostics.imageLoadStateUpdateCount, 0, "O estado interno da imagem não deveria ser atualizado nesta variante.");
        }

        const sample = {
            run,
            variant,
            swiperLayout,
            swipeValidation,
            cardDiagnostics,
            baseUrl: url.origin + url.pathname,
            viewport,
            deviceScaleFactor,
            cpuThrottleRate: useThrottle ? cpuThrottleRate : 1,
            network: useThrottle
                ? {
                    latencyMs: networkLatencyMs,
                    downloadBytesPerSecond,
                    uploadBytesPerSecond,
                }
                : "unthrottled",
            scroll,
            scrollEvents: snapshot.scrollEvents,
            scrollDistancePx: snapshot.scrollDistancePx,
            markerTimeline: events.map((event) => ({
                name: event.name,
                atMs: Number(event.at.toFixed(2)),
                sincePreloaderHiddenMs: preloaderHidden
                    ? Number((event.at - preloaderHidden.at).toFixed(2))
                    : null,
                detail: event.detail,
            })),
            projectCardRenderCount: projectCardRenderDurations.length,
            projectCardRenderDurationTotalMs: projectCardRenderDurations.reduce((sum, value) => sum + value, 0),
            projectCardRenderDurationP95Ms: percentile(projectCardRenderDurations, 95),
            optimizedImageRenderCount: optimizedImageRenderCompletes.length,
            optimizedImageRenderDurationTotalMs: optimizedImageRenderDurations.reduce((sum, value) => sum + value, 0),
            optimizedImageRenderDurationP95Ms: percentile(optimizedImageRenderDurations, 95),
            segments,
            longTasks: snapshot.longTasks,
            longAnimationFrames: snapshot.longAnimationFrames,
            resourceTiming: snapshot.resources,
            projectImagesAtCarouselReady: snapshot.images,
            pageErrors: errors,
        };

        console.log(JSON.stringify({
            run,
            variant,
            projectsToReadyMs: segments.projectsStartToCarouselReady.durationMs ?? null,
            swiperInitMs: segments.swiperInitialization.durationMs ?? null,
            projectCardRenderCount: projectCardRenderDurations.length,
            projectCardRenderDurationTotalMs: projectCardRenderDurations.reduce((sum, value) => sum + value, 0),
            projectCardRenderDurationP95Ms: percentile(projectCardRenderDurations, 95),
            optimizedImageRenderCount: optimizedImageRenderCompletes.length,
            optimizedImageRenderDurationTotalMs: optimizedImageRenderDurations.reduce((sum, value) => sum + value, 0),
            optimizedImageRenderDurationP95Ms: percentile(optimizedImageRenderDurations, 95),
            optimizedImageRenderBodiesMs: segments.optimizedImageRenderBodies.durationMs ?? null,
            optimizedImageLastRenderToLayoutEffectMs: segments.optimizedImageLastRenderToLayoutEffect.durationMs ?? null,
            projectCardRenderBodiesMs: segments.projectCardRenderBodies.durationMs ?? null,
            projectCardRenderForcedLayoutMs: segments.projectCardRenderBodies.forcedStyleAndLayoutMs ?? null,
            projectCardLastRenderToLayoutEffectMs: segments.projectCardLastRenderToLayoutEffect.durationMs ?? null,
            layoutEffectPreGsapMs: segments.layoutEffectPreGsap.durationMs ?? null,
            gsapSetMs: segments.gsapSet.durationMs ?? null,
            scrollTriggerTimelineCreationMs: segments.scrollTriggerTimelineCreation.durationMs ?? null,
            gsapContextTotalMs: segments.gsapContextTotal.durationMs ?? null,
            gsapContextForcedLayoutMs: segments.gsapContextTotal.forcedStyleAndLayoutMs ?? null,
            refreshExecutionMs: segments.scrollTriggerRefreshExecution.durationMs ?? null,
            mountP95FrameMs: segments.projectsStartToCarouselReady.frames?.p95Ms ?? null,
            mountFramesOver20ms: segments.projectsStartToCarouselReady.frames?.over20ms ?? null,
            mountLongTasks: segments.projectsStartToCarouselReady.longTaskCount ?? null,
            mountForcedLayoutMs: segments.projectsStartToCarouselReady.forcedStyleAndLayoutMs ?? null,
            slideWidthPx: swiperLayout.renderedSlideWidth ?? null,
            targetCardWidthPx: swiperLayout.targetCardWidth ?? null,
            swipeAdvanced: swipeValidation.advanced ?? null,
            cardObserverSetupCount: cardDiagnostics.observerSetupCount,
            cardImageTweenStartCount: cardDiagnostics.imageTweenStartCount,
            cardImageLoadStateUpdateCount: cardDiagnostics.imageLoadStateUpdateCount,
            resourceCount: snapshot.resources.length,
            errors: errors.length,
        }));

        return sample;
    } finally {
        await context.close();
    }
}

function medianSegment(samples, segmentName, metric) {
    const values = samples
        .map((sample) => metric.split(".").reduce((value, key) => value?.[key], sample.segments[segmentName]))
        .filter((value) => Number.isFinite(value));
    return median(values);
}

const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const samples = [];

const orderByRound = {};

try {
    for (let run = 1; run <= runs; run += 1) {
        // Intercale a posição inicial de cada variante para reduzir viés de aquecimento.
        const offset = (run - 1) % variants.length;
        const roundOrder = [...variants.slice(offset), ...variants.slice(0, offset)];
        orderByRound[run] = roundOrder;

        for (const variant of roundOrder) {
            samples.push(await runSample(browser, run, variant));
        }
    }
} finally {
    await browser.close();
}

const summary = {
    measuredAt: new Date().toISOString(),
    baseUrl,
    runsPerVariant: runs,
    variants,
    orderByRound,
    viewport,
    deviceScaleFactor,
    cpuThrottleRate: useThrottle ? cpuThrottleRate : 1,
    network: useThrottle
        ? {
            latencyMs: networkLatencyMs,
            downloadBytesPerSecond,
            uploadBytesPerSecond,
        }
        : "unthrottled",
    medians: {
        projectsStartToCarouselReadyMs: medianSegment(samples, "projectsStartToCarouselReady", "durationMs"),
        projectMountP95FrameMs: medianSegment(samples, "projectsStartToCarouselReady", "frames.p95Ms"),
        projectMountP99FrameMs: medianSegment(samples, "projectsStartToCarouselReady", "frames.p99Ms"),
        projectMountFramesOver20ms: medianSegment(samples, "projectsStartToCarouselReady", "frames.over20ms"),
        projectMountFramesOver33ms: medianSegment(samples, "projectsStartToCarouselReady", "frames.over33_3ms"),
        projectMountLongTaskCount: medianSegment(samples, "projectsStartToCarouselReady", "longTaskCount"),
        scrollTriggerRefreshRequestToInitMs: medianSegment(samples, "scrollTriggerRefreshRequestToInit", "durationMs"),
        scrollTriggerRefreshExecutionMs: medianSegment(samples, "scrollTriggerRefreshExecution", "durationMs"),
        scrollTriggerRefreshRequestToCompleteMs: medianSegment(samples, "scrollTriggerRefresh", "durationMs"),
        forcedStyleAndLayoutMs: medianSegment(samples, "projectsStartToCarouselReady", "forcedStyleAndLayoutMs"),
    },
    variantMedians: Object.fromEntries(variants.map((variant) => {
        const variantSamples = samples.filter((sample) => sample.variant === variant);
        const medianFor = (segmentName, metric) => medianSegment(variantSamples, segmentName, metric);
        return [variant, {
            projectsStartToCarouselReadyMs: medianFor("projectsStartToCarouselReady", "durationMs"),
            projectMountP95FrameMs: medianFor("projectsStartToCarouselReady", "frames.p95Ms"),
            projectMountP99FrameMs: medianFor("projectsStartToCarouselReady", "frames.p99Ms"),
            projectMountFramesOver20ms: medianFor("projectsStartToCarouselReady", "frames.over20ms"),
            projectMountLongTaskCount: medianFor("projectsStartToCarouselReady", "longTaskCount"),
            projectMountForcedStyleAndLayoutMs: medianFor("projectsStartToCarouselReady", "forcedStyleAndLayoutMs"),
            carouselModuleToLayoutEffectMs: medianFor("carouselModuleToLayoutEffect", "durationMs"),
            carouselLayoutEffectToDomReadyMs: medianFor("carouselLayoutEffectToDomReady", "durationMs"),
            projectCardRenderCount: median(samples.filter((sample) => sample.variant === variant).map((sample) => sample.projectCardRenderCount)),
            projectCardRenderDurationTotalMs: median(samples.filter((sample) => sample.variant === variant).map((sample) => sample.projectCardRenderDurationTotalMs)),
            projectCardRenderDurationP95Ms: median(samples.filter((sample) => sample.variant === variant).map((sample) => sample.projectCardRenderDurationP95Ms)),
            optimizedImageRenderCount: median(samples.filter((sample) => sample.variant === variant).map((sample) => sample.optimizedImageRenderCount)),
            optimizedImageRenderDurationTotalMs: median(samples.filter((sample) => sample.variant === variant).map((sample) => sample.optimizedImageRenderDurationTotalMs)),
            optimizedImageRenderDurationP95Ms: median(samples.filter((sample) => sample.variant === variant).map((sample) => sample.optimizedImageRenderDurationP95Ms)),
            projectCardRenderBodiesMs: medianFor("projectCardRenderBodies", "durationMs"),
            projectCardRenderForcedLayoutMs: medianFor("projectCardRenderBodies", "forcedStyleAndLayoutMs"),
            projectCardLastRenderToLayoutEffectMs: medianFor("projectCardLastRenderToLayoutEffect", "durationMs"),
            optimizedImageRenderBodiesMs: medianFor("optimizedImageRenderBodies", "durationMs"),
            optimizedImageLastRenderToLayoutEffectMs: medianFor("optimizedImageLastRenderToLayoutEffect", "durationMs"),
            layoutEffectPreGsapMs: medianFor("layoutEffectPreGsap", "durationMs"),
            scrollTriggerListenerSetupMs: medianFor("scrollTriggerListenerSetup", "durationMs"),
            gsapSetMs: medianFor("gsapSet", "durationMs"),
            scrollTriggerTimelineCreationMs: medianFor("scrollTriggerTimelineCreation", "durationMs"),
            gsapTweenPopulationMs: medianFor("gsapTweenPopulation", "durationMs"),
            gsapContextTotalMs: medianFor("gsapContextTotal", "durationMs"),
            gsapContextForcedLayoutMs: medianFor("gsapContextTotal", "forcedStyleAndLayoutMs"),
            gsapContextCompleteToSwiperConstructionMs: medianFor("gsapContextCompleteToSwiperConstruction", "durationMs"),
            swiperInitializationMs: medianFor("swiperInitialization", "durationMs"),
            coreSwiperConstructionMs: medianFor("coreSwiperConstruction", "durationMs"),
            coreSwiperDeferredWaitMs: medianFor("coreSwiperDeferredWait", "durationMs"),
            coreSwiperInitializationMs: medianFor("coreSwiperInitialization", "durationMs"),
            coreSwiperInitToNextFrameMs: medianFor("coreSwiperInitToNextFrame", "durationMs"),
            coreSwiperInitToNextFrameP99Ms: medianFor("coreSwiperInitToNextFrame", "frames.p99Ms"),
            coreSwiperInitToNextFrameFramesOver20ms: medianFor("coreSwiperInitToNextFrame", "frames.over20ms"),
            swiperInitToDomReadyP99Ms: medianFor("swiperInitToDomReady", "frames.p99Ms"),
            reactCommitToCoreInitializationMs: medianFor("reactCommitToCoreInitialization", "durationMs"),
            scrollTriggerRefreshExecutionMs: medianFor("scrollTriggerRefreshExecution", "durationMs"),
            cardObserverSetupCount: median(variantSamples.map((sample) => sample.cardDiagnostics.observerSetupCount)),
            cardImageTweenStartCount: median(variantSamples.map((sample) => sample.cardDiagnostics.imageTweenStartCount)),
            cardImageLoadStateUpdateCount: median(variantSamples.map((sample) => sample.cardDiagnostics.imageLoadStateUpdateCount)),
        }];
    })),
    samples,
};

const outputDirectory = path.resolve("artifacts/home-carousel-performance");
mkdirSync(outputDirectory, { recursive: true });
const outputPath = path.join(
    outputDirectory,
    "home-carousel-performance-" + new Date().toISOString().replace(/[:.]/g, "-") + ".json",
);
writeFileSync(outputPath, JSON.stringify(summary, null, 2));

console.log("\nHOME CAROUSEL PERFORMANCE SUMMARY");
console.log(JSON.stringify(summary.variantMedians, null, 2));
console.log("Full report: " + outputPath);
