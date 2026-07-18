"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import useReducedMotion from "../../hooks/useReducedMotion";
import EcosystemFallback from "./EcosystemFallback";
import {
  adaptSceneQuality,
  constrainSceneQuality,
  createAdaptiveQualityState,
  isSceneQuality,
  selectInitialSceneQuality,
  type AdaptiveQualityState,
  type SceneCapabilitySnapshot,
  type SceneQuality,
} from "./sceneQuality";

const loadEcosystemScene = () => import("./EcosystemScene");

const EcosystemScene = dynamic(loadEcosystemScene, {
  ssr: false,
  loading: () => null,
});

type EcosystemCanvasProps = {
  className?: string;
};

type NavigatorWithDeviceMemory = Navigator & {
  deviceMemory?: number;
};

const MOBILE_RENDERING_QUERY = "(max-width: 767px)";
const COARSE_POINTER_QUERY = "(pointer: coarse)";
const QUALITY_EVENT = "ecosystem:quality";

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    if (!window.WebGLRenderingContext) return false;

    const context =
      canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!context) return false;

    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function capabilitySnapshot(reducedMotion: boolean): SceneCapabilitySnapshot {
  const navigatorWithMemory = navigator as NavigatorWithDeviceMemory;
  const deviceMemory = navigatorWithMemory.deviceMemory;

  return {
    coarsePointer: window.matchMedia(COARSE_POINTER_QUERY).matches,
    deviceMemory:
      typeof deviceMemory === "number" && Number.isFinite(deviceMemory)
        ? deviceMemory
        : undefined,
    devicePixelRatio: Math.max(1, window.devicePixelRatio || 1),
    height: Math.max(1, window.innerHeight),
    reducedMotion,
    touchPoints: Math.max(0, navigator.maxTouchPoints || 0),
    width: Math.max(1, window.innerWidth),
  };
}

function useMobileRendering(): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mediaQuery = window.matchMedia(MOBILE_RENDERING_QUERY);
      mediaQuery.addEventListener("change", onStoreChange);
      return () => mediaQuery.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(MOBILE_RENDERING_QUERY).matches,
    () => true,
  );
}

function usePageVisibility(): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      document.addEventListener("visibilitychange", onStoreChange);
      return () =>
        document.removeEventListener("visibilitychange", onStoreChange);
    },
    () => document.visibilityState === "visible",
    () => true,
  );
}

