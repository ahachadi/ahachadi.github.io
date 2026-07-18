"use client";

import { useState } from "react";

type FzaiEvidenceMapProps = {
  copy?: FzaiEvidenceMapCopy;
  contributions: readonly string[];
};

export type FzaiEvidenceMapCopy = {
  authenticatedProduct: string;
  boundariesLabel: string;
  description: string;
  fallbackBoundary: string;
  heading: string;
  inspect: string;
  modules: readonly [string, string, string, string];
  storageBoundary: string;
  title: string;
};

const defaultCopy: FzaiEvidenceMapCopy = {
  authenticatedProduct: "Authenticated web product",
  boundariesLabel: "Verified FZAI system boundaries",
  description:
    "Select a verified implementation boundary. The diagram does not make claims about production scale or business outcomes.",
  fallbackBoundary: "Server-side AI with explicit demo fallbacks",
  heading: "Verified system view",
  inspect: "Inspect",
  modules: [
    "Identity & access",
    "Nutrition & recipes",
    "Workouts & coaching",
    "Private data & media",
  ],
  storageBoundary: "Supabase auth · RLS · private storage",
  title: "One authenticated workspace.",
};

export default function FzaiEvidenceMap({
  copy = defaultCopy,
  contributions,
}: FzaiEvidenceMapProps) {
  const modules = [
    { contributionIndex: 0, label: copy.modules[0] },
    { contributionIndex: 1, label: copy.modules[1] },
    { contributionIndex: 2, label: copy.modules[2] },
    { contributionIndex: 4, label: copy.modules[3] },
  ] as const;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeModule = modules[activeIndex] ?? modules[0];
  const activeDetail =
    contributions[activeModule.contributionIndex] ?? contributions[0] ?? "";

  return (
    <section
      className="case-study-evidence-map"
      aria-labelledby="fzai-evidence-map-title"
    >
      <div className="case-study-evidence-map__heading">
        <p className="case-study-section-label">{copy.heading}</p>
        <h2 id="fzai-evidence-map-title">{copy.title}</h2>
        <p>{copy.description}</p>
      </div>

      <div className="case-study-evidence-map__system">
        <div
          className="case-study-evidence-map__core"
          aria-live="polite"
          data-active-module={activeIndex}
        >
          <span>{copy.authenticatedProduct}</span>
          <strong>FZAI</strong>
          <small>{activeModule.label}</small>
          <p>{activeDetail}</p>
        </div>

        <div
          className="case-study-evidence-map__modules"
          aria-label={copy.boundariesLabel}
        >
          {modules.map((module, index) => (
            <button
              aria-pressed={activeIndex === index}
              data-cursor-label={copy.inspect}
              key={module.label}
              type="button"
              onClick={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onPointerEnter={() => setActiveIndex(index)}
            >
              <span aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {module.label}
            </button>
          ))}
        </div>

        <div className="case-study-evidence-map__boundaries">
          <span>{copy.storageBoundary}</span>
          <span>{copy.fallbackBoundary}</span>
        </div>
      </div>
    </section>
  );
}
