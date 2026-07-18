export type SceneQuality = "low" | "medium" | "high";

export type SceneCapabilitySnapshot = {
  coarsePointer: boolean;
  deviceMemory?: number;
  devicePixelRatio: number;
  height: number;
  reducedMotion: boolean;
  touchPoints: number;
  width: number;
};

export type AdaptiveQualityState = {
  highFactorStreak: number;
  lastChangeAt: number;
  lowFactorStreak: number;
  quality: SceneQuality;
};

const qualityOrder: readonly SceneQuality[] = ["low", "medium", "high"];
const DOWNGRADE_FACTOR = 0.58;
const UPGRADE_FACTOR = 0.9;
const DOWNGRADE_STREAK = 2;
const UPGRADE_STREAK = 10;
const DOWNGRADE_COOLDOWN_MS = 2_500;
const UPGRADE_COOLDOWN_MS = 8_000;

function qualityIndex(quality: SceneQuality): number {
  return qualityOrder.indexOf(quality);
}

export function constrainSceneQuality(
  quality: SceneQuality,
  ceiling: SceneQuality,
): SceneQuality {
  return qualityOrder[Math.min(qualityIndex(quality), qualityIndex(ceiling))];
}

function previousQuality(quality: SceneQuality): SceneQuality {
  return qualityOrder[Math.max(0, qualityIndex(quality) - 1)];
}

function nextQuality(
  quality: SceneQuality,
  ceiling: SceneQuality,
): SceneQuality {
  return qualityOrder[
    Math.min(qualityIndex(ceiling), qualityIndex(quality) + 1)
  ];
}

/**
 * Chooses a cautious initial tier from information available before the
 * renderer is mounted. This deliberately treats touch and coarse pointers as
 * one signal among several instead of assuming every touch device is weak.
 */
export function selectInitialSceneQuality({
  coarsePointer,
  deviceMemory,
  devicePixelRatio,
  height,
  reducedMotion,
  touchPoints,
  width,
}: SceneCapabilitySnapshot): SceneQuality {
  if (reducedMotion) return "low";
  if (deviceMemory !== undefined && deviceMemory <= 2) return "low";

  const shortestSide = Math.min(width, height);
  const pixelArea = Math.max(1, width) * Math.max(1, height);
  const touchDevice = coarsePointer || touchPoints > 0;
  let score = 2;

  if (shortestSide < 560 || pixelArea < 520_000) score -= 1;
  if (width < 1_280) score -= 1;
  if (touchDevice && shortestSide < 900) score -= 1;
  if (devicePixelRatio >= 1.75) score -= 1;
  if (deviceMemory !== undefined && deviceMemory <= 4) score -= 1;

  return qualityOrder[Math.max(0, Math.min(qualityOrder.length - 1, score))];
}

export function createAdaptiveQualityState(
  quality: SceneQuality,
  now = 0,
): AdaptiveQualityState {
  return {
    highFactorStreak: 0,
    lastChangeAt: now,
    lowFactorStreak: 0,
    quality,
  };
}

/**
 * Performance samples must remain outside a wide neutral band for multiple
 * observations before the tier changes. Upgrades are slower than downgrades,
 * and never exceed the capability-selected ceiling.
 */
export function adaptSceneQuality(
  state: AdaptiveQualityState,
  factor: number,
  now: number,
  ceiling: SceneQuality,
): AdaptiveQualityState {
  const normalizedFactor = Math.max(0, Math.min(1, factor));
  const downgradeCooldownComplete =
    now - state.lastChangeAt >= DOWNGRADE_COOLDOWN_MS;
  const upgradeCooldownComplete =
    now - state.lastChangeAt >= UPGRADE_COOLDOWN_MS;
  const lowFactorStreak =
    normalizedFactor <= DOWNGRADE_FACTOR ? state.lowFactorStreak + 1 : 0;
  const highFactorStreak =
    normalizedFactor >= UPGRADE_FACTOR ? state.highFactorStreak + 1 : 0;

  if (
    downgradeCooldownComplete &&
    lowFactorStreak >= DOWNGRADE_STREAK &&
    state.quality !== "low"
  ) {
    return {
      highFactorStreak: 0,
      lastChangeAt: now,
      lowFactorStreak: 0,
      quality: previousQuality(state.quality),
    };
  }

  if (
    upgradeCooldownComplete &&
    highFactorStreak >= UPGRADE_STREAK &&
    qualityIndex(state.quality) < qualityIndex(ceiling)
  ) {
    return {
      highFactorStreak: 0,
      lastChangeAt: now,
      lowFactorStreak: 0,
      quality: nextQuality(state.quality, ceiling),
    };
  }

  return {
    ...state,
    highFactorStreak,
    lowFactorStreak,
  };
}

export function isSceneQuality(value: unknown): value is SceneQuality {
  return (
    typeof value === "string" &&
    qualityOrder.includes(value as SceneQuality)
  );
}
