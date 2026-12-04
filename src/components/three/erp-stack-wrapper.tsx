"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ERP_LAYERS, type ErpLayerId } from "./erp-architecture-data";
import { useCanRender3D, useCanvasActive } from "./use-webgl-scene";

const ErpStackCanvas = dynamic(() => import("./erp-stack-canvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted">
      Loading 3D architecture…
    </div>
  ),
});

function ErpStackFallback({
  activeId,
  onSelect,
}: {
  activeId: ErpLayerId;
  onSelect: (id: ErpLayerId) => void;
}) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-2 p-4">
      {ERP_LAYERS.map((layer) => {
        const selected = layer.id === activeId;
        return (
          <button
            key={layer.id}
            type="button"
            onClick={() => onSelect(layer.id)}
            className={cn(
              "focus-ring flex w-full max-w-sm cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition",
              selected
                ? "scale-[1.02] border-emerald bg-card text-ink shadow-xs"
                : "border-line bg-card/70 text-muted hover:border-emerald/50 hover:text-ink"
            )}
          >
            <span className="flex items-center gap-2 font-mono text-xs">
              <span className="text-emerald">{layer.order}</span>
              <span className="font-sans text-sm font-semibold text-ink">
                {layer.title}
              </span>
            </span>
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                selected ? "bg-emerald" : "bg-line"
              )}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}

export function ErpStackWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0.35);
  const [selectedId, setSelectedId] = useState<ErpLayerId>("clients");
  const [hoveredId, setHoveredId] = useState<ErpLayerId | null>(null);
  const { ready, supported } = useCanRender3D();
  const isActive = useCanvasActive(containerRef);

  const activeLayer =
    ERP_LAYERS.find((l) => l.id === (hoveredId ?? selectedId)) ?? ERP_LAYERS[0];

  useEffect(() => {
    function updateScroll() {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight || 900;
      // Maps bottom entry (0) through centered (0.5) to upper exit (1)
      const raw = (viewH - rect.top) / (viewH + rect.height);
      scrollProgressRef.current = Math.min(Math.max(raw, 0), 1);
    }

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
        <span>Isometric 4-Tier Architecture</span>
        <span>
          {ready && supported
            ? "Scroll to separate · Hover or tap layer"
            : "Tap any layer to inspect role"}
        </span>
      </div>

      <div
        ref={containerRef}
        className={cn(
          "relative w-full overflow-hidden rounded-xl border border-line bg-subtle/60",
          ready && supported ? "h-80" : ""
        )}
      >
        {ready && supported ? (
          <ErpStackCanvas
            active={isActive}
            selectedId={selectedId}
            hoveredId={hoveredId}
            scrollProgressRef={scrollProgressRef}
            onHover={setHoveredId}
            onSelect={setSelectedId}
          />
        ) : (
          <ErpStackFallback activeId={selectedId} onSelect={setSelectedId} />
        )}
      </div>

      {/* Interactive Layer Selector Bar for 3D scene (fallback already has interactive tier buttons) */}
      {ready && supported && (
        <div
          role="tablist"
          aria-label="Textile ERP architecture layers"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {ERP_LAYERS.map((layer) => {
            const isCurrent = layer.id === (hoveredId ?? selectedId);
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onMouseEnter={() => setHoveredId(layer.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedId(layer.id)}
                className={cn(
                  "focus-ring flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs transition",
                  isCurrent
                    ? "border-emerald bg-emerald-tint font-semibold text-ink"
                    : "border-line bg-subtle text-muted hover:border-emerald/50 hover:text-ink"
                )}
              >
                <span className="font-mono text-emerald">{layer.order}</span>
                <span>{layer.shortTitle}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Layer Role Inspector */}
      <div className="rounded-xl border border-line bg-subtle p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="text-sm font-semibold text-ink">
            <span className="mr-2 font-mono text-xs text-emerald">
              {activeLayer.order}
            </span>
            {activeLayer.title}
          </div>
          <span className="font-mono text-xs text-emerald">
            {activeLayer.stack}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {activeLayer.role}
        </p>
      </div>
    </div>
  );
}
