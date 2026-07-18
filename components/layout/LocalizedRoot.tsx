import EcosystemLayer from "../three/EcosystemLayer";
import InteractionController from "../ui/InteractionController";
import MotionController from "../ui/MotionController";
import SiteFooter from "../ui/SiteFooter";
import SiteHeader from "../ui/SiteHeader";
import {
  getLocaleContent,
  type Locale,
} from "../../data/localization";

export default function LocalizedRoot({
  children,
  fontClassName,
  locale,
}: Readonly<{
  children: React.ReactNode;
  fontClassName: string;
  locale: Locale;
}>) {
  const content = getLocaleContent(locale);

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={fontClassName}
      data-locale={locale}
    >
      <body>
        <a className="skip-link" href="#main-content">
          {content.common.skipToContent}
        </a>
        <EcosystemLayer />
        <SiteHeader
          content={{
            close: content.navigation.close,
            closeMenu: content.navigation.closeMenu,
            contact: content.home.hero.startConversation,
            discipline: content.identity.professionalTitle,
            go: content.common.jump,
            home: content.common.home,
            language: content.languageSwitcher.label,
            menu: content.navigation.menu,
            name: content.identity.name,
            navigation: content.navigation.items,
            openMenu: content.navigation.openMenu,
            primaryNavigation: content.navigation.primaryLabel,
          }}
          locale={locale}
        />
        {children}
        <SiteFooter locale={locale} />
        <MotionController />
        <InteractionController />
      </body>
    </html>
  );
}
