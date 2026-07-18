import Link from "next/link";
import { getLocaleContent } from "../../data/localization";
import { profile } from "../../data/portfolio";
import { localeRoot, type Locale } from "../../lib/locale-routing";

export default function SiteFooter({ locale }: { locale: Locale }) {
  const content = getLocaleContent(locale);
  const copy = content.footer;
  const home = localeRoot(locale);

  return (
    <footer
      className="site-footer"
      aria-label={copy.ariaLabel}
      data-footer-resolution
    >
      <div className="site-footer__inner">
        <div className="site-footer__resolution">
          <p className="site-footer__eyebrow">{copy.eyebrow}</p>
          <h2>{copy.statement}</h2>
          <Link className="site-footer__cta" href={`${home}#contact`}>
            <span>{copy.startConversation}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="site-footer__identity">
          <Link
            className="brand brand--footer"
            href={`${home}#home`}
            aria-label={`${content.identity.name} — ${content.identity.professionalTitle}`}
          >
            <span className="brand__mark" aria-hidden="true">AH</span>
            <span className="brand__identity">
              <span className="brand__name">{content.identity.name}</span>
              <span className="brand__discipline">{copy.discipline}</span>
            </span>
          </Link>
        </div>

        <dl className="site-footer__colophon">
          <div>
            <dt>{copy.builtWithLabel}</dt>
            <dd>{copy.builtWith}</dd>
          </div>
          <div>
            <dt>{copy.accessLabel}</dt>
            <dd>{copy.access}</dd>
          </div>
        </dl>

        <nav className="site-footer__links" aria-label={copy.navigationLabel}>
          <ul>
            {profile.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${link.label}, ${content.common.opensInNewTab}`}
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
            <li>
              <Link href={`${home}#home`}>
                <span>{copy.backToTop}</span>
                <span aria-hidden="true">↑</span>
              </Link>
            </li>
          </ul>
        </nav>

        <div className="site-footer__legal">
          <p>{copy.legalLabel}</p>
          <p>
            © {new Date().getFullYear()} {copy.copyrightName}
          </p>
        </div>
      </div>
    </footer>
  );
}
