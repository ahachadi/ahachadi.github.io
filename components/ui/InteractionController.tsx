"use client";

import { Move3d } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import useReducedMotion from "../../hooks/useReducedMotion";

type BrowserViewTransition = {
  finished: Promise<void>;
};

type DocumentWithViewTransitions = Document & {
  startViewTransition?: (
    update: () => Promise<void> | void,
  ) => BrowserViewTransition;
};

type CursorDescriptor = {
  label: string;
  mode: string;
  native: boolean;
};

type EcosystemPointerDetail = {
  active: boolean;
  influence: number;
  strength: number;
  velocity: number;
  x: number;
  y: number;
};

const FINE_POINTER_QUERY =
  "(hover: hover) and (pointer: fine) and (min-width: 768px)";
const DEBUG_EVENT = "ecosystem:debug";
const POINTER_EVENT = "ecosystem:pointer";
const CURSOR_TARGET_SELECTOR = [
  "[data-cursor-label]",
  "[data-cursor]",
  "[data-project-visual]",
  "[data-magnetic]",
].join(", ");
const NATIVE_CURSOR_SELECTOR = [
  "form",
  "input",
  "textarea",
  "select",
  "option",
  "[contenteditable]:not([contenteditable='false'])",
  "[role='textbox']",
  "[data-cursor-native]",
].join(", ");
const KEYBOARD_INPUT_SELECTOR = [
  "input",
  "textarea",
  "select",
  "[contenteditable]:not([contenteditable='false'])",
  "[role='textbox']",
].join(", ");

const cursorRules = `
  html[data-custom-cursor="true"],
  html[data-custom-cursor="true"] body,
  html[data-custom-cursor="true"] a,
  html[data-custom-cursor="true"] button,
  html[data-custom-cursor="true"] [data-cursor],
  html[data-custom-cursor="true"] [data-cursor-label],
  html[data-custom-cursor="true"] [data-project-visual],
  html[data-custom-cursor="true"] [data-magnetic] {
    cursor: none !important;
  }

  html[data-custom-cursor="true"] form,
  html[data-custom-cursor="true"] form *,
  html[data-custom-cursor="true"] input,
  html[data-custom-cursor="true"] textarea,
  html[data-custom-cursor="true"] select,
  html[data-custom-cursor="true"] option,
  html[data-custom-cursor="true"] [contenteditable]:not([contenteditable="false"]),
  html[data-custom-cursor="true"] [role="textbox"],
  html[data-custom-cursor="true"] [data-cursor-native] {
    cursor: auto !important;
  }

  html[data-custom-cursor="true"] input:not([type]),
  html[data-custom-cursor="true"] input[type="email"],
  html[data-custom-cursor="true"] input[type="number"],
  html[data-custom-cursor="true"] input[type="password"],
  html[data-custom-cursor="true"] input[type="search"],
  html[data-custom-cursor="true"] input[type="tel"],
  html[data-custom-cursor="true"] input[type="text"],
  html[data-custom-cursor="true"] input[type="url"],
  html[data-custom-cursor="true"] textarea,
  html[data-custom-cursor="true"] [contenteditable]:not([contenteditable="false"]),
  html[data-custom-cursor="true"] [role="textbox"] {
    cursor: text !important;
  }
`;

const cursorLayerStyle: CSSProperties = {
  position: "fixed",
  zIndex: 999,
  inset: 0,
  overflow: "hidden",
  opacity: 0,
  pointerEvents: "none",
  transition: "opacity 120ms ease",
};

const cursorRingStyle: CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  display: "grid",
  width: "2.25rem",
  height: "2.25rem",
  border: "1px solid rgba(121, 230, 242, 0.78)",
  borderRadius: "50%",
  boxShadow: "0 0 1.4rem rgba(121, 230, 242, 0.12)",
  placeItems: "center",
  transform: "translate3d(-4rem, -4rem, 0)",
  transformOrigin: "center",
  willChange: "transform",
};