export default function EcosystemCanvas({
  className = "",
}: EcosystemCanvasProps) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useMobileRendering();
  const pageVisible = usePageVisibility();
  const capabilityReady = useRef(false);
  const capabilityCeiling = useRef<SceneQuality>("low");
  const manualQuality = useRef(false);
  const adaptiveQuality = useRef<AdaptiveQualityState>(
    createAdaptiveQualityState("low"),
  );
  const [quality, setQuality] = useState<SceneQuality>("low");
  const [qualitySelected, setQualitySelected] = useState(false);
  const [narrativeVisible, setNarrativeVisible] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);
  const [webGLAvailable, setWebGLAvailable] = useState(false);
  const [webGLChecked, setWebGLChecked] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void loadEcosystemScene();
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setWebGLAvailable(
        prefersReducedMotion ? false : supportsWebGL(),
      );
      setWebGLChecked(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [prefersReducedMotion]);

  useEffect(() => {
    let frame = 0;

    const selectQuality = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const selected = selectInitialSceneQuality(
          capabilitySnapshot(prefersReducedMotion),
        );
        if (prefersReducedMotion) setSceneReady(false);
        capabilityCeiling.current = selected;

        if (!capabilityReady.current) {
          capabilityReady.current = true;
          adaptiveQuality.current = createAdaptiveQualityState(
            selected,
            performance.now(),
          );
          setQuality(selected);
          setQualitySelected(true);
          return;
        }

        if (manualQuality.current) return;

        setQuality((current) => {
          const constrained = constrainSceneQuality(current, selected);
          if (constrained !== current) {
            adaptiveQuality.current = createAdaptiveQualityState(
              constrained,
              performance.now(),
            );
          }
          return constrained;
        });
      });
    };

    const coarsePointer = window.matchMedia(COARSE_POINTER_QUERY);
    selectQuality();
    coarsePointer.addEventListener("change", selectQuality);
    window.addEventListener("orientationchange", selectQuality);
    window.addEventListener("resize", selectQuality, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      coarsePointer.removeEventListener("change", selectQuality);
      window.removeEventListener("orientationchange", selectQuality);
      window.removeEventListener("resize", selectQuality);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const handleQualityOverride = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail;
      const requested =
        typeof detail === "object" && detail !== null && "quality" in detail
          ? (detail as { quality?: unknown }).quality
          : detail;
      if (!isSceneQuality(requested)) return;

      manualQuality.current = true;
      adaptiveQuality.current = createAdaptiveQualityState(
        requested,
        performance.now(),
      );
      setQuality(requested);
      setQualitySelected(true);
    };

    window.addEventListener(QUALITY_EVENT, handleQualityOverride);
    return () =>
      window.removeEventListener(QUALITY_EVENT, handleQualityOverride);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-ecosystem], [data-ecosystem-state]",
      ),
    );

    if (sections.length === 0) {
      const frame = window.requestAnimationFrame(() =>
        setNarrativeVisible(false),
      );
      return () => window.cancelAnimationFrame(frame);
    }

    const visibleSections = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSections.add(entry.target);
          else visibleSections.delete(entry.target);
        });
        setNarrativeVisible(visibleSections.size > 0);
      },
      { rootMargin: "20% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const shouldMountScene =
    qualitySelected &&
    webGLChecked &&
    webGLAvailable &&
    !prefersReducedMotion &&
    !sceneFailed;
  const renderActive =
    shouldMountScene && narrativeVisible && pageVisible;

  useEffect(() => {
    if (!shouldMountScene || !root.current) return;

    const sceneRoot = root.current;
    let attachedCanvas: HTMLCanvasElement | null = null;

    const handleContextLoss = () => {
      setSceneFailed(true);
      setSceneReady(false);
    };
    const attachListener = () => {
      const nextCanvas = sceneRoot.querySelector("canvas");
      if (nextCanvas === attachedCanvas) return;
      attachedCanvas?.removeEventListener(
        "webglcontextlost",
        handleContextLoss,
      );
      attachedCanvas = nextCanvas;
      attachedCanvas?.addEventListener("webglcontextlost", handleContextLoss);
    };

    attachListener();
    const observer = new MutationObserver(attachListener);
    observer.observe(sceneRoot, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      attachedCanvas?.removeEventListener(
        "webglcontextlost",
        handleContextLoss,
      );
    };
  }, [shouldMountScene]);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handlePerformanceFactor = useCallback((factor: number) => {
    if (
      manualQuality.current ||
      !Number.isFinite(factor)
    ) {
      return;
    }

    const next = adaptSceneQuality(
      adaptiveQuality.current,
      factor,
      performance.now(),
      capabilityCeiling.current,
    );
    adaptiveQuality.current = next;
    setQuality((current) =>
      current === next.quality ? current : next.quality,
    );
  }, []);

  const renderer =
    !webGLChecked || !qualitySelected
      ? "booting"
      : !shouldMountScene
        ? "fallback"
        : sceneReady
          ? "webgl"
          : "loading";
  const classes = ["ecosystem-canvas", className].filter(Boolean).join(" ");

  useEffect(() => {
    document.documentElement.dataset.ecosystemRenderer = renderer;
    return () => {
      if (
        document.documentElement.dataset.ecosystemRenderer === renderer
      ) {
        delete document.documentElement.dataset.ecosystemRenderer;
      }
    };
  }, [renderer]);

  return (
    <div
      ref={root}
      className={classes}
      aria-hidden="true"
      data-ecosystem-renderer={renderer}
      data-page-visible={String(pageVisible)}
      data-render-active={String(renderActive)}
      data-scene-quality={quality}
      data-scene-ready={String(shouldMountScene && sceneReady)}
    >
      <EcosystemFallback
        className={
          shouldMountScene && !sceneReady
            ? "ecosystem-fallback--loading"
            : ""
        }
      />
      {shouldMountScene ? (
        <EcosystemScene
          active={renderActive}
          isMobile={isMobile}
          onPerformanceFactor={handlePerformanceFactor}
          onReady={handleSceneReady}
          quality={quality}
        />
      ) : null}
    </div>
  );
}
