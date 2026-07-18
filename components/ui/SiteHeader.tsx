"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { profile } from "../../data/portfolio";
import {
  localeLabels,
  localeRoot,
  localizedPath,
  localizedSectionHref,
  type Locale,
} from "../../lib/locale-routing";

function isLocaleHomepage(pathname: string, locale: Locale): boolean {
  if (locale === "en") return pathname === "/";
  return pathname === `/${locale}` || pathname === `/${locale}/`;
}

export type SiteHeaderContent = {
  close: string;
  closeMenu: string;
  contact: string;
  discipline: string;
  go: string;
  home: string;
  language: string;
  menu: string;
  name: string;
  navigation: readonly {
    id: string;
    label: string;
  }[];
  openMenu: string;
  primaryNavigation: string;
};

export default function SiteHeader({
  content,
  locale,
}: {
  content: SiteHeaderContent;
  locale: Locale;
}) {
  const pathname = usePathname();
  const navigation = content.navigation
    .filter((item) =>
      ["work", "capabilities", "ventures", "about"].includes(item.id),
    )
    .map((item, index) => ({
      ...item,
      index: String(index + 1).padStart(2, "0"),
    }));
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const pendingScrollCleanupRef = useRef<(() => void) | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const onLocaleHome = isLocaleHomepage(pathname, locale);
  const homeHref = onLocaleHome ? "#home" : `${localeRoot(locale)}#home`;
  const sectionHref = (id: string) =>
    localizedSectionHref(locale, id, onLocaleHome);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setOpen(false);
      setActiveSection(onLocaleHome ? "home" : "");
    });

    return () => window.cancelAnimationFrame(frame);
  }, [onLocaleHome, pathname]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1101px)");
    const closeAtDesktopWidth = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    desktopQuery.addEventListener("change", closeAtDesktopWidth);
    return () => desktopQuery.removeEventListener("change", closeAtDesktopWidth);
  }, []);

  useEffect(() => {
    if (!onLocaleHome) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav-section]"),
    );
    const visibility = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (!id) return;
          visibility.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        const visible = [...visibility.entries()].sort((a, b) => b[1] - a[1])[0];
        if (visible && visible[1] > 0) setActiveSection(visible[0]);
      },
      { rootMargin: "-24% 0px -66% 0px", threshold: [0.01, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onLocaleHome]);

  useEffect(() => {
    if (!open) return;

    document.body.dataset.menuOpen = "true";
    document.documentElement.dataset.menuOpen = "true";
    const backgroundNodes = Array.from(
      document.querySelectorAll<HTMLElement>("#main-content, .site-footer"),
    );
    const backgroundState = backgroundNodes.map((node) => ({
      ariaHidden: node.getAttribute("aria-hidden"),
      inert: node.inert,
      node,
    }));
    backgroundNodes.forEach((node) => {
      node.inert = true;
      node.setAttribute("aria-hidden", "true");
    });
    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>("a");
    const focusFrame = window.requestAnimationFrame(() => firstLink?.focus());

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (!headerRef.current?.contains(target)) setOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;
      const menuFocusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      const focusable = toggleRef.current
        ? [toggleRef.current, ...menuFocusable]
        : menuFocusable;
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      delete document.body.dataset.menuOpen;
      delete document.documentElement.dataset.menuOpen;
      backgroundState.forEach(({ ariaHidden, inert, node }) => {
        node.inert = inert;
        if (ariaHidden === null) node.removeAttribute("aria-hidden");
        else node.setAttribute("aria-hidden", ariaHidden);
      });
    };
  }, [open]);

  useEffect(
    () => () => {
      pendingScrollCleanupRef.current?.();
      pendingScrollCleanupRef.current = null;
    },
    [],
  );

  const closeMenu = () => setOpen(false);
  const navigateToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    closeMenu();
    if (!onLocaleHome) return;

    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.history.pushState(null, "", `#${id}`);
    pendingScrollCleanupRef.current?.();

    let cancelled = false;
    let layoutFrame = 0;
    let scrollFrame = 0;
    let menuTimer = 0;
    let settleTimer = 0;
    let settleAttached = false;

    const resolvedDestination = (resolvedTarget: HTMLElement) =>
      Math.max(
        0,
        window.scrollY +
          resolvedTarget.getBoundingClientRect().top -
          (headerRef.current?.getBoundingClientRect().height ?? 0) -
          16,
      );

    const cleanup = () => {
      cancelled = true;
      window.cancelAnimationFrame(layoutFrame);
      window.cancelAnimationFrame(scrollFrame);
      window.clearTimeout(menuTimer);
      window.clearTimeout(settleTimer);
      if (settleAttached) {
        window.removeEventListener("scrollend", settleLanding);
      }
    };

    const settleLanding = () => {
      if (cancelled || window.location.hash !== `#${id}`) {
        cleanup();
        return;
      }

      const resolvedTarget = document.getElementById(id);
      if (resolvedTarget) {
        const expectedTop =
          (headerRef.current?.getBoundingClientRect().height ?? 0) + 16;
        if (
          Math.abs(resolvedTarget.getBoundingClientRect().top - expectedTop) > 2
        ) {
          window.scrollTo({
            behavior: "auto",
            top: resolvedDestination(resolvedTarget),
          });
        }
      }

      cleanup();
      if (pendingScrollCleanupRef.current === cleanup) {
        pendingScrollCleanupRef.current = null;
      }
    };

    const performScroll = () => {
      if (cancelled) return;
      const resolvedTarget = document.getElementById(id);
      if (!resolvedTarget) {
        cleanup();
        return;
      }

      window.scrollTo({
        behavior: reduceMotion ? "auto" : "smooth",
        top: resolvedDestination(resolvedTarget),
      });

      if (reduceMotion) {
        settleLanding();
        return;
      }

      settleAttached = true;
      window.addEventListener("scrollend", settleLanding, { once: true });
      settleTimer = window.setTimeout(settleLanding, 1500);
    };

    const queueResolvedScroll = () => {
      layoutFrame = window.requestAnimationFrame(() => {
        scrollFrame = window.requestAnimationFrame(performScroll);
      });
    };

    pendingScrollCleanupRef.current = cleanup;
    if (open) menuTimer = window.setTimeout(queueResolvedScroll, 240);
    else queueResolvedScroll();
  };

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-open={open || undefined}
      data-state={open ? "open" : "closed"}
      data-active-section={activeSection || undefined}
    >
      <div className="site-header__inner">
        <a
          className="brand brand--header"
          href={homeHref}
          aria-label={`${content.name}, ${content.home}`}
          data-cursor-label={content.home}
          onClick={(event) => navigateToSection(event, "home")}
        >
          <span className="brand__mark brand__mark--portrait" aria-hidden="true">
            <Image
              src={profile.headerPortrait.src}
              alt=""
              width={profile.headerPortrait.width}
              height={profile.headerPortrait.height}
              sizes="36px"
            />
          </span>
          <span className="brand__identity">
            <span className="brand__name">{content.name}</span>
            <span className="brand__discipline">{content.discipline}</span>
          </span>
        </a>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? content.closeMenu : content.openMenu}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="menu-toggle__label" aria-hidden="true">
            {open ? content.close : content.menu}
          </span>
          <span className="menu-toggle__glyph" aria-hidden="true">
            <span className="menu-toggle__line" />
            <span className="menu-toggle__line" />
          </span>
        </button>

        <div
          ref={menuRef}
          className="site-menu"
          id="site-menu"
          data-menu-state={open ? "open" : "closed"}
        >
          <nav className="site-nav" aria-label={content.primaryNavigation}>
            <ol className="site-nav__list">
              {navigation.map((item) => {
                const active = activeSection === item.id;

                return (
                  <li key={item.id} className="site-nav__item" data-active={active || undefined}>
                    <a
                      className="site-nav__link"
                      href={sectionHref(item.id)}
                      aria-current={active ? "location" : undefined}
                      data-cursor-label={content.go}
                      onClick={(event) => navigateToSection(event, item.id)}
                    >
                      <span className="site-nav__index" aria-hidden="true">{item.index}</span>
                      <span className="site-nav__label">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
          <nav className="language-switcher" aria-label={content.language}>
            <ul>
              {(Object.keys(localeLabels) as Locale[]).map((candidate) => (
                <li key={candidate}>
                  <a
                    href={localizedPath(pathname, candidate)}
                    hrefLang={candidate}
                    lang={candidate}
                    dir={candidate === "ar" ? "rtl" : "ltr"}
                    aria-current={candidate === locale ? "page" : undefined}
                    data-active={candidate === locale || undefined}
                    onClick={closeMenu}
                  >
                    {localeLabels[candidate]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            className="nav-contact"
            href={sectionHref("contact")}
            aria-current={activeSection === "contact" ? "location" : undefined}
            data-cursor-label="Contact"
            onClick={(event) => navigateToSection(event, "contact")}
          >
            <span>{content.contact}</span>
            <span className="nav-contact__arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
