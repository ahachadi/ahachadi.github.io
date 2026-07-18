"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import useReducedMotion from "../../hooks/useReducedMotion";
import type { EcosystemState } from "../three/EcosystemScene";

const ECOSYSTEM_STATE_EVENT = "ecosystem:state";
const ECOSYSTEM_PROGRESS_EVENT = "ecosystem:progress";

const selectors = {
  section: "[data-ecosystem], [data-ecosystem-state]",
  reveal: "[data-reveal], .motion-reveal",
  blueprintHero: "[data-blueprint-hero]",
  nameLine: "[data-name-line]",
  heroCopy: "[data-hero-copy]",
  heroActions: "[data-hero-actions]",
  projectChapter: "[data-project-chapter]",
  projectIndex: "[data-project-index]",
  projectTitle: "[data-project-title]",
  projectVisual: "[data-project-visual]",
  capabilityNode: "[data-capability-node]",
  ledgerRow: "[data-ledger-row]",
  mediaPanel: "[data-media-panel]",
  aboutPiece: "[data-about-piece]",
  contactPiece: "[data-contact-piece]",
  magnetic: "[data-magnetic]",
  ecosystemLayer: "[data-ecosystem-layer]",
} as const;

const specializedSelector = [
  selectors.blueprintHero,
  selectors.nameLine,
  selectors.heroCopy,
  selectors.heroActions,
  selectors.projectChapter,
  selectors.projectIndex,
  selectors.projectTitle,
  selectors.projectVisual,
  selectors.capabilityNode,
  selectors.ledgerRow,
  selectors.mediaPanel,
  selectors.aboutPiece,
  selectors.contactPiece,
].join(", ");

const ecosystemStates: readonly EcosystemState[] = [
  "hero",
  "personal",
  "fzai",
  "liqaa",
  "liqaoo",
  "consumer",
  "practice",
  "media",
  "about",
  "contact",
];

type EcosystemSnapshot = {
  progress: number;
  section: HTMLElement | null;
  state: EcosystemState;
};

type MeasuredSection = EcosystemSnapshot & {
  bottom: number;
  distance: number;
  top: number;
};

type EcosystemMotion = {
  direction?: number;
  velocity?: number;
};

type ChapterSignal = EcosystemMotion & {
  progress: number;
  state: EcosystemState;
};

type MotionConditions = {
  desktop?: boolean;
  finePointer?: boolean;
  mobile?: boolean;
  reduce?: boolean;
};

function isEcosystemState(value: string | undefined): value is EcosystemState {
  return Boolean(value && ecosystemStates.includes(value as EcosystemState));
}

function sectionState(section: HTMLElement): EcosystemState | null {
  const value = section.dataset.ecosystemState ?? section.dataset.ecosystem;
  return isEcosystemState(value) ? value : null;
}

function clampProgress(progress: number): number {
  return gsap.utils.clamp(0, 1, progress);
}

function elements(selector: string): HTMLElement[] {
  return gsap.utils.toArray<HTMLElement>(selector);
}

function descendants(root: HTMLElement, selector: string): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(selector));
}

/**
 * Chooses the ecosystem chapter nearest the viewport's reading line. Progress
 * begins as a chapter enters the viewport and reaches one as it resolves at
 * the top. Adjacent sections that share a scene state become one continuous
 * track, so the media state does not restart between ventures and channels.
 * The blueprint hero alone is the exception: its raw-idea state starts at zero
 * on the first frame and assembles while the visitor leaves it.
 */
