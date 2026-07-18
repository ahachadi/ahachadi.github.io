"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { EcosystemState } from "./EcosystemScene";
import {
  isSceneQuality,
  type SceneQuality,
} from "./sceneQuality";

const stateOptions: readonly {
  label: string;
  value: EcosystemState;
}[] = [
  { label: "Hero / raw idea", value: "hero" },
  { label: "Personal system", value: "personal" },
  { label: "FZAI", value: "fzai" },
  { label: "LiqaaGo / B2B", value: "liqaoo" },
  { label: "Rooms / consumer", value: "consumer" },
  { label: "Liqaa proof", value: "liqaa" },
  { label: "Practice / capability map", value: "practice" },
  { label: "Ventures + media", value: "media" },
  { label: "About / personal portrait", value: "about" },
  { label: "Contact / signature", value: "contact" },
];

const qualityOptions: readonly SceneQuality[] = ["low", "medium", "high"];

const panelStyle: CSSProperties = {
  position: "fixed",
  zIndex: 1000,
  right: "1rem",
  bottom: "1rem",
  display: "grid",
  width: "min(22rem, calc(100vw - 2rem))",
  padding: "1rem",
  border: "1px solid rgba(121, 230, 242, 0.55)",
  background: "rgba(7, 9, 11, 0.96)",
  boxShadow: "0 1rem 3rem rgba(0, 0, 0, 0.42)",
  color: "#f4efe3",
  fontFamily: "system-ui, sans-serif",
  fontSize: "0.78rem",
  gap: "0.85rem",
  pointerEvents: "auto",
};

const fieldStyle: CSSProperties = {
  display: "grid",
  gap: "0.35rem",
};

const controlStyle: CSSProperties = {
  width: "100%",
  minHeight: "2.35rem",
  border: "1px solid rgba(244, 239, 227, 0.35)",
  borderRadius: 0,
  background: "#12161b",
  color: "#f4efe3",
  font: "inherit",
};

function initialState(): EcosystemState {
  const state = document.documentElement.dataset.ecosystemState;
  return stateOptions.some((option) => option.value === state)
    ? (state as EcosystemState)
    : "hero";
}

function initialProgress(): number {
  const progress = Number.parseFloat(
    document.documentElement.dataset.ecosystemProgress ?? "0",
  );
  return Number.isFinite(progress)
    ? Math.max(0, Math.min(1, progress))
    : 0;
}

function initialQuality(): SceneQuality {
  const quality = document.querySelector<HTMLElement>(
    "[data-scene-quality]",
  )?.dataset.sceneQuality;
  return isSceneQuality(quality) ? quality : "low";
}

function publishState(state: EcosystemState, progress: number) {
  document.documentElement.dataset.ecosystemState = state;
  document.documentElement.dataset.ecosystemProgress = progress.toFixed(4);
  window.dispatchEvent(
    new CustomEvent("ecosystem:state", { detail: { state } }),
  );
  window.dispatchEvent(
    new CustomEvent("ecosystem:progress", {
      detail: { progress, state },
    }),
  );
}

export default function SceneTuningPanel() {
  const [state, setState] = useState<EcosystemState>(initialState);
  const [progress, setProgress] = useState(initialProgress);
  const [quality, setQuality] = useState<SceneQuality>(initialQuality);
  const [inspection, setInspection] = useState(false);

  useEffect(() => {
    publishState(state, progress);
  }, [progress, state]);

  useEffect(() => {
    document.documentElement.dataset.sceneInspection = String(inspection);
    window.dispatchEvent(
      new CustomEvent("ecosystem:debug", {
        detail: { enabled: inspection },
      }),
    );

    return () => {
      delete document.documentElement.dataset.sceneInspection;
      window.dispatchEvent(
        new CustomEvent("ecosystem:debug", {
          detail: { enabled: false },
        }),
      );
    };
  }, [inspection]);

  return (
    <aside aria-label="Living Blueprint scene tuning" style={panelStyle}>
      <strong>Scene tuning</strong>

      <label style={fieldStyle}>
        <span>Project state</span>
        <select
          style={controlStyle}
          value={state}
          onChange={(event) => setState(event.target.value as EcosystemState)}
        >
          {stateOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label style={fieldStyle}>
        <span>State progress: {Math.round(progress * 100)}%</span>
        <input
          aria-valuetext={`${Math.round(progress * 100)} percent`}
          max="1"
          min="0"
          step="0.01"
          type="range"
          value={progress}
          onChange={(event) => setProgress(Number(event.target.value))}
        />
      </label>

      <label style={fieldStyle}>
        <span>Quality tier</span>
        <select
          style={controlStyle}
          value={quality}
          onChange={(event) => {
            const nextQuality = event.target.value;
            if (!isSceneQuality(nextQuality)) return;
            setQuality(nextQuality);
            window.dispatchEvent(
              new CustomEvent("ecosystem:quality", {
                detail: { quality: nextQuality },
              }),
            );
          }}
        >
          {qualityOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label
        style={{
          display: "flex",
          gap: "0.55rem",
          alignItems: "center",
        }}
      >
        <input
          checked={inspection}
          type="checkbox"
          onChange={(event) => setInspection(event.target.checked)}
        />
        <span>Show inspection helpers</span>
      </label>
    </aside>
  );
}
