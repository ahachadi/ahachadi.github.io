import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
  getLocaleContent,
  getLocalizedProject,
  localizePath,
  type FlagshipProjectId,
  type Locale,
} from "@/data/localization";
import { profile } from "@/data/portfolio";

const flagshipProjects: readonly FlagshipProjectId[] = [
  "fzai",
  "liqaoo",
  "consumer-product",
];

export default function AboutPage({ locale }: { locale: Locale }) {
  const copy = getLocaleContent(locale);

  return (
    <main
      className="profile-page"
      id="main-content"
      data-ecosystem="about"
    >
      <article className="profile-page__article">
        <nav
          className="case-study-back"
          aria-label={copy.navigation.primaryLabel}
        >
          <Link href={localizePath("/", locale)} data-cursor-label={copy.common.back}>
            <span aria-hidden="true">←</span>
            <span>{copy.common.home}</span>
          </Link>
        </nav>

        <header className="profile-page__hero">
          <div className="profile-page__hero-copy">
            <p className="case-study-section-label">
              {copy.aboutPage.eyebrow}
            </p>
            <h1>{copy.identity.name}</h1>
            <p className="profile-page__title">
              {copy.identity.professionalTitleLong}
            </p>
            <p className="profile-page__introduction">
              {copy.aboutPage.introduction}
            </p>
          </div>
          <figure className="profile-page__portrait">
            <Image
              src={profile.portrait.src}
              alt={copy.identity.portraitAlt}
              width={profile.portrait.width}
              height={profile.portrait.height}
              priority
              sizes="(max-width: 760px) 100vw, 42vw"
            />
            <figcaption>
              {copy.identity.name} / {copy.identity.location}
            </figcaption>
          </figure>
        </header>

        <section
          className="profile-page__biography"
          aria-labelledby="profile-biography-title"
        >
          <div>
            <p className="case-study-section-label">
              {copy.aboutPage.practiceLabel}
            </p>
            <h2 id="profile-biography-title">{copy.aboutPage.title}</h2>
          </div>
          <div className="profile-page__biography-copy">
            {copy.aboutPage.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section
          className="profile-page__practice"
          aria-labelledby="profile-practice-title"
        >
          <p className="case-study-section-label">
            {copy.aboutPage.practiceLabel}
          </p>
          <h2 id="profile-practice-title">{copy.aboutPage.practiceTitle}</h2>
          <ol>
            {copy.aboutPage.principles.map((principle, index) => (
              <li key={principle}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{principle}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="profile-page__work"
          aria-labelledby="profile-work-title"
        >
          <p className="case-study-section-label">
            {copy.aboutPage.selectedWorkLabel}
          </p>
          <h2 id="profile-work-title">{copy.aboutPage.selectedWorkTitle}</h2>
          <div>
            {flagshipProjects.map((id, index) => {
              const project = getLocalizedProject(id, locale);
              if (!project) return null;

              return (
                <Link
                  href={localizePath(`/work/${id}/`, locale)}
                  key={id}
                  data-cursor-label={copy.common.view}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{project.name}</strong>
                  <em>{copy.statuses[project.status]}</em>
                  <ArrowRight aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </section>

        <section
          className="profile-page__contact"
          aria-labelledby="profile-contact-title"
        >
          <div>
            <p className="case-study-section-label">
              {copy.aboutPage.contactLabel}
            </p>
            <h2 id="profile-contact-title">{copy.aboutPage.contactTitle}</h2>
          </div>
          <div>
            <Link
              className="blueprint-button"
              href={`${localizePath("/", locale)}#contact`}
              data-magnetic
            >
              <span>{copy.aboutPage.contactAction}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <nav aria-label={copy.common.professionalProfiles}>
              {profile.links.map((link) => (
                <a
                  className="blueprint-link"
                  href={link.href}
                  key={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>
        </section>
      </article>
    </main>
  );
}