const cursorDotStyle: CSSProperties = {
  width: "0.24rem",
  height: "0.24rem",
  borderRadius: "50%",
  background: "#f4efe3",
};

const cursorLabelStyle: CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  maxWidth: "12rem",
  padding: "0.3rem 0.45rem",
  background: "rgba(7, 9, 11, 0.88)",
  color: "#f4efe3",
  fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace",
  fontSize: "0.58rem",
  letterSpacing: "0.08em",
  lineHeight: 1.25,
  opacity: 0,
  textTransform: "uppercase",
  transform: "translate3d(-4rem, -4rem, 0)",
  transition: "opacity 120ms ease",
  whiteSpace: "nowrap",
  willChange: "transform",
};

const inspectionButtonStyle: CSSProperties = {
  position: "fixed",
  zIndex: 210,
  right: "1rem",
  bottom: "1rem",
  display: "grid",
  width: "2rem",
  height: "2rem",
  padding: 0,
  border: "1px solid rgba(241, 237, 227, 0.34)",
  borderRadius: "50%",
  background: "rgba(7, 9, 11, 0.82)",
  color: "#f1ede3",
  fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace",
  fontSize: "0.72rem",
  lineHeight: 1,
  opacity: 0.72,
  placeItems: "center",
};

const routeVeilStyle: CSSProperties = {
  position: "fixed",
  zIndex: 900,
  inset: 0,
  pointerEvents: "none",
};

function useFinePointer(): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      const query = window.matchMedia(FINE_POINTER_QUERY);
      query.addEventListener("change", onStoreChange);
      return () => query.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(FINE_POINTER_QUERY).matches,
    () => false,
  );
}

function elementFromEvent(event: Event): Element | null {
  return event.target instanceof Element ? event.target : null;
}

function cursorDescriptor(target: Element): CursorDescriptor {
  if (
    target.closest(NATIVE_CURSOR_SELECTOR) ||
    target.closest("[data-cursor='native']")
  ) {
    return { label: "", mode: "native", native: true };
  }

  const authoredTarget = target.closest<HTMLElement>(CURSOR_TARGET_SELECTOR);
  const interactiveTarget =
    authoredTarget ?? target.closest<HTMLElement>("a, button");
  if (!interactiveTarget) {
    return { label: "", mode: "default", native: false };
  }

  const explicitMode = interactiveTarget.dataset.cursor?.trim();
  if (
    explicitMode === "scene" &&
    document.documentElement.dataset.ecosystemRenderer !== "webgl"
  ) {
    return { label: "", mode: "default", native: false };
  }
  const label =
    interactiveTarget.dataset.cursorLabel?.trim() ??
    (explicitMode && explicitMode !== "native" ? explicitMode : "");
  const mode = interactiveTarget.hasAttribute("data-project-visual")
    ? "project"
    : interactiveTarget.hasAttribute("data-magnetic")
      ? "magnetic"
      : explicitMode || "link";

  return { label, mode, native: false };
}

function cursorScale(mode: string): number {
  if (mode === "project") return 1.5;
  if (mode === "magnetic") return 1.22;
  if (mode === "link") return 1.12;
  if (mode === "scene") return 1.04;
  return 1;
}

function cursorAxis(value: number): string {
  const sign = value < 0 ? "−" : "+";
  return `${sign}${String(Math.round(Math.abs(value) * 99)).padStart(2, "0")}`;
}

function isRouteLink(anchor: HTMLAnchorElement, destination: URL): boolean {
  if (destination.origin !== window.location.origin) return false;
  if (!["http:", "https:"].includes(destination.protocol)) return false;
  if (anchor.hasAttribute("download")) return false;
  if (anchor.dataset.noViewTransition !== undefined) return false;
  if (anchor.getAttribute("aria-disabled") === "true") return false;
  if (anchor.rel.split(/\s+/).includes("external")) return false;

  const target = anchor.getAttribute("target");
  if (target && target.toLowerCase() !== "_self") return false;

  const current = new URL(window.location.href);
  if (
    destination.pathname === current.pathname &&
    destination.search === current.search
  ) {
    return false;
  }

  return !/\.[a-z0-9]{2,6}$/i.test(destination.pathname);
}

