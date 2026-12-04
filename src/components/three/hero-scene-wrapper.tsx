"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import type { HeroTabMode } from "./hero-core-canvas";
import { useCanRender3D, useCanvasActive } from "./use-webgl-scene";

const HeroCoreCanvas = dynamic(() => import("./hero-core-canvas"), {
  ssr: false,
  loading: () => <HeroSceneFallback activeTab="erp" />,
});

function HeroSceneFallback({ activeTab }: { activeTab: HeroTabMode }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center px-6"
    >
      {activeTab === "erp" && (
        <svg
          viewBox="0 0 240 120"
          className="h-28 w-full max-w-[240px]"
          fill="none"
        >
          <line
            x1="120"
            y1="60"
            x2="52"
            y2="30"
            stroke="currentColor"
            className="text-line"
            strokeWidth="1.5"
          />
          <line
            x1="120"
            y1="60"
            x2="188"
            y2="30"
            stroke="currentColor"
            className="text-line"
            strokeWidth="1.5"
          />
          <line
            x1="120"
            y1="60"
            x2="52"
            y2="90"
            stroke="currentColor"
            className="text-line"
            strokeWidth="1.5"
          />
          <line
            x1="120"
            y1="60"
            x2="188"
            y2="90"
            stroke="currentColor"
            className="text-line"
            strokeWidth="1.5"
          />
          <polygon
            points="120,42 138,60 120,78 102,60"
            className="fill-emerald"
          />
          {[
            [40, 20],
            [176, 20],
            [40, 80],
            [176, 80],
          ].map(([x, y], i) => (
            <rect
              key={i}
              x={x}
              y={y}
              width="24"
              height="20"
              rx="4"
              className="fill-card stroke-emerald"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      )}
      {activeTab === "web" && (
        <svg
          viewBox="0 0 240 120"
          className="h-28 w-full max-w-[240px]"
          fill="none"
        >
          <rect
            x="44"
            y="14"
            width="124"
            height="72"
            rx="8"
            className="fill-card stroke-line"
            strokeWidth="1.5"
          />
          <rect
            x="68"
            y="28"
            width="124"
            height="72"
            rx="8"
            className="fill-card stroke-emerald"
            strokeWidth="1.5"
          />
          <rect
            x="78"
            y="38"
            width="104"
            height="12"
            rx="3"
            className="fill-emerald"
          />
          <rect
            x="78"
            y="58"
            width="48"
            height="32"
            rx="4"
            className="fill-subtle"
          />
          <rect
            x="134"
            y="58"
            width="48"
            height="32"
            rx="4"
            className="fill-subtle"
          />
        </svg>
      )}
      {activeTab === "mobile" && (
        <svg
          viewBox="0 0 240 120"
          className="h-28 w-full max-w-[240px]"
          fill="none"
        >
          <rect
            x="90"
            y="10"
            width="60"
            height="100"
            rx="10"
            className="fill-card stroke-emerald"
            strokeWidth="1.5"
          />
          <rect
            x="98"
            y="20"
            width="44"
            height="20"
            rx="4"
            className="fill-emerald"
          />
          <rect
            x="98"
            y="46"
            width="44"
            height="20"
            rx="4"
            className="fill-subtle"
          />
          <rect
            x="98"
            y="72"
            width="44"
            height="20"
            rx="4"
            className="fill-subtle"
          />
        </svg>
      )}
    </div>
  );
}

const MODE_LABELS: Record<HeroTabMode, string> = {
  erp: "core :: service-cluster",
  web: "core :: layered-panels",
  mobile: "core :: flutter-client",
};

export function HeroSceneWrapper({ activeTab }: { activeTab: HeroTabMode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const { ready, supported } = useCanRender3D();
  const isActive = useCanvasActive(containerRef);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!supported) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    pointerRef.current = { x, y };
  }

  function handlePointerLeave() {
    pointerRef.current = { x: 0, y: 0 };
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      className="relative h-44 w-full overflow-hidden border-b border-line bg-subtle/50 sm:h-48"
    >
      {ready && supported ? (
        <HeroCoreCanvas
          activeTab={activeTab}
          active={isActive}
          pointerRef={pointerRef}
        />
      ) : (
        <HeroSceneFallback activeTab={activeTab} />
      )}

      <span className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[11px] text-muted">
        {MODE_LABELS[activeTab]}
      </span>
    </div>
  );
}
