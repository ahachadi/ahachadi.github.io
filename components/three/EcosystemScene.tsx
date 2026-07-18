"use client";

import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type MutableRefObject,
} from "react";
import * as THREE from "three";
import type { SceneQuality } from "./sceneQuality";

export type EcosystemState =
  | "hero"
  | "personal"
  | "fzai"
  | "liqaoo"
  | "consumer"
  | "liqaa"
  | "practice"
  | "media"
  | "about"
  | "contact";

type EcosystemSceneProps = {
  active: boolean;
  isMobile: boolean;
  quality: SceneQuality;
  onReady: () => void;
  onPerformanceFactor: (factor: number) => void;
};

type EcosystemProgressDetail = {
  direction?: number;
  progress: number;
  state: EcosystemState;
  velocity?: number;
};

type EcosystemSignalValue = EcosystemProgressDetail & {
  inspection: boolean;
  pointerActive: boolean;
  pointerStrength: number;
  pointerVelocity: number;
  pointerX: number;
  pointerY: number;
};

type EcosystemSignal = MutableRefObject<EcosystemSignalValue>;

type EcosystemPointerDetail = {
  active: boolean;
  influence: number;
  strength: number;
  velocity: number;
  x: number;
  y: number;
};

type LayoutName =
  | "raw"
  | "personal"
  | "fzai"
  | "liqaoo"
  | "consumer"
  | "liqaa"
  | "practice"
  | "media"
  | "about"
  | "contact";

type FragmentFamilyName = "rib" | "plate" | "node";

type FragmentTarget = {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
  scale: THREE.Vector3;
};

type BlueprintLayouts = Record<LayoutName, readonly FragmentTarget[]>;

type NarrativeTransition = {
  from: LayoutName;
  fromColor: string;
  to: LayoutName;
  toColor: string;
};

type ScenePose = {
  cameraPosition: readonly [number, number, number];
  cameraTarget: readonly [number, number, number];
  exposure: number;
  fogDensity: number;
  fov: number;
  keyIntensity: number;
  rigPosition: readonly [number, number, number];
  rigRotation: readonly [number, number, number];
  rigScale: number;
  rimIntensity: number;
  roll: number;
};

type SurfaceProfile = {
  clearcoat: number;
  emissive: number;
  metalness: number;
  roughness: number;
};

type QualitySettings = {
  carrierCount: number;
  curveSegments: number;
  environment: boolean;
  fieldPoints: number;
  filamentPairs: number;
  foregroundCount: number;
  membraneDetail: number;
  nodeCount: number;
  plateCount: number;
  ribCount: number;
};

const ECOSYSTEM_EVENT = "ecosystem:state";
const ECOSYSTEM_PROGRESS_EVENT = "ecosystem:progress";
const ECOSYSTEM_DEBUG_EVENT = "ecosystem:debug";
const ECOSYSTEM_POINTER_EVENT = "ecosystem:pointer";

const ecosystemStates: readonly EcosystemState[] = [
  "hero",
  "personal",
  "fzai",
  "liqaoo",
  "consumer",
  "liqaa",
  "practice",
  "media",
  "about",
  "contact",
];

const narrativeTransitions: Record<EcosystemState, NarrativeTransition> = {
  hero: {
    from: "raw",
    to: "personal",
    fromColor: "#a3bbc3",
    toColor: "#79e6f2",
  },
  personal: {
    from: "personal",
    to: "personal",
    fromColor: "#79e6f2",
    toColor: "#79e6f2",
  },
  fzai: {
    from: "personal",
    to: "fzai",
    fromColor: "#79e6f2",
    toColor: "#4cc8ff",
  },
  liqaoo: {
    from: "fzai",
    to: "liqaoo",
    fromColor: "#4cc8ff",
    toColor: "#858cff",
  },
  consumer: {
    from: "liqaoo",
    to: "consumer",
    fromColor: "#858cff",
    toColor: "#f4a85d",
  },
  liqaa: {
    from: "consumer",
    to: "liqaa",
    fromColor: "#f4a85d",
    toColor: "#e2c27d",
  },
  practice: {
    from: "liqaa",
    to: "practice",
    fromColor: "#e2c27d",
    toColor: "#79e6f2",
  },
  media: {
    from: "practice",
    to: "media",
    fromColor: "#79e6f2",
    toColor: "#d3b6ff",
  },
  about: {
    from: "media",
    to: "about",
    fromColor: "#d3b6ff",
    toColor: "#a8d8d7",
  },
  contact: {
    from: "about",
    to: "contact",
    fromColor: "#a8d8d7",
    toColor: "#f4efe3",
  },
};

const scenePoses: Record<LayoutName, ScenePose> = {
  raw: {
    cameraPosition: [0.42, 0.12, 8.2],
    cameraTarget: [0.48, -0.02, 0],
    exposure: 0.98,
    fogDensity: 0.046,
    fov: 45,
    keyIntensity: 5.6,
    rigPosition: [0.66, -0.08, 0],
    rigRotation: [0.08, 0.18, -0.08],
    rigScale: 0.96,
    rimIntensity: 4.1,
    roll: -0.012,
  },
  personal: {
    cameraPosition: [0.16, 0.06, 7.05],
    cameraTarget: [0.36, 0, 0],
    exposure: 0.94,
    fogDensity: 0.047,
    fov: 42,
    keyIntensity: 5.4,
    rigPosition: [0.52, -0.03, 0],
    rigRotation: [0.02, 0.04, -0.02],
    rigScale: 1,
    rimIntensity: 3.2,
    roll: 0,
  },
  fzai: {
    cameraPosition: [-0.32, 0.08, 6.35],
    cameraTarget: [0.04, 0.04, 0],
    exposure: 1.02,
    fogDensity: 0.038,
    fov: 40,
    keyIntensity: 6.3,
    rigPosition: [0.28, 0.02, 0],
    rigRotation: [-0.04, -0.06, 0],
    rigScale: 1.1,
    rimIntensity: 4.2,
    roll: 0.008,
  },
  liqaoo: {
    cameraPosition: [0.88, 0.12, 6.25],
    cameraTarget: [0.05, 0.02, 0],
    exposure: 0.96,
    fogDensity: 0.043,
    fov: 42,
    keyIntensity: 5.5,
    rigPosition: [-0.18, 0.02, 0],
    rigRotation: [0.02, -0.24, 0.01],
    rigScale: 1.03,
    rimIntensity: 4.5,
    roll: -0.01,
  },
  consumer: {
    cameraPosition: [-0.62, 0.2, 6.05],
    cameraTarget: [0, 0.1, 0],
    exposure: 1,
    fogDensity: 0.041,
    fov: 44,
    keyIntensity: 5.1,
    rigPosition: [0.24, -0.06, 0],
    rigRotation: [0.03, 0.18, -0.04],
    rigScale: 0.95,
    rimIntensity: 4.8,
    roll: 0.012,
  },
  liqaa: {
    cameraPosition: [0.34, 0.1, 6.3],
    cameraTarget: [0.08, 0.08, 0],
    exposure: 0.98,
    fogDensity: 0.039,
    fov: 41,
    keyIntensity: 5.8,
    rigPosition: [0.22, 0.02, 0],
    rigRotation: [-0.03, 0.12, 0.02],
    rigScale: 1.02,
    rimIntensity: 3.8,
    roll: 0,
  },
  practice: {
    cameraPosition: [-0.55, 0.14, 7.05],
    cameraTarget: [0.14, -0.02, 0],
    exposure: 0.9,
    fogDensity: 0.049,
    fov: 43,
    keyIntensity: 4.8,
    rigPosition: [0.34, -0.02, -0.1],
    rigRotation: [0.05, -0.12, 0.04],
    rigScale: 0.94,
    rimIntensity: 3.4,
    roll: -0.006,
  },
  media: {
    cameraPosition: [0.72, 0.08, 7.35],
    cameraTarget: [0, 0.02, 0],
    exposure: 0.88,
    fogDensity: 0.053,
    fov: 45,
    keyIntensity: 4.6,
    rigPosition: [-0.32, 0, -0.25],
    rigRotation: [-0.02, 0.2, -0.03],
    rigScale: 0.9,
    rimIntensity: 4,
    roll: 0.01,
  },
  about: {
    cameraPosition: [-0.38, 0.04, 7.6],
    cameraTarget: [0.18, 0, 0],
    exposure: 0.88,
    fogDensity: 0.055,
    fov: 44,
    keyIntensity: 4.3,
    rigPosition: [0.4, -0.03, -0.3],
    rigRotation: [0.02, -0.08, 0],
    rigScale: 0.86,
    rimIntensity: 3.2,
    roll: -0.006,
  },
  contact: {
    cameraPosition: [0, 0.02, 7.2],
    cameraTarget: [0, 0, 0],
    exposure: 1.08,
    fogDensity: 0.029,
    fov: 37,
    keyIntensity: 6.3,
    rigPosition: [0, 0, 0],
    rigRotation: [0, 0, 0],
    rigScale: 1.14,
    rimIntensity: 4.4,
    roll: 0,
  },
};

