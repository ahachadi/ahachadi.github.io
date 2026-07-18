import Image from "next/image";
import Link from "next/link";

import FzaiEvidenceMap from "@/components/sections/FzaiEvidenceMap";
import {
  getLocaleContent,
  getLocalizedProject,
  localizePath,
  type Locale,
  type LocalizedProject,
  type ProjectStatusKey,
} from "@/data/localization";
import {
  getNextProject,
  projects,
  type PortfolioLink,
  type PortfolioProject,
  type ProjectVisual,
} from "@/data/portfolio";

type CaseStudyPageProps = {
  project: PortfolioProject;
  locale: Locale;
};

const flagshipIds = ["fzai", "liqaoo", "consumer-product"] as const;

function statusKeyFor(project: PortfolioProject): ProjectStatusKey {
  if (project.status === "Live") return "live";
  if (project.status === "In development") return "inDevelopment";
  return "concept";
}

function ExternalProjectLink({
  link,
  label,
  cursorLabel,
}: {
  link: PortfolioLink;
  label?: string | null;
  cursorLabel: string;
}) {
  return (
    <a
      className={`case-study-link case-study-link--${link.kind}`}
      data-cursor-label={cursorLabel}
      href={link.href}
      target="_blank"
      rel="noreferrer"
    >
      <span>{label ?? link.label}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function ProjectVisualFigure({
  visual,
  priority = false,
  alt,
}: {
  visual: ProjectVisual;
  priority?: boolean;
  alt?: string;
}) {
  return (
    <figure
      className={`case-study-visual case-study-visual--${visual.kind}`}
      data-project-visual
    >
      <div className="case-study-visual__frame">
        <Image
          className="case-study-visual__image"
          src={visual.src}
          alt={alt ?? visual.alt}
          width={visual.width}
          height={visual.height}
          sizes={
            visual.kind === "mobile"
              ? "(max-width: 767px) 72vw, 390px"
              : "(max-width: 767px) 100vw, 1200px"
          }
          priority={priority}
        />
      </div>
      {visual.caption ? (
        <figcaption className="case-study-visual__caption">
          {visual.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function DisclosureVisual({
  project,
  buildingLabel,
  selectedWorkLabel,
}: {
  project: PortfolioProject;
  buildingLabel: string;
  selectedWorkLabel: string;
}) {
  return (
    <div
      className="case-study-disclosure-visual"
      aria-hidden="true"
      data-confidential={project.confidential ? "true" : "false"}
    >
      <span className="case-study-disclosure-visual__orbit" />
      <span className="case-study-disclosure-visual__orbit" />
      <span className="case-study-disclosure-visual__core" />
      <span className="case-study-disclosure-visual__label">
        {project.comingSoon ? buildingLabel : selectedWorkLabel}
      </span>
    </div>
  );
}

function getEcosystemState(project: PortfolioProject) {
  if (project.id === "consumer-product") return "consumer";
  if (["fzai", "liqaa", "liqaoo"].includes(project.id)) return project.id;
  return undefined;
}

function getLocalizedNextProject(
  project: PortfolioProject,
  locale: Locale,
): PortfolioProject {
  if (locale === "en") return getNextProject(project);

  const index = flagshipIds.indexOf(
    project.id as (typeof flagshipIds)[number],
  );
  const nextId = flagshipIds[(index + 1) % flagshipIds.length];
  return (
    projects.find((candidate) => candidate.id === nextId) ??
    project
  );
}

function textValue(
  localized: LocalizedProject | undefined,
  fallback: string,
  key: keyof Pick<
    LocalizedProject,
    | "name"
    | "category"
    | "audience"
    | "summary"
    | "problem"
    | "role"
    | "challenge"
  >,
): string {
  return localized?.[key] ?? fallback;
}

export default function CaseStudyPage({
  project,
  locale,
}: CaseStudyPageProps) {
  const copy = getLocaleContent(locale);
  const labels = copy.caseStudy;
  const localized = flagshipIds.includes(
    project.id as (typeof flagshipIds)[number],
  )
    ? getLocalizedProject(project, locale)
    : undefined;
  const [primaryVisual, ...galleryVisuals] = project.visuals;
  const nextProject = getLocalizedNextProject(project, locale);
  const localizedNext = flagshipIds.includes(
    nextProject.id as (typeof flagshipIds)[number],
  )
    ? getLocalizedProject(nextProject, locale)
    : undefined;
  const ecosystemState = getEcosystemState(project);
  const statusKey = localized?.status ?? statusKeyFor(project);
  const status = copy.statuses[statusKey];
  const contributions = localized?.contributions ?? project.contributions;
  const technicalApproach =
    localized?.technicalApproach ?? project.technicalApproach;
  const limitations = localized?.limitations ?? project.limitations;
  const result = localized?.result ?? project.result;

  return (
    <main
      className="case-study-page"
      id="main-content"
      data-project={project.id}
      data-ecosystem={ecosystemState}
    >
      <article className="case-study">
        <nav
          className="case-study-back"
          aria-label={labels.navigationLabel}
        >
          <Link
            data-cursor-label={copy.common.back}
            href={`${localizePath("/", locale)}#work`}
          >
            <span aria-hidden="true">←</span>
            <span>{labels.backToWork}</span>
          </Link>
        </nav>

        <header className="case-study-hero">
          <div className="case-study-hero__copy">
            <div
              className="case-study-kickers"
              aria-label={labels.projectStatusLabel}
            >
              <span className="case-study-kicker">{labels.caseStudy}</span>
              <span className="case-study-status">{status}</span>
              {project.comingSoon ? (
                <span className="case-study-status case-study-status--muted">
                  {copy.statuses.comingSoon}
                </span>
              ) : null}
            </div>

            <p className="case-study-category">
              {textValue(localized, project.category, "category")}
            </p>
            <h1>{textValue(localized, project.name, "name")}</h1>
            <p className="case-study-summary">
              {textValue(localized, project.summary, "summary")}
            </p>

            {project.links.length > 0 ? (
              <div
                className="case-study-links"
                aria-label={labels.projectLinksLabel}
              >
                {project.links.map((link) => (
                  <ExternalProjectLink
                    key={link.href}
                    link={link}
                    label={localized?.visitLabel}
                    cursorLabel={copy.common.open}
                  />
                ))}
              </div>
            ) : null}
          </div>

          <div className="case-study-hero__visual">
            {primaryVisual ? (
              <ProjectVisualFigure
                visual={primaryVisual}
                priority
                alt={
                  project.id === "fzai"
                    ? copy.home.ventures.items[0].imageAlt
                    : undefined
                }
              />
            ) : (
              <DisclosureVisual
                project={project}
                buildingLabel={labels.buildingInProgress}
                selectedWorkLabel={labels.selectedWork}
              />
            )}
          </div>
        </header>

        <dl className="case-study-facts">
          <div className="case-study-fact">
            <dt>{labels.statusLabel}</dt>
            <dd>{status}</dd>
          </div>
          <div className="case-study-fact">
            <dt>{labels.audienceLabel}</dt>
            <dd>{textValue(localized, project.audience, "audience")}</dd>
          </div>
          <div className="case-study-fact">
            <dt>{labels.roleLabel}</dt>
            <dd>{textValue(localized, project.role, "role")}</dd>
          </div>
          <div className="case-study-fact">
            <dt>{labels.visibilityLabel}</dt>
            <dd>
              {project.confidential
                ? labels.limitedPreview
                : labels.publicCaseStudy}
            </dd>
          </div>
        </dl>

        {project.confidential ? (
          <aside
            className="case-study-disclosure"
            aria-labelledby="public-scope"
          >
            <p className="case-study-section-label">
              {labels.disclosureBoundary}
            </p>
            <h2 id="public-scope">{labels.publicScope}</h2>
            <p>{labels.publicScopeDescription}</p>
          </aside>
        ) : null}

        {project.disclaimer ? (
          <aside
            className="case-study-disclaimer"
            aria-label={labels.disclosureBoundary}
          >
            <p>{project.disclaimer}</p>
          </aside>
        ) : null}

        {project.id === "fzai" ? (
          <FzaiEvidenceMap
            contributions={contributions}
            copy={{
              authenticatedProduct:
                labels.fzaiEvidence.authenticatedProduct,
              boundariesLabel:
                labels.fzaiEvidence.systemBoundariesLabel,
              description: labels.fzaiEvidence.introduction,
              fallbackBoundary: labels.fzaiEvidence.aiBoundary,
              heading: labels.fzaiEvidence.label,
              inspect: copy.common.inspect,
              modules: labels.fzaiEvidence.modules,
              storageBoundary: labels.fzaiEvidence.authBoundary,
              title: labels.fzaiEvidence.title,
            }}
          />
        ) : null}

        <section
          className="case-study-section case-study-section--context"
          aria-labelledby="case-study-context"
        >
          <div className="case-study-section__heading">
            <p className="case-study-section-label">{labels.contextLabel}</p>
            <h2 id="case-study-context">{labels.objectiveTitle}</h2>
          </div>
          <div className="case-study-section__body">
            <p>{textValue(localized, project.problem, "problem")}</p>
            {(localized?.challenge ?? project.challenge) ? (
              <div className="case-study-note">
                <h3>{labels.centralChallenge}</h3>
                <p>
                  {textValue(
                    localized,
                    project.challenge ?? project.problem,
                    "challenge",
                  )}
                </p>
              </div>
            ) : null}
          </div>
        </section>

        {contributions.length > 0 ? (
          <section
            className="case-study-section case-study-section--contribution"
            aria-labelledby="case-study-contribution"
          >
            <div className="case-study-section__heading">
              <p className="case-study-section-label">
                {labels.contributionLabel}
              </p>
              <h2 id="case-study-contribution">{labels.whatIBuilt}</h2>
            </div>
            <div className="case-study-section__body">
              <ul className="case-study-contributions">
                {contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {technicalApproach || project.technologies.length > 0 ? (
          <section
            className="case-study-section case-study-section--system"
            aria-labelledby="case-study-system"
          >
            <div className="case-study-section__heading">
              <p className="case-study-section-label">{labels.systemLabel}</p>
              <h2 id="case-study-system">{labels.technicalApproach}</h2>
            </div>
            <div className="case-study-section__body">
              {technicalApproach ? <p>{technicalApproach}</p> : null}
              {project.technologies.length > 0 ? (
                <ul
                  className="case-study-technologies"
                  aria-label={labels.technologiesLabel}
                >
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ) : null}

        {galleryVisuals.length > 0 ? (
          <section
            className="case-study-gallery"
            aria-labelledby="case-study-gallery"
          >
            <div className="case-study-section__heading">
              <p className="case-study-section-label">
                {labels.visualSystem}
              </p>
              <h2 id="case-study-gallery">{labels.acrossExperience}</h2>
            </div>
            <div className="case-study-gallery__grid">
              {galleryVisuals.map((visual) => (
                <ProjectVisualFigure key={visual.src} visual={visual} />
              ))}
            </div>
          </section>
        ) : null}

        <section
          className="case-study-section case-study-section--status"
          aria-labelledby="case-study-status"
        >
          <div className="case-study-section__heading">
            <p className="case-study-section-label">{labels.currentState}</p>
            <h2 id="case-study-status">
              {result
                ? labels.resultAndBoundaries
                : labels.whatIsNotClaimed}
            </h2>
          </div>
          <div className="case-study-section__body">
            {result ? <p>{result}</p> : null}
            {limitations.length > 0 ? (
              <div className="case-study-limitations">
                <h3>{labels.boundariesAndLimitations}</h3>
                <ul>
                  {limitations.map((limitation) => (
                    <li key={limitation}>{limitation}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        <footer className="case-study-next">
          <p className="case-study-section-label">{labels.nextCaseStudy}</p>
          <Link
            data-cursor-label={copy.common.next}
            href={localizePath(
              `/work/${nextProject.caseStudySlug}/`,
              locale,
            )}
          >
            <span>{localizedNext?.name ?? nextProject.name}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </article>
    </main>
  );
}