function closestSectionSnapshot(sections: HTMLElement[]): EcosystemSnapshot {
  if (sections.length === 0) {
    return { progress: 0, section: null, state: "hero" };
  }

  const viewportHeight = Math.max(window.innerHeight, 1);
  const viewportAnchor = viewportHeight * 0.48;
  const bounds = sections.flatMap<
    Omit<MeasuredSection, "distance" | "progress">
  >((section) => {
    const state = sectionState(section);
    if (!state) return [];

    const rect = section.getBoundingClientRect();
    return [
      {
        bottom: rect.bottom,
        section,
        state,
        top: rect.top,
      },
    ];
  });

  const tracks = bounds.reduce<typeof bounds>((result, current) => {
    const previous = result.at(-1);
    const sameContinuousState =
      previous?.state === current.state &&
      current.top <= previous.bottom + Math.max(viewportHeight * 0.12, 48);

    if (previous && sameContinuousState) {
      previous.bottom = Math.max(previous.bottom, current.bottom);
      return result;
    }

    result.push({ ...current });
    return result;
  }, []);

  const measurements = tracks.map<MeasuredSection>((track) => {
    const height = Math.max(track.bottom - track.top, 1);
    const nearestPoint = Math.min(
      Math.max(viewportAnchor, track.top),
      track.bottom,
    );
    const isBlueprintHero = track.section?.matches(selectors.blueprintHero);
    const isProjectChapter = track.section?.matches(
      selectors.projectChapter,
    );
    const projectStart = viewportHeight * (window.innerWidth >= 768 ? 0.84 : 0.92);
    const projectEnd = viewportHeight * (window.innerWidth >= 768 ? 0.12 : 0.54);
    const progress = isBlueprintHero
      ? clampProgress(-track.top / height)
      : isProjectChapter
        ? clampProgress(
            (projectStart - track.top) /
              Math.max(projectStart - projectEnd, 1),
          )
        : clampProgress((viewportHeight - track.top) / height);

    return {
      ...track,
      distance: Math.abs(nearestPoint - viewportAnchor),
      progress,
    };
  });

  if (measurements.length === 0) {
    return { progress: 0, section: null, state: "hero" };
  }

  const nearest = measurements.reduce((current, candidate) =>
    candidate.distance < current.distance ? candidate : current,
  );

  // Chapters can intentionally share one spatial track. Divide that track's
  // local progress so each product still receives an ordered scene state.
  const sharedTrack = measurements.filter(
    (candidate) =>
      Math.abs(candidate.top - nearest.top) < 2 &&
      Math.abs(candidate.bottom - nearest.bottom) < 2,
  );

  if (sharedTrack.length === 1) return nearest;

  const sharedProgress = nearest.progress * sharedTrack.length;
  const activeIndex = Math.min(
    sharedTrack.length - 1,
    Math.floor(sharedProgress),
  );
  const active = sharedTrack[activeIndex] ?? nearest;

  return {
    progress: clampProgress(sharedProgress - activeIndex),
    section: active.section,
    state: active.state,
  };
}

function chapterVisualFrom(
  state: EcosystemState | null,
  isDesktop: boolean,
): gsap.TweenVars {
  if (state === "fzai") {
    return {
      clipPath: "inset(0 100% 0 0)",
      rotationY: isDesktop ? -4 : 0,
      scale: 1.045,
      transformOrigin: "left center",
      xPercent: isDesktop ? -4 : -2,
    };
  }

  if (state === "liqaoo") {
    return {
      clipPath: "inset(48% 0 48% 0)",
      rotationX: isDesktop ? 3 : 0,
      scale: 1.035,
      transformOrigin: "center center",
    };
  }

  if (state === "consumer") {
    return {
      clipPath: "inset(12% 10% 12% 10%)",
      rotationZ: isDesktop ? -1.25 : -0.5,
      scale: 0.94,
      transformOrigin: "center center",
    };
  }

  return {
    clipPath: "inset(0 0 16% 0)",
    scale: 0.975,
    transformOrigin: "center bottom",
  };
}