const surfaceProfiles: Record<LayoutName, SurfaceProfile> = {
  raw: { clearcoat: 0.18, emissive: 0.3, metalness: 0.44, roughness: 0.46 },
  personal: { clearcoat: 0.34, emissive: 0.24, metalness: 0.62, roughness: 0.27 },
  fzai: { clearcoat: 0.5, emissive: 0.29, metalness: 0.76, roughness: 0.18 },
  liqaoo: { clearcoat: 0.4, emissive: 0.26, metalness: 0.7, roughness: 0.22 },
  consumer: { clearcoat: 0.32, emissive: 0.22, metalness: 0.38, roughness: 0.38 },
  liqaa: { clearcoat: 0.45, emissive: 0.24, metalness: 0.68, roughness: 0.24 },
  practice: { clearcoat: 0.24, emissive: 0.18, metalness: 0.54, roughness: 0.34 },
  media: { clearcoat: 0.42, emissive: 0.22, metalness: 0.48, roughness: 0.3 },
  about: { clearcoat: 0.2, emissive: 0.15, metalness: 0.34, roughness: 0.47 },
  contact: { clearcoat: 0.58, emissive: 0.34, metalness: 0.72, roughness: 0.16 },
};

const qualitySettings: Record<SceneQuality, QualitySettings> = {
  low: {
    carrierCount: 4,
    curveSegments: 4,
    environment: false,
    fieldPoints: 28,
    filamentPairs: 18,
    foregroundCount: 0,
    membraneDetail: 1,
    nodeCount: 12,
    plateCount: 12,
    ribCount: 28,
  },
  medium: {
    carrierCount: 8,
    curveSegments: 6,
    environment: true,
    fieldPoints: 58,
    filamentPairs: 34,
    foregroundCount: 4,
    membraneDetail: 2,
    nodeCount: 20,
    plateCount: 22,
    ribCount: 48,
  },
  high: {
    carrierCount: 12,
    curveSegments: 8,
    environment: true,
    fieldPoints: 96,
    filamentPairs: 52,
    foregroundCount: 8,
    membraneDetail: 3,
    nodeCount: 30,
    plateCount: 34,
    ribCount: 72,
  },
};

const Y_AXIS = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);

function isEcosystemState(value: unknown): value is EcosystemState {
  return (
    typeof value === "string" &&
    ecosystemStates.includes(value as EcosystemState)
  );
}

function isProgressDetail(value: unknown): value is EcosystemProgressDetail {
  if (!value || typeof value !== "object") return false;
  const detail = value as { progress?: unknown; state?: unknown };
  return (
    isEcosystemState(detail.state) &&
    typeof detail.progress === "number" &&
    Number.isFinite(detail.progress)
  );
}

function isPointerDetail(value: unknown): value is EcosystemPointerDetail {
  if (!value || typeof value !== "object") return false;
  const detail = value as Partial<EcosystemPointerDetail>;
  return (
    typeof detail.active === "boolean" &&
    typeof detail.influence === "number" &&
    Number.isFinite(detail.influence) &&
    typeof detail.strength === "number" &&
    Number.isFinite(detail.strength) &&
    typeof detail.velocity === "number" &&
    Number.isFinite(detail.velocity) &&
    typeof detail.x === "number" &&
    Number.isFinite(detail.x) &&
    typeof detail.y === "number" &&
    Number.isFinite(detail.y)
  );
}

function smoothProgress(progress: number): number {
  const clamped = THREE.MathUtils.clamp(progress, 0, 1);
  return clamped * clamped * (3 - 2 * clamped);
}

function useEcosystemState(): EcosystemState {
  return useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener(ECOSYSTEM_EVENT, onStoreChange);
      return () => window.removeEventListener(ECOSYSTEM_EVENT, onStoreChange);
    },
    () => {
      const state = document.documentElement.dataset.ecosystemState;
      return isEcosystemState(state) ? state : "hero";
    },
    () => "hero",
  );
}

function useEcosystemSignal(fallbackState: EcosystemState): EcosystemSignal {
  const signal = useRef<EcosystemSignalValue>({
    direction: 1,
    inspection: false,
    pointerActive: false,
    pointerStrength: 0,
    pointerVelocity: 0,
    pointerX: 0,
    pointerY: 0,
    progress: 0,
    state: fallbackState,
    velocity: 0,
  });

  useEffect(() => {
    const handleProgress = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail;
      if (!isProgressDetail(detail)) return;
      signal.current.state = detail.state;
      signal.current.progress = THREE.MathUtils.clamp(detail.progress, 0, 1);
      signal.current.velocity = Number.isFinite(detail.velocity)
        ? THREE.MathUtils.clamp(detail.velocity ?? 0, -4, 4)
        : 0;
      signal.current.direction = detail.direction === -1 ? -1 : 1;
    };

    const handleDebug = (event: Event) => {
      const detail = (event as CustomEvent<{ enabled?: unknown }>).detail;
      signal.current.inspection = detail?.enabled === true;
    };

    const handlePointer = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail;
      if (!isPointerDetail(detail)) return;
      const influence = THREE.MathUtils.clamp(detail.influence, 0, 1);
      signal.current.pointerActive = detail.active && influence > 0;
      signal.current.pointerStrength = THREE.MathUtils.clamp(
        detail.strength * influence,
        0,
        1,
      );
      signal.current.pointerVelocity = THREE.MathUtils.clamp(
        detail.velocity * influence,
        0,
        1,
      );
      signal.current.pointerX = THREE.MathUtils.clamp(
        detail.x * influence,
        -1,
        1,
      );
      signal.current.pointerY = THREE.MathUtils.clamp(
        detail.y * influence,
        -1,
        1,
      );
    };

    window.addEventListener(ECOSYSTEM_PROGRESS_EVENT, handleProgress);
    window.addEventListener(ECOSYSTEM_DEBUG_EVENT, handleDebug);
    window.addEventListener(ECOSYSTEM_POINTER_EVENT, handlePointer);
    return () => {
      window.removeEventListener(ECOSYSTEM_PROGRESS_EVENT, handleProgress);
      window.removeEventListener(ECOSYSTEM_DEBUG_EVENT, handleDebug);
      window.removeEventListener(ECOSYSTEM_POINTER_EVENT, handlePointer);
    };
  }, []);

  useEffect(() => {
    if (signal.current.state === fallbackState) return;
    signal.current.state = fallbackState;
    signal.current.progress = 0;
  }, [fallbackState]);

  return signal;
}

function deterministicRandom(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let next = value;
    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4_294_967_296;
  };
}

function fragmentTarget(
  position: readonly [number, number, number],
  rotation: readonly [number, number, number],
  scale: readonly [number, number, number],
): FragmentTarget {
  return {
    position: new THREE.Vector3(...position),
    quaternion: new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
    scale: new THREE.Vector3(...scale),
  };
}

const signatureSegments: readonly (
  readonly [
    readonly [number, number, number],
    readonly [number, number, number],
  ]
)[] = [
  [[-1.7, -1.26, 0], [-0.92, 1.28, 0.02]],
  [[-0.92, 1.28, 0.02], [-0.08, -1.26, 0]],
  [[-1.38, -0.18, 0.02], [-0.37, -0.18, 0.02]],
  [[0.28, -1.26, 0], [0.28, 1.26, 0.02]],
  [[1.46, -1.26, 0], [1.46, 1.26, 0.02]],
  [[0.28, -0.04, 0.02], [1.46, -0.04, 0.02]],
];

function signatureTarget(
  index: number,
  count: number,
  family: FragmentFamilyName,
): FragmentTarget {
  const lengths = signatureSegments.map(([start, end]) =>
    new THREE.Vector3(...start).distanceTo(new THREE.Vector3(...end)),
  );
  const totalLength = lengths.reduce((sum, length) => sum + length, 0);
  let distance = ((index + 0.5) / count) * totalLength;
  let segmentIndex = 0;

  while (segmentIndex < lengths.length - 1 && distance > lengths[segmentIndex]) {
    distance -= lengths[segmentIndex];
    segmentIndex += 1;
  }

  const [startTuple, endTuple] = signatureSegments[segmentIndex];
  const start = new THREE.Vector3(...startTuple);
  const end = new THREE.Vector3(...endTuple);
  const direction = end.clone().sub(start);
  const amount = distance / Math.max(lengths[segmentIndex], 0.001);
  const position = start.lerp(end, amount);
  position.z += Math.sin(index * 1.73) * (family === "node" ? 0.09 : 0.035);

  const baseScale = family === "rib" ? [0.9, 0.72, 0.76] : family === "plate" ? [0.7, 0.84, 0.72] : [0.8, 0.8, 0.8];
  return {
    position,
    quaternion: new THREE.Quaternion().setFromUnitVectors(Y_AXIS, direction.normalize()),
    scale: new THREE.Vector3(...(baseScale as [number, number, number])),
  };
}

