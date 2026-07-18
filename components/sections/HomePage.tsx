import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  LockKeyhole,
} from "lucide-react";

import ContactForm from "@/components/ui/ContactForm";
import {
  getLocaleContent,
  getLocalizedProject,
  localizePath,
  type Locale,
  type LocalizedProject,
} from "@/data/localization";
import {
  capabilities,
  channels,
  profile,
  projects,
  publicCreativeEngineeringVisual,
  site,
  ventures,
  type PortfolioProject,
} from "@/data/portfolio";

function projectById(id: string): PortfolioProject {
  const project = projects.find((candidate) => candidate.id === id);
  if (!project) throw new Error(`Missing portfolio project: ${id}`);
  return project;
}

function ExternalLink({
  href,
  children,
  className = "blueprint-link",
  cursorLabel,
  hrefLang,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  cursorLabel: string;
  hrefLang?: string;
}) {
  return (
    <a
      className={className}
      href={href}
      hrefLang={hrefLang}
      target="_blank"
      rel="noreferrer"
      data-cursor-label={cursorLabel}
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

function StatusLine({
  label,
}: {
  label: string;
}) {
  return (
    <span className="blueprint-status">
      <span aria-hidden="true" />
      {label}
    </span>
  );
}

function CaseStudyLink({
  slug,
  label,
  locale,
  translated = true,
}: {
  slug: string;
  label: string;
  locale: Locale;
  translated?: boolean;
}) {
  const href = translated
    ? localizePath(`/work/${slug}/`, locale)
    : `/work/${slug}/`;

  return (
    <Link
      className="blueprint-link blueprint-link--case"
      href={href}
      hrefLang={translated ? locale : "en"}
      data-cursor-label={label}
    >
      <span>{label}</span>
      <ArrowRight aria-hidden="true" />
    </Link>
  );
}

function ProjectVisual({
  project,
  variant,
  locale,
}: {
  project: LocalizedProject;
  variant: "fzai" | "liqaoo" | "consumer";
  locale: Locale;
}) {
  const copy = getLocaleContent(locale).home.work;
  const status = getLocaleContent(locale).statuses[project.status];

  if (variant === "fzai") {
    return (
      <div className="project-visual project-visual--fzai" data-project-visual>
        <div className="project-visual__mark">
          <Image
            src="/images/portfolio/fzai.svg"
            alt={getLocaleContent(locale).home.ventures.items[0].imageAlt}
            width={805}
            height={639}
            sizes="(max-width: 760px) 55vw, 28vw"
          />
        </div>
        <div className="project-visual__evidence">
          <p>{copy.verifiedEvidence}</p>
          <ol>
            {project.contributions.slice(0, 3).map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="project-visual__caption">
          {copy.verifiedEvidenceCaption}
        </p>
      </div>
    );
  }

  if (variant === "liqaoo") {
    return (
      <div className="project-visual project-visual--liqaoo" data-project-visual>
        <div className="project-boundary__index" aria-hidden="true">
          02
        </div>
        <div className="project-boundary__word" aria-hidden="true">
          B2B
        </div>
        <dl className="project-boundary__facts">
          <div>
            <dt>{copy.productLabel}</dt>
            <dd>{project.name}</dd>
          </div>
          <div>
            <dt>{copy.categoryLabel}</dt>
            <dd>{copy.b2bApplication}</dd>
          </div>
          <div>
            <dt>{copy.statusLabel}</dt>
            <dd>{status}</dd>
          </div>
          <div>
            <dt>{copy.disclosureLabel}</dt>
            <dd>{copy.mechanicsWithheld}</dd>
          </div>
        </dl>
        <p className="project-visual__caption">
          {copy.privateProductCaption}
        </p>
      </div>
    );
  }

  return (
    <div className="project-visual project-visual--consumer" data-project-visual>
      <div className="consumer-signal">
        <LockKeyhole aria-hidden="true" />
        <span>{copy.productInDevelopment}</span>
        <strong>{project.name}</strong>
      </div>
      <dl className="project-boundary__facts">
        <div>
          <dt>{copy.categoryLabel}</dt>
          <dd>{copy.consumerApplication}</dd>
        </div>
        <div>
          <dt>{copy.statusLabel}</dt>
          <dd>{status}</dd>
        </div>
        <div>
          <dt>{copy.publicBoundaryLabel}</dt>
          <dd>{copy.noPublicInterfaceClaims}</dd>
        </div>
      </dl>
      <p className="project-visual__caption">{copy.consumerCaption}</p>
    </div>
  );
}

function ProjectChapter({
  source,
  project,
  index,
  variant,
  locale,
}: {
  source: PortfolioProject;
  project: LocalizedProject;
  index: string;
  variant: "fzai" | "liqaoo" | "consumer";
  locale: Locale;
}) {
  const pageCopy = getLocaleContent(locale);
  const copy = pageCopy.home.work;
  const contribution = project.contributions[0] ?? project.role;
  const status = pageCopy.statuses[project.status];

  return (
    <article
      className={`project-chapter project-chapter--${variant}`}
      id={`chapter-${source.id}`}
      data-project-chapter
      data-ecosystem={variant}
      aria-labelledby={`${source.id}-chapter-title`}
    >
      <div className="project-chapter__stage">
        <header className="project-chapter__header">
          <div className="project-chapter__index" data-project-index>
            <span>{index}</span>
            <p>{project.category}</p>
          </div>
          <div className="project-chapter__title" data-project-title>
            <p>
              {variant === "fzai"
                ? copy.flagshipFoundation
                : copy.flagshipInDevelopment}
            </p>
            <h3 id={`${source.id}-chapter-title`}>{project.name}</h3>
          </div>
          <div className="project-chapter__status">
            <StatusLine label={status} />
            <p>{project.role}</p>
          </div>
        </header>

        <div className="project-chapter__body">
          <ProjectVisual project={project} variant={variant} locale={locale} />
          <div className="project-chapter__narrative">
            <p className="project-chapter__summary">{project.summary}</p>
            <dl className="project-chapter__ledger">
              <div>
                <dt>{copy.challengeLabel}</dt>
                <dd>{project.challenge}</dd>
              </div>
              <div>
                <dt>{copy.contributionLabel}</dt>
                <dd>{contribution}</dd>
              </div>
              <div>
                <dt>{copy.audienceLabel}</dt>
                <dd>{project.audience}</dd>
              </div>
            </dl>
            <div className="project-chapter__actions">
              <CaseStudyLink
                slug={source.caseStudySlug}
                label={copy.viewCaseStudy}
                locale={locale}
              />
              {source.links.map((link) => (
                <ExternalLink
                  className="blueprint-link blueprint-link--muted"
                  href={link.href}
                  key={link.href}
                  cursorLabel={pageCopy.common.open}
                >
                  {project.visitLabel ?? link.label}
                </ExternalLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function HomePage({ locale }: { locale: Locale }) {
  const copy = getLocaleContent(locale);
  const fzaiSource = projectById("fzai");
  const liqaooSource = projectById("liqaoo");
  const consumerSource = projectById("consumer-product");
  const liqaaSource = projectById("liqaa");
  const fzai = getLocalizedProject("fzai", locale)!;
  const liqaoo = getLocalizedProject("liqaoo", locale)!;
  const consumer = getLocalizedProject("consumer-product", locale)!;
  const flagship = [
    { source: fzaiSource, project: fzai, variant: "fzai" as const },
    { source: liqaooSource, project: liqaoo, variant: "liqaoo" as const },
    { source: consumerSource, project: consumer, variant: "consumer" as const },
  ];
  const supportingCaseLabel =
    locale === "en"
      ? copy.home.work.viewCaseStudy
      : locale === "ar"
        ? "دراسة الحالة بالإنجليزية"
        : "Étude de cas en anglais";

  return (
    <main id="main-content" className="blueprint-page">
      <section
        className="blueprint-hero"
        id="home"
        data-blueprint-hero
        data-ecosystem="hero"
        data-nav-section
        aria-labelledby="hero-title"
      >
        <div
          className="blueprint-hero__field"
          data-cursor="scene"
          data-cursor-label={copy.home.hero.steerSystem}
          data-scene-interactive
        >
          <div className="blueprint-hero__coordinates" aria-hidden="true">
            <span>AH / 01</span>
            <span>{copy.home.hero.coordinate}</span>
          </div>

          <p className="blueprint-hero__role" data-hero-copy>
            {copy.home.hero.role}
          </p>

          <h1 className="blueprint-name" id="hero-title">
            {copy.home.hero.nameLines.map((line) => (
              <span
                className="blueprint-name__line"
                data-name-line
                key={line}
              >
                {line}
              </span>
            ))}
          </h1>

          <div className="blueprint-hero__proposition" data-hero-copy>
            <p>{copy.home.hero.proposition}</p>
            <div className="blueprint-hero__actions" data-hero-actions>
              <a
                className="blueprint-button"
                href="#work"
                data-cursor-label={copy.common.explore}
                data-magnetic
              >
                <span>{copy.home.hero.selectedWork}</span>
                <ArrowDownRight aria-hidden="true" />
              </a>
              <a
                className="blueprint-link"
                href="#contact"
                data-cursor-label={copy.common.contact}
              >
                <span>{copy.home.hero.startConversation}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="blueprint-hero__readout" data-hero-copy>
            <p>{copy.home.hero.currentFocusLabel}</p>
            <strong>{copy.home.hero.currentFocus}</strong>
            <div aria-label={copy.common.professionalProfiles}>
              {profile.links.map((link) => (
                <ExternalLink
                  href={link.href}
                  key={link.href}
                  cursorLabel={copy.common.open}
                >
                  {link.label}
                </ExternalLink>
              ))}
            </div>
          </div>

          <div className="blueprint-hero__state" aria-hidden="true">
            <span>{copy.home.hero.rawIdea}</span>
            <i />
            <span>{copy.home.hero.workingSystem}</span>
          </div>

          <div className="blueprint-hero__manipulator" aria-hidden="true">
            <span>{copy.home.hero.spatialInput}</span>
            <strong>{copy.home.hero.steerSystem}</strong>
            <i />
          </div>
        </div>

        <a
          className="hero-work-threshold"
          href="#work"
          data-cursor-label={copy.common.explore}
          data-hero-copy
        >
          <span className="hero-work-threshold__label">
            {copy.home.hero.selectedWork}
          </span>
          <strong>01 / FZAI</strong>
          <span>{copy.statuses[fzai.status]}</span>
          <ArrowDownRight aria-hidden="true" />
        </a>
      </section>

      <section
        className="work-prologue"
        id="work"
        data-nav-section
        data-ecosystem-state="personal"
        aria-labelledby="work-title"
      >
        <div className="section-axis">
          <p>{copy.home.work.axis}</p>
          <span>{copy.home.work.axisDetail}</span>
        </div>
        <h2 id="work-title">
          {copy.home.work.title[0]}
          <br />
          <span>{copy.home.work.title[1]}</span>
        </h2>
        <p>{copy.home.work.introduction}</p>
        <nav
          className="work-prologue__index"
          aria-label={copy.home.work.projectIndexLabel}
        >
          {flagship.map(({ source, project }, index) => (
            <a
              href={`#chapter-${source.id}`}
              key={source.id}
              data-cursor-label={copy.common.jump}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{project.name}</strong>
              <em>{copy.statuses[project.status]}</em>
              <ArrowDownRight aria-hidden="true" />
            </a>
          ))}
        </nav>
      </section>

      <div
        className="project-sequence"
        aria-label={copy.home.work.projectSequenceLabel}
      >
        {flagship.map(({ source, project, variant }, index) => (
          <ProjectChapter
            key={source.id}
            source={source}
            project={project}
            index={String(index + 1).padStart(2, "0")}
            variant={variant}
            locale={locale}
          />
        ))}
      </div>

      <section
        className="supporting-proof"
        data-ecosystem="liqaa"
        aria-labelledby="supporting-title"
      >
        <header className="supporting-proof__header">
          <div className="section-axis section-axis--light">
            <p>{copy.home.supporting.axis}</p>
            <span>{copy.home.supporting.axisDetail}</span>
          </div>
          <h2 id="supporting-title">{copy.home.supporting.title}</h2>
          <p>{copy.home.supporting.summary}</p>
        </header>

        <div className="supporting-proof__composition">
          <div className="supporting-proof__image" data-project-visual>
            <Image
              src={publicCreativeEngineeringVisual.src}
              alt={copy.home.supporting.imageAlt}
              width={publicCreativeEngineeringVisual.width}
              height={publicCreativeEngineeringVisual.height}
              sizes="(max-width: 800px) 100vw, 68vw"
            />
            <span>AR / EN / FR · RTL / LTR</span>
          </div>
          <div className="supporting-proof__details">
            <StatusLine label={copy.statuses.live} />
            <h3>{liqaaSource.name}</h3>
            <dl>
              <div>
                <dt>{copy.home.supporting.roleLabel}</dt>
                <dd>{copy.home.supporting.role}</dd>
              </div>
              <div>
                <dt>{copy.home.supporting.spatialLayerLabel}</dt>
                <dd>React Three Fiber + Three.js</dd>
              </div>
              <div>
                <dt>{copy.home.supporting.motionLabel}</dt>
                <dd>GSAP + ScrollTrigger</dd>
              </div>
              <div>
                <dt>{copy.home.supporting.deliveryLabel}</dt>
                <dd>Cloudflare Workers</dd>
              </div>
            </dl>
            <CaseStudyLink
              slug={liqaaSource.caseStudySlug}
              label={supportingCaseLabel}
              locale={locale}
              translated={false}
            />
          </div>
        </div>
      </section>

      <section
        className="capability-system"
        id="capabilities"
        data-ecosystem="practice"
        data-nav-section
        aria-labelledby="capabilities-title"
      >
        <header className="capability-system__header">
          <div className="section-axis">
            <p>{copy.home.capabilities.axis}</p>
            <span>{copy.home.capabilities.axisDetail}</span>
          </div>
          <h2 id="capabilities-title">{copy.home.capabilities.title}</h2>
          <p>{copy.home.capabilities.introduction}</p>
        </header>

        <div className="capability-map">
          {copy.home.capabilities.items.map((capability, index) => {
            const technical = capabilities.find(
              (candidate) => candidate.id === capability.id,
            );
            return (
              <article
                className="capability-node"
                key={capability.id}
                data-capability-node
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                {technical ? (
                  <p className="capability-node__tools">
                    {technical.tools.join(" · ")}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="venture-ledger"
        id="ventures"
        data-ecosystem="media"
        data-nav-section
        aria-labelledby="ventures-title"
      >
        <header className="venture-ledger__header">
          <div className="section-axis section-axis--light">
            <p>{copy.home.ventures.axis}</p>
            <span>{copy.home.ventures.axisDetail}</span>
          </div>
          <h2 id="ventures-title">{copy.home.ventures.title}</h2>
        </header>

        <div className="venture-ledger__rows">
          {copy.home.ventures.items.map((ventureCopy, index) => {
            const venture = ventures.find(
              (candidate) => candidate.id === ventureCopy.id,
            );
            if (!venture) return null;

            return (
              <article
                key={venture.id}
                data-ledger-row
                data-venture={venture.id}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div className="venture-ledger__mark">
                  <Image
                    src={venture.image.src}
                    alt={ventureCopy.imageAlt}
                    width={venture.image.width}
                    height={venture.image.height}
                  />
                </div>
                <div>
                  <p>{copy.statuses[ventureCopy.status]}</p>
                  <h3>{ventureCopy.name}</h3>
                  <p>{ventureCopy.description}</p>
                </div>
                <div className="venture-ledger__links">
                  {venture.links.map((link) => (
                    <ExternalLink
                      href={link.href}
                      key={link.href}
                      cursorLabel={copy.common.open}
                    >
                      {ventureCopy.linkLabel}
                    </ExternalLink>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="media-theatre"
        data-ecosystem="media"
        aria-labelledby="media-title"
      >
        <header className="media-theatre__header">
          <p>{copy.home.media.eyebrow}</p>
          <h2 id="media-title">{copy.home.media.title}</h2>
        </header>
        <div className="media-theatre__panels">
          {copy.home.media.items.map((channelCopy, index) => {
            const channel = channels.find(
              (candidate) => candidate.id === channelCopy.id,
            );
            if (!channel) return null;

            return (
              <a
                className={`media-panel media-panel--${index + 1}`}
                href={channel.href}
                key={channel.id}
                target="_blank"
                rel="noreferrer"
                data-cursor-label={copy.common.watch}
                data-media-panel
                aria-label={`${channelCopy.name} ${copy.home.media.channelLinkLabel}, ${copy.common.opensInNewTab}`}
              >
                <Image
                  src={channel.image.src}
                  alt={channelCopy.imageAlt}
                  width={channel.image.width}
                  height={channel.image.height}
                  sizes="(max-width: 700px) 100vw, 52vw"
                />
                <div>
                  <span>
                    0{index + 1} / {channelCopy.topic}
                  </span>
                  <h3>{channelCopy.name}</h3>
                  <p>{channelCopy.description}</p>
                  <ArrowUpRight aria-hidden="true" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section
        className="about-spread"
        id="about"
        data-ecosystem="about"
        data-nav-section
        aria-labelledby="about-title"
      >
        <div className="about-spread__image" data-about-piece>
          <Image
            src={profile.portrait.src}
            alt={copy.identity.portraitAlt}
            width={profile.portrait.width}
            height={profile.portrait.height}
            sizes="(max-width: 760px) 100vw, 52vw"
          />
          <span>{copy.home.about.locationCaption}</span>
        </div>
        <div className="about-spread__copy" data-about-piece>
          <div className="section-axis section-axis--light">
            <p>{copy.home.about.axis}</p>
            <span>{copy.home.about.axisDetail}</span>
          </div>
          <h2 id="about-title">{copy.home.about.title}</h2>
          <p>{copy.home.about.summary}</p>
          <ol>
            {copy.home.about.steps.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
          <Link
            className="blueprint-link blueprint-link--case"
            href={localizePath("/about/", locale)}
          >
            <span>{copy.home.about.fullAboutLink}</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        className="contact-resolution"
        id="contact"
        data-contact-resolution
        data-ecosystem="contact"
        data-nav-section
        aria-labelledby="contact-title"
      >
        <div className="contact-resolution__statement" data-contact-piece>
          <div className="section-axis section-axis--light">
            <p>{copy.home.contact.axis}</p>
            <span>{copy.home.contact.axisDetail}</span>
          </div>
          <h2 id="contact-title">
            {copy.home.contact.titleLines[0]}
            <br />
            {copy.home.contact.titleLines[1]}
          </h2>
          <p>{copy.home.contact.introduction}</p>
          <div className="contact-resolution__profiles">
            {profile.links.map((link) => (
              <ExternalLink
                href={link.href}
                key={link.href}
                cursorLabel={copy.common.open}
              >
                {link.label}
              </ExternalLink>
            ))}
          </div>
        </div>
        <div className="contact-resolution__form" data-contact-piece>
          <p>{copy.home.contact.inquiryLabel} / 2026</p>
          <ContactForm
            copy={{
              companyWebsite: copy.contactForm.companyWebsite,
              email: copy.contactForm.email,
              emailPlaceholder:
                locale === "ar" ? "name@example.com" : "you@example.com",
              errorMessage: copy.contactForm.error,
              message: copy.contactForm.messageLabel,
              messagePlaceholder: copy.contactForm.messagePlaceholder,
              name: copy.contactForm.name,
              namePlaceholder: copy.contactForm.namePlaceholder,
              send: copy.contactForm.sendMessage,
              sending: copy.contactForm.sending,
              sendingMessage:
                locale === "ar"
                  ? "جارٍ إرسال رسالتك…"
                  : locale === "fr"
                    ? "Envoi de votre message…"
                    : "Sending your note…",
              sent: copy.contactForm.sent,
              subject: copy.contactForm.subject,
              successMessage: copy.contactForm.success,
              trapSuccessMessage: copy.contactForm.spamSuccess,
            }}
            endpoint={
              process.env.NEXT_PUBLIC_FORMSPREE_ID
                ? `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`
                : site.contactFormEndpoint
            }
          />
        </div>
      </section>
    </main>
  );
}