function addProjectChapterMotion(
  chapter: HTMLElement,
  isDesktop: boolean,
  onSignal: (state: EcosystemState, signal: ChapterSignal | null) => void,
) {
  const state = sectionState(chapter);
  const index = descendants(chapter, selectors.projectIndex);
  const titles = descendants(chapter, selectors.projectTitle);
  const visuals = descendants(chapter, selectors.projectVisual);
  const visualImages = visuals.flatMap((visual) =>
    Array.from(visual.querySelectorAll<HTMLElement>("img, video")),
  );
  const direction = state === "liqaoo" ? 1 : -1;
  const reportSignal = (trigger: ScrollTrigger) => {
    if (!state) return;

    onSignal(state, {
      direction: trigger.direction,
      progress: trigger.progress,
      state,
      velocity:
        trigger.getVelocity() / Math.max(window.innerHeight, 1),
    });
  };
  const timeline = gsap.timeline({
    defaults: { ease: "none", overwrite: "auto" },
    scrollTrigger: {
      trigger: chapter,
      start: isDesktop ? "top 84%" : "top 92%",
      end: isDesktop ? "top 12%" : "top 54%",
      fastScrollEnd: true,
      invalidateOnRefresh: true,
      onToggle: (trigger) => {
        if (trigger.isActive) reportSignal(trigger);
        else if (state) onSignal(state, null);
      },
      onUpdate: (trigger) => {
        if (trigger.isActive) reportSignal(trigger);
        else if (state) onSignal(state, null);
      },
      scrub: isDesktop ? 0.62 : 0.22,
    },
  });

  if (index.length > 0) {
    timeline.fromTo(
      index,
      {
        clipPath: `inset(0 ${direction < 0 ? 100 : 0}% 0 ${direction > 0 ? 100 : 0}%)`,
        xPercent: direction * 55,
      },
      { clipPath: "inset(0 0% 0 0%)", xPercent: 0, stagger: 0.045 },
      0,
    );
  }

  if (titles.length > 0) {
    timeline.fromTo(
      titles,
      {
        clipPath: "inset(0 0 100% 0)",
        letterSpacing: state === "liqaoo" ? "0.025em" : "-0.01em",
        yPercent: state === "consumer" ? -42 : 58,
      },
      {
        clipPath: "inset(0 0 0% 0)",
        letterSpacing: "inherit",
        stagger: 0.06,
        yPercent: 0,
      },
      0.04,
    );
  }

  if (visuals.length > 0) {
    timeline.fromTo(
      visuals,
      chapterVisualFrom(state, isDesktop),
      {
        clipPath: "inset(0% 0% 0% 0%)",
        rotationX: 0,
        rotationY: 0,
        rotationZ: 0,
        scale: 1,
        stagger: 0.055,
        xPercent: 0,
      },
      0.08,
    );
  }

  if (visualImages.length > 0) {
    timeline.fromTo(
      visualImages,
      { scale: state === "consumer" ? 1.035 : 1.09 },
      { scale: 1, stagger: 0.04 },
      0.08,
    );
  }
}

/**
 * Coordinates the semantic page and the single procedural blueprint scene.
 * Native scrolling remains untouched; every timeline is bounded to a content
 * region and reversible in both directions.
 */
