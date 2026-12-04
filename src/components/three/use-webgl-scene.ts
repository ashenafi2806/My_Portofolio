"use client";

import { useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

const emptySubscribe = () => () => {};

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

/**
 * Determines whether heavy WebGL should mount:
 * - False during SSR to prevent hydration mismatch & keep SSR instant
 * - False on compact mobile viewports (<640px, including 375px), Save-Data,
 *   very low concurrency, prefers-reduced-motion, or missing WebGL context.
 */
export function useCanRender3D(): { ready: boolean; supported: boolean } {
  const prefersReducedMotion = useReducedMotion();
  const [state, setState] = useState<{ ready: boolean; supported: boolean }>({
    ready: false,
    supported: false,
  });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");

    function evaluate() {
      const isCompactMobile = mq.matches;
      const conn = (
        navigator as Navigator & { connection?: { saveData?: boolean } }
      ).connection;
      const saveData = Boolean(conn?.saveData);
      const lowPowerCpu =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency > 0 &&
        navigator.hardwareConcurrency <= 2;

      const allowed =
        !prefersReducedMotion &&
        !isCompactMobile &&
        !saveData &&
        !lowPowerCpu &&
        detectWebGLSupport();

      setState({ ready: true, supported: allowed });
    }

    evaluate();
    mq.addEventListener("change", evaluate);
    return () => mq.removeEventListener("change", evaluate);
  }, [prefersReducedMotion]);

  return state;
}

/**
 * Pauses R3F frameloop whenever the container is off-screen or the browser tab is hidden.
 */
export function useCanvasActive(ref: RefObject<HTMLElement | null>): boolean {
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.01, rootMargin: "120px" }
    );
    observer.observe(node);

    function handleVisibility() {
      setTabVisible(document.visibilityState === "visible");
    }

    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [ref]);

  return inView && tabVisible;
}

export interface ScenePalette {
  isDark: boolean;
  accent: string;
  accentSoft: string;
  card: string;
  surface: string;
  border: string;
  muted: string;
  ink: string;
}

export function useScenePalette(): ScenePalette {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isDark = mounted ? resolvedTheme !== "light" : true;

  return isDark
    ? {
        isDark: true,
        accent: "#10b981",
        accentSoft: "#34d399",
        card: "#111114",
        surface: "#18181b",
        border: "#3f3f46",
        muted: "#a1a1aa",
        ink: "#fafafa",
      }
    : {
        isDark: false,
        accent: "#047857",
        accentSoft: "#059669",
        card: "#d4d4d8",
        surface: "#a1a1aa",
        border: "#52525b",
        muted: "#52525b",
        ink: "#09090b",
      };
}
