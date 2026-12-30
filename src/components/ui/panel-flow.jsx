import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
    Lock,
    Maximize2,
    Minus,
    Plus,
    Unlock,
    RotateCcw,
} from "lucide-react";

const NODE_WIDTH = 190;
const NODE_HEIGHT = 176;
const NODE_STEP = 224;
const NODE_TOP = 176;
const STAGE_HEIGHT = 540;
const MIN_ZOOM = 0.16;
const MAX_ZOOM = 2.4;

function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

function distance(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
}

function getNodePoint(node, side) {
    if (side === "top") return { x: node.x + NODE_WIDTH / 2, y: node.y };
    if (side === "bottom") return { x: node.x + NODE_WIDTH / 2, y: node.y + NODE_HEIGHT };
    if (side === "left") return { x: node.x, y: node.y + NODE_HEIGHT / 2 };
    return { x: node.x + NODE_WIDTH, y: node.y + NODE_HEIGHT / 2 };
}

function getDiagramBounds(nodes, regions) {
    const nodeBounds = nodes.length
        ? nodes.reduce(
            (result, node) => ({
                left: Math.min(result.left, node.x),
                top: Math.min(result.top, node.y),
                right: Math.max(result.right, node.x + NODE_WIDTH),
                bottom: Math.max(result.bottom, node.y + NODE_HEIGHT),
            }),
            {
                left: Infinity,
                top: Infinity,
                right: -Infinity,
                bottom: -Infinity,
            },
        )
        : { left: 0, top: 0, right: 800, bottom: 420 };

    return regions.reduce(
        (result, region) => ({
            left: Math.min(result.left, region.x),
            top: Math.min(result.top, region.y),
            right: Math.max(result.right, region.x + region.width),
            bottom: Math.max(result.bottom, region.y + region.height),
        }),
        nodeBounds,
    );
}

function getFitViewport(bounds, width, height) {
    if (!width || !height) return null;

    const padding = 36;
    const graphWidth = Math.max(1, bounds.right - bounds.left);
    const graphHeight = Math.max(1, bounds.bottom - bounds.top);
    const zoom = clamp(
        Math.min(
            (width - padding * 2) / graphWidth,
            (height - padding * 2) / graphHeight,
            1,
        ),
        MIN_ZOOM,
        1,
    );

    return {
        x: (width - graphWidth * zoom) / 2 - bounds.left * zoom,
        y: (height - graphHeight * zoom) / 2 - bounds.top * zoom,
        zoom,
    };
}

function getEdgeGeometry(edge, nodeMap) {
    const source = nodeMap.get(edge.source);
    const target = nodeMap.get(edge.target);
    if (!source || !target) return null;

    const sourcePoint = getNodePoint(source, edge.sourceSide || "right");
    const targetPoint = getNodePoint(target, edge.targetSide || "left");
    let path;
    let labelPoint = {
        x: (sourcePoint.x + targetPoint.x) / 2,
        y: (sourcePoint.y + targetPoint.y) / 2,
    };

    if (edge.route === "top" || edge.route === "bottom") {
        const lift = edge.route === "top" ? -90 - (edge.offset || 0) : 90 + (edge.offset || 0);
        const controlY = sourcePoint.y + lift;
        path = [
            "M", sourcePoint.x, sourcePoint.y,
            "C", sourcePoint.x, controlY,
            targetPoint.x, controlY,
            targetPoint.x, targetPoint.y,
        ].join(" ");
        labelPoint = { x: (sourcePoint.x + targetPoint.x) / 2, y: controlY };
    } else if (edge.route === "smooth") {
        const middleX = (sourcePoint.x + targetPoint.x) / 2;
        path = [
            "M", sourcePoint.x, sourcePoint.y,
            "C", middleX, sourcePoint.y,
            middleX, targetPoint.y,
            targetPoint.x, targetPoint.y,
        ].join(" ");
    } else {
        path = ["M", sourcePoint.x, sourcePoint.y, "L", targetPoint.x, targetPoint.y].join(" ");
    }

    if (edge.labelOffset) {
        labelPoint = {
            x: labelPoint.x + (edge.labelOffset.x || 0),
            y: labelPoint.y + (edge.labelOffset.y || 0),
        };
    }

    return { path, labelPoint };
}