function familyBaseScale(
  family: FragmentFamilyName,
  variance: number,
): readonly [number, number, number] {
  if (family === "rib") return [0.72 + variance * 0.28, 0.82 + variance * 0.66, 0.68];
  if (family === "plate") return [0.78 + variance * 0.34, 0.7, 0.72];
  return [0.74 + variance * 0.36, 0.74 + variance * 0.36, 0.74 + variance * 0.36];
}

function createBlueprintLayouts(
  count: number,
  family: FragmentFamilyName,
): BlueprintLayouts {
  const random = deterministicRandom(0xa17e2026 + count * 17 + family.length * 101);
  const layouts: Record<LayoutName, FragmentTarget[]> = {
    raw: [],
    personal: [],
    fzai: [],
    liqaoo: [],
    consumer: [],
    liqaa: [],
    practice: [],
    media: [],
    about: [],
    contact: [],
  };

  for (let index = 0; index < count; index += 1) {
    const unit = (index + 0.5) / Math.max(count, 1);
    const phase = unit * Math.PI * 2;
    const variance = random();
    const varianceB = random();
    const varianceC = random();
    const baseScale = familyBaseScale(family, variance);
    const familyDepth = family === "plate" ? 0.24 : family === "node" ? -0.12 : 0;

    const rawRadius = 0.38 + variance * 1.15;
    const rawAngle = phase * 3.25 + varianceB * 2.1;
    layouts.raw.push(
      fragmentTarget(
        [
          Math.cos(rawAngle) * rawRadius + (varianceC - 0.5) * 0.35,
          (varianceB - 0.5) * 1.85,
          Math.sin(rawAngle) * rawRadius * 0.72 + familyDepth,
        ],
        [variance * Math.PI, varianceB * Math.PI, varianceC * Math.PI],
        baseScale,
      ),
    );

    const strand = index % 2;
    const helix = unit * Math.PI * 4.2 + strand * Math.PI;
    const personalRadius = 0.62 + (family === "plate" ? 0.25 : family === "node" ? -0.12 : 0);
    layouts.personal.push(
      fragmentTarget(
        [
          Math.cos(helix) * personalRadius,
          -1.55 + unit * 3.1,
          Math.sin(helix) * 0.48 + familyDepth,
        ],
        [helix * 0.08, helix + Math.PI * 0.5, (variance - 0.5) * 0.28],
        family === "rib" ? [0.74, 1.08 + variance * 0.5, 0.66] : baseScale,
      ),
    );

    const fzColumns = family === "plate" ? 8 : 11;
    const fzColumn = index % fzColumns;
    const fzRow = Math.floor(index / fzColumns);
    const fzRows = Math.max(1, Math.ceil(count / fzColumns));
    const fzX = (fzColumn - (fzColumns - 1) / 2) * (family === "node" ? 0.34 : 0.29);
    const fzY = -1.52 + (fzRow / Math.max(fzRows - 1, 1)) * 3.04;
    const central = Math.abs(fzColumn - (fzColumns - 1) / 2) < 1.1;
    layouts.fzai.push(
      fragmentTarget(
        [fzX, fzY, (central ? 0.24 : -0.18) + Math.sin(fzColumn * 1.7) * 0.16 + familyDepth],
        [0, (varianceB - 0.5) * 0.16, family === "plate" ? Math.PI * 0.5 : (fzColumn - fzColumns / 2) * 0.016],
        family === "rib"
          ? [central ? 1.15 : 0.74, central ? 1.7 : 1.08, 0.68]
          : family === "plate"
            ? [1.12, 0.62, 0.7]
            : [0.86, 0.86, 0.86],
      ),
    );

    const laneCount = family === "node" ? 4 : 5;
    const lane = index % laneCount;
    const laneProgress = Math.floor(index / laneCount) / Math.max(Math.ceil(count / laneCount) - 1, 1);
    layouts.liqaoo.push(
      fragmentTarget(
        [
          -1.78 + laneProgress * 3.56,
          (lane - (laneCount - 1) / 2) * 0.48 + Math.sin(laneProgress * Math.PI * 2 + lane) * 0.1,
          Math.sin(laneProgress * Math.PI) * 0.55 - 0.22 + familyDepth,
        ],
        [0, laneProgress * 0.46 - 0.23, Math.PI * 0.5 + Math.cos(laneProgress * Math.PI * 2) * 0.12],
        family === "rib" ? [0.68, 0.92, 0.68] : baseScale,
      ),
    );

    const shellSide = index % 2 === 0 ? -1 : 1;
    const shellIndex = Math.floor(index / 2);
    const shellCount = Math.max(1, Math.ceil(count / 2));
    const shellUnit = shellIndex / Math.max(shellCount - 1, 1);
    const shellAngle = -Math.PI * 0.68 + shellUnit * Math.PI * 1.36;
    layouts.consumer.push(
      fragmentTarget(
        [
          shellSide * (0.28 + Math.cos(shellAngle) * (0.82 + (family === "plate" ? 0.16 : 0))),
          Math.sin(shellAngle) * 1.35,
          shellSide * 0.27 + Math.sin(shellAngle * 2) * 0.14 + familyDepth,
        ],
        [shellAngle * 0.14, shellSide * 0.34, -shellAngle * shellSide],
        family === "rib" ? [0.7, 1.08, 0.72] : baseScale,
      ),
    );

    const crownBand = index % 3;
    const crownAngle = phase * 1.28 + crownBand * (Math.PI * 2) / 3;
    const spire = index % 7 === 0;
    layouts.liqaa.push(
      fragmentTarget(
        [
          Math.cos(crownAngle) * (spire ? 0.22 : 0.64 + crownBand * 0.28),
          spire ? -1.42 + unit * 3.15 : Math.sin(crownAngle * 0.62) * 1.16,
          Math.sin(crownAngle) * (0.36 + crownBand * 0.1) + familyDepth,
        ],
        [crownAngle * 0.07, crownAngle, Math.sin(crownAngle) * 0.28],
        spire && family === "rib" ? [0.82, 1.72, 0.7] : baseScale,
      ),
    );

    const quadrant = index % 4;
    const quadrantAngle = quadrant * Math.PI * 0.5;
    const practiceRadius = 0.46 + (Math.floor(index / 4) / Math.max(Math.ceil(count / 4) - 1, 1)) * 1.2;
    layouts.practice.push(
      fragmentTarget(
        [
          Math.cos(quadrantAngle) * practiceRadius,
          Math.sin(quadrantAngle) * practiceRadius,
          Math.sin(phase * 2) * 0.38 + familyDepth,
        ],
        [phase * 0.06, quadrantAngle, quadrantAngle + Math.PI * 0.25],
        baseScale,
      ),
    );

    const mediaBand = index % 3;
    const mediaX = -1.9 + unit * 3.8;
    layouts.media.push(
      fragmentTarget(
        [
          mediaX,
          Math.sin(unit * Math.PI * 2 + mediaBand * 1.7) * (0.7 + mediaBand * 0.23),
          (mediaBand - 1) * 0.38 + Math.cos(unit * Math.PI * 2) * 0.16 + familyDepth,
        ],
        [0, unit * 0.5 - 0.25, Math.cos(unit * Math.PI * 2 + mediaBand) * 0.4],
        family === "rib" ? [0.66, 1.05, 0.68] : baseScale,
      ),
    );

    const aboutSide = index % 2 === 0 ? -1 : 1;
    const aboutIndex = Math.floor(index / 2);
    const aboutUnit = aboutIndex / Math.max(Math.ceil(count / 2) - 1, 1);
    layouts.about.push(
      fragmentTarget(
        [
          aboutSide * (0.62 + Math.sin(aboutUnit * Math.PI) * 0.34),
          -1.42 + aboutUnit * 2.84,
          Math.cos(aboutUnit * Math.PI * 2) * 0.22 + familyDepth,
        ],
        [aboutUnit * 0.16, aboutSide * 0.16, aboutSide * (0.18 - aboutUnit * 0.36)],
        family === "rib" ? [0.72, 1.02, 0.7] : baseScale,
      ),
    );

    layouts.contact.push(signatureTarget(index, count, family));
  }

  return layouts;
}

function narrativeMix(signal: EcosystemSignal): {
  progress: number;
  transition: NarrativeTransition;
} {
  return {
    progress: smoothProgress(signal.current.progress),
    transition: narrativeTransitions[signal.current.state],
  };
}