export default function MotionController() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const sections = Array.from(new Set(elements(selectors.section)));
    const blueprintHeroes = elements(selectors.blueprintHero);
    const nameLines = elements(selectors.nameLine);
    const heroCopy = elements(selectors.heroCopy);
    const heroActions = elements(selectors.heroActions);
    const projectChapters = elements(selectors.projectChapter);
    const capabilityNodes = elements(selectors.capabilityNode);
    const ledgerRows = elements(selectors.ledgerRow);
    const mediaPanels = elements(selectors.mediaPanel);
    const aboutPieces = elements(selectors.aboutPiece);
    const contactPieces = elements(selectors.contactPiece);
    const revealElements = elements(selectors.reveal);
    const field = document.querySelector<HTMLElement>(selectors.ecosystemLayer);
    const genericRevealElements = revealElements.filter(
      (element) =>
        !element.matches(specializedSelector) &&
        !element.querySelector(specializedSelector),
    );
    const allMotionElements = Array.from(
      new Set([
        ...blueprintHeroes,
        ...nameLines,
        ...heroCopy,
        ...heroActions,
        ...projectChapters,
        ...capabilityNodes,
        ...ledgerRows,
        ...mediaPanels,
        ...aboutPieces,
        ...contactPieces,
        ...genericRevealElements,
        ...(field ? [field] : []),
      ]),
    );

    let disposed = false;
    let media: ReturnType<typeof gsap.matchMedia> | null = null;
    let publishedState: EcosystemState | null = null;
    let publishedProgress: { progress: number; state: EcosystemState } | null =
      null;
    let activeChapterSignal: ChapterSignal | null = null;
    let refreshFrame = 0;

    const publishState = (state: EcosystemState) => {
      if (publishedState === state) return;

      publishedState = state;
      document.documentElement.dataset.ecosystemState = state;
      window.dispatchEvent(
        new CustomEvent(ECOSYSTEM_STATE_EVENT, { detail: { state } }),
      );
    };

    const publishProgress = (
      state: EcosystemState,
      progress: number,
      motion: EcosystemMotion = {},
    ) => {
      const normalizedProgress = clampProgress(progress);
      if (
        publishedProgress?.state === state &&
        Math.abs(publishedProgress.progress - normalizedProgress) < 0.001
      ) {
        return;
      }

      publishedProgress = { progress: normalizedProgress, state };
      document.documentElement.dataset.ecosystemProgress =
        normalizedProgress.toFixed(4);
      window.dispatchEvent(
        new CustomEvent(ECOSYSTEM_PROGRESS_EVENT, {
          detail: {
            direction: motion.direction,
            progress: normalizedProgress,
            state,
            velocity: motion.velocity,
          },
        }),
      );
    };

    const syncEcosystem = (
      motion: EcosystemMotion = { direction: 1, velocity: 0 },
    ) => {
      if (activeChapterSignal) {
        publishState(activeChapterSignal.state);
        publishProgress(
          activeChapterSignal.state,
          activeChapterSignal.progress,
          activeChapterSignal,
        );
        return;
      }

      const snapshot = closestSectionSnapshot(sections);
      publishState(snapshot.state);
      publishProgress(snapshot.state, snapshot.progress, motion);
    };

    const updateChapterSignal = (
      state: EcosystemState,
      signal: ChapterSignal | null,
    ) => {
      if (!signal) {
        if (activeChapterSignal?.state !== state) return;
        activeChapterSignal = null;
        syncEcosystem();
        return;
      }

      activeChapterSignal = signal;
      publishState(signal.state);
      publishProgress(signal.state, signal.progress, signal);
    };

    const scheduleRefresh = () => {
      window.cancelAnimationFrame(refreshFrame);
      refreshFrame = window.requestAnimationFrame(() => {
        if (disposed) return;
        ScrollTrigger.refresh();
        syncEcosystem();
      });
    };

    const context = gsap.context(() => {
      document.documentElement.dataset.motionReady = "true";
      syncEcosystem();

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 0,
        end: "max",
        invalidateOnRefresh: true,
        onRefresh: syncEcosystem,
        onUpdate: (trigger) =>
          syncEcosystem({
            direction: trigger.direction,
            velocity:
              trigger.getVelocity() / Math.max(window.innerHeight, 1),
          }),
      });

      media = gsap.matchMedia();
      media.add(
        {
          desktop: "(min-width: 768px)",
          finePointer: "(hover: hover) and (pointer: fine)",
          mobile: "(max-width: 767px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (matchMediaContext) => {
          const conditions = (matchMediaContext.conditions ?? {}) as MotionConditions;
          const reduce = prefersReducedMotion || Boolean(conditions.reduce);
          const isDesktop = Boolean(conditions.desktop);

          if (reduce) {
            if (allMotionElements.length > 0) {
              gsap.set(allMotionElements, {
                autoAlpha: 1,
                clearProps:
                  "clip-path,filter,letter-spacing,opacity,transform,transform-origin,visibility",
              });
            }
            return;
          }

          const hero = blueprintHeroes[0];
          if (hero) {
            const entrance = gsap.timeline({
              defaults: { overwrite: "auto" },
            });

            if (field) {
              entrance.fromTo(
                field,
                { autoAlpha: 0, filter: "contrast(0.86) brightness(0.62)", scale: 1.035 },
                {
                  autoAlpha: 1,
                  duration: 0.72,
                  ease: "power2.out",
                  filter: "contrast(1) brightness(1)",
                  scale: 1,
                },
                0,
              );
            }

            entrance.fromTo(
              hero,
              { clipPath: "inset(0 0 3% 0)" },
              {
                clipPath: "inset(0 0 0% 0)",
                duration: 0.78,
                ease: "power2.out",
              },
              0,
            );

            if (nameLines.length > 0) {
              entrance.fromTo(
                nameLines,
                { clipPath: "inset(0 0 100% 0)", yPercent: 104 },
                {
                  clipPath: "inset(0 0 0% 0)",
                  duration: isDesktop ? 0.94 : 0.76,
                  ease: "power4.out",
                  stagger: 0.095,
                  yPercent: 0,
                },
                0.14,
              );
            }

            if (heroCopy.length > 0) {
              entrance.fromTo(
                heroCopy,
                { clipPath: "inset(0 100% 0 0)", x: isDesktop ? -22 : -12 },
                {
                  clipPath: "inset(0 0% 0 0)",
                  duration: 0.7,
                  ease: "power3.out",
                  stagger: 0.06,
                  x: 0,
                },
                0.38,
              );
            }

            if (heroActions.length > 0) {
              entrance.fromTo(
                heroActions,
                { clipPath: "inset(0 0 100% 0)", y: 14 },
                {
                  clipPath: "inset(0 0 0% 0)",
                  duration: 0.58,
                  ease: "power3.out",
                  stagger: 0.05,
                  y: 0,
                },
                0.58,
              );
            }

            const heroTransition = gsap.timeline({
              defaults: { ease: "none", overwrite: "auto" },
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                fastScrollEnd: true,
                invalidateOnRefresh: true,
                scrub: isDesktop ? 0.62 : 0.24,
              },
            });

            if (nameLines.length > 0) {
              heroTransition.to(
                nameLines,
                {
                  letterSpacing: isDesktop ? "-0.055em" : "-0.045em",
                  stagger: 0.025,
                  xPercent: (index) => (index % 2 === 0 ? -4 : 5),
                  yPercent: (index) => (index % 2 === 0 ? -13 : -7),
                },
                0,
              );
            }
            if (heroCopy.length > 0) {
              heroTransition.to(
                heroCopy,
                { autoAlpha: 0.38, xPercent: isDesktop ? -7 : -3, yPercent: -12 },
                0,
              );
            }
            if (heroActions.length > 0) {
              heroTransition.to(heroActions, { yPercent: -18 }, 0);
            }
          }

          projectChapters.forEach((chapter) =>
            addProjectChapterMotion(
              chapter,
              isDesktop,
              updateChapterSignal,
            ),
          );

          if (capabilityNodes.length > 0) {
            capabilityNodes.forEach((node, index) => {
              const fromRight = index % 2 === 1;
              gsap.fromTo(
                node,
                {
                  clipPath: fromRight
                    ? "inset(0 0 0 92%)"
                    : "inset(0 92% 0 0)",
                  rotationZ: fromRight ? 1.2 : -1.2,
                  x: fromRight ? 52 : -52,
                  y: (index % 3 - 1) * 12,
                },
                {
                  clipPath: "inset(0 0% 0 0%)",
                  ease: "none",
                  immediateRender: false,
                  rotationZ: 0,
                  scrollTrigger: {
                    trigger: node,
                    start: isDesktop ? "top 90%" : "top 94%",
                    end: isDesktop ? "top 66%" : "top 72%",
                    fastScrollEnd: true,
                    invalidateOnRefresh: true,
                    scrub: isDesktop ? 0.34 : 0.16,
                  },
                  x: 0,
                  y: 0,
                },
              );
            });
          }

          ledgerRows.forEach((row, index) => {
            const fromRight = index % 2 === 1;
            gsap.fromTo(
              row,
              {
                clipPath: fromRight
                  ? "inset(0 0 0 100%)"
                  : "inset(0 100% 0 0)",
                x: fromRight ? 26 : -26,
              },
              {
                clipPath: "inset(0 0% 0 0%)",
                ease: "none",
                immediateRender: false,
                x: 0,
                scrollTrigger: {
                  trigger: row,
                  start: isDesktop ? "top 91%" : "top 95%",
                  end: isDesktop ? "top 61%" : "top 70%",
                  fastScrollEnd: true,
                  invalidateOnRefresh: true,
                  scrub: isDesktop ? 0.36 : 0.18,
                },
              },
            );
          });

          if (mediaPanels.length > 0) {
            const trigger = mediaPanels[0]?.closest("section") ?? mediaPanels[0];
            const mediaTimeline = gsap.timeline({
              defaults: { ease: "none", overwrite: "auto" },
              scrollTrigger: {
                trigger,
                start: isDesktop ? "top 78%" : "top 90%",
                end: isDesktop ? "bottom 30%" : "top 38%",
                fastScrollEnd: true,
                invalidateOnRefresh: true,
                scrub: isDesktop ? 0.58 : 0.22,
              },
            });

            mediaTimeline.fromTo(
              mediaPanels,
              {
                clipPath: (index) =>
                  index % 2 === 0
                    ? "polygon(0 0, 24% 0, 10% 100%, 0 100%)"
                    : "polygon(76% 0, 100% 0, 100% 100%, 90% 100%)",
                scale: 0.965,
                xPercent: (index) => (index % 2 === 0 ? -3 : 3),
              },
              {
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                scale: 1,
                stagger: 0.07,
                xPercent: 0,
              },
            );

            const mediaImages = mediaPanels.flatMap((panel) =>
              Array.from(panel.querySelectorAll<HTMLElement>("img, video")),
            );
            if (mediaImages.length > 0) {
              mediaTimeline.fromTo(
                mediaImages,
                { scale: 1.12, xPercent: (index) => (index % 2 === 0 ? -2 : 2) },
                { scale: 1, stagger: 0.07, xPercent: 0 },
                0,
              );
            }
          }

          if (aboutPieces.length > 0) {
            const trigger = aboutPieces[0]?.closest("section") ?? aboutPieces[0];
            gsap
              .timeline({
                defaults: { ease: "none", overwrite: "auto" },
                scrollTrigger: {
                  trigger,
                  start: isDesktop ? "top 82%" : "top 92%",
                  end: isDesktop ? "center 44%" : "center 64%",
                  fastScrollEnd: true,
                  invalidateOnRefresh: true,
                  scrub: isDesktop ? 0.48 : 0.2,
                },
              })
              .fromTo(
                aboutPieces,
                {
                  clipPath: (index) =>
                    index % 2 === 0
                      ? "inset(0 14% 0 0)"
                      : "inset(0 0 14% 0)",
                  rotationZ: (index) => (index % 2 === 0 ? -0.8 : 0.45),
                  x: (index) => (index % 2 === 0 ? -34 : 34),
                  y: (index) => (index % 2 === 0 ? 18 : -10),
                },
                {
                  clipPath: "inset(0 0% 0% 0)",
                  rotationZ: 0,
                  stagger: 0.07,
                  x: 0,
                  y: 0,
                },
              );
          }

          if (contactPieces.length > 0) {
            const trigger =
              contactPieces[0]?.closest("[data-ecosystem='contact']") ??
              contactPieces[0]?.closest("section") ??
              contactPieces[0];
            gsap
              .timeline({
                defaults: { ease: "none", overwrite: "auto" },
                scrollTrigger: {
                  trigger,
                  start: isDesktop ? "top 88%" : "top 94%",
                  end: isDesktop ? "center 42%" : "center 62%",
                  fastScrollEnd: true,
                  invalidateOnRefresh: true,
                  scrub: isDesktop ? 0.65 : 0.24,
                },
              })
              .fromTo(
                contactPieces,
                {
                  clipPath: (index) =>
                    index % 2 === 0
                      ? "inset(0 18% 0 0)"
                      : "inset(0 0 0 18%)",
                  scale: 0.985,
                  x: (index) => (index % 2 === 0 ? -46 : 46),
                },
                {
                  clipPath: "inset(0 0% 0 0%)",
                  scale: 1,
                  stagger: 0.08,
                  x: 0,
                },
              );
          }

          // Case-study pages keep a restrained construction-axis wipe instead
          // of inheriting the homepage's cinematic chapter choreography.
          genericRevealElements.forEach((element, index) => {
            gsap.fromTo(
              element,
              {
                clipPath:
                  index % 2 === 0
                    ? "inset(0 0 14% 0)"
                    : "inset(0 8% 0 0)",
                scale: 0.988,
                transformOrigin: index % 2 === 0 ? "bottom" : "left",
              },
              {
                clipPath: "inset(0 0% 0% 0)",
                ease: "none",
                immediateRender: false,
                scale: 1,
                scrollTrigger: {
                  trigger: element,
                  start: isDesktop ? "top 92%" : "top 95%",
                  end: isDesktop ? "top 71%" : "top 78%",
                  fastScrollEnd: true,
                  invalidateOnRefresh: true,
                  scrub: isDesktop ? 0.3 : 0.15,
                },
              },
            );
          });

          if (conditions.finePointer) {
            const cleanups: Array<() => void> = [];
            elements(selectors.magnetic).forEach((target) => {
              const moveX = gsap.quickTo(target, "x", {
                duration: 0.32,
                ease: "power3.out",
              });
              const moveY = gsap.quickTo(target, "y", {
                duration: 0.32,
                ease: "power3.out",
              });
              const handleMove = (event: PointerEvent) => {
                const rect = target.getBoundingClientRect();
                moveX((event.clientX - (rect.left + rect.width / 2)) * 0.12);
                moveY((event.clientY - (rect.top + rect.height / 2)) * 0.12);
              };
              const handleLeave = () => {
                moveX(0);
                moveY(0);
              };

              target.addEventListener("pointermove", handleMove);
              target.addEventListener("pointerleave", handleLeave);
              cleanups.push(() => {
                target.removeEventListener("pointermove", handleMove);
                target.removeEventListener("pointerleave", handleLeave);
                gsap.killTweensOf(target);
                gsap.set(target, { clearProps: "transform" });
              });
            });

            return () => cleanups.forEach((cleanup) => cleanup());
          }
        },
      );
    }, document.body);

    const handleAssetLoad = () => scheduleRefresh();
    const resizeObserver = new ResizeObserver(scheduleRefresh);
    resizeObserver.observe(document.body);
    document.addEventListener("load", handleAssetLoad, true);
    window.addEventListener("orientationchange", scheduleRefresh);
    window.addEventListener("resize", scheduleRefresh, { passive: true });

    void document.fonts.ready.then(() => {
      if (!disposed) scheduleRefresh();
    });
    scheduleRefresh();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(refreshFrame);
      document.removeEventListener("load", handleAssetLoad, true);
      window.removeEventListener("orientationchange", scheduleRefresh);
      window.removeEventListener("resize", scheduleRefresh);
      resizeObserver.disconnect();
      activeChapterSignal = null;
      media?.revert();
      context.revert();
      delete document.documentElement.dataset.motionReady;
      delete document.documentElement.dataset.ecosystemState;
      delete document.documentElement.dataset.ecosystemProgress;
    };
  }, [pathname, prefersReducedMotion]);

  return null;
}