function FlowNode({ node, locked, onNodePointerDown, onNodeKeyDown }) {
    const Icon = node.icon;

    return (
        <article
            data-flow-node
            data-node-id={node.id}
            tabIndex={0}
            aria-label={node.title + ". Arraste para reposicionar ou use as setas do teclado."}
            onPointerDown={(event) => onNodePointerDown(event, node)}
            onKeyDown={(event) => onNodeKeyDown(event, node)}
            className="group absolute flex flex-col rounded-xl border border-[#40372f] bg-[#151515]/[0.97] p-3.5 shadow-[0_16px_34px_rgba(0,0,0,0.38)] outline-none transition-[border-color,box-shadow] duration-200 hover:border-[#A87852]/80 focus-visible:border-[#C49A78] focus-visible:ring-1 focus-visible:ring-[#C49A78]/60"
            style={{
                left: node.x,
                top: node.y,
                width: NODE_WIDTH,
                height: NODE_HEIGHT,
                cursor: locked ? "default" : "grab",
                touchAction: "none",
            }}
        >
            <div className="flex items-start justify-between gap-2">
                <span className="min-w-0 text-[8px] font-semibold uppercase tracking-[0.17em] text-[#C49A78]">
                    {node.eyebrow}
                </span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#A87852]/30 bg-[#A87852]/[0.11] text-[#D8C2AA]">
                    {Icon ? <Icon aria-hidden="true" className="size-4" /> : null}
                </span>
            </div>

            <h3 className="mt-2.5 font-space text-[14px] font-semibold leading-tight text-[#F2F0EC]">
                {node.title}
            </h3>
            <p className="mt-1 font-mono text-[8px] leading-4 text-[#C49A78]">
                {node.meta}
            </p>
            <p className="mt-2 line-clamp-3 text-[10px] leading-[1.45] text-[#A5A09A]">
                {node.description}
            </p>

            {node.tags?.length ? (
                <div className="mt-auto flex flex-wrap gap-1 pt-2">
                    {node.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded border border-[#383330] bg-[#202020] px-1.5 py-0.5 font-mono text-[7px] leading-3 text-[#AAA39B]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            ) : null}

        </article>
    );
}

export default function PanelFlow({
    initialNodes = [],
    initialEdges = [],
    regions = [],
    label = "Diagrama interativo da arquitetura",
}) {
    const stageRef = useRef(null);
    const gestureRef = useRef(null);
    const pointersRef = useRef(new Map());
    const autoFit = useRef(true);
    const viewportRef = useRef({ x: 0, y: 0, zoom: 1 });
    const patternId = "panel-flow-dots-" + useId().replace(/:/g, "");

    const originalNodesRef = useRef(null);
    if (originalNodesRef.current === null) {
        originalNodesRef.current = initialNodes.map((node, index) => ({
            ...node,
            x: Number.isFinite(node.x) ? node.x : 48 + index * NODE_STEP,
            y: Number.isFinite(node.y) ? node.y : NODE_TOP,
        }));
    }

    const [nodes, setNodes] = useState(() => originalNodesRef.current);
    const [edges] = useState(initialEdges);
    const [viewport, setViewport] = useState({ x: 0, y: 0, zoom: 1 });
    const [stageSize, setStageSize] = useState({ width: 0, height: STAGE_HEIGHT });
    const [locked, setLocked] = useState(false);
    const [isPanning, setIsPanning] = useState(false);

    useEffect(() => {
        viewportRef.current = viewport;
    }, [viewport]);

    const bounds = useMemo(
        () => getDiagramBounds(nodes, regions),
        [nodes, regions],
    );

    const worldWidth = Math.max(800, bounds.right + 56);
    const worldHeight = Math.max(480, bounds.bottom + 96);

    const fitView = useCallback(() => {
        const nextViewport = getFitViewport(bounds, stageSize.width, stageSize.height);
        if (!nextViewport || !nodes.length) return;

        setViewport(nextViewport);
        viewportRef.current = nextViewport;
        autoFit.current = true;
        gestureRef.current = null;
    }, [bounds, nodes.length, stageSize.height, stageSize.width]);

    const resetDiagram = useCallback(() => {
        const originalNodes = originalNodesRef.current;
        const originalBounds = getDiagramBounds(originalNodes, regions);

        setNodes(originalNodes);
        autoFit.current = true;
        gestureRef.current = null;
        pointersRef.current.clear();
        setIsPanning(false);

        const nextViewport = getFitViewport(
            originalBounds,
            stageSize.width,
            stageSize.height,
        );

        if (nextViewport) {
            setViewport(nextViewport);
            viewportRef.current = nextViewport;
        }
    }, [regions, stageSize.height, stageSize.width]);

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return undefined;

        let active = true;
        const updateSize = () => {
            if (!active) return;
            const rect = stage.getBoundingClientRect();
            setStageSize({
                width: rect.width,
                height: rect.height || STAGE_HEIGHT,
            });
        };

        if (typeof ResizeObserver !== "undefined") {
            const observer = new ResizeObserver(updateSize);
            observer.observe(stage);
            return () => {
                active = false;
                observer.disconnect();
            };
        }

        const frame = typeof window.requestAnimationFrame === "function"
            ? window.requestAnimationFrame(updateSize)
            : null;
        if (frame === null) Promise.resolve().then(updateSize);
        window.addEventListener("resize", updateSize);
        return () => {
            active = false;
            if (frame !== null && typeof window.cancelAnimationFrame === "function") {
                window.cancelAnimationFrame(frame);
            }
            window.removeEventListener("resize", updateSize);
        };
    }, []);

    useEffect(() => {
        if (stageSize.width <= 0 || !autoFit.current) return undefined;
        let active = true;
        const frame = window.requestAnimationFrame(() => {
            if (active && autoFit.current) fitView();
        });
        return () => {
            active = false;
            window.cancelAnimationFrame(frame);
        };
    }, [fitView, stageSize.height, stageSize.width]);

    const nodeMap = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes]);

    const zoomAbout = useCallback((nextZoom, clientX, clientY) => {
        if (locked) return;
        autoFit.current = false;
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        const current = viewportRef.current;
        const pointX = clientX - rect.left;
        const pointY = clientY - rect.top;
        const zoom = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM);
        const worldX = (pointX - current.x) / current.zoom;
        const worldY = (pointY - current.y) / current.zoom;
        setViewport({
            x: pointX - worldX * zoom,
            y: pointY - worldY * zoom,
            zoom,
        });
    }, [locked]);

    const zoomBy = useCallback((factor) => {
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        zoomAbout(
            viewportRef.current.zoom * factor,
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
        );
    }, [zoomAbout]);

    const handlePointerDownCapture = (event) => {
        if (event.target.closest?.("[data-flow-control]")) return;
        try {
            stageRef.current?.setPointerCapture(event.pointerId);
        } catch {
            // Pointer capture may be unavailable in a test environment.
        }

        if (event.pointerType !== "touch") return;
        pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

        if (pointersRef.current.size === 2 && !locked) {
            autoFit.current = false;
            const points = [...pointersRef.current.values()];
            const center = {
                x: (points[0].x + points[1].x) / 2,
                y: (points[0].y + points[1].y) / 2,
            };
            const rect = stageRef.current?.getBoundingClientRect();
            const current = viewportRef.current;
            const localCenter = {
                x: center.x - (rect?.left || 0),
                y: center.y - (rect?.top || 0),
            };

            gestureRef.current = {
                type: "pinch",
                startDistance: distance(points[0], points[1]),
                startZoom: current.zoom,
                worldAnchor: {
                    x: (localCenter.x - current.x) / current.zoom,
                    y: (localCenter.y - current.y) / current.zoom,
                },
            };
        }
    };

    const handlePointerDown = (event) => {
        if (locked || event.button > 0 || pointersRef.current.size > 1) return;
        autoFit.current = false;
        if (event.target.closest?.("[data-flow-node]")) return;
        if (event.target.closest?.("[data-flow-control]")) return;

        gestureRef.current = {
            type: "pan",
            lastX: event.clientX,
            lastY: event.clientY,
        };
        event.preventDefault();
    };

    const handleNodePointerDown = (event, node) => {
        if (locked || event.button > 0 || pointersRef.current.size > 1) return;
        autoFit.current = false;
        event.stopPropagation();
        gestureRef.current = {
            type: "node",
            id: node.id,
            startX: node.x,
            startY: node.y,
            pointerX: event.clientX,
            pointerY: event.clientY,
        };
        event.currentTarget.focus({ preventScroll: true });
        event.preventDefault();
    };


    const handlePointerMove = (event) => {
        if (pointersRef.current.has(event.pointerId)) {
            pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
        }

        const gesture = gestureRef.current;
        if (!gesture || locked) return;

        if (gesture.type === "pinch") {
            const points = [...pointersRef.current.values()];
            if (points.length < 2) return;
            const rect = stageRef.current?.getBoundingClientRect();
            const center = {
                x: (points[0].x + points[1].x) / 2 - (rect?.left || 0),
                y: (points[0].y + points[1].y) / 2 - (rect?.top || 0),
            };
            const nextZoom = clamp(
                gesture.startZoom * (distance(points[0], points[1]) / Math.max(1, gesture.startDistance)),
                MIN_ZOOM,
                MAX_ZOOM,
            );
            setViewport({
                x: center.x - gesture.worldAnchor.x * nextZoom,
                y: center.y - gesture.worldAnchor.y * nextZoom,
                zoom: nextZoom,
            });
            event.preventDefault();
            return;
        }

        if (gesture.type === "pan") {
            const dx = event.clientX - gesture.lastX;
            const dy = event.clientY - gesture.lastY;
            gesture.lastX = event.clientX;
            gesture.lastY = event.clientY;
            setViewport((current) => ({
                ...current,
                x: current.x + dx,
                y: current.y + dy,
            }));
            event.preventDefault();
            return;
        }

        if (gesture.type === "node") {
            const dx = (event.clientX - gesture.pointerX) / viewportRef.current.zoom;
            const dy = (event.clientY - gesture.pointerY) / viewportRef.current.zoom;
            setNodes((current) =>
                current.map((node) =>
                    node.id === gesture.id
                        ? { ...node, x: gesture.startX + dx, y: gesture.startY + dy }
                        : node,
                ),
            );
            return;
        }

    };

    const handlePointerUp = (event) => {
        const gesture = gestureRef.current;

        if (gesture?.type === "pinch") {
            pointersRef.current.delete(event.pointerId);
            gestureRef.current = null;
        } else {
            pointersRef.current.delete(event.pointerId);
            gestureRef.current = null;
        }

        setIsPanning(false);
    };

    const handleWheel = (event) => {
        if (!event.ctrlKey && !event.metaKey) return;
        if (locked) return;
        event.preventDefault();
        const factor = event.deltaY < 0 ? 1.08 : 1 / 1.08;
        zoomAbout(
            viewportRef.current.zoom * factor,
            event.clientX,
            event.clientY,
        );
    };

    const handleNodeKeyDown = (event, node) => {
        const movements = {
            ArrowUp: [0, -12],
            ArrowDown: [0, 12],
            ArrowLeft: [-12, 0],
            ArrowRight: [12, 0],
        };
        const movement = movements[event.key];
        if (!movement || locked) return;
        event.preventDefault();
        autoFit.current = false;
        const multiplier = event.shiftKey ? 4 : 1;
        setNodes((current) =>
            current.map((item) =>
                item.id === node.id
                    ? {
                        ...item,
                        x: item.x + movement[0] * multiplier,
                        y: item.y + movement[1] * multiplier,
                    }
                    : item,
            ),
        );
    };

    const handleCanvasKeyDown = (event) => {
        if (event.target !== event.currentTarget || locked) return;
        const movements = {
            ArrowUp: [0, 24],
            ArrowDown: [0, -24],
            ArrowLeft: [24, 0],
            ArrowRight: [-24, 0],
        };
        const movement = movements[event.key];
        if (!movement) return;
        event.preventDefault();
        autoFit.current = false;
        setViewport((current) => ({
            ...current,
            x: current.x + movement[0],
            y: current.y + movement[1],
        }));
    };

    const handleNodeDragKey = handleNodeKeyDown;

    const edgeGeometries = useMemo(
        () =>
            edges.map((edge) => ({
                edge,
                geometry: getEdgeGeometry(edge, nodeMap),
            })),
        [edges, nodeMap],
    );

    const minimap = useMemo(() => {
        const width = 148;
        const height = 62;
        const padding = 12;
        const graphWidth = Math.max(1, bounds.right - bounds.left);
        const graphHeight = Math.max(1, bounds.bottom - bounds.top);
        const scale = Math.min(
            (width - padding * 2) / graphWidth,
            (height - padding * 2) / graphHeight,
        );
        const mapX = (value) => padding + (value - bounds.left) * scale;
        const mapY = (value) => padding + (value - bounds.top) * scale;
        const currentView = {
            x: -viewport.x / viewport.zoom,
            y: -viewport.y / viewport.zoom,
            width: stageSize.width / viewport.zoom,
            height: stageSize.height / viewport.zoom,
        };
        return {
            width,
            height,
            scale,
            mapX,
            mapY,
            view: {
                x: mapX(currentView.x),
                y: mapY(currentView.y),
                width: currentView.width * scale,
                height: currentView.height * scale,
            },
        };
    }, [bounds, stageSize.height, stageSize.width, viewport]);

    return (
        <div
            ref={stageRef}
            role="region"
            aria-label={label}
            tabIndex={0}
            onPointerDownCapture={handlePointerDownCapture}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheel}
            onKeyDown={handleCanvasKeyDown}
            className="relative mt-9 w-full overflow-hidden rounded-2xl border border-[#34302c] bg-[#0b0b0b] shadow-[0_22px_70px_rgba(0,0,0,0.28)] outline-none focus-visible:border-[#A87852]/70"
            style={{
                height: STAGE_HEIGHT,
                cursor: locked ? "default" : isPanning ? "grabbing" : "grab",
                touchAction: "none",
            }}
        >
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
                <defs>
                    <pattern
                        id={patternId}
                        width="22"
                        height="22"
                        patternUnits="userSpaceOnUse"
                        patternTransform={
                            "translate(" + viewport.x.toFixed(2) + " " + viewport.y.toFixed(2) + ") scale(" + viewport.zoom.toFixed(4) + ")"
                        }
                    >
                        <circle cx="11" cy="11" r="1.05" fill="#D8C2AA" opacity="0.35" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill={"url(#" + patternId + ")"} />
            </svg>

            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(168,120,82,0.13),transparent_54%)]" />

            <div
                className="absolute left-0 top-0"
                style={{
                    width: worldWidth,
                    height: worldHeight,
                    transform: "translate(" + viewport.x + "px, " + viewport.y + "px) scale(" + viewport.zoom + ")",
                    transformOrigin: "0 0",
                }}
            >
                {regions.map((region) => {
                    const tones = {
                        primary: {
                            border: "rgba(168,120,82,0.42)",
                            background: "rgba(168,120,82,0.045)",
                            label: "#C49A78",
                            detail: "#8F7A69",
                            dot: "#C49A78",
                        },
                        secondary: {
                            border: "rgba(216,194,170,0.2)",
                            background: "rgba(255,255,255,0.018)",
                            label: "#C5B7A8",
                            detail: "#817B74",
                            dot: "#A99A89",
                        },
                        independent: {
                            border: "rgba(132,157,139,0.36)",
                            background: "rgba(132,157,139,0.035)",
                            label: "#AFC1B1",
                            detail: "#7F9183",
                            dot: "#AFC1B1",
                        },
                    };
                    const tone = tones[region.tone] || tones.secondary;

                    return (
                        <div
                            key={region.id}
                            aria-hidden="true"
                            className="pointer-events-none absolute rounded-2xl border"
                            style={{
                                left: region.x,
                                top: region.y,
                                width: region.width,
                                height: region.height,
                                borderColor: tone.border,
                                background: tone.background,
                            }}
                        >
                            <div className="absolute left-4 right-4 top-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                                <span
                                    className="inline-flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.17em]"
                                    style={{ color: tone.label }}
                                >
                                    <span
                                        className="size-1.5 rounded-full"
                                        style={{ background: tone.dot }}
                                    />
                                    {region.label}
                                </span>
                                {region.detail ? (
                                    <span
                                        className="text-[8px] tracking-[0.04em]"
                                        style={{ color: tone.detail }}
                                    >
                                        {region.detail}
                                    </span>
                                ) : null}
                            </div>
                        </div>
                    );
                })}

                <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 overflow-visible"
                    width={worldWidth}
                    height={worldHeight}
                >
                    <defs>
                        <marker
                            id={patternId + "-arrow"}
                            markerWidth="8"
                            markerHeight="8"
                            refX="6"
                            refY="4"
                            orient="auto"
                        >
                            <path d="M0 0L8 4L0 8Z" fill="#C49A78" />
                        </marker>
                    </defs>

                    {edgeGeometries.map(({ edge, geometry }) =>
                        geometry ? (
                            <g key={edge.id}>
                                <path
                                    d={geometry.path}
                                    fill="none"
                                    stroke="#0b0b0b"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                />
                                <path
                                    d={geometry.path}
                                    fill="none"
                                    stroke={edge.color || "#C49A78"}
                                    strokeWidth={edge.dashed ? "1.4" : "1.8"}
                                    strokeDasharray={edge.dashed ? "6 6" : undefined}
                                    strokeOpacity={edge.opacity || 0.86}
                                    strokeLinecap="round"
                                    markerEnd={"url(#" + patternId + "-arrow)"}
                                />
                                {edge.label ? (
                                    <g transform={"translate(" + geometry.labelPoint.x + " " + geometry.labelPoint.y + ")"}>
                                        <rect
                                            x={-Math.max(28, edge.label.length * 3.1 + 10)}
                                            y="-9"
                                            width={Math.max(56, edge.label.length * 6.2 + 20)}
                                            height="18"
                                            rx="9"
                                            fill="#171513"
                                            stroke="#594638"
                                            strokeWidth="0.8"
                                        />
                                        <text
                                            textAnchor="middle"
                                            dominantBaseline="central"
                                            fill="#D8C2AA"
                                            fontSize="8"
                                            letterSpacing="0.3"
                                        >
                                            {edge.label}
                                        </text>
                                    </g>
                                ) : null}
                            </g>
                        ) : null,
                    )}

                </svg>

                {nodes.map((node) => (
                    <FlowNode
                        key={node.id}
                        node={node}
                        locked={locked}
                        onNodePointerDown={handleNodePointerDown}
                        onNodeKeyDown={handleNodeDragKey}
                    />
                ))}
            </div>

            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 text-[8px] uppercase tracking-[0.18em] text-[#9E9387]">
                <span className="size-1.5 rounded-full bg-[#C49A78]" />
                Canvas interativo
            </div>

            <div
                data-flow-control
                className="absolute bottom-4 right-4 z-30 flex items-center gap-1 rounded-xl border border-[#433a32] bg-[#151515]/95 p-1.5 shadow-lg backdrop-blur"
                role="group"
                aria-label="Controles do diagrama"
            >
                <button
                    type="button"
                    data-flow-control
                    aria-label="Aumentar zoom"
                    title="Aumentar zoom"
                    disabled={locked}
                    onClick={() => zoomBy(1.25)}
                    className="flex size-8 items-center justify-center rounded-lg text-[#D8C2AA] transition-colors hover:bg-[#A87852]/20 disabled:opacity-35"
                >
                    <Plus className="size-4" />
                </button>
                <button
                    type="button"
                    data-flow-control
                    aria-label="Diminuir zoom"
                    title="Diminuir zoom"
                    disabled={locked}
                    onClick={() => zoomBy(1 / 1.25)}
                    className="flex size-8 items-center justify-center rounded-lg text-[#D8C2AA] transition-colors hover:bg-[#A87852]/20 disabled:opacity-35"
                >
                    <Minus className="size-4" />
                </button>
                <span className="min-w-10 px-1 text-center font-mono text-[9px] tabular-nums text-[#A5A09A]">
                    {Math.round(viewport.zoom * 100)}%
                </span>
                <span className="mx-0.5 h-5 w-px bg-[#40372f]" />
                <button
                    type="button"
                    data-flow-control
                    aria-label="Enquadrar diagrama"
                    title="Enquadrar tudo"
                    onClick={fitView}
                    className="flex size-8 items-center justify-center rounded-lg text-[#D8C2AA] transition-colors hover:bg-[#A87852]/20"
                >
                    <Maximize2 className="size-4" />
                </button>
                <button
                    type="button"
                    data-flow-control
                    aria-label="Redefinir diagrama"
                    title="Redefinir diagrama"
                    onClick={resetDiagram}
                    className="flex size-8 items-center justify-center rounded-lg text-[#D8C2AA] transition-colors hover:bg-[#A87852]/20"
                >
                    <RotateCcw className="size-4" />
                </button>
                <button
                    type="button"
                    data-flow-control
                    aria-label={locked ? "Desbloquear diagrama" : "Bloquear diagrama"}
                    aria-pressed={locked}
                    title={locked ? "Desbloquear" : "Bloquear"}
                    onClick={() => {
                        setLocked((current) => !current);
                        gestureRef.current = null;
                        setIsPanning(false);
                    }}
                    className="flex size-8 items-center justify-center rounded-lg text-[#D8C2AA] transition-colors hover:bg-[#A87852]/20"
                >
                    {locked ? <Lock className="size-4" /> : <Unlock className="size-4" />}
                </button>
            </div>

            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 z-20 scale-75 origin-top-right rounded-lg border border-[#40372f] bg-[#151515]/85 p-1.5 sm:bottom-4 sm:left-4 sm:right-auto sm:top-auto sm:scale-100"
            >
                <svg
                    width={minimap.width}
                    height={minimap.height}
                    viewBox={"0 0 " + minimap.width + " " + minimap.height}
                >
                    {nodes.map((node) => (
                        <rect
                            key={node.id}
                            x={minimap.mapX(node.x)}
                            y={minimap.mapY(node.y)}
                            width={NODE_WIDTH * minimap.scale}
                            height={NODE_HEIGHT * minimap.scale}
                            rx="2"
                            fill="#A87852"
                            fillOpacity="0.55"
                        />
                    ))}
                    <rect
                        x={minimap.view.x}
                        y={minimap.view.y}
                        width={minimap.view.width}
                        height={minimap.view.height}
                        rx="2"
                        fill="#D8C2AA"
                        fillOpacity="0.08"
                        stroke="#D8C2AA"
                        strokeWidth="1.2"
                    />
                </svg>
            </div>

            <div className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-[8px] tracking-[0.08em] text-[#80786F] sm:block">
                Arraste os cards · arraste o fundo · Ctrl + scroll / pinça para zoom
            </div>
        </div>
    );
}