function mixPose(
  signal: EcosystemSignal,
): { from: ScenePose; progress: number; to: ScenePose; transition: NarrativeTransition } {
  const { progress, transition } = narrativeMix(signal);
  return {
    from: scenePoses[transition.from],
    progress,
    to: scenePoses[transition.to],
    transition,
  };
}

function FragmentFamily({
  count,
  currentPositions,
  family,
  signal,
}: {
  count: number;
  currentPositions?: MutableRefObject<THREE.Vector3[]>;
  family: FragmentFamilyName;
  signal: EcosystemSignal;
}) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const material = useRef<THREE.MeshPhysicalMaterial>(null);
  const layouts = useMemo(() => createBlueprintLayouts(count, family), [count, family]);
  const current = useRef(
    layouts.raw.map((target) => ({
      position: target.position.clone(),
      quaternion: target.quaternion.clone(),
      scale: target.scale.clone(),
    })),
  );
  const matrix = useMemo(() => new THREE.Matrix4(), []);
  const targetPosition = useMemo(() => new THREE.Vector3(), []);
  const targetQuaternion = useMemo(() => new THREE.Quaternion(), []);
  const targetScale = useMemo(() => new THREE.Vector3(), []);
  const colorFrom = useMemo(() => new THREE.Color(), []);
  const colorTo = useMemo(() => new THREE.Color(), []);
  const colorTarget = useMemo(() => new THREE.Color(), []);

  useLayoutEffect(() => {
    if (!mesh.current) return;
    mesh.current.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  }, []);

  useFrame(({ clock }, delta) => {
    if (!mesh.current || !material.current) return;

    const { progress, transition } = narrativeMix(signal);
    const fromLayout = layouts[transition.from];
    const toLayout = layouts[transition.to];
    const rawEnergy = signal.current.state === "hero" ? 1 - progress : 0;
    const inspection = signal.current.inspection ? 1 : 0;
    const damping = 1 - Math.exp(-delta * (inspection ? 2.3 : signal.current.state === "hero" ? 5.6 : 4.6));

    current.current.forEach((fragment, index) => {
      targetPosition.lerpVectors(fromLayout[index].position, toLayout[index].position, progress);

      if (rawEnergy > 0.001 && !inspection) {
        targetPosition.x += Math.sin(clock.elapsedTime * 1.2 + index * 1.73) * 0.052 * rawEnergy;
        targetPosition.y += Math.cos(clock.elapsedTime * 0.94 + index * 1.17) * 0.044 * rawEnergy;
        targetPosition.z += Math.sin(clock.elapsedTime * 0.72 + index * 0.61) * 0.035 * rawEnergy;
      }

      targetQuaternion.slerpQuaternions(fromLayout[index].quaternion, toLayout[index].quaternion, progress);
      targetScale.lerpVectors(fromLayout[index].scale, toLayout[index].scale, progress);

      fragment.position.lerp(targetPosition, damping);
      fragment.quaternion.slerp(targetQuaternion, damping);
      fragment.scale.lerp(targetScale, damping);
      matrix.compose(fragment.position, fragment.quaternion, fragment.scale);
      mesh.current?.setMatrixAt(index, matrix);
      currentPositions?.current[index]?.copy(fragment.position);
    });

    mesh.current.instanceMatrix.needsUpdate = true;
    colorFrom.set(transition.fromColor);
    colorTo.set(transition.toColor);
    colorTarget.copy(colorFrom).lerp(colorTo, progress);
    if (family === "plate") colorTarget.offsetHSL(0.01, -0.12, -0.06);
    if (family === "node") colorTarget.offsetHSL(-0.01, -0.04, 0.18);
    material.current.color.lerp(colorTarget, 1 - Math.exp(-delta * 4.2));
    material.current.emissive.lerp(colorTarget, 1 - Math.exp(-delta * 3.4));

    const fromSurface = surfaceProfiles[transition.from];
    const toSurface = surfaceProfiles[transition.to];
    material.current.roughness = THREE.MathUtils.damp(
      material.current.roughness,
      THREE.MathUtils.lerp(fromSurface.roughness, toSurface.roughness, progress),
      4,
      delta,
    );
    material.current.metalness = THREE.MathUtils.damp(
      material.current.metalness,
      THREE.MathUtils.lerp(fromSurface.metalness, toSurface.metalness, progress),
      4,
      delta,
    );
    material.current.clearcoat = THREE.MathUtils.damp(
      material.current.clearcoat,
      THREE.MathUtils.lerp(fromSurface.clearcoat, toSurface.clearcoat, progress),
      4,
      delta,
    );
    material.current.emissiveIntensity = THREE.MathUtils.damp(
      material.current.emissiveIntensity,
      THREE.MathUtils.lerp(fromSurface.emissive, toSurface.emissive, progress) * (family === "node" ? 1.5 : 1),
      4,
      delta,
    );
  }, family === "node" ? -3 : family === "plate" ? -2 : -1);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      {family === "rib" ? (
        <capsuleGeometry args={[0.055, 0.5, 4, 8]} />
      ) : family === "plate" ? (
        <boxGeometry args={[0.4, 0.115, 0.035]} />
      ) : (
        <octahedronGeometry args={[0.105, 0]} />
      )}
      <meshPhysicalMaterial
        ref={material}
        color={family === "node" ? "#d7fbff" : "#8aa8b3"}
        clearcoat={family === "node" ? 0.48 : 0.24}
        clearcoatRoughness={0.18}
        emissive="#79e6f2"
        emissiveIntensity={family === "node" ? 0.32 : 0.18}
        metalness={family === "node" ? 0.58 : 0.5}
        roughness={family === "node" ? 0.2 : 0.34}
      />
    </instancedMesh>
  );
}

function createConnectionPairs(
  count: number,
  maxPairs: number,
): readonly (readonly [number, number])[] {
  const pairs: [number, number][] = [];
  for (let index = 0; index < count && pairs.length < maxPairs; index += 1) {
    pairs.push([index, (index + 3 + (index % 5)) % count]);
    if (index % 3 === 0 && pairs.length < maxPairs) {
      pairs.push([index, (index + Math.floor(count / 2)) % count]);
    }
  }
  return pairs;
}

function writeQuadraticPoint(
  target: Float32Array,
  offset: number,
  start: THREE.Vector3,
  control: THREE.Vector3,
  end: THREE.Vector3,
  t: number,
) {
  const inverse = 1 - t;
  target[offset] = inverse * inverse * start.x + 2 * inverse * t * control.x + t * t * end.x;
  target[offset + 1] = inverse * inverse * start.y + 2 * inverse * t * control.y + t * t * end.y;
  target[offset + 2] = inverse * inverse * start.z + 2 * inverse * t * control.z + t * t * end.z;
}