export default function InteractionController() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const cursorEnabled = finePointer && !prefersReducedMotion;
  const cursorLayer = useRef<HTMLDivElement>(null);
  const cursorRing = useRef<HTMLSpanElement>(null);
  const cursorLabel = useRef<HTMLSpanElement>(null);
  const transitionInFlight = useRef(false);
  const inspectionRef = useRef(false);
  const [inspectionEnabled, setInspectionEnabled] = useState(false);

  const updateInspection = useCallback(
    (enabled: boolean, publish = true) => {
      inspectionRef.current = enabled;
      setInspectionEnabled(enabled);
      document.documentElement.dataset.sceneInspection = String(enabled);

      if (publish) {
        window.dispatchEvent(
          new CustomEvent(DEBUG_EVENT, {
            detail: { enabled },
          }),
        );
      }
    },
    [],
  );

  useEffect(() => {
    const handleDebugEvent = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail;
      if (
        typeof detail !== "object" ||
        detail === null ||
        !("enabled" in detail) ||
        typeof (detail as { enabled?: unknown }).enabled !== "boolean"
      ) {
        return;
      }

      updateInspection(
        (detail as { enabled: boolean }).enabled,
        false,
      );
    };
    const handleShortcut = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.key.toLowerCase() !== "i"
      ) {
        return;
      }

      const target = elementFromEvent(event);
      if (target?.closest(KEYBOARD_INPUT_SELECTOR)) return;

      updateInspection(!inspectionRef.current);
    };

    window.addEventListener(DEBUG_EVENT, handleDebugEvent);
    window.addEventListener("keydown", handleShortcut);
    return () => {
      window.removeEventListener(DEBUG_EVENT, handleDebugEvent);
      window.removeEventListener("keydown", handleShortcut);
      delete document.documentElement.dataset.sceneInspection;
      if (inspectionRef.current) {
        window.dispatchEvent(
          new CustomEvent(DEBUG_EVENT, {
            detail: { enabled: false },
          }),
        );
      }
    };
  }, [updateInspection]);

  useEffect(() => {
    const viewDocument = document as DocumentWithViewTransitions;
    if (
      prefersReducedMotion ||
      typeof viewDocument.startViewTransition !== "function"
    ) {
      return;
    }

    const handleRouteClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        transitionInFlight.current
      ) {
        return;
      }

      const target = elementFromEvent(event);
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      let destination: URL;
      try {
        destination = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (!isRouteLink(anchor, destination)) return;

      event.preventDefault();
      const href = `${destination.pathname}${destination.search}${destination.hash}`;
      transitionInFlight.current = true;
      document.documentElement.dataset.routeTransition = "running";

      try {
        const transition = viewDocument.startViewTransition?.(() => {
          router.push(href);
        });
        if (!transition) {
          transitionInFlight.current = false;
          delete document.documentElement.dataset.routeTransition;
          router.push(href);
          return;
        }

        void transition.finished
          .catch(() => undefined)
          .finally(() => {
            transitionInFlight.current = false;
            delete document.documentElement.dataset.routeTransition;
          });
      } catch {
        transitionInFlight.current = false;
        delete document.documentElement.dataset.routeTransition;
        router.push(href);
      }
    };

    document.addEventListener("click", handleRouteClick, true);
    return () => {
      document.removeEventListener("click", handleRouteClick, true);
      transitionInFlight.current = false;
      delete document.documentElement.dataset.routeTransition;
    };
  }, [prefersReducedMotion, router]);

  useEffect(() => {
    if (!cursorEnabled) return;

    const layer = cursorLayer.current;
    const ring = cursorRing.current;
    const label = cursorLabel.current;
    if (!layer || !ring || !label) return;

    document.documentElement.dataset.customCursor = "true";
    let currentX = -64;
    let currentY = -64;
    let targetX = -64;
    let targetY = -64;
    let frame = 0;
    let pressed = false;
    let visible = false;
    let mode = "default";
    let cursorNative = false;
    let activeProjectVisual: HTMLElement | null = null;
    let activeSceneField: HTMLElement | null = null;
    let activeSceneRect: DOMRect | null = null;
    let lastSceneSample = { time: 0, x: 0, y: 0 };
    let sceneFrame = 0;
    let sceneSettleTimer = 0;
    let pendingSceneDetail: EcosystemPointerDetail | null = null;

    const clearProjectResponse = () => {
      if (!activeProjectVisual) return;
      activeProjectVisual.style.removeProperty("--interaction-x");
      activeProjectVisual.style.removeProperty("--interaction-y");
      delete activeProjectVisual.dataset.interactionActive;
      activeProjectVisual = null;
    };

    const dispatchScenePointer = (detail: EcosystemPointerDetail) => {
      window.dispatchEvent(
        new CustomEvent<EcosystemPointerDetail>(POINTER_EVENT, { detail }),
      );
    };
    const setCursorLabel = (nextLabel: string) => {
      if (label.textContent !== nextLabel) {
        label.textContent = nextLabel;
      }
      const nextOpacity = nextLabel ? "1" : "0";
      if (label.style.opacity !== nextOpacity) {
        label.style.opacity = nextOpacity;
      }
    };
    const queueScenePointer = (detail: EcosystemPointerDetail) => {
      pendingSceneDetail = detail;
      if (sceneFrame) return;
      sceneFrame = window.requestAnimationFrame(() => {
        sceneFrame = 0;
        if (!pendingSceneDetail) return;
        const nextDetail = pendingSceneDetail;
        pendingSceneDetail = null;
        const visualStrength = nextDetail.strength * nextDetail.influence;
        layer.style.setProperty(
          "--cursor-velocity",
          nextDetail.velocity.toFixed(3),
        );
        if (nextDetail.active && activeSceneField) {
          const rect =
            activeSceneRect ?? activeSceneField.getBoundingClientRect();
          activeSceneRect = rect;
          const glowX = ((nextDetail.x + 1) * 0.5 * rect.width).toFixed(1);
          const glowY = ((nextDetail.y + 1) * 0.5 * rect.height).toFixed(1);
          activeSceneField.style.setProperty("--scene-glow-x", `${glowX}px`);
          activeSceneField.style.setProperty("--scene-glow-y", `${glowY}px`);
          activeSceneField.style.setProperty(
            "--scene-pointer-strength",
            visualStrength.toFixed(3),
          );
          if (activeSceneField.dataset.interactionActive !== "true") {
            activeSceneField.dataset.interactionActive = "true";
          }
          if (
            nextDetail.influence > 0.95 &&
            document.documentElement.dataset.sceneExplored !== "true"
          ) {
            document.documentElement.dataset.sceneExplored = "true";
          }
        }
        if (mode === "scene") {
          setCursorLabel(
            `FIELD / X ${cursorAxis(nextDetail.x)} · Y ${cursorAxis(nextDetail.y)}`,
          );
        }
        dispatchScenePointer(nextDetail);
        window.clearTimeout(sceneSettleTimer);
        if (nextDetail.active && nextDetail.velocity > 0.01) {
          sceneSettleTimer = window.setTimeout(() => {
            if (!activeSceneField) return;
            queueScenePointer({ ...nextDetail, velocity: 0 });
          }, 80);
        }
      });
    };
    const clearSceneResponse = () => {
      if (!activeSceneField) return;
      activeSceneField.style.removeProperty("--scene-glow-x");
      activeSceneField.style.removeProperty("--scene-glow-y");
      activeSceneField.style.removeProperty("--scene-pointer-strength");
      delete activeSceneField.dataset.interactionActive;
      activeSceneField = null;
      activeSceneRect = null;
      lastSceneSample = { time: 0, x: 0, y: 0 };
      queueScenePointer({
        active: false,
        influence: 0,
        strength: 0,
        velocity: 0,
        x: 0,
        y: 0,
      });
    };
    const invalidateSceneRect = () => {
      activeSceneRect = null;
    };

    const render = () => {
      const response = mode === "scene" ? 0.42 : 0.32;
      currentX += (targetX - currentX) * response;
      currentY += (targetY - currentY) * response;
      const scale = cursorScale(mode) * (pressed ? 0.78 : 1);
      ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`;
      label.style.transform = `translate3d(${currentX + 22}px, ${currentY + 18}px, 0)`;

      if (
        Math.abs(targetX - currentX) > 0.1 ||
        Math.abs(targetY - currentY) > 0.1
      ) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };
    const scheduleRender = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    const setVisible = (nextVisible: boolean) => {
      if (visible === nextVisible) return;
      visible = nextVisible;
      layer.dataset.cursorVisible = String(nextVisible);
      layer.style.opacity = nextVisible ? "1" : "0";
    };
    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      const target = elementFromEvent(event);
      const descriptor = target
        ? cursorDescriptor(target)
        : { label: "", mode: "default", native: false };
      const sceneField =
        document.documentElement.dataset.ecosystemRenderer === "webgl"
          ? (target?.closest<HTMLElement>("[data-scene-interactive]") ??
            null)
          : null;
      if (sceneField !== activeSceneField) {
        clearSceneResponse();
        activeSceneField = sceneField;
        activeSceneRect = sceneField?.getBoundingClientRect() ?? null;
      }
      let sceneX = 0;
      let sceneY = 0;
      if (activeSceneField) {
        const rect =
          activeSceneRect ?? activeSceneField.getBoundingClientRect();
        activeSceneRect = rect;
        const relativeX =
          (event.clientX - rect.left) / Math.max(rect.width, 1);
        const relativeY =
          (event.clientY - rect.top) / Math.max(rect.height, 1);
        sceneX = Math.max(-1, Math.min(1, (relativeX - 0.5) * 2));
        sceneY = Math.max(-1, Math.min(1, (relativeY - 0.5) * 2));
        const strength = Math.min(
          1,
          Math.hypot(sceneX, sceneY) / Math.SQRT2,
        );
        const sampleTime =
          event.timeStamp > 0 ? event.timeStamp : performance.now();
        const elapsed = Math.max(8, sampleTime - lastSceneSample.time);
        const distance = Math.hypot(
          sceneX - lastSceneSample.x,
          sceneY - lastSceneSample.y,
        );
        const velocity =
          lastSceneSample.time === 0
            ? 0
            : Math.min(1, distance / (elapsed / 1000) / 5);
        lastSceneSample = { time: sampleTime, x: sceneX, y: sceneY };
        queueScenePointer({
          active: true,
          influence: descriptor.mode === "scene" ? 1 : 0.3,
          strength,
          velocity,
          x: sceneX,
          y: sceneY,
        });
      }
      const projectVisual =
        target?.closest<HTMLElement>("[data-project-visual]") ?? null;
      if (projectVisual !== activeProjectVisual) {
        clearProjectResponse();
        activeProjectVisual = projectVisual;
      }
      if (activeProjectVisual) {
        const rect = activeProjectVisual.getBoundingClientRect();
        const normalizedX = Math.max(
          -1,
          Math.min(1, ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2),
        );
        const normalizedY = Math.max(
          -1,
          Math.min(1, ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2),
        );
        activeProjectVisual.style.setProperty(
          "--interaction-x",
          normalizedX.toFixed(3),
        );
        activeProjectVisual.style.setProperty(
          "--interaction-y",
          normalizedY.toFixed(3),
        );
        activeProjectVisual.dataset.interactionActive = "true";
      }
      if (mode !== descriptor.mode) {
        mode = descriptor.mode;
        layer.dataset.cursorMode = mode;
      }
      if (cursorNative !== descriptor.native) {
        cursorNative = descriptor.native;
        layer.dataset.cursorNative = String(cursorNative);
      }
      if (mode === "scene") {
        if (!label.textContent?.startsWith("FIELD /")) {
          setCursorLabel("FIELD / STEER");
        }
      } else {
        setCursorLabel(descriptor.label);
      }
      setVisible(!descriptor.native);
      scheduleRender();
    };
    const handlePointerDown = () => {
      pressed = true;
      scheduleRender();
    };
    const handlePointerUp = () => {
      pressed = false;
      scheduleRender();
    };
    const handlePointerLeave = (event: PointerEvent) => {
      if (event.relatedTarget === null && visible) {
        clearProjectResponse();
        clearSceneResponse();
        setVisible(false);
      }
    };
    const hide = () => {
      clearProjectResponse();
      clearSceneResponse();
      setVisible(false);
    };
    const handleVisibility = () => {
      if (document.visibilityState !== "visible") hide();
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointerout", handlePointerLeave, {
      passive: true,
    });
    window.addEventListener("resize", invalidateSceneRect, {
      passive: true,
    });
    window.addEventListener("scroll", invalidateSceneRect, {
      passive: true,
    });
    window.addEventListener("blur", hide);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(sceneFrame);
      window.clearTimeout(sceneSettleTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointerout", handlePointerLeave);
      window.removeEventListener("resize", invalidateSceneRect);
      window.removeEventListener("scroll", invalidateSceneRect);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", handleVisibility);
      clearProjectResponse();
      if (activeSceneField || pendingSceneDetail?.active) {
        dispatchScenePointer({
          active: false,
          influence: 0,
          strength: 0,
          velocity: 0,
          x: 0,
          y: 0,
        });
      }
      if (activeSceneField) {
        activeSceneField.style.removeProperty("--scene-glow-x");
        activeSceneField.style.removeProperty("--scene-glow-y");
        activeSceneField.style.removeProperty("--scene-pointer-strength");
        delete activeSceneField.dataset.interactionActive;
      }
      layer.style.removeProperty("--cursor-velocity");
      delete document.documentElement.dataset.customCursor;
    };
  }, [cursorEnabled]);

  return (
    <>
      <style>{cursorRules}</style>
      <span
        aria-hidden="true"
        className="route-transition-veil"
        data-route-transition-veil="true"
        style={routeVeilStyle}
      />
      {cursorEnabled ? (
        <div
          ref={cursorLayer}
          aria-hidden="true"
          className="interaction-cursor"
          data-cursor-layer="true"
          data-cursor-mode="default"
          data-cursor-native="false"
          data-cursor-visible="false"
          style={cursorLayerStyle}
        >
          <span
            ref={cursorRing}
            className="interaction-cursor__ring"
            data-cursor-ring="true"
            style={cursorRingStyle}
          >
            <span
              className="interaction-cursor__dot"
              data-cursor-dot="true"
              style={cursorDotStyle}
            />
            <span
              className="interaction-cursor__aperture"
              data-cursor-aperture="true"
            >
              <Move3d aria-hidden="true" />
            </span>
          </span>
          <span
            ref={cursorLabel}
            className="interaction-cursor__label"
            data-cursor-readout="true"
            style={cursorLabelStyle}
          />
        </div>
      ) : null}

      <button
        aria-keyshortcuts="I"
        aria-label={
          inspectionEnabled
            ? "Disable scene inspection"
            : "Enable scene inspection"
        }
        aria-pressed={inspectionEnabled}
        className="scene-inspection-toggle"
        data-cursor-label={
          inspectionEnabled ? "Hide inspection" : "Inspect scene"
        }
        data-inspection-toggle="true"
        style={inspectionButtonStyle}
        title="Toggle scene inspection (I)"
        type="button"
        onClick={() => updateInspection(!inspectionRef.current)}
      >
        i
      </button>
    </>
  );
}
