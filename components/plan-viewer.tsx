// Rendered only from client components (FloorPlans), so no "use client" boundary is needed here.
import { useCallback, useEffect, useRef, useState, type PointerEvent, type WheelEvent } from "react";
import { createPortal } from "react-dom";
import { Minus, Plus, RotateCcw, X } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";

const MIN_ZOOM = 1;
const MAX_ZOOM = 6;
const clamp = (z: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z));

const toolClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-none border border-ink-border text-ink-foreground transition-colors hover:bg-ink-foreground/10";

/** Full-screen floor plan viewer with wheel, button, keyboard, drag and pinch zoom. */
export function PlanViewer({ src, label, onClose }: { src: string; label: string; onClose: () => void }) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragStart = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchDistance = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const zoomBy = useCallback((factor: number) => {
    setZoom((current) => {
      const next = clamp(current * factor);
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const reset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "+" || e.key === "=") zoomBy(1.3);
      if (e.key === "-") zoomBy(1 / 1.3);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, zoomBy]);

  const onWheel = (e: WheelEvent) => zoomBy(e.deltaY < 0 ? 1.15 : 1 / 1.15);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    (e.target as Element).setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) dragStart.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const active = [...pointers.current.values()];
    if (active.length === 2) {
      const [a, b] = active;
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchDistance.current) zoomBy(distance / pinchDistance.current);
      pinchDistance.current = distance;
      return;
    }
    const start = dragStart.current;
    if (start && zoom > 1) setPan({ x: start.px + e.clientX - start.x, y: start.py + e.clientY - start.y });
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchDistance.current = null;
    if (pointers.current.size === 0) dragStart.current = null;
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${label} — zoomable view`}
      className="blueprint-dialog fixed inset-0 z-[60] flex flex-col bg-ink/95 text-ink-foreground backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-3 border-b border-ink-border px-4 py-3">
        <div className="min-w-0">
          <p className="font-mono text-[9px] text-signal">{site.scanner.zoomLabel}</p>
          <p className="truncate text-sm">{label}</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className={buttonVariants({ variant: "ghost", className: toolClass })} onClick={() => zoomBy(1 / 1.3)} aria-label="Zoom out">
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-12 text-center text-xs tabular-nums text-ink-muted">{Math.round(zoom * 100)}%</span>
          <button type="button" className={buttonVariants({ variant: "ghost", className: toolClass })} onClick={() => zoomBy(1.3)} aria-label="Zoom in">
            <Plus className="h-4 w-4" />
          </button>
          <button type="button" className={buttonVariants({ variant: "ghost", className: toolClass })} onClick={reset} aria-label="Reset zoom">
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            ref={closeRef}
            type="button"
            className={buttonVariants({ variant: "ghost", className: toolClass })}
            onClick={onClose}
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        className={cn(
          "relative flex-1 touch-none select-none overflow-hidden",
          zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in",
        )}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={() => (zoom > 1 ? reset() : zoomBy(2.5))}
      >
        <span aria-hidden className="pointer-events-none absolute inset-0 z-10 scanner-overlay is-dialog">
          <span className="crosshair-x" />
          <span className="crosshair-y" />
        </span>
        {/* Full-resolution original so drawings stay legible at up to 600% zoom. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={label}
          draggable={false}
          className="absolute inset-0 m-auto h-full w-full object-contain p-2 transition-transform duration-100 ease-out"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
        />
      </div>
      <p className="px-4 py-2 text-center text-[11px] text-ink-muted">I/O Tower / Commercial floor plan</p>
    </div>,
    document.body,
  );
}