function DataFilaments({
  currentPositions,
  settings,
  signal,
}: {
  currentPositions: MutableRefObject<THREE.Vector3[]>;
  settings: QualitySettings;
  signal: EcosystemSignal;
}) {
  const line = useRef<THREE.LineSegments>(null);
  const lineMaterial = useRef<THREE.LineBasicMaterial>(null);
  const carriers = useRef<THREE.InstancedMesh>(null);
  const carrierMaterial = useRef<THREE.MeshBasicMaterial>(null);
  const pairs = useMemo(
    () => createConnectionPairs(settings.nodeCount, settings.filamentPairs),
    [settings.filamentPairs, settings.nodeCount],
  );
  const positions = useMemo(
    () => new Float32Array(pairs.length * settings.curveSegments * 6),
    [pairs.length, settings.curveSegments],
  );
  const matrix = useMemo(() => new THREE.Matrix4(), []);
  const control = useMemo(() => new THREE.Vector3(), []);
  const carrierPosition = useMemo(() => new THREE.Vector3(), []);
  const carrierDirection = useMemo(() => new THREE.Vector3(), []);
  const carrierQuaternion = useMemo(() => new THREE.Quaternion(), []);
  const carrierScale = useMemo(() => new THREE.Vector3(), []);
  const colorFrom = useMemo(() => new THREE.Color(), []);
  const colorTo = useMemo(() => new THREE.Color(), []);
  const colorTarget = useMemo(() => new THREE.Color(), []);

  useLayoutEffect(() => {
    const positionAttribute = line.current?.geometry.getAttribute("position");
    if (positionAttribute instanceof THREE.BufferAttribute) {
      positionAttribute.setUsage(THREE.DynamicDrawUsage);
    }
    carriers.current?.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  }, []);

  useFrame(({ clock }, delta) => {
    if (!line.current || !lineMaterial.current) return;
    const { progress, transition } = narrativeMix(signal);
    const curveLift = signal.current.state === "liqaoo" ? 0.18 : signal.current.state === "consumer" ? 0.34 : 0.26;

    pairs.forEach(([startIndex, endIndex], pairIndex) => {
      const start = currentPositions.current[startIndex];
      const end = currentPositions.current[endIndex];
      control.copy(start).add(end).multiplyScalar(0.5);
      control.set(
        control.x,
        control.y + Math.cos(pairIndex * 0.81) * curveLift * 0.45,
        control.z + Math.sin(pairIndex * 1.73 + progress * Math.PI) * curveLift,
      );

      for (let segment = 0; segment < settings.curveSegments; segment += 1) {
        const offset = (pairIndex * settings.curveSegments + segment) * 6;
        writeQuadraticPoint(positions, offset, start, control, end, segment / settings.curveSegments);
        writeQuadraticPoint(positions, offset + 3, start, control, end, (segment + 1) / settings.curveSegments);
      }
    });

    const attribute = line.current.geometry.getAttribute("position");
    attribute.needsUpdate = true;
    colorFrom.set(transition.fromColor);
    colorTo.set(transition.toColor);
    colorTarget.copy(colorFrom).lerp(colorTo, progress);
    lineMaterial.current.color.lerp(colorTarget, 1 - Math.exp(-delta * 4));
    lineMaterial.current.opacity = THREE.MathUtils.damp(
      lineMaterial.current.opacity,
      signal.current.state === "liqaoo" ? 0.55 : signal.current.state === "contact" ? 0.34 : 0.32,
      4,
      delta,
    );

    if (!carriers.current || !carrierMaterial.current) return;
    carrierMaterial.current.color.lerp(colorTarget, 1 - Math.exp(-delta * 4));
    for (let index = 0; index < settings.carrierCount; index += 1) {
      const pair = pairs[(index * 5 + 1) % pairs.length];
      if (!pair) continue;
      const start = currentPositions.current[pair[0]];
      const end = currentPositions.current[pair[1]];
      const phase = (clock.elapsedTime * (signal.current.inspection ? 0.035 : 0.13) + index / settings.carrierCount) % 1;
      control.copy(start).add(end).multiplyScalar(0.5);
      control.setZ(control.z + Math.sin(index * 1.73 + progress * Math.PI) * curveLift);
      const inverse = 1 - phase;
      carrierPosition.set(
        inverse * inverse * start.x + 2 * inverse * phase * control.x + phase * phase * end.x,
        inverse * inverse * start.y + 2 * inverse * phase * control.y + phase * phase * end.y,
        inverse * inverse * start.z + 2 * inverse * phase * control.z + phase * phase * end.z,
      );
      carrierDirection.copy(end).sub(start);
      carrierQuaternion.setFromUnitVectors(Z_AXIS, carrierDirection.normalize());
      carrierScale.set(0.8, 0.8, 0.8 + carrierDirection.length() * 0.12);
      matrix.compose(carrierPosition, carrierQuaternion, carrierScale);
      carriers.current.setMatrixAt(index, matrix);
    }
    carriers.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <lineSegments ref={line} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial ref={lineMaterial} color="#79e6f2" depthWrite={false} opacity={0.32} transparent />
      </lineSegments>
      <instancedMesh ref={carriers} args={[undefined, undefined, settings.carrierCount]} frustumCulled={false}>
        <boxGeometry args={[0.025, 0.025, 0.11]} />
        <meshBasicMaterial ref={carrierMaterial} color="#d7fbff" depthWrite={false} opacity={0.88} transparent />
      </instancedMesh>
    </group>
  );
}

const membraneVertexShader = `
  precision highp float;
  uniform float uDetail;
  uniform float uEnergy;
  uniform float uMorph;
  uniform float uTime;
  varying float vFresnel;
  varying float vNoise;
  varying float vSignal;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash31(i), hash31(i + vec3(1.0, 0.0, 0.0)), f.x),
          mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
      mix(mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), f.x),
          mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.55;
    for (int octave = 0; octave < 3; octave++) {
      value += noise3(p) * amplitude;
      p = p * 2.03 + vec3(1.7, 2.3, 0.9);
      amplitude *= 0.48;
    }
    return value;
  }

  void main() {
    vec3 samplePosition = position * (2.6 + uDetail * 0.32) + vec3(0.0, uTime * 0.09, uMorph * 1.7);
    float organicNoise = fbm(samplePosition);
    float signal = sin((position.y * 7.0) - (uTime * 0.8) + (position.x * 3.5));
    float displacement = (organicNoise - 0.5) * (0.08 + uEnergy * 0.14) + signal * 0.018 * uEnergy;
    vec3 displaced = position + normal * displacement;
    displaced.xy *= mix(vec2(1.0), vec2(1.0 + uMorph * 0.08, 1.0 - uMorph * 0.04), 0.6);
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vec3 viewNormal = normalize(normalMatrix * normal);
    vec3 viewDirection = normalize(-mvPosition.xyz);
    vFresnel = pow(1.0 - abs(dot(viewNormal, viewDirection)), 2.1);
    vNoise = organicNoise;
    vSignal = signal * 0.5 + 0.5;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const membraneFragmentShader = `
  precision highp float;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uPulse;
  varying float vFresnel;
  varying float vNoise;
  varying float vSignal;

  void main() {
    float contour = 1.0 - smoothstep(0.02, 0.085, abs(fract(vNoise * 5.0 + uPulse) - 0.5));
    float shell = smoothstep(0.1, 0.94, vFresnel);
    float signal = smoothstep(0.72, 0.98, vSignal);
    float alpha = (shell * 0.68 + contour * 0.19 + signal * 0.13) * uOpacity;
    vec3 base = mix(uColor * 0.22, uColor, shell);
    vec3 color = mix(base, vec3(0.96, 0.98, 1.0), contour * 0.24 + signal * 0.18);
    gl_FragColor = vec4(color, alpha);
  }
`;

function IntelligentCore({
  isMobile,
  settings,
  signal,
}: {
  isMobile: boolean;
  settings: QualitySettings;
  signal: EcosystemSignal;
}) {
  const group = useRef<THREE.Group>(null);
  const membrane = useRef<THREE.ShaderMaterial>(null);
  const innerMaterial = useRef<THREE.MeshPhysicalMaterial>(null);
  const ringGroup = useRef<THREE.Group>(null);
  const [uniforms] = useState(() => ({
    uColor: { value: new THREE.Color("#79e6f2") },
    uDetail: { value: settings.membraneDetail },
    uEnergy: { value: 1 },
    uMorph: { value: 0 },
    uOpacity: { value: isMobile ? 0.4 : 0.46 },
    uPulse: { value: 0 },
    uTime: { value: 0 },
  }));
  const colorFrom = useMemo(() => new THREE.Color(), []);
  const colorTo = useMemo(() => new THREE.Color(), []);
  const colorTarget = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock }, delta) => {
    if (!group.current || !membrane.current || !innerMaterial.current || !ringGroup.current) return;
    const { progress, transition } = narrativeMix(signal);
    const rawEnergy = signal.current.state === "hero" ? 1 - progress : 0;
    colorFrom.set(transition.fromColor);
    colorTo.set(transition.toColor);
    colorTarget.copy(colorFrom).lerp(colorTo, progress);

    const values = membrane.current.uniforms;
    values.uTime.value = clock.elapsedTime;
    values.uPulse.value = clock.elapsedTime * (signal.current.inspection ? 0.025 : 0.08);
    values.uMorph.value = THREE.MathUtils.damp(values.uMorph.value, progress, 3.8, delta);
    values.uEnergy.value = THREE.MathUtils.damp(
      values.uEnergy.value,
      signal.current.inspection
        ? 0.12
        : 0.28 +
            rawEnergy * 0.72 +
            Math.min(Math.abs(signal.current.velocity ?? 0), 1) * 0.1 +
            signal.current.pointerVelocity * 0.12,
      3.5,
      delta,
    );
    values.uOpacity.value = THREE.MathUtils.damp(
      values.uOpacity.value,
      signal.current.state === "contact" ? 0.46 : isMobile ? 0.4 : 0.46,
      3.6,
      delta,
    );
    values.uColor.value.lerp(colorTarget, 1 - Math.exp(-delta * 4));
    innerMaterial.current.color.lerp(colorTarget, 1 - Math.exp(-delta * 4));
    innerMaterial.current.emissive.lerp(colorTarget, 1 - Math.exp(-delta * 3.2));

    const stateScale =
      signal.current.state === "fzai"
        ? 1.18
        : signal.current.state === "consumer"
          ? 0.9
          : signal.current.state === "contact"
            ? 0.72
            : signal.current.state === "media"
              ? 0.82
              : 1;
    const nextScale = THREE.MathUtils.damp(group.current.scale.x, stateScale, 3.3, delta);
    group.current.scale.set(nextScale, nextScale * (signal.current.state === "fzai" ? 1.25 : 1.08), nextScale * 0.82);
    group.current.rotation.y += delta * (signal.current.inspection ? 0.012 : 0.04 + rawEnergy * 0.07);
    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      signal.current.state === "consumer" ? -0.18 : signal.current.state === "liqaoo" ? 0.12 : 0,
      2.8,
      delta,
    );
    ringGroup.current.rotation.x += delta * (signal.current.inspection ? 0.008 : 0.035);
    ringGroup.current.rotation.y -= delta * (signal.current.inspection ? 0.006 : 0.025);
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[0.84, settings.membraneDetail]} />
        <shaderMaterial
          ref={membrane}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          fragmentShader={membraneFragmentShader}
          side={THREE.DoubleSide}
          transparent
          uniforms={uniforms}
          vertexShader={membraneVertexShader}
        />
      </mesh>
      <mesh scale={[0.5, 0.72, 0.46]} rotation={[0.24, 0.62, 0.16]}>
        <dodecahedronGeometry args={[0.72, settings.membraneDetail > 1 ? 1 : 0]} />
        <meshPhysicalMaterial
          ref={innerMaterial}
          color="#c9f6f7"
          clearcoat={0.62}
          clearcoatRoughness={0.16}
          emissive="#79e6f2"
          emissiveIntensity={0.32}
          metalness={0.66}
          roughness={0.17}
        />
      </mesh>
      <group ref={ringGroup}>
        {[0, 1, 2].map((index) => (
          <mesh
            key={index}
            rotation={[index * 0.72 + 0.22, index * 0.56, index * 1.03]}
            scale={1 + index * 0.16}
          >
            <torusGeometry args={[1.03, 0.012 + index * 0.003, 5, settings.membraneDetail > 1 ? 96 : 48, Math.PI * 1.62]} />
            <meshBasicMaterial color="#a7eef3" depthWrite={false} opacity={0.26 - index * 0.045} transparent />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function DistantSignalField({
  count,
  signal,
}: {
  count: number;
  signal: EcosystemSignal;
}) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const positions = useMemo(() => {
    const random = deterministicRandom(0x5f3759df + count);
    const values = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      values[index * 3] = (random() - 0.5) * 13;
      values[index * 3 + 1] = (random() - 0.5) * 7.5;
      values[index * 3 + 2] = -2.5 - random() * 8;
    }
    return values;
  }, [count]);
  const phases = useMemo(() => {
    const random = deterministicRandom(0xbadc0de + count);
    return new Float32Array(Array.from({ length: count }, () => random()));
  }, [count]);
  const [uniforms] = useState(() => ({
    uColor: { value: new THREE.Color("#79e6f2") },
    uOpacity: { value: 0.3 },
    uScale: { value: 2.2 },
    uTime: { value: 0 },
  }));
  const colorFrom = useMemo(() => new THREE.Color(), []);
  const colorTo = useMemo(() => new THREE.Color(), []);
  const colorTarget = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock }, delta) => {
    if (!material.current) return;
    const { progress, transition } = narrativeMix(signal);
    colorFrom.set(transition.fromColor);
    colorTo.set(transition.toColor);
    colorTarget.copy(colorFrom).lerp(colorTo, progress);
    material.current.uniforms.uTime.value = clock.elapsedTime;
    material.current.uniforms.uColor.value.lerp(colorTarget, 1 - Math.exp(-delta * 2.2));
    material.current.uniforms.uOpacity.value = THREE.MathUtils.damp(
      material.current.uniforms.uOpacity.value,
      signal.current.state === "contact" ? 0.12 : signal.current.state === "media" ? 0.38 : 0.25,
      3,
      delta,
    );
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        depthWrite={false}
        transparent
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={`
          precision highp float;
          attribute float aPhase;
          uniform float uScale;
          uniform float uTime;
          varying float vPulse;
          void main() {
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vPulse = 0.62 + sin(uTime * 0.22 + aPhase * 18.0) * 0.28;
            gl_PointSize = uScale * vPulse * (140.0 / max(1.0, -mvPosition.z));
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          precision highp float;
          uniform vec3 uColor;
          uniform float uOpacity;
          varying float vPulse;
          void main() {
            vec2 point = gl_PointCoord - 0.5;
            float distanceToCenter = length(point);
            float dotShape = 1.0 - smoothstep(0.12, 0.5, distanceToCenter);
            float crossShape = max(
              1.0 - smoothstep(0.035, 0.1, abs(point.x)),
              1.0 - smoothstep(0.035, 0.1, abs(point.y))
            ) * (1.0 - smoothstep(0.2, 0.5, distanceToCenter));
            gl_FragColor = vec4(uColor, (dotShape * 0.7 + crossShape * 0.3) * uOpacity * vPulse);
          }
        `}
      />
    </points>
  );
}

function PerspectiveBlueprintGrid({ signal }: { signal: EcosystemSignal }) {
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.LineBasicMaterial>(null);
  const positions = useMemo(() => {
    const values: number[] = [];
    for (let x = -6; x <= 6; x += 0.6) values.push(x, 0, -6, x, 0, 3);
    for (let z = -6; z <= 3; z += 0.6) values.push(-6, 0, z, 6, 0, z);
    return new Float32Array(values);
  }, []);
  const colorTarget = useMemo(() => new THREE.Color(), []);
  const colorTo = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    if (!group.current || !material.current) return;
    const { progress, transition } = narrativeMix(signal);
    colorTo.set(transition.toColor);
    colorTarget.set(transition.fromColor).lerp(colorTo, progress);
    material.current.color.lerp(colorTarget, 1 - Math.exp(-delta * 2.4));
    material.current.opacity = THREE.MathUtils.damp(
      material.current.opacity,
      signal.current.state === "fzai" || signal.current.state === "liqaoo" || signal.current.state === "practice" ? 0.17 : 0.075,
      3,
      delta,
    );
    group.current.position.z = THREE.MathUtils.damp(group.current.position.z, signal.current.state === "liqaoo" ? 0.35 : -0.2, 2.5, delta);
  });

  return (
    <group ref={group} position={[0, -2.18, -0.2]} rotation={[0, 0, 0]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial ref={material} color="#79e6f2" depthWrite={false} opacity={0.08} transparent />
      </lineSegments>
    </group>
  );
}

function ConstructionEnvelope({ signal }: { signal: EcosystemSignal }) {
  const group = useRef<THREE.LineSegments>(null);
  const material = useRef<THREE.LineBasicMaterial>(null);
  const positions = useMemo(() => {
    const values: number[] = [];
    for (let frame = 0; frame < 5; frame += 1) {
      const width = 1.25 + frame * 0.44;
      const height = 1.48 + frame * 0.34;
      const depth = -0.8 + frame * 0.36;
      const corners: readonly (readonly [number, number, number])[] = [
        [-width, -height, depth],
        [width, -height, depth],
        [width, height, depth],
        [-width, height, depth],
      ];
      for (let index = 0; index < 4; index += 1) values.push(...corners[index], ...corners[(index + 1) % 4]);
    }
    values.push(-2.4, 0, 0, 2.4, 0, 0, 0, -2.1, 0, 0, 2.1, 0);
    return new Float32Array(values);
  }, []);
  const colorTarget = useMemo(() => new THREE.Color(), []);
  const colorTo = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    if (!group.current || !material.current) return;
    const { progress, transition } = narrativeMix(signal);
    colorTo.set(transition.toColor);
    colorTarget.set(transition.fromColor).lerp(colorTo, progress);
    material.current.color.lerp(colorTarget, 1 - Math.exp(-delta * 3));
    material.current.opacity = THREE.MathUtils.damp(
      material.current.opacity,
      signal.current.state === "fzai" ? 0.24 : signal.current.state === "contact" ? 0.08 : 0.13,
      3,
      delta,
    );
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, signal.current.state === "liqaoo" ? -0.18 : 0.08, 2.8, delta);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, signal.current.state === "consumer" ? -0.08 : 0, 2.8, delta);
  });

  return (
    <lineSegments ref={group} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial ref={material} color="#79e6f2" depthWrite={false} opacity={0.13} transparent />
    </lineSegments>
  );
}

function ForegroundFragments({
  count,
  signal,
}: {
  count: number;
  signal: EcosystemSignal;
}) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const material = useRef<THREE.MeshBasicMaterial>(null);
  const matrix = useMemo(() => new THREE.Matrix4(), []);
  const position = useMemo(() => new THREE.Vector3(), []);
  const quaternion = useMemo(() => new THREE.Quaternion(), []);
  const rotation = useMemo(() => new THREE.Euler(), []);
  const scale = useMemo(() => new THREE.Vector3(), []);
  const seeds = useMemo(() => {
    const random = deterministicRandom(0xf00d + count);
    return Array.from({ length: count }, () => ({
      phase: random() * Math.PI * 2,
      side: random() > 0.5 ? 1 : -1,
      speed: 0.06 + random() * 0.08,
      x: 2.4 + random() * 2.4,
      y: (random() - 0.5) * 4,
      z: 2.2 + random() * 1.5,
    }));
  }, [count]);
  const colorTarget = useMemo(() => new THREE.Color(), []);
  const colorTo = useMemo(() => new THREE.Color(), []);

  useLayoutEffect(() => {
    mesh.current?.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  }, []);

  useFrame(({ clock }, delta) => {
    if (!mesh.current || !material.current) return;
    const { progress, transition } = narrativeMix(signal);
    seeds.forEach((seed, index) => {
      const drift = (clock.elapsedTime * seed.speed + seed.phase) % (Math.PI * 2);
      position.set(seed.side * seed.x, seed.y + Math.sin(drift) * 0.5, seed.z + Math.cos(drift) * 0.35);
      rotation.set(drift * 0.2, drift * 0.35, drift * 0.14);
      quaternion.setFromEuler(rotation);
      const size = 0.55 + index * 0.025;
      scale.set(size, 1.2 + size, size * 0.6);
      matrix.compose(position, quaternion, scale);
      mesh.current?.setMatrixAt(index, matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    colorTo.set(transition.toColor);
    colorTarget.set(transition.fromColor).lerp(colorTo, progress);
    material.current.color.lerp(colorTarget, 1 - Math.exp(-delta * 2.5));
    material.current.opacity = THREE.MathUtils.damp(
      material.current.opacity,
      signal.current.state === "hero" || signal.current.state === "media" ? 0.12 : 0.055,
      2.5,
      delta,
    );
  });

  if (count === 0) return null;
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry args={[0.07, 0.28, 0.025]} />
      <meshBasicMaterial ref={material} color="#79e6f2" depthWrite={false} opacity={0.08} transparent />
    </instancedMesh>
  );
}

function SpatialRig({
  isMobile,
  settings,
  signal,
}: {
  isMobile: boolean;
  settings: QualitySettings;
  signal: EcosystemSignal;
}) {
  const rig = useRef<THREE.Group>(null);
  const nodes = useRef(
    Array.from({ length: settings.nodeCount }, () => new THREE.Vector3()),
  );

  useFrame((_, delta) => {
    if (!rig.current) return;
    const { from, progress, to } = mixPose(signal);
    const positionX = THREE.MathUtils.lerp(from.rigPosition[0], to.rigPosition[0], progress);
    const positionY = THREE.MathUtils.lerp(from.rigPosition[1], to.rigPosition[1], progress);
    const positionZ = THREE.MathUtils.lerp(from.rigPosition[2], to.rigPosition[2], progress);
    const rotationX = THREE.MathUtils.lerp(from.rigRotation[0], to.rigRotation[0], progress);
    const rotationY = THREE.MathUtils.lerp(from.rigRotation[1], to.rigRotation[1], progress);
    const rotationZ = THREE.MathUtils.lerp(from.rigRotation[2], to.rigRotation[2], progress);
    const poseScale = THREE.MathUtils.lerp(from.rigScale, to.rigScale, progress) * (signal.current.inspection ? 1.08 : 1);
    const hoverEnvelope =
      !isMobile &&
      signal.current.state === "hero" &&
      signal.current.pointerActive
        ? 1 - smoothProgress(signal.current.progress) * 0.72
        : 0;
    const pointerX = signal.current.pointerX * hoverEnvelope;
    const pointerY = signal.current.pointerY * hoverEnvelope;
    const pointerStrength = signal.current.pointerStrength * hoverEnvelope;
    const damping = hoverEnvelope > 0 ? 8.5 : 4.8;

    rig.current.position.x = THREE.MathUtils.damp(
      rig.current.position.x,
      (isMobile ? positionX * 0.18 : positionX) + pointerX * 0.36,
      damping,
      delta,
    );
    rig.current.position.y = THREE.MathUtils.damp(
      rig.current.position.y,
      (isMobile ? positionY - 0.18 : positionY) - pointerY * 0.2,
      damping,
      delta,
    );
    rig.current.position.z = THREE.MathUtils.damp(
      rig.current.position.z,
      positionZ + pointerStrength * 0.16,
      damping,
      delta,
    );
    rig.current.rotation.x = THREE.MathUtils.damp(
      rig.current.rotation.x,
      rotationX - pointerY * 0.16,
      damping,
      delta,
    );
    rig.current.rotation.y = THREE.MathUtils.damp(
      rig.current.rotation.y,
      rotationY + pointerX * 0.28,
      damping,
      delta,
    );
    rig.current.rotation.z = THREE.MathUtils.damp(
      rig.current.rotation.z,
      rotationZ - pointerX * pointerY * 0.032,
      damping,
      delta,
    );
    const interactiveScale = poseScale * (1 + pointerStrength * 0.035);
    const nextScale = THREE.MathUtils.damp(
      rig.current.scale.x,
      isMobile ? interactiveScale * 0.86 : interactiveScale,
      damping,
      delta,
    );
    rig.current.scale.setScalar(nextScale);
  });

  return (
    <group ref={rig}>
      <ConstructionEnvelope signal={signal} />
      <DataFilaments currentPositions={nodes} settings={settings} signal={signal} />
      <FragmentFamily count={settings.ribCount} family="rib" signal={signal} />
      <FragmentFamily count={settings.plateCount} family="plate" signal={signal} />
      <FragmentFamily count={settings.nodeCount} currentPositions={nodes} family="node" signal={signal} />
      <IntelligentCore isMobile={isMobile} settings={settings} signal={signal} />
    </group>
  );
}

function NarrativeLighting({
  environment,
  signal,
}: {
  environment: boolean;
  signal: EcosystemSignal;
}) {
  const ambient = useRef<THREE.AmbientLight>(null);
  const key = useRef<THREE.SpotLight>(null);
  const rim = useRef<THREE.PointLight>(null);
  const fill = useRef<THREE.PointLight>(null);
  const colorTarget = useMemo(() => new THREE.Color(), []);
  const colorTo = useMemo(() => new THREE.Color(), []);
  const fillColor = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    if (!ambient.current || !key.current || !rim.current || !fill.current) return;
    const { from, progress, to, transition } = mixPose(signal);
    const hoverEnvelope =
      signal.current.state === "hero" && signal.current.pointerActive
        ? 1 - smoothProgress(signal.current.progress) * 0.72
        : 0;
    const pointerX = signal.current.pointerX * hoverEnvelope;
    const pointerY = signal.current.pointerY * hoverEnvelope;
    const pointerEnergy =
      (signal.current.pointerStrength +
        signal.current.pointerVelocity * 0.3) *
      hoverEnvelope;
    const lightDamping = hoverEnvelope > 0 ? 6.5 : 3;
    const lightPositionDamping = hoverEnvelope > 0 ? 7.5 : 4;
    colorTo.set(transition.toColor);
    colorTarget.set(transition.fromColor).lerp(colorTo, progress);
    key.current.color.lerp(colorTarget, 1 - Math.exp(-delta * 3));
    rim.current.color.lerp(colorTarget, 1 - Math.exp(-delta * 2.6));
    fillColor.copy(colorTarget).offsetHSL(0.08, -0.16, 0.04);
    fill.current.color.lerp(fillColor, 1 - Math.exp(-delta * 2.4));
    key.current.intensity = THREE.MathUtils.damp(
      key.current.intensity,
      THREE.MathUtils.lerp(
        from.keyIntensity,
        to.keyIntensity,
        progress,
      ) +
        pointerEnergy * 0.75,
      lightDamping,
      delta,
    );
    rim.current.intensity = THREE.MathUtils.damp(
      rim.current.intensity,
      THREE.MathUtils.lerp(
        from.rimIntensity,
        to.rimIntensity,
        progress,
      ) +
        pointerEnergy * 0.42,
      lightDamping,
      delta,
    );
    fill.current.intensity = THREE.MathUtils.damp(
      fill.current.intensity,
      (signal.current.state === "consumer"
        ? 3.4
        : signal.current.state === "contact"
          ? 2.8
          : 2.1) +
        pointerEnergy * 0.24,
      lightDamping,
      delta,
    );
    key.current.position.x = THREE.MathUtils.damp(
      key.current.position.x,
      3.8 + pointerX * 1.05,
      lightPositionDamping,
      delta,
    );
    key.current.position.y = THREE.MathUtils.damp(
      key.current.position.y,
      4.8 - pointerY * 0.7,
      lightPositionDamping,
      delta,
    );
    rim.current.position.x = THREE.MathUtils.damp(
      rim.current.position.x,
      -4.2 + pointerX * 0.46,
      lightPositionDamping,
      delta,
    );
    fill.current.position.x = THREE.MathUtils.damp(
      fill.current.position.x,
      0.2 - pointerX * 0.4,
      lightPositionDamping,
      delta,
    );
    ambient.current.intensity = THREE.MathUtils.damp(ambient.current.intensity, signal.current.state === "contact" ? 0.56 : 0.28, 3, delta);
  });

  return (
    <>
      <ambientLight ref={ambient} color="#cfdad8" intensity={0.28} />
      <spotLight ref={key} angle={0.52} color="#79e6f2" intensity={5.4} penumbra={0.82} position={[3.8, 4.8, 5.2]} />
      <pointLight ref={rim} color="#858cff" intensity={3.4} position={[-4.2, -1.4, 2.2]} />
      <pointLight ref={fill} color="#f4a85d" intensity={2.1} position={[0.2, -3.2, 4.4]} />
      {environment ? (
        <Environment resolution={64} frames={1}>
          <Lightformer color="#d7fbff" intensity={2.8} position={[0, 4, -2]} rotation={[Math.PI / 2, 0, 0]} scale={[6, 1, 1]} />
          <Lightformer color="#7188ff" intensity={2.2} position={[-4, 0, 2]} rotation={[0, Math.PI / 2, 0]} scale={[4, 1, 1]} />
          <Lightformer color="#f0ad69" intensity={1.4} position={[4, -1, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[3, 1, 1]} />
        </Environment>
      ) : null}
    </>
  );
}

function SceneAtmosphere({ signal }: { signal: EcosystemSignal }) {
  const colorTarget = useMemo(() => new THREE.Color("#080a0c"), []);

  useFrame(({ gl, scene }, delta) => {
    const { from, progress, to } = mixPose(signal);
    const fog = scene.fog;
    if (fog instanceof THREE.FogExp2) {
      fog.density = THREE.MathUtils.damp(fog.density, THREE.MathUtils.lerp(from.fogDensity, to.fogDensity, progress), 2.5, delta);
      colorTarget.set(signal.current.state === "consumer" ? "#120d09" : signal.current.state === "liqaoo" ? "#080b18" : "#080a0c");
      fog.color.lerp(colorTarget, 1 - Math.exp(-delta * 2.2));
    }
    gl.toneMappingExposure = THREE.MathUtils.damp(
      gl.toneMappingExposure,
      THREE.MathUtils.lerp(from.exposure, to.exposure, progress),
      2.5,
      delta,
    );
  });

  return <fogExp2 attach="fog" args={["#080a0c", 0.05]} />;
}

function CameraRig({
  isMobile,
  signal,
}: {
  isMobile: boolean;
  signal: EcosystemSignal;
}) {
  const target = useMemo(() => new THREE.Vector3(), []);
  const targetPosition = useMemo(() => new THREE.Vector3(), []);
  const roll = useRef(0);

  useFrame(({ camera }, delta) => {
    const { from, progress, to } = mixPose(signal);
    const hoverEnvelope =
      !isMobile &&
      signal.current.state === "hero" &&
      signal.current.pointerActive
        ? 1 - smoothProgress(signal.current.progress) * 0.72
        : 0;
    const pointerX = signal.current.pointerX * hoverEnvelope;
    const pointerY = signal.current.pointerY * hoverEnvelope;
    targetPosition.set(
      THREE.MathUtils.lerp(from.cameraPosition[0], to.cameraPosition[0], progress) * (isMobile ? 0.22 : 1) - pointerX * 0.05,
      THREE.MathUtils.lerp(from.cameraPosition[1], to.cameraPosition[1], progress) + pointerY * 0.035,
      THREE.MathUtils.lerp(from.cameraPosition[2], to.cameraPosition[2], progress) + (isMobile ? 0.9 : 0),
    );
    target.set(
      THREE.MathUtils.lerp(from.cameraTarget[0], to.cameraTarget[0], progress) * (isMobile ? 0.18 : 1) + pointerX * 0.1,
      THREE.MathUtils.lerp(from.cameraTarget[1], to.cameraTarget[1], progress) - (isMobile ? 0.12 : 0) - pointerY * 0.07,
      THREE.MathUtils.lerp(from.cameraTarget[2], to.cameraTarget[2], progress),
    );
    const damping = hoverEnvelope > 0 ? 7 : 4.2;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPosition.x, damping, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPosition.y, damping, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPosition.z, 2.8, delta);
    camera.lookAt(target);
    roll.current = THREE.MathUtils.damp(roll.current, THREE.MathUtils.lerp(from.roll, to.roll, progress), 2.8, delta);
    camera.rotateZ(roll.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      const desiredFov = THREE.MathUtils.lerp(from.fov, to.fov, progress) + (isMobile ? 7 : 0);
      const nextFov = THREE.MathUtils.damp(camera.fov, desiredFov, 2.6, delta);
      if (Math.abs(nextFov - camera.fov) > 0.005) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}

function EcosystemWorld({
  isMobile,
  quality,
}: {
  isMobile: boolean;
  quality: SceneQuality;
}) {
  const ecosystemState = useEcosystemState();
  const signal = useEcosystemSignal(ecosystemState);
  const settings = qualitySettings[quality];
  const mobileSettings = isMobile
    ? {
        ...settings,
        carrierCount: Math.min(settings.carrierCount, 6),
        curveSegments: Math.min(settings.curveSegments, 6),
        fieldPoints: Math.min(settings.fieldPoints, 46),
        filamentPairs: Math.min(settings.filamentPairs, 28),
        foregroundCount: 0,
        nodeCount: Math.min(settings.nodeCount, 18),
        plateCount: Math.min(settings.plateCount, 18),
        ribCount: Math.min(settings.ribCount, 40),
      }
    : settings;

  return (
    <>
      <SceneAtmosphere signal={signal} />
      <NarrativeLighting environment={mobileSettings.environment && !isMobile} signal={signal} />
      <DistantSignalField count={mobileSettings.fieldPoints} signal={signal} />
      <PerspectiveBlueprintGrid signal={signal} />
      <SpatialRig key={`${quality}-${isMobile ? "mobile" : "desktop"}`} isMobile={isMobile} settings={mobileSettings} signal={signal} />
      <ForegroundFragments count={mobileSettings.foregroundCount} signal={signal} />
      <CameraRig isMobile={isMobile} signal={signal} />
    </>
  );
}

function AdaptiveQuality({
  isMobile,
  onPerformanceFactor,
  quality,
}: {
  isMobile: boolean;
  onPerformanceFactor: (factor: number) => void;
  quality: SceneQuality;
}) {
  const setDpr = useThree((state) => state.setDpr);
  const maximum = isMobile
    ? 1.05
    : quality === "high"
      ? 1.35
      : quality === "medium"
        ? 1.15
        : 0.95;

  return (
    <PerformanceMonitor
      flipflops={4}
      factor={0.72}
      onChange={({ factor }) => {
        setDpr(Math.min(maximum, 0.78 + factor * (maximum - 0.7)));
        onPerformanceFactor(factor);
      }}
      onFallback={() => {
        setDpr(0.9);
        onPerformanceFactor(0);
      }}
    />
  );
}

function SceneWarmup({ onReady }: { onReady: () => void }) {
  const { camera, gl, scene } = useThree();
  const compiled = useRef(false);
  const renderedFrames = useRef(0);
  const signaled = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const prepare = async () => {
      try {
        await gl.compileAsync(scene, camera);
      } catch {
        try {
          gl.compile(scene, camera);
        } catch {
          // Rendering remains the source of truth if eager compilation is unavailable.
        }
      }

      if (!cancelled) compiled.current = true;
    };

    void prepare();
    return () => {
      cancelled = true;
    };
  }, [camera, gl, scene]);

  useFrame(() => {
    if (!compiled.current || signaled.current) return;
    renderedFrames.current += 1;
    if (renderedFrames.current < 3) return;

    signaled.current = true;
    onReady();
  });

  return null;
}

export default function EcosystemScene({
  active,
  isMobile,
  onPerformanceFactor,
  onReady,
  quality,
}: EcosystemSceneProps) {
  const dpr: [number, number] = isMobile
    ? [0.8, 1.05]
    : quality === "high"
      ? [0.9, 1.35]
      : quality === "medium"
        ? [0.82, 1.15]
        : [0.72, 0.95];

  return (
    <Canvas
      aria-hidden="true"
      className="ecosystem-scene"
      camera={{
        far: 40,
        fov: isMobile ? 50 : 43,
        near: 0.1,
        position: [0.2, 0.08, isMobile ? 8.4 : 7.2],
      }}
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      gl={{
        alpha: true,
        antialias: quality === "high" && !isMobile,
        powerPreference: "high-performance",
      }}
      performance={{ min: 0.5 }}
      tabIndex={-1}
      onCreated={({ gl }) => {
        gl.domElement.setAttribute("aria-hidden", "true");
        gl.domElement.tabIndex = -1;
        gl.setClearColor(0x000000, 0);
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.9;
      }}
    >
      <AdaptiveQuality isMobile={isMobile} onPerformanceFactor={onPerformanceFactor} quality={quality} />
      <EcosystemWorld isMobile={isMobile} quality={quality} />
      <SceneWarmup onReady={onReady} />
    </Canvas>
  );
}
