import type { PortfolioProject } from "./portfolio";

export const SITE_URL = "https://ahachadi.github.io";

export const locales = ["en", "ar", "fr"] as const;

export type Locale = (typeof locales)[number];
export type TextDirection = "ltr" | "rtl";
export type LocalizedPageKey =
  | "home"
  | "about"
  | "workFzai"
  | "workLiqaoo"
  | "workConsumerProduct";
export type FlagshipProjectId = "fzai" | "liqaoo" | "consumer-product";
export type ProjectStatusKey =
  | "live"
  | "completed"
  | "inDevelopment"
  | "privateBeta"
  | "internal"
  | "prototype"
  | "concept"
  | "comingSoon"
  | "confidential";

export const defaultLocale: Locale = "en";

export type LocaleConfiguration = {
  languageTag: Locale;
  direction: TextDirection;
  label: string;
  nativeLabel: string;
  openGraphLocale: string;
  root: string;
};

export const localeConfig = {
  en: {
    languageTag: "en",
    direction: "ltr",
    label: "English",
    nativeLabel: "English",
    openGraphLocale: "en_US",
    root: "/",
  },
  ar: {
    languageTag: "ar",
    direction: "rtl",
    label: "Arabic",
    nativeLabel: "العربية",
    openGraphLocale: "ar_DZ",
    root: "/ar/",
  },
  fr: {
    languageTag: "fr",
    direction: "ltr",
    label: "French",
    nativeLabel: "Français",
    openGraphLocale: "fr_FR",
    root: "/fr/",
  },
} as const satisfies Record<Locale, LocaleConfiguration>;

const pagePaths = {
  home: "/",
  about: "/about/",
  workFzai: "/work/fzai/",
  workLiqaoo: "/work/liqaoo/",
  workConsumerProduct: "/work/consumer-product/",
} as const satisfies Record<LocalizedPageKey, string>;

function normalizePath(path: string): string {
  const pathname = path.split(/[?#]/, 1)[0] || "/";
  const withLeadingSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;

  if (withLeadingSlash === "/") return "/";
  return `${withLeadingSlash.replace(/\/+$/, "")}/`;
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localeRoot(locale: Locale): string {
  return localeConfig[locale].root;
}

export function localeFromPath(path: string): Locale {
  const normalized = normalizePath(path);
  const segment = normalized.split("/").filter(Boolean)[0];
  return segment === "ar" || segment === "fr" ? segment : defaultLocale;
}

export function stripLocaleFromPath(path: string): string {
  const normalized = normalizePath(path);
  const locale = localeFromPath(normalized);

  if (locale === defaultLocale) return normalized;
  const stripped = normalized.replace(new RegExp(`^/${locale}(?=/|$)`), "");
  return stripped.length > 0 ? normalizePath(stripped) : "/";
}

export function localizePath(path: string, locale: Locale): string {
  const unlocalizedPath = stripLocaleFromPath(path);
  if (locale === defaultLocale) return unlocalizedPath;
  if (unlocalizedPath === "/") return localeRoot(locale);
  return `/${locale}${unlocalizedPath}`;
}

export function getLocalizedPath(
  locale: Locale,
  page: LocalizedPageKey,
): string {
  return localizePath(pagePaths[page], locale);
}

export function getCanonicalUrl(
  locale: Locale,
  page: LocalizedPageKey,
): string {
  return `${SITE_URL}${getLocalizedPath(locale, page)}`;
}

export type LanguageAlternates = Record<Locale | "x-default", string>;

export function getLanguageAlternates(
  page: LocalizedPageKey,
): LanguageAlternates {
  return {
    en: getCanonicalUrl("en", page),
    ar: getCanonicalUrl("ar", page),
    fr: getCanonicalUrl("fr", page),
    "x-default": getCanonicalUrl(defaultLocale, page),
  };
}

export const localizedRoutes = Object.fromEntries(
  locales.map((locale) => [
    locale,
    Object.fromEntries(
      (Object.keys(pagePaths) as LocalizedPageKey[]).map((page) => [
        page,
        getLocalizedPath(locale, page),
      ]),
    ),
  ]),
) as Record<Locale, Record<LocalizedPageKey, string>>;

export function pageKeyFromPath(path: string): LocalizedPageKey | undefined {
  const unlocalizedPath = stripLocaleFromPath(path);
  return (Object.keys(pagePaths) as LocalizedPageKey[]).find(
    (page) => pagePaths[page] === unlocalizedPath,
  );
}

export function switchLocalePath(path: string, locale: Locale): string {
  const page = pageKeyFromPath(path);
  return page ? getLocalizedPath(locale, page) : localeRoot(locale);
}

export type LocalizedSeo = {
  title: string;
  description: string;
  openGraphTitle: string;
  openGraphDescription: string;
  openGraphImageAlt: string;
};

export const localizedSeo = {
  en: {
    home: {
      title: "Abdelaziz Hachadi — AI Engineer & Entrepreneur",
      description:
        "Abdelaziz Hachadi is an AI engineer and entrepreneur building intelligent products, AI systems, immersive Three.js experiences, and software.",
      openGraphTitle: "Abdelaziz Hachadi — AI Engineer & Entrepreneur",
      openGraphDescription:
        "Intelligent products, AI systems, immersive Three.js experiences, and software by Abdelaziz Hachadi.",
      openGraphImageAlt:
        "Abdelaziz Hachadi — AI Engineer & Entrepreneur",
    },
    about: {
      title: "About Abdelaziz Hachadi — AI Engineer & Entrepreneur",
      description:
        "Learn about Abdelaziz Hachadi, an AI engineer and entrepreneur working across software engineering, product development, and interactive Three.js experiences.",
      openGraphTitle: "About Abdelaziz Hachadi",
      openGraphDescription:
        "AI engineering, product development, creative software, and entrepreneurship.",
      openGraphImageAlt: "Portrait of Abdelaziz Hachadi",
    },
    workFzai: {
      title: "FZAI — AI Fitness Product Case Study | Abdelaziz Hachadi",
      description:
        "A case study of FZAI, a live authenticated fitness product connecting nutrition, workouts, progress, wellness tracking, and AI-assisted guidance.",
      openGraphTitle: "FZAI — AI Fitness Product Case Study",
      openGraphDescription:
        "A live authenticated fitness product with documented AI, product, data, and service boundaries.",
      openGraphImageAlt: "FZAI product identity",
    },
    workLiqaoo: {
      title: "LiqaaGo — B2B Application Case Study | Abdelaziz Hachadi",
      description:
        "LiqaaGo is a B2B application in development. This public case study states only its verified category and development status.",
      openGraphTitle: "LiqaaGo — B2B Application in Development",
      openGraphDescription:
        "A factual public preview of LiqaaGo and its verified development status.",
      openGraphImageAlt:
        "LiqaaGo, a B2B application in development",
    },
    workConsumerProduct: {
      title: "Rooms — Consumer Product in Development | Abdelaziz Hachadi",
      description:
        "Rooms is a consumer application in development, presented with its verified status while product details remain undisclosed.",
      openGraphTitle: "Rooms — Consumer Product in Development",
      openGraphDescription:
        "A factual public preview of Rooms and its verified development status.",
      openGraphImageAlt: "Rooms, a consumer product in development",
    },
  },
  ar: {
    home: {
      title: "عبدالعزيز حشادي — مهندس ذكاء اصطناعي ورائد أعمال",
      description:
        "عبدالعزيز حشادي مهندس ذكاء اصطناعي ورائد أعمال يطوّر منتجات ذكية وأنظمة برمجية وتجارب رقمية تفاعلية باستخدام Three.js.",
      openGraphTitle:
        "عبدالعزيز حشادي — مهندس ذكاء اصطناعي ورائد أعمال",
      openGraphDescription:
        "منتجات ذكية وأنظمة ذكاء اصطناعي وتجارب Three.js تفاعلية وبرمجيات يطوّرها عبدالعزيز حشادي.",
      openGraphImageAlt:
        "عبدالعزيز حشادي — مهندس ذكاء اصطناعي ورائد أعمال",
    },
    about: {
      title: "عن عبدالعزيز حشادي — مهندس ذكاء اصطناعي ورائد أعمال",
      description:
        "تعرّف على عبدالعزيز حشادي، مهندس ذكاء اصطناعي ورائد أعمال يعمل في هندسة البرمجيات وتطوير المنتجات وتجارب Three.js التفاعلية.",
      openGraphTitle: "عن عبدالعزيز حشادي",
      openGraphDescription:
        "الذكاء الاصطناعي وهندسة المنتجات والبرمجيات الإبداعية وريادة الأعمال.",
      openGraphImageAlt: "صورة شخصية لعبدالعزيز حشادي",
    },
    workFzai: {
      title: "FZAI — دراسة حالة لمنتج لياقة مدعوم بالذكاء الاصطناعي | عبدالعزيز حشادي",
      description:
        "دراسة حالة عن FZAI، منتج لياقة مباشر وآمن يربط التغذية والتمارين والتقدّم وتتبع الصحة والإرشاد المدعوم بالذكاء الاصطناعي.",
      openGraphTitle:
        "FZAI — دراسة حالة لمنتج لياقة مدعوم بالذكاء الاصطناعي",
      openGraphDescription:
        "منتج لياقة مباشر للمستخدمين المسجّلين مع توثيق واضح لحدود الذكاء الاصطناعي والبيانات والخدمات.",
      openGraphImageAlt: "هوية منتج FZAI",
    },
    workLiqaoo: {
      title: "LiqaaGo — دراسة حالة لتطبيق أعمال B2B | عبدالعزيز حشادي",
      description:
        "LiqaaGo تطبيق موجّه لقطاع الأعمال قيد التطوير. تعرض دراسة الحالة فئته وحالته المؤكدتين فقط من دون كشف تفاصيل غير معلنة.",
      openGraphTitle: "LiqaaGo — تطبيق أعمال قيد التطوير",
      openGraphDescription:
        "معاينة عامة دقيقة لمنتج LiqaaGo وحالته المؤكدة قيد التطوير.",
      openGraphImageAlt: "LiqaaGo، تطبيق أعمال قيد التطوير",
    },
    workConsumerProduct: {
      title: "Rooms — منتج استهلاكي قيد التطوير | عبدالعزيز حشادي",
      description:
        "Rooms تطبيق استهلاكي قيد التطوير، ويعرض هذا الملخص حالته المؤكدة مع إبقاء تفاصيل المنتج غير المعلنة خارج النشر.",
      openGraphTitle: "Rooms — منتج استهلاكي قيد التطوير",
      openGraphDescription:
        "معاينة عامة دقيقة لمنتج Rooms وحالته المؤكدة قيد التطوير.",
      openGraphImageAlt: "Rooms، منتج استهلاكي قيد التطوير",
    },
  },
  fr: {
    home: {
      title: "Abdelaziz Hachadi — Ingénieur IA & Entrepreneur",
      description:
        "Abdelaziz Hachadi est ingénieur en intelligence artificielle et entrepreneur. Il conçoit des produits intelligents, des systèmes d’IA et des expériences Three.js immersives.",
      openGraphTitle: "Abdelaziz Hachadi — Ingénieur IA & Entrepreneur",
      openGraphDescription:
        "Produits intelligents, systèmes d’IA, expériences Three.js immersives et logiciels conçus par Abdelaziz Hachadi.",
      openGraphImageAlt:
        "Abdelaziz Hachadi — Ingénieur IA & Entrepreneur",
    },
    about: {
      title: "À propos d’Abdelaziz Hachadi — Ingénieur IA & Entrepreneur",
      description:
        "Découvrez Abdelaziz Hachadi, ingénieur en intelligence artificielle et entrepreneur, à la croisée du logiciel, du produit et des expériences Three.js.",
      openGraphTitle: "À propos d’Abdelaziz Hachadi",
      openGraphDescription:
        "Intelligence artificielle, ingénierie produit, développement créatif et entrepreneuriat.",
      openGraphImageAlt: "Portrait d’Abdelaziz Hachadi",
    },
    workFzai: {
      title:
        "FZAI — Étude de cas d’un produit de fitness assisté par l’IA | Abdelaziz Hachadi",
      description:
        "Étude de cas de FZAI, un produit de fitness en ligne et authentifié qui relie nutrition, entraînements, progression, bien-être et accompagnement assisté par l’IA.",
      openGraphTitle:
        "FZAI — Étude de cas d’un produit de fitness assisté par l’IA",
      openGraphDescription:
        "Un produit de fitness en ligne avec des limites documentées pour l’IA, les données et les services.",
      openGraphImageAlt: "Identité du produit FZAI",
    },
    workLiqaoo: {
      title: "LiqaaGo — Étude de cas d’une application B2B | Abdelaziz Hachadi",
      description:
        "LiqaaGo est une application B2B en développement. Cette étude de cas présente uniquement sa catégorie et son état d’avancement vérifiés.",
      openGraphTitle: "LiqaaGo — Application B2B en développement",
      openGraphDescription:
        "Un aperçu public factuel de LiqaaGo et de son état d’avancement vérifié.",
      openGraphImageAlt: "LiqaaGo, application B2B en développement",
    },
    workConsumerProduct: {
      title: "Rooms — Produit grand public en développement | Abdelaziz Hachadi",
      description:
        "Rooms est une application grand public en développement, présentée selon son état vérifié sans divulguer les détails confidentiels du produit.",
      openGraphTitle: "Rooms — Produit grand public en développement",
      openGraphDescription:
        "Un aperçu public factuel de Rooms et de son état d’avancement vérifié.",
      openGraphImageAlt: "Rooms, produit grand public en développement",
    },
  },
} as const satisfies Record<
  Locale,
  Record<LocalizedPageKey, LocalizedSeo>
>;

export type LocalizedProject = {
  id: FlagshipProjectId;
  name: string;
  category: string;
  audience: string;
  status: ProjectStatusKey;
  summary: string;
  seoDescription: string;
  problem: string;
  role: string;
  contributions: readonly string[];
  technicalApproach: string | null;
  challenge: string;
  result: string | null;
  limitations: readonly string[];
  visitLabel: string | null;
};

export const localizedProjects = {
  en: {
    fzai: {
      id: "fzai",
      name: "FZAI",
      category: "AI-assisted fitness product",
      audience: "People managing nutrition, training, and fitness progress",
      status: "live",
      summary:
        "A live authenticated fitness workspace connecting nutrition, workouts, progress, wellness tracking, and AI-assisted guidance, with documented service and feature boundaries.",
      seoDescription:
        "FZAI is a live authenticated fitness web product connecting nutrition, workouts, progress, wellness tracking, and AI-assisted guidance.",
      problem:
        "Build one coherent web foundation for food tracking, training, coaching, and body-progress workflows while keeping each person’s application data and photos private.",
      role:
        "Hands-on product and engineering work across full-stack implementation, AI integration, product UI, and QA/readiness documentation",
      contributions: [
        "Implemented email/password and Google authentication, onboarding, protected routes, and a real-data dashboard.",
        "Built food-photo analysis with editable review, calorie tracking, recipes, custom foods, Open Food Facts lookup, and camera barcode scanning.",
        "Built persisted AI Coach conversations, gym-equipment guidance, workout planning, editable sessions, templates, history, and progress tracking.",
        "Kept AI calls server-side and designed explicit demo fallbacks for coach, food scan, gym scan, and workout-plan generation when external AI access is unavailable.",
        "Structured user-owned data with Supabase row-level security and private photo buckets displayed through signed URLs.",
        "Documented product, security, mobile UX, release, deployment, and production-readiness checks alongside the committed product scope.",
      ],
      technicalApproach:
        "The product is split into a Next.js web application, an admin foundation, Supabase migrations, and server-only integrations. Authenticated routes operate on user-owned rows; private media stays in protected buckets; AI and billing boundaries remain on the server.",
      challenge:
        "AI-dependent workflows still needed to be understandable and testable without pretending every external service was production-configured. Each assisted feature therefore exposes a resilient demo path while preserving a separate server-side real-AI path.",
      result:
        "FZAI is live with its committed web product scope implemented. The case study continues to state the manual service, billing, and verification boundaries that remain.",
      limitations: [
        "OpenAI features may use documented demo fallbacks until an API key, billing, and quota are configured.",
        "Stripe checkout and webhooks are foundation-ready; live payments and the customer portal are not active.",
        "Supabase migrations, authentication redirects, and private storage buckets require manual verification in the live project.",
        "The current web product is English-only; Arabic, French, RTL, and a native mobile app are not implemented.",
        "Apple authentication is disabled; social/profile foundations, advanced analytics, and full admin operations are not verified as production-ready.",
      ],
      visitLabel: "Visit FZAI",
    },
    liqaoo: {
      id: "liqaoo",
      name: "LiqaaGo",
      category: "B2B application",
      audience: "Business users",
      status: "inDevelopment",
      summary:
        "A new B2B application in active development. This public preview confirms the product category and stage while intentionally withholding its mechanics and operating context.",
      seoDescription:
        "LiqaaGo is a B2B application in development; no workflow, implementation, or release details are claimed in this public preview.",
      problem:
        "The available public evidence does not establish the specific product problem or workflow.",
      role: "Product work in development",
      contributions: [],
      technicalApproach: null,
      challenge:
        "Share an honest signal of ongoing product work without turning private screens, workflows, or plans into marketing claims.",
      result: null,
      limitations: [
        "This preview makes no claims about product mechanics, user roles, screens, architecture, technology stack, integrations, or release plans.",
      ],
      visitLabel: null,
    },
    "consumer-product": {
      id: "consumer-product",
      name: "Rooms",
      category: "Consumer product",
      audience: "Consumer audience",
      status: "inDevelopment",
      summary:
        "Rooms is a consumer application currently in development. No additional product details are claimed in this public preview.",
      seoDescription:
        "Rooms is a consumer application in development, presented with its verified status while further product details remain undisclosed.",
      problem:
        "The available public evidence does not establish the consumer problem space or product strategy.",
      role: "Product work in development",
      contributions: [],
      technicalApproach: null,
      challenge:
        "Maintain a clear boundary between the verified development status and details not available for a public case study.",
      result: null,
      limitations: [
        "No claims are made here about product mechanics, market research, screens, technology, launch plans, pricing, or commercial strategy.",
      ],
      visitLabel: null,
    },
  },
  ar: {
    fzai: {
      id: "fzai",
      name: "FZAI",
      category: "منتج لياقة مدعوم بالذكاء الاصطناعي",
      audience: "الأشخاص الذين يديرون تغذيتهم وتدريبهم وتقدّمهم في اللياقة",
      status: "live",
      summary:
        "مساحة لياقة مباشرة وآمنة للمستخدمين المسجّلين، تربط التغذية والتمارين والتقدّم وتتبع الصحة والإرشاد المدعوم بالذكاء الاصطناعي، مع توثيق واضح لحدود الميزات والخدمات.",
      seoDescription:
        "FZAI منتج لياقة مباشر للمستخدمين المسجّلين يربط التغذية والتمارين والتقدّم وتتبع الصحة والإرشاد المدعوم بالذكاء الاصطناعي.",
      problem:
        "بناء قاعدة ويب متكاملة لتتبع الطعام والتدريب والإرشاد وتقدّم الجسم، مع الحفاظ على خصوصية بيانات كل مستخدم وصوره داخل التطبيق.",
      role:
        "عمل مباشر على المنتج والهندسة يشمل التطوير المتكامل، ودمج الذكاء الاصطناعي، وواجهة المنتج، وتوثيق الاختبارات والجاهزية",
      contributions: [
        "نفّذت تسجيل الدخول بالبريد الإلكتروني وكلمة المرور وGoogle، وتهيئة المستخدم، والمسارات المحمية، ولوحة معلومات تعتمد على بيانات فعلية.",
        "طوّرت تحليل صور الطعام مع مراجعة قابلة للتعديل، وتتبع السعرات، والوصفات، والأطعمة المخصصة، والبحث في Open Food Facts، ومسح الباركود بالكاميرا.",
        "طوّرت محادثات AI Coach محفوظة، وإرشادات لمعدات الصالة الرياضية، وتخطيط التمارين، والجلسات القابلة للتعديل، والقوالب، والسجل، وتتبع التقدّم.",
        "أبقيت طلبات الذكاء الاصطناعي على الخادم، وصمّمت بدائل تجريبية واضحة للإرشاد ومسح الطعام ومعدات الصالة وتوليد خطط التمارين عند تعذّر الوصول إلى خدمة الذكاء الاصطناعي الخارجية.",
        "نظّمت بيانات المستخدمين في Supabase باستخدام سياسات أمان على مستوى الصفوف وحاويات صور خاصة تُعرض عبر روابط موقّعة.",
        "وثّقت اختبارات المنتج والأمان وتجربة الهاتف والإصدار والنشر والجاهزية للإنتاج إلى جانب نطاق المنتج المعتمد.",
      ],
      technicalApproach:
        "يتكوّن المنتج من تطبيق ويب مبني باستخدام Next.js، وأساس للوحة الإدارة، وترحيلات Supabase، وتكاملات تعمل على الخادم فقط. تتعامل المسارات المحمية مع سجلات يملكها المستخدم، وتبقى الوسائط في حاويات خاصة، بينما تظل حدود الذكاء الاصطناعي والفوترة على الخادم.",
      challenge:
        "كان من الضروري أن تظل المسارات المعتمدة على الذكاء الاصطناعي مفهومة وقابلة للاختبار من دون الإيحاء بأن كل خدمة خارجية مهيّأة للإنتاج. لذلك يوفّر كل تدفق مساعد مسارًا تجريبيًا مرنًا مع الحفاظ على مسار منفصل للذكاء الاصطناعي الحقيقي على الخادم.",
      result:
        "FZAI متاح الآن وقد نُفّذ نطاق منتج الويب المعتمد. وتواصل دراسة الحالة توضيح حدود الخدمات والفوترة والتحقق اليدوي التي ما زالت قائمة.",
      limitations: [
        "قد تستخدم ميزات OpenAI بدائل تجريبية موثقة إلى حين إعداد مفتاح API والفوترة والحصة المتاحة.",
        "أساس الدفع عبر Stripe وWebhooks جاهز، لكن المدفوعات المباشرة وبوابة العميل غير مفعّلتين.",
        "تتطلب ترحيلات Supabase وإعادات توجيه المصادقة وحاويات التخزين الخاصة تحققًا يدويًا داخل المشروع المباشر.",
        "منتج الويب الحالي متاح بالإنجليزية فقط؛ ولم تُنفّذ العربية والفرنسية ودعم RTL وتطبيق أصلي للهاتف بعد.",
        "تسجيل الدخول عبر Apple معطّل، كما أن أسس الميزات الاجتماعية والملفات الشخصية والتحليلات المتقدمة وعمليات الإدارة الكاملة غير مؤكدة الجاهزية للإنتاج.",
      ],
      visitLabel: "زيارة FZAI",
    },
    liqaoo: {
      id: "liqaoo",
      name: "LiqaaGo",
      category: "تطبيق موجّه لقطاع الأعمال (B2B)",
      audience: "مستخدمو الأعمال",
      status: "inDevelopment",
      summary:
        "تطبيق جديد موجّه لقطاع الأعمال قيد التطوير النشط. تؤكد هذه المعاينة العامة فئة المنتج ومرحلة تطويره فقط، مع حجب آلياته وسياقه التشغيلي عمدًا.",
      seoDescription:
        "LiqaaGo تطبيق موجّه لقطاع الأعمال قيد التطوير، ولا تتضمن هذه المعاينة أي ادعاءات عن سير العمل أو التنفيذ أو موعد الإطلاق.",
      problem:
        "لا تثبت الأدلة العامة المتاحة المشكلة المحددة التي يعالجها المنتج أو سير العمل داخله.",
      role: "العمل على تطوير المنتج",
      contributions: [],
      technicalApproach: null,
      challenge:
        "تقديم إشارة صادقة إلى استمرار العمل على المنتج من دون تحويل الشاشات أو مسارات العمل أو الخطط الخاصة إلى ادعاءات تسويقية.",
      result: null,
      limitations: [
        "لا تقدم هذه المعاينة أي ادعاءات عن آليات المنتج أو أدوار المستخدمين أو الشاشات أو البنية أو التقنيات أو التكاملات أو خطط الإطلاق.",
      ],
      visitLabel: null,
    },
    "consumer-product": {
      id: "consumer-product",
      name: "Rooms",
      category: "منتج استهلاكي",
      audience: "المستخدمون الأفراد",
      status: "inDevelopment",
      summary:
        "Rooms تطبيق استهلاكي قيد التطوير حاليًا. ولا تتضمن هذه المعاينة العامة أي تفاصيل إضافية عن المنتج.",
      seoDescription:
        "Rooms تطبيق استهلاكي قيد التطوير، ويُعرض وفق حالته المؤكدة مع إبقاء تفاصيل المنتج الأخرى غير معلنة.",
      problem:
        "لا تثبت الأدلة العامة المتاحة مجال المشكلة الاستهلاكية أو استراتيجية المنتج.",
      role: "العمل على تطوير المنتج",
      contributions: [],
      technicalApproach: null,
      challenge:
        "الحفاظ على حد واضح بين حالة التطوير المؤكدة والتفاصيل غير المتاحة لدراسة حالة عامة.",
      result: null,
      limitations: [
        "لا تُقدّم هنا أي ادعاءات عن آليات المنتج أو أبحاث السوق أو الشاشات أو التقنيات أو خطط الإطلاق أو التسعير أو الاستراتيجية التجارية.",
      ],
      visitLabel: null,
    },
  },
  fr: {
    fzai: {
      id: "fzai",
      name: "FZAI",
      category: "Produit de fitness assisté par l’IA",
      audience:
        "Personnes qui suivent leur nutrition, leurs entraînements et leur progression physique",
      status: "live",
      summary:
        "Un espace de fitness en ligne et authentifié qui relie nutrition, entraînements, progression, suivi du bien-être et accompagnement assisté par l’IA, avec des limites de service et de fonctionnalités documentées.",
      seoDescription:
        "FZAI est un produit de fitness en ligne et authentifié qui relie nutrition, entraînements, progression, suivi du bien-être et accompagnement assisté par l’IA.",
      problem:
        "Construire une base web cohérente pour le suivi alimentaire, l’entraînement, l’accompagnement et l’évolution physique, tout en préservant la confidentialité des données et des photos de chaque personne.",
      role:
        "Conception et ingénierie concrètes du produit, couvrant le développement full-stack, l’intégration de l’IA, l’interface et la documentation de qualité et de préparation",
      contributions: [
        "Mise en place de l’authentification par e-mail et mot de passe ainsi que par Google, de l’intégration initiale, des routes protégées et d’un tableau de bord alimenté par des données réelles.",
        "Développement de l’analyse de photos de repas avec validation modifiable, du suivi des calories, des recettes, des aliments personnalisés, de la recherche Open Food Facts et du scan de codes-barres par caméra.",
        "Développement de conversations AI Coach persistantes, de conseils sur les équipements de salle, de la planification des entraînements, de séances modifiables, de modèles, de l’historique et du suivi de progression.",
        "Maintien des appels d’IA côté serveur et conception de solutions de démonstration explicites pour le coach, l’analyse des repas, l’identification des équipements et la génération de programmes lorsque l’accès à l’IA externe est indisponible.",
        "Structuration des données appartenant aux utilisateurs avec les politiques de sécurité par ligne de Supabase et des espaces photo privés accessibles au moyen d’URL signées.",
        "Documentation des contrôles liés au produit, à la sécurité, à l’expérience mobile, à la livraison, au déploiement et à la préparation à la production, en regard du périmètre engagé.",
      ],
      technicalApproach:
        "Le produit est réparti entre une application web Next.js, une base d’administration, des migrations Supabase et des intégrations exclusivement côté serveur. Les routes authentifiées opèrent sur les données de chaque utilisateur, les médias privés restent dans des espaces protégés, et les frontières de l’IA et de la facturation demeurent côté serveur.",
      challenge:
        "Les parcours dépendant de l’IA devaient rester compréhensibles et testables sans laisser croire que chaque service externe était configuré pour la production. Chaque fonctionnalité assistée propose donc un parcours de démonstration robuste tout en conservant une voie distincte vers l’IA réelle côté serveur.",
      result:
        "FZAI est en ligne avec le périmètre web engagé mis en œuvre. L’étude de cas continue de préciser les vérifications manuelles et les limites de service et de facturation encore applicables.",
      limitations: [
        "Les fonctionnalités OpenAI peuvent utiliser des solutions de démonstration documentées jusqu’à la configuration d’une clé API, de la facturation et des quotas.",
        "Les fondations de Stripe Checkout et des webhooks sont prêtes ; les paiements en ligne et le portail client ne sont pas actifs.",
        "Les migrations Supabase, les redirections d’authentification et les espaces de stockage privés nécessitent une vérification manuelle dans le projet en ligne.",
        "Le produit web actuel est uniquement en anglais ; l’arabe, le français, le RTL et une application mobile native ne sont pas mis en œuvre.",
        "L’authentification Apple est désactivée ; les bases sociales et de profil, l’analyse avancée et l’ensemble des opérations d’administration ne sont pas confirmés comme prêts pour la production.",
      ],
      visitLabel: "Visiter FZAI",
    },
    liqaoo: {
      id: "liqaoo",
      name: "LiqaaGo",
      category: "Application B2B",
      audience: "Utilisateurs professionnels",
      status: "inDevelopment",
      summary:
        "Une nouvelle application B2B en cours de développement. Cet aperçu public confirme sa catégorie et son état d’avancement tout en préservant volontairement ses mécanismes et son contexte opérationnel.",
      seoDescription:
        "LiqaaGo est une application B2B en développement ; cet aperçu public ne formule aucune affirmation sur ses parcours, sa mise en œuvre ou sa sortie.",
      problem:
        "Les éléments publics disponibles ne permettent pas d’établir le problème précis traité par le produit ni son flux de travail.",
      role: "Développement du produit en cours",
      contributions: [],
      technicalApproach: null,
      challenge:
        "Signaler honnêtement un travail produit en cours sans transformer des écrans, des parcours ou des plans privés en affirmations marketing.",
      result: null,
      limitations: [
        "Cet aperçu ne formule aucune affirmation sur les mécanismes du produit, les rôles utilisateurs, les écrans, l’architecture, la pile technique, les intégrations ou le calendrier de sortie.",
      ],
      visitLabel: null,
    },
    "consumer-product": {
      id: "consumer-product",
      name: "Rooms",
      category: "Produit grand public",
      audience: "Public de particuliers",
      status: "inDevelopment",
      summary:
        "Rooms est une application grand public actuellement en développement. Aucun détail supplémentaire sur le produit n’est avancé dans cet aperçu public.",
      seoDescription:
        "Rooms est une application grand public en développement, présentée selon son état vérifié tandis que les autres détails restent confidentiels.",
      problem:
        "Les éléments publics disponibles ne permettent pas d’établir le problème grand public traité ni la stratégie du produit.",
      role: "Développement du produit en cours",
      contributions: [],
      technicalApproach: null,
      challenge:
        "Maintenir une limite nette entre l’état de développement vérifié et les informations qui ne sont pas disponibles pour une étude de cas publique.",
      result: null,
      limitations: [
        "Aucune affirmation n’est formulée ici sur les mécanismes du produit, les études de marché, les écrans, les technologies, le lancement, les tarifs ou la stratégie commerciale.",
      ],
      visitLabel: null,
    },
  },
} as const satisfies Record<
  Locale,
  Record<FlagshipProjectId, LocalizedProject>
>;

export function getLocalizedProject(
  project: PortfolioProject | FlagshipProjectId,
  locale: Locale,
): LocalizedProject {
  const id = typeof project === "string" ? project : project.id;
  if (id !== "fzai" && id !== "liqaoo" && id !== "consumer-product") {
    throw new Error(`No localized flagship project copy for: ${id}`);
  }

  return localizedProjects[locale][id];
}

export type NavigationItemId =
  | "home"
  | "work"
  | "capabilities"
  | "ventures"
  | "about"
  | "contact";

export type NavigationItem = {
  id: NavigationItemId;
  label: string;
};

export type IdentityContent = {
  name: string;
  alternateName: string;
  initials: string;
  professionalTitle: string;
  professionalTitleLong: string;
  disciplineLabel: string;
  conciseDescription: string;
  biography: readonly [string, string];
  portraitAlt: string;
  location: string;
};

export type LocalizedCapability = {
  id: "applied-ai" | "product-engineering" | "creative-frontend" | "product-thinking";
  title: string;
  description: string;
};

export type LocalizedVenture = {
  id: "fzai" | "liqaa-group";
  name: string;
  description: string;
  status: ProjectStatusKey;
  linkLabel: string;
  imageAlt: string;
};

export type LocalizedChannel = {
  id: "zizo-health" | "zizo-saffah" | "zizo-tales";
  name: string;
  topic: string;
  description: string;
  imageAlt: string;
};

export type LocaleContent = {
  identity: IdentityContent;
  seo: Record<LocalizedPageKey, LocalizedSeo>;
  statuses: Record<ProjectStatusKey, string>;
  languageSwitcher: {
    label: string;
    currentLanguageLabel: string;
  };
  navigation: {
    primaryLabel: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    close: string;
    brandHomeLabel: string;
    items: readonly NavigationItem[];
  };
  common: {
    skipToContent: string;
    open: string;
    view: string;
    explore: string;
    contact: string;
    jump: string;
    watch: string;
    home: string;
    back: string;
    next: string;
    inspect: string;
    opensInNewTab: string;
    professionalProfiles: string;
  };
  home: {
    hero: {
      coordinate: string;
      role: string;
      nameLines: readonly [string, string];
      proposition: string;
      selectedWork: string;
      startConversation: string;
      currentFocusLabel: string;
      currentFocus: string;
      rawIdea: string;
      workingSystem: string;
      spatialInput: string;
      steerSystem: string;
    };
    work: {
      axis: string;
      axisDetail: string;
      title: readonly [string, string];
      introduction: string;
      projectIndexLabel: string;
      projectSequenceLabel: string;
      viewCaseStudy: string;
      flagshipFoundation: string;
      flagshipInDevelopment: string;
      challengeLabel: string;
      contributionLabel: string;
      audienceLabel: string;
      verifiedEvidence: string;
      verifiedEvidenceCaption: string;
      productLabel: string;
      categoryLabel: string;
      statusLabel: string;
      disclosureLabel: string;
      b2bApplication: string;
      mechanicsWithheld: string;
      privateProductCaption: string;
      productInDevelopment: string;
      consumerApplication: string;
      publicBoundaryLabel: string;
      noPublicInterfaceClaims: string;
      consumerCaption: string;
    };
    supporting: {
      axis: string;
      axisDetail: string;
      title: string;
      summary: string;
      imageAlt: string;
      roleLabel: string;
      role: string;
      spatialLayerLabel: string;
      motionLabel: string;
      deliveryLabel: string;
    };
    capabilities: {
      axis: string;
      axisDetail: string;
      title: string;
      introduction: string;
      items: readonly LocalizedCapability[];
    };
    ventures: {
      axis: string;
      axisDetail: string;
      title: string;
      items: readonly LocalizedVenture[];
    };
    media: {
      eyebrow: string;
      title: string;
      channelLinkLabel: string;
      items: readonly LocalizedChannel[];
    };
    about: {
      locationCaption: string;
      axis: string;
      axisDetail: string;
      title: string;
      summary: string;
      steps: readonly [string, string, string];
      fullAboutLink: string;
    };
    contact: {
      axis: string;
      axisDetail: string;
      titleLines: readonly [string, string];
      introduction: string;
      inquiryLabel: string;
    };
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    introduction: string;
    biography: readonly [string, string];
    practiceLabel: string;
    practiceTitle: string;
    principles: readonly [string, string, string];
    selectedWorkLabel: string;
    selectedWorkTitle: string;
    contactLabel: string;
    contactTitle: string;
    contactAction: string;
  };
  caseStudy: {
    navigationLabel: string;
    backToWork: string;
    caseStudy: string;
    projectStatusLabel: string;
    projectLinksLabel: string;
    buildingInProgress: string;
    selectedWork: string;
    statusLabel: string;
    audienceLabel: string;
    roleLabel: string;
    visibilityLabel: string;
    limitedPreview: string;
    publicCaseStudy: string;
    disclosureBoundary: string;
    publicScope: string;
    publicScopeDescription: string;
    contextLabel: string;
    objectiveTitle: string;
    centralChallenge: string;
    contributionLabel: string;
    whatIBuilt: string;
    systemLabel: string;
    technicalApproach: string;
    technologiesLabel: string;
    visualSystem: string;
    acrossExperience: string;
    currentState: string;
    resultAndBoundaries: string;
    whatIsNotClaimed: string;
    boundariesAndLimitations: string;
    nextCaseStudy: string;
    fzaiEvidence: {
      label: string;
      title: string;
      introduction: string;
      authenticatedProduct: string;
      systemBoundariesLabel: string;
      modules: readonly [string, string, string, string];
      authBoundary: string;
      aiBoundary: string;
    };
  };
  contactForm: {
    subject: string;
    companyWebsite: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    message: string;
    messageLabel: string;
    messagePlaceholder: string;
    sending: string;
    sendingMessage: string;
    sent: string;
    send: string;
    sendMessage: string;
    trapSuccessMessage: string;
    spamSuccess: string;
    successMessage: string;
    success: string;
    errorMessage: string;
    error: string;
  };
  footer: {
    ariaLabel: string;
    eyebrow: string;
    statement: string;
    startConversation: string;
    discipline: string;
    builtWithLabel: string;
    builtWith: string;
    accessLabel: string;
    access: string;
    navigationLabel: string;
    backToTop: string;
    legalLabel: string;
    copyrightName: string;
  };
  projects: Record<FlagshipProjectId, LocalizedProject>;
};

export const content = {
  en: {
    identity: {
      name: "Abdelaziz Hachadi",
      alternateName: "عبدالعزيز حشادي",
      initials: "AH",
      professionalTitle: "AI Engineer & Entrepreneur",
      professionalTitleLong: "AI Engineer and Entrepreneur",
      disciplineLabel: "AI · product · creative engineering",
      conciseDescription:
        "Abdelaziz Hachadi builds intelligent products, AI systems, immersive Three.js experiences, and software at the intersection of engineering, product, and entrepreneurship.",
      biography: [
        "Abdelaziz Hachadi is an AI engineer and entrepreneur working across artificial intelligence, software engineering, product development, and interactive Three.js experiences. He carries ideas from problem definition and system architecture through interface design and implementation.",
        "His public work includes FZAI, a live authenticated fitness product; LiqaaGo and Rooms, products in development; and a trilingual interactive experience for Liqaa Alqawafil Group. This portfolio states only project scope and status supported by public evidence.",
      ],
      portraitAlt: "Portrait of Abdelaziz Hachadi",
      location: "Algiers",
    },
    seo: localizedSeo.en,
    statuses: {
      live: "Live",
      completed: "Completed",
      inDevelopment: "In development",
      privateBeta: "Private beta",
      internal: "Internal",
      prototype: "Prototype",
      concept: "Concept",
      comingSoon: "Coming soon",
      confidential: "Confidential",
    },
    languageSwitcher: {
      label: "Choose language",
      currentLanguageLabel: "Current language",
    },
    navigation: {
      primaryLabel: "Primary navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      menu: "Menu",
      close: "Close",
      brandHomeLabel: "Abdelaziz Hachadi, home",
      items: [
        { id: "home", label: "Home" },
        { id: "work", label: "Projects" },
        { id: "capabilities", label: "Expertise" },
        { id: "ventures", label: "Ventures & media" },
        { id: "about", label: "About" },
        { id: "contact", label: "Contact" },
      ],
    },
    common: {
      skipToContent: "Skip to content",
      open: "Open",
      view: "View",
      explore: "Explore",
      contact: "Contact",
      jump: "Jump",
      watch: "Watch",
      home: "Home",
      back: "Back",
      next: "Next",
      inspect: "Inspect",
      opensInNewTab: "opens in a new tab",
      professionalProfiles: "Professional profiles",
    },
    home: {
      hero: {
        coordinate: "IDEA → SYSTEM",
        role: "AI Engineer & Entrepreneur",
        nameLines: ["ABDELAZIZ", "HACHADI"],
        proposition:
          "I design and build intelligent products, AI systems, immersive interfaces, and software that turn ambitious ideas into working experiences.",
        selectedWork: "Selected work",
        startConversation: "Start a conversation",
        currentFocusLabel: "Current focus",
        currentFocus:
          "Building intelligent products from evidence to interface.",
        rawIdea: "RAW IDEA",
        workingSystem: "WORKING SYSTEM",
        spatialInput: "Spatial input / 01",
        steerSystem: "Move to steer the system",
      },
      work: {
        axis: "01 / Selected work",
        axisDetail: "Ideas become systems",
        title: ["Three products.", "Three states of becoming."],
        introduction:
          "Verified work moves from a live AI-assisted foundation to LiqaaGo, a private B2B application, and Rooms, a consumer product in development.",
        projectIndexLabel: "Flagship project index",
        projectSequenceLabel: "Flagship product chapters",
        viewCaseStudy: "View case study",
        flagshipFoundation: "Flagship foundation",
        flagshipInDevelopment: "Flagship in development",
        challengeLabel: "Challenge",
        contributionLabel: "Contribution",
        audienceLabel: "Audience",
        verifiedEvidence: "Verified build evidence",
        verifiedEvidenceCaption:
          "Owned identity mark and documented implementation record. No synthetic product interface is presented as evidence.",
        productLabel: "Product",
        categoryLabel: "Category",
        statusLabel: "Status",
        disclosureLabel: "Disclosure",
        b2bApplication: "B2B application",
        mechanicsWithheld: "Mechanics intentionally withheld",
        privateProductCaption:
          "An abstract spatial state, not a depiction of private product mechanics.",
        productInDevelopment: "Product in development",
        consumerApplication: "Consumer application",
        publicBoundaryLabel: "Public boundary",
        noPublicInterfaceClaims: "No interface, mechanics, or launch claims",
        consumerCaption:
          "The warmer visual state suggests a human-facing product without disclosing confidential details.",
      },
      supporting: {
        axis: "04 / Public creative engineering",
        axisDetail: "Live evidence",
        title: "An immersive system in the open.",
        summary:
          "A live trilingual corporate experience built as one cinematic, responsive system across Arabic, English, and French, with a Makkah-inspired 3D composition and restrained scroll storytelling.",
        imageAlt:
          "Liqaa Alqawafil Group homepage with its exceptional journeys message and gold group emblem",
        roleLabel: "Role",
        role:
          "Product and visual direction, frontend architecture, 3D and motion development, localization, and deployment",
        spatialLayerLabel: "Spatial layer",
        motionLabel: "Motion",
        deliveryLabel: "Delivery",
      },
      capabilities: {
        axis: "02 / Expertise",
        axisDetail: "One connected discipline",
        title: "I move between model, system, interface, and product.",
        introduction:
          "These disciplines are not a stack of isolated skills. They are different viewpoints on the same problem.",
        items: [
          {
            id: "applied-ai",
            title: "Applied AI",
            description:
              "AI-assisted product flows with server-side boundaries, explicit fallbacks, and interfaces that keep people in control of generated output.",
          },
          {
            id: "product-engineering",
            title: "Product engineering",
            description:
              "Authenticated applications, user-owned data, API integrations, and maintainable systems carried from product structure through QA.",
          },
          {
            id: "creative-frontend",
            title: "Creative frontend",
            description:
              "Expressive web experiences where 3D, motion, multilingual layouts, and accessibility reinforce the story instead of obscuring it.",
          },
          {
            id: "product-thinking",
            title: "Product thinking",
            description:
              "Turning uncertain ideas into scoped interfaces, honest release stages, design systems, and evidence-backed product narratives.",
          },
        ],
      },
      ventures: {
        axis: "03 / Ventures + media",
        axisDetail: "Building and publishing",
        title: "Products teach systems. Publishing teaches attention.",
        items: [
          {
            id: "fzai",
            name: "FZAI",
            description:
              "A live AI-assisted fitness web product connecting nutrition, workouts, progress, and guided coaching.",
            status: "live",
            linkLabel: "Visit FZAI",
            imageAlt: "FZAI brand mark",
          },
          {
            id: "liqaa-group",
            name: "Liqaa Alqawafil Group",
            description:
              "A live trilingual interactive web experience with a public deployment.",
            status: "live",
            linkLabel: "Visit website",
            imageAlt: "Liqaa Alqawafil Group emblem",
          },
        ],
      },
      media: {
        eyebrow: "Three editorial channels",
        title: "The creative side is not separate from the technical one.",
        channelLinkLabel: "on YouTube",
        items: [
          {
            id: "zizo-health",
            name: "Zizo Health",
            topic: "Health",
            description: "Fitness, nutrition, and practical lifestyle content.",
            imageAlt: "Zizo Health channel artwork",
          },
          {
            id: "zizo-saffah",
            name: "Zizo Saffah",
            topic: "Entertainment",
            description:
              "Food challenges, experiments, and energetic reactions.",
            imageAlt: "Zizo Saffah channel artwork",
          },
          {
            id: "zizo-tales",
            name: "Zizo Tales",
            topic: "Stories",
            description:
              "Narratives, trending ideas, and concise explainers.",
            imageAlt: "Zizo Tales channel artwork",
          },
        ],
      },
      about: {
        locationCaption: "Abdelaziz Hachadi / Algiers",
        axis: "04 / About",
        axisDetail: "Builder across disciplines",
        title: "The difficult middle is where I work best.",
        summary:
          "My work connects computer science, artificial intelligence, product thinking, entrepreneurship, and content. I am most interested in the difficult middle: shaping an idea, building the system behind it, and making the experience feel coherent.",
        steps: [
          "Start with evidence, constraints, and the real problem.",
          "Carry the idea through architecture, interface, and delivery.",
          "Make the result clear enough to explain and strong enough to use.",
        ],
        fullAboutLink: "Read more about Abdelaziz",
      },
      contact: {
        axis: "05 / Contact",
        axisDetail: "Blueprint resolved",
        titleLines: ["Build what", "should exist."],
        introduction:
          "For product collaborations, software work, or a focused conversation about an ambitious system, send a little context.",
        inquiryLabel: "Project inquiry",
      },
    },
    aboutPage: {
      eyebrow: "About Abdelaziz Hachadi",
      title: "Building intelligent products from idea to working system.",
      introduction:
        "I work across AI, software engineering, product development, and interactive experiences, following the problem from evidence to implementation.",
      biography: [
        "Abdelaziz Hachadi is an AI engineer and entrepreneur working at the intersection of artificial intelligence, software engineering, product development, and creative technology. His practice combines technical architecture, interface design, Three.js, and the practical work required to move a product forward.",
        "His public portfolio includes FZAI, a live authenticated fitness product; LiqaaGo and Rooms, products in development; and a trilingual interactive experience for Liqaa Alqawafil Group. Product stages and boundaries are presented without unsupported business or impact claims.",
      ],
      practiceLabel: "Working practice",
      practiceTitle: "One problem, seen from several disciplines.",
      principles: [
        "Begin with evidence and the real constraint.",
        "Connect system architecture to a clear human interface.",
        "Describe the result honestly, including what remains unfinished.",
      ],
      selectedWorkLabel: "Selected projects",
      selectedWorkTitle: "Products, systems, and interactive experiences.",
      contactLabel: "Contact",
      contactTitle: "Have a product or system worth building?",
      contactAction: "Start a conversation",
    },
    caseStudy: {
      navigationLabel: "Case study navigation",
      backToWork: "Back to selected work",
      caseStudy: "Case study",
      projectStatusLabel: "Project status",
      projectLinksLabel: "Project links",
      buildingInProgress: "Building in progress",
      selectedWork: "Selected work",
      statusLabel: "Status",
      audienceLabel: "Audience",
      roleLabel: "Role",
      visibilityLabel: "Visibility",
      limitedPreview: "Limited public preview",
      publicCaseStudy: "Public case study",
      disclosureBoundary: "Disclosure boundary",
      publicScope: "Public scope",
      publicScopeDescription:
        "Only the verified public boundary for this project is shown here. Details not supported by public evidence are omitted.",
      contextLabel: "01 · Context",
      objectiveTitle: "The objective",
      centralChallenge: "The central challenge",
      contributionLabel: "02 · Contribution",
      whatIBuilt: "What I built",
      systemLabel: "03 · System",
      technicalApproach: "Technical approach",
      technologiesLabel: "Technologies",
      visualSystem: "Visual system",
      acrossExperience: "Across the experience",
      currentState: "Current state",
      resultAndBoundaries: "Result and boundaries",
      whatIsNotClaimed: "What is not claimed",
      boundariesAndLimitations: "Boundaries and limitations",
      nextCaseStudy: "Next case study",
      fzaiEvidence: {
        label: "Verified system view",
        title: "One authenticated workspace.",
        introduction:
          "Select a verified implementation boundary. The diagram does not make claims about production scale or business outcomes.",
        authenticatedProduct: "Authenticated web product",
        systemBoundariesLabel: "Verified FZAI system boundaries",
        modules: [
          "Identity & access",
          "Nutrition & recipes",
          "Workouts & coaching",
          "Private data & media",
        ],
        authBoundary: "Supabase auth · RLS · private storage",
        aiBoundary: "Server-side AI with explicit demo fallbacks",
      },
    },
    contactForm: {
      subject: "New portfolio inquiry",
      companyWebsite: "Company website",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      message: "What are you building?",
      messageLabel: "What are you building?",
      messagePlaceholder:
        "A little context, the problem, and where you need help.",
      sending: "Sending",
      sendingMessage: "Sending your note…",
      sent: "Sent",
      send: "Send message",
      sendMessage: "Send message",
      trapSuccessMessage: "Thanks — your note has been received.",
      spamSuccess: "Thanks — your note has been received.",
      successMessage:
        "Message sent. Thank you — I’ll get back to you soon.",
      success: "Message sent. Thank you — I’ll get back to you soon.",
      errorMessage:
        "That message did not send. Please try again in a moment.",
      error: "That message did not send. Please try again in a moment.",
    },
    footer: {
      ariaLabel: "Portfolio colophon",
      eyebrow: "Resolution / open channel",
      statement: "Raw ideas, resolved into working systems.",
      startConversation: "Start a conversation",
      discipline: "AI · engineering · product · interactive systems",
      builtWithLabel: "Built with",
      builtWith: "Next.js · TypeScript · Three.js · GSAP",
      accessLabel: "Access",
      access: "Keyboard · reduced motion · WebGL fallback",
      navigationLabel: "Professional profiles and page navigation",
      backToTop: "Back to top",
      legalLabel: "Personal portfolio / selected practice",
      copyrightName: "Abdelaziz Hachadi",
    },
    projects: localizedProjects.en,
  },
  ar: {
    identity: {
      name: "عبدالعزيز حشادي",
      alternateName: "Abdelaziz Hachadi",
      initials: "AH",
      professionalTitle: "مهندس ذكاء اصطناعي ورائد أعمال",
      professionalTitleLong: "مهندس ذكاء اصطناعي ورائد أعمال",
      disciplineLabel: "الذكاء الاصطناعي · المنتجات · الهندسة الإبداعية",
      conciseDescription:
        "عبدالعزيز حشادي مهندس ذكاء اصطناعي ورائد أعمال يطوّر منتجات ذكية وأنظمة ذكاء اصطناعي وتجارب تفاعلية باستخدام Three.js وبرمجيات تجمع بين الهندسة والمنتج وريادة الأعمال.",
      biography: [
        "عبدالعزيز حشادي مهندس ذكاء اصطناعي ورائد أعمال يعمل في الذكاء الاصطناعي وهندسة البرمجيات وتطوير المنتجات والتجارب التفاعلية باستخدام Three.js. ينقل الأفكار من تحديد المشكلة وبناء النظام إلى تصميم الواجهة والتنفيذ.",
        "تشمل أعماله العامة FZAI، وهو منتج لياقة مباشر للمستخدمين المسجّلين، إلى جانب LiqaaGo وRooms وهما منتجان قيد التطوير، وتجربة تفاعلية بثلاث لغات لمجموعة لقاء القوافل. يعرض هذا الموقع نطاق المشاريع وحالاتها وفق الأدلة العامة فقط.",
      ],
      portraitAlt: "صورة شخصية لعبدالعزيز حشادي",
      location: "الجزائر العاصمة",
    },
    seo: localizedSeo.ar,
    statuses: {
      live: "متاح الآن",
      completed: "مكتمل",
      inDevelopment: "قيد التطوير",
      privateBeta: "نسخة تجريبية خاصة",
      internal: "داخلي",
      prototype: "نموذج أولي",
      concept: "تصوّر",
      comingSoon: "قريبًا",
      confidential: "سري",
    },
    languageSwitcher: {
      label: "اختيار اللغة",
      currentLanguageLabel: "اللغة الحالية",
    },
    navigation: {
      primaryLabel: "التنقل الرئيسي",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
      menu: "القائمة",
      close: "إغلاق",
      brandHomeLabel: "عبدالعزيز حشادي، الصفحة الرئيسية",
      items: [
        { id: "home", label: "الرئيسية" },
        { id: "work", label: "المشاريع" },
        { id: "capabilities", label: "الخبرات" },
        { id: "ventures", label: "المشاريع والمحتوى" },
        { id: "about", label: "نبذة عني" },
        { id: "contact", label: "تواصل" },
      ],
    },
    common: {
      skipToContent: "الانتقال إلى المحتوى",
      open: "فتح",
      view: "عرض",
      explore: "استكشاف",
      contact: "تواصل",
      jump: "انتقال",
      watch: "مشاهدة",
      home: "الرئيسية",
      back: "رجوع",
      next: "التالي",
      inspect: "استعراض",
      opensInNewTab: "يفتح في علامة تبويب جديدة",
      professionalProfiles: "الحسابات المهنية",
    },
    home: {
      hero: {
        coordinate: "من الفكرة إلى النظام",
        role: "مهندس ذكاء اصطناعي ورائد أعمال",
        nameLines: ["عبدالعزيز", "حشادي"],
        proposition:
          "أصمّم وأطوّر منتجات ذكية وأنظمة ذكاء اصطناعي وواجهات غامرة وبرمجيات تحوّل الأفكار الطموحة إلى تجارب عملية.",
        selectedWork: "أعمال مختارة",
        startConversation: "ابدأ محادثة",
        currentFocusLabel: "التركيز الحالي",
        currentFocus: "بناء منتجات ذكية من الدليل إلى الواجهة.",
        rawIdea: "فكرة أولية",
        workingSystem: "نظام يعمل",
        spatialInput: "تفاعل مكاني / 01",
        steerSystem: "حرّك المؤشر لتوجيه النظام",
      },
      work: {
        axis: "01 / أعمال مختارة",
        axisDetail: "الأفكار تصبح أنظمة",
        title: ["ثلاثة منتجات.", "ثلاث مراحل من التشكّل."],
        introduction:
          "تنتقل الأعمال الموثقة من قاعدة مباشرة مدعومة بالذكاء الاصطناعي إلى LiqaaGo، وهو تطبيق خاص موجّه لقطاع الأعمال، ثم Rooms، وهو منتج استهلاكي قيد التطوير.",
        projectIndexLabel: "فهرس المشاريع الرئيسية",
        projectSequenceLabel: "فصول المنتجات الرئيسية",
        viewCaseStudy: "عرض دراسة الحالة",
        flagshipFoundation: "القاعدة الرئيسية",
        flagshipInDevelopment: "منتج رئيسي قيد التطوير",
        challengeLabel: "التحدي",
        contributionLabel: "المساهمة",
        audienceLabel: "الجمهور",
        verifiedEvidence: "أدلة تنفيذ موثقة",
        verifiedEvidenceCaption:
          "علامة مملوكة وسجل تنفيذ موثق. لا تُعرض واجهة منتج مصطنعة على أنها دليل.",
        productLabel: "المنتج",
        categoryLabel: "الفئة",
        statusLabel: "الحالة",
        disclosureLabel: "حدود الإفصاح",
        b2bApplication: "تطبيق موجّه لقطاع الأعمال (B2B)",
        mechanicsWithheld: "آليات المنتج محجوبة عمدًا",
        privateProductCaption:
          "حالة بصرية تجريدية، وليست تصويرًا لآليات المنتج الخاصة.",
        productInDevelopment: "منتج قيد التطوير",
        consumerApplication: "تطبيق استهلاكي",
        publicBoundaryLabel: "النطاق العام",
        noPublicInterfaceClaims:
          "لا ادعاءات عن الواجهة أو الآليات أو الإطلاق",
        consumerCaption:
          "تشير الحالة البصرية الأكثر دفئًا إلى منتج موجّه للأفراد من دون كشف تفاصيل سرية.",
      },
      supporting: {
        axis: "04 / هندسة إبداعية منشورة",
        axisDetail: "دليل مباشر",
        title: "نظام غامر متاح للجميع.",
        summary:
          "تجربة مؤسسية مباشرة بثلاث لغات، بُنيت كنظام سينمائي متجاوب واحد عبر العربية والإنجليزية والفرنسية، مع تكوين ثلاثي الأبعاد مستوحى من مكة وحركة سردية مدروسة أثناء التمرير.",
        imageAlt:
          "الصفحة الرئيسية لمجموعة لقاء القوافل مع رسالة الرحلات الاستثنائية وشعار المجموعة الذهبي",
        roleLabel: "الدور",
        role:
          "توجيه المنتج والهوية البصرية، وبنية الواجهة، وتطوير العناصر ثلاثية الأبعاد والحركة، والتوطين، والنشر",
        spatialLayerLabel: "الطبقة المكانية",
        motionLabel: "الحركة",
        deliveryLabel: "النشر",
      },
      capabilities: {
        axis: "02 / الخبرات",
        axisDetail: "تخصصات مترابطة",
        title: "أنتقل بين النموذج والنظام والواجهة والمنتج.",
        introduction:
          "هذه التخصصات ليست قائمة مهارات منفصلة، بل زوايا مختلفة للنظر إلى المشكلة نفسها.",
        items: [
          {
            id: "applied-ai",
            title: "الذكاء الاصطناعي التطبيقي",
            description:
              "مسارات منتج مدعومة بالذكاء الاصطناعي مع حدود واضحة على الخادم وبدائل صريحة وواجهات تُبقي المستخدم متحكمًا في المخرجات المولّدة.",
          },
          {
            id: "product-engineering",
            title: "هندسة المنتجات",
            description:
              "تطبيقات محمية وبيانات يملكها المستخدم وتكاملات API وأنظمة قابلة للصيانة، من هيكلة المنتج حتى اختبارات الجودة.",
          },
          {
            id: "creative-frontend",
            title: "تطوير واجهات إبداعية",
            description:
              "تجارب ويب تعبّر فيها العناصر ثلاثية الأبعاد والحركة والتخطيطات متعددة اللغات وإتاحة الوصول عن القصة بدل أن تحجبها.",
          },
          {
            id: "product-thinking",
            title: "التفكير في المنتج",
            description:
              "تحويل الأفكار غير الواضحة إلى واجهات محددة النطاق ومراحل إصدار صادقة وأنظمة تصميم وسرد منتج مدعوم بالأدلة.",
          },
        ],
      },
      ventures: {
        axis: "03 / مشاريع ومحتوى",
        axisDetail: "بناء ونشر",
        title: "المنتجات تعلّم بناء الأنظمة، والنشر يعلّم فهم الانتباه.",
        items: [
          {
            id: "fzai",
            name: "FZAI",
            description:
              "منتج لياقة مباشر على الويب ومدعوم بالذكاء الاصطناعي، يربط التغذية والتمارين والتقدّم والإرشاد.",
            status: "live",
            linkLabel: "زيارة FZAI",
            imageAlt: "شعار FZAI",
          },
          {
            id: "liqaa-group",
            name: "مجموعة لقاء القوافل",
            description:
              "تجربة ويب تفاعلية مباشرة بثلاث لغات ومنشورة للعامة.",
            status: "live",
            linkLabel: "زيارة الموقع",
            imageAlt: "شعار مجموعة لقاء القوافل",
          },
        ],
      },
      media: {
        eyebrow: "ثلاث قنوات تحريرية",
        title: "الجانب الإبداعي ليس منفصلًا عن الجانب التقني.",
        channelLinkLabel: "على YouTube",
        items: [
          {
            id: "zizo-health",
            name: "Zizo Health",
            topic: "الصحة",
            description: "محتوى عملي عن اللياقة والتغذية ونمط الحياة.",
            imageAlt: "الصورة التعريفية لقناة Zizo Health",
          },
          {
            id: "zizo-saffah",
            name: "Zizo Saffah",
            topic: "الترفيه",
            description: "تحديات طعام وتجارب وردود فعل حماسية.",
            imageAlt: "الصورة التعريفية لقناة Zizo Saffah",
          },
          {
            id: "zizo-tales",
            name: "Zizo Tales",
            topic: "القصص",
            description: "قصص وأفكار رائجة وشروحات موجزة.",
            imageAlt: "الصورة التعريفية لقناة Zizo Tales",
          },
        ],
      },
      about: {
        locationCaption: "عبدالعزيز حشادي / الجزائر العاصمة",
        axis: "04 / نبذة عني",
        axisDetail: "بناء يجمع تخصصات متعددة",
        title: "أجيد العمل في المساحة الصعبة بين الفكرة والتنفيذ.",
        summary:
          "يجمع عملي علوم الحاسوب والذكاء الاصطناعي والتفكير في المنتج وريادة الأعمال وصناعة المحتوى. أكثر ما يهمني هو المساحة الوسطى الصعبة: صياغة الفكرة، وبناء النظام الذي يدعمها، وجعل التجربة متماسكة.",
        steps: [
          "ابدأ بالأدلة والقيود والمشكلة الحقيقية.",
          "انقل الفكرة عبر البنية والواجهة حتى النشر.",
          "اجعل النتيجة واضحة بما يكفي لشرحها وقوية بما يكفي لاستخدامها.",
        ],
        fullAboutLink: "المزيد عن عبدالعزيز",
      },
      contact: {
        axis: "05 / تواصل",
        axisDetail: "اكتمل المخطط",
        titleLines: ["لنصنع ما", "ينبغي أن يوجد."],
        introduction:
          "للتعاون على منتج أو مشروع برمجي أو لمحادثة مركزة حول نظام طموح، أرسل نبذة قصيرة عن السياق.",
        inquiryLabel: "استفسار عن مشروع",
      },
    },
    aboutPage: {
      eyebrow: "عن عبدالعزيز حشادي",
      title: "بناء منتجات ذكية من الفكرة إلى نظام يعمل.",
      introduction:
        "أعمل بين الذكاء الاصطناعي وهندسة البرمجيات وتطوير المنتجات والتجارب التفاعلية، متتبعًا المشكلة من الدليل إلى التنفيذ.",
      biography: [
        "عبدالعزيز حشادي مهندس ذكاء اصطناعي ورائد أعمال يعمل عند تقاطع الذكاء الاصطناعي وهندسة البرمجيات وتطوير المنتجات والتقنيات الإبداعية. تجمع ممارسته بين البنية التقنية وتصميم الواجهات وThree.js والعمل العملي اللازم لدفع المنتج إلى الأمام.",
        "تشمل أعماله العامة FZAI، وهو منتج لياقة مباشر للمستخدمين المسجّلين، وLiqaaGo وRooms وهما منتجان قيد التطوير، وتجربة تفاعلية بثلاث لغات لمجموعة لقاء القوافل. تُعرض مراحل المنتجات وحدودها من دون ادعاءات غير موثقة عن النتائج أو الأثر التجاري.",
      ],
      practiceLabel: "منهج العمل",
      practiceTitle: "مشكلة واحدة تُرى من خلال عدة تخصصات.",
      principles: [
        "ابدأ بالأدلة والقيد الحقيقي.",
        "اربط بنية النظام بواجهة واضحة للإنسان.",
        "صِف النتيجة بصدق، بما في ذلك ما لم يكتمل بعد.",
      ],
      selectedWorkLabel: "مشاريع مختارة",
      selectedWorkTitle: "منتجات وأنظمة وتجارب تفاعلية.",
      contactLabel: "تواصل",
      contactTitle: "هل لديك منتج أو نظام يستحق البناء؟",
      contactAction: "ابدأ محادثة",
    },
    caseStudy: {
      navigationLabel: "التنقل بين دراسات الحالة",
      backToWork: "العودة إلى الأعمال المختارة",
      caseStudy: "دراسة حالة",
      projectStatusLabel: "حالة المشروع",
      projectLinksLabel: "روابط المشروع",
      buildingInProgress: "العمل جارٍ",
      selectedWork: "أعمال مختارة",
      statusLabel: "الحالة",
      audienceLabel: "الجمهور",
      roleLabel: "الدور",
      visibilityLabel: "نطاق النشر",
      limitedPreview: "معاينة عامة محدودة",
      publicCaseStudy: "دراسة حالة عامة",
      disclosureBoundary: "حدود الإفصاح",
      publicScope: "النطاق العام",
      publicScopeDescription:
        "لا يُعرض هنا إلا النطاق العام المؤكد لهذا المشروع، وتُحذف التفاصيل التي لا تدعمها أدلة عامة.",
      contextLabel: "01 · السياق",
      objectiveTitle: "الهدف",
      centralChallenge: "التحدي الرئيسي",
      contributionLabel: "02 · المساهمة",
      whatIBuilt: "ما الذي بنيته",
      systemLabel: "03 · النظام",
      technicalApproach: "النهج التقني",
      technologiesLabel: "التقنيات",
      visualSystem: "النظام البصري",
      acrossExperience: "عبر التجربة",
      currentState: "الحالة الحالية",
      resultAndBoundaries: "النتيجة والحدود",
      whatIsNotClaimed: "ما لا تدّعيه هذه الدراسة",
      boundariesAndLimitations: "الحدود والقيود",
      nextCaseStudy: "دراسة الحالة التالية",
      fzaiEvidence: {
        label: "عرض موثّق للنظام",
        title: "مساحة واحدة للمستخدمين المسجّلين.",
        introduction:
          "اختر حدًا موثقًا من حدود التنفيذ. لا يقدم المخطط ادعاءات عن حجم الاستخدام أو النتائج التجارية.",
        authenticatedProduct: "منتج ويب للمستخدمين المسجّلين",
        systemBoundariesLabel: "حدود نظام FZAI الموثقة",
        modules: [
          "الهوية والوصول",
          "التغذية والوصفات",
          "التمارين والإرشاد",
          "البيانات والوسائط الخاصة",
        ],
        authBoundary: "مصادقة Supabase · سياسات RLS · تخزين خاص",
        aiBoundary:
          "ذكاء اصطناعي على الخادم مع بدائل تجريبية واضحة",
      },
    },
    contactForm: {
      subject: "استفسار جديد من ملف الأعمال",
      companyWebsite: "موقع الشركة",
      name: "الاسم",
      namePlaceholder: "اسمك",
      email: "البريد الإلكتروني",
      emailPlaceholder: "you@example.com",
      message: "ما الذي تعمل على بنائه؟",
      messageLabel: "ما الذي تعمل على بنائه؟",
      messagePlaceholder:
        "نبذة عن السياق والمشكلة والجانب الذي تحتاج إلى مساعدة فيه.",
      sending: "جارٍ الإرسال",
      sendingMessage: "جارٍ إرسال رسالتك…",
      sent: "تم الإرسال",
      send: "إرسال الرسالة",
      sendMessage: "إرسال الرسالة",
      trapSuccessMessage: "شكرًا — تم استلام رسالتك.",
      spamSuccess: "شكرًا — تم استلام رسالتك.",
      successMessage: "تم إرسال الرسالة. شكرًا، سأرد عليك قريبًا.",
      success: "تم إرسال الرسالة. شكرًا، سأرد عليك قريبًا.",
      errorMessage:
        "تعذّر إرسال الرسالة. يرجى المحاولة مرة أخرى بعد قليل.",
      error: "تعذّر إرسال الرسالة. يرجى المحاولة مرة أخرى بعد قليل.",
    },
    footer: {
      ariaLabel: "بيانات ملف الأعمال",
      eyebrow: "اكتمال / قناة مفتوحة",
      statement: "أفكار أولية تتحول إلى أنظمة تعمل.",
      startConversation: "ابدأ محادثة",
      discipline:
        "الذكاء الاصطناعي · الهندسة · المنتجات · الأنظمة التفاعلية",
      builtWithLabel: "بُني باستخدام",
      builtWith: "Next.js · TypeScript · Three.js · GSAP",
      accessLabel: "إتاحة الوصول",
      access: "لوحة المفاتيح · تقليل الحركة · بديل WebGL",
      navigationLabel: "الحسابات المهنية والتنقل بين الصفحات",
      backToTop: "العودة إلى الأعلى",
      legalLabel: "ملف أعمال شخصي / أعمال مختارة",
      copyrightName: "عبدالعزيز حشادي",
    },
    projects: localizedProjects.ar,
  },
  fr: {
    identity: {
      name: "Abdelaziz Hachadi",
      alternateName: "عبدالعزيز حشادي",
      initials: "AH",
      professionalTitle: "Ingénieur en intelligence artificielle et entrepreneur",
      professionalTitleLong:
        "Ingénieur en intelligence artificielle et entrepreneur",
      disciplineLabel: "IA · produit · ingénierie créative",
      conciseDescription:
        "Abdelaziz Hachadi est ingénieur en intelligence artificielle et entrepreneur. Il conçoit des produits intelligents, des systèmes d’IA, des expériences Three.js immersives et des logiciels à la croisée de l’ingénierie, du produit et de l’entrepreneuriat.",
      biography: [
        "Abdelaziz Hachadi est ingénieur en intelligence artificielle et entrepreneur. Il travaille dans l’IA, l’ingénierie logicielle, le développement produit et les expériences interactives en Three.js, de la définition du problème et de l’architecture jusqu’à l’interface et à la mise en œuvre.",
        "Ses travaux publics comprennent FZAI, un produit fitness en ligne et authentifié ; LiqaaGo et Rooms, deux produits en développement ; ainsi qu’une expérience interactive trilingue pour Liqaa Alqawafil Group. Ce portfolio ne présente que les périmètres et états étayés par des éléments publics.",
      ],
      portraitAlt: "Portrait d’Abdelaziz Hachadi",
      location: "Alger",
    },
    seo: localizedSeo.fr,
    statuses: {
      live: "En ligne",
      completed: "Terminé",
      inDevelopment: "En développement",
      privateBeta: "Bêta privée",
      internal: "Interne",
      prototype: "Prototype",
      concept: "Concept",
      comingSoon: "Bientôt disponible",
      confidential: "Confidentiel",
    },
    languageSwitcher: {
      label: "Choisir la langue",
      currentLanguageLabel: "Langue actuelle",
    },
    navigation: {
      primaryLabel: "Navigation principale",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      menu: "Menu",
      close: "Fermer",
      brandHomeLabel: "Abdelaziz Hachadi, accueil",
      items: [
        { id: "home", label: "Accueil" },
        { id: "work", label: "Projets" },
        { id: "capabilities", label: "Expertise" },
        { id: "ventures", label: "Entreprises et médias" },
        { id: "about", label: "À propos" },
        { id: "contact", label: "Contact" },
      ],
    },
    common: {
      skipToContent: "Aller au contenu",
      open: "Ouvrir",
      view: "Voir",
      explore: "Explorer",
      contact: "Contact",
      jump: "Accéder",
      watch: "Regarder",
      home: "Accueil",
      back: "Retour",
      next: "Suivant",
      inspect: "Explorer",
      opensInNewTab: "s’ouvre dans un nouvel onglet",
      professionalProfiles: "Profils professionnels",
    },
    home: {
      hero: {
        coordinate: "IDÉE → SYSTÈME",
        role: "Ingénieur en intelligence artificielle et entrepreneur",
        nameLines: ["ABDELAZIZ", "HACHADI"],
        proposition:
          "Je conçois et développe des produits intelligents, des systèmes fondés sur l’intelligence artificielle et des expériences numériques immersives qui transforment des idées ambitieuses en solutions concrètes.",
        selectedWork: "Projets sélectionnés",
        startConversation: "Démarrer une conversation",
        currentFocusLabel: "Priorité actuelle",
        currentFocus:
          "Construire des produits intelligents, de la preuve à l’interface.",
        rawIdea: "IDÉE BRUTE",
        workingSystem: "SYSTÈME OPÉRATIONNEL",
        spatialInput: "Interaction spatiale / 01",
        steerSystem: "Déplacez le pointeur pour orienter le système",
      },
      work: {
        axis: "01 / Projets sélectionnés",
        axisDetail: "Les idées deviennent des systèmes",
        title: ["Trois produits.", "Trois états d’évolution."],
        introduction:
          "Les travaux vérifiés vont d’une base en ligne assistée par IA à LiqaaGo, une application B2B privée, puis à Rooms, un produit grand public en développement.",
        projectIndexLabel: "Index des projets principaux",
        projectSequenceLabel: "Chapitres des produits principaux",
        viewCaseStudy: "Découvrir l’étude de cas",
        flagshipFoundation: "Fondation principale",
        flagshipInDevelopment: "Produit principal en développement",
        challengeLabel: "Défi",
        contributionLabel: "Contribution",
        audienceLabel: "Public",
        verifiedEvidence: "Preuves de réalisation vérifiées",
        verifiedEvidenceCaption:
          "Identité détenue et réalisation documentée. Aucune interface produit synthétique n’est présentée comme une preuve.",
        productLabel: "Produit",
        categoryLabel: "Catégorie",
        statusLabel: "État",
        disclosureLabel: "Divulgation",
        b2bApplication: "Application B2B",
        mechanicsWithheld: "Mécanismes volontairement confidentiels",
        privateProductCaption:
          "Un état spatial abstrait, et non une représentation des mécanismes privés du produit.",
        productInDevelopment: "Produit en développement",
        consumerApplication: "Application grand public",
        publicBoundaryLabel: "Périmètre public",
        noPublicInterfaceClaims:
          "Aucune affirmation sur l’interface, les mécanismes ou le lancement",
        consumerCaption:
          "L’état visuel plus chaleureux évoque un produit destiné aux particuliers sans révéler d’informations confidentielles.",
      },
      supporting: {
        axis: "04 / Ingénierie créative publique",
        axisDetail: "Preuve en ligne",
        title: "Un système immersif accessible au public.",
        summary:
          "Une expérience institutionnelle trilingue en ligne, conçue comme un système cinématographique et adaptatif unique en arabe, en anglais et en français, avec une composition 3D inspirée de La Mecque et une narration sobre au défilement.",
        imageAlt:
          "Page d’accueil de Liqaa Alqawafil Group avec son message sur les voyages d’exception et l’emblème doré du groupe",
        roleLabel: "Rôle",
        role:
          "Direction produit et visuelle, architecture front-end, développement 3D et motion, localisation et déploiement",
        spatialLayerLabel: "Couche spatiale",
        motionLabel: "Animation",
        deliveryLabel: "Déploiement",
      },
      capabilities: {
        axis: "02 / Expertise",
        axisDetail: "Une pratique cohérente",
        title: "Je relie le modèle, le système, l’interface et le produit.",
        introduction:
          "Ces disciplines ne forment pas une simple liste de compétences. Elles offrent plusieurs points de vue sur un même problème.",
        items: [
          {
            id: "applied-ai",
            title: "IA appliquée",
            description:
              "Des parcours produit assistés par IA, avec des limites côté serveur, des solutions de repli explicites et des interfaces qui laissent la maîtrise des résultats aux utilisateurs.",
          },
          {
            id: "product-engineering",
            title: "Ingénierie produit",
            description:
              "Des applications authentifiées, des données appartenant aux utilisateurs, des intégrations API et des systèmes maintenables, de la structure produit jusqu’aux contrôles qualité.",
          },
          {
            id: "creative-frontend",
            title: "Front-end créatif",
            description:
              "Des expériences web expressives où la 3D, le mouvement, les mises en page multilingues et l’accessibilité renforcent le récit sans masquer le contenu.",
          },
          {
            id: "product-thinking",
            title: "Réflexion produit",
            description:
              "Transformer des idées encore incertaines en interfaces cadrées, étapes de livraison honnêtes, systèmes de design et récits produit étayés par des preuves.",
          },
        ],
      },
      ventures: {
        axis: "03 / Entreprises + médias",
        axisDetail: "Construire et publier",
        title:
          "Les produits enseignent les systèmes. La publication enseigne l’attention.",
        items: [
          {
            id: "fzai",
            name: "FZAI",
            description:
              "Un produit de fitness en ligne assisté par l’IA qui relie nutrition, entraînements, progression et accompagnement.",
            status: "live",
            linkLabel: "Visiter FZAI",
            imageAlt: "Identité visuelle de FZAI",
          },
          {
            id: "liqaa-group",
            name: "Liqaa Alqawafil Group",
            description:
              "Une expérience web interactive trilingue, en ligne et accessible au public.",
            status: "live",
            linkLabel: "Visiter le site",
            imageAlt: "Emblème de Liqaa Alqawafil Group",
          },
        ],
      },
      media: {
        eyebrow: "Trois chaînes éditoriales",
        title: "La créativité n’est pas séparée de la technique.",
        channelLinkLabel: "sur YouTube",
        items: [
          {
            id: "zizo-health",
            name: "Zizo Health",
            topic: "Santé",
            description:
              "Fitness, nutrition et conseils pratiques sur le mode de vie.",
            imageAlt: "Visuel de la chaîne Zizo Health",
          },
          {
            id: "zizo-saffah",
            name: "Zizo Saffah",
            topic: "Divertissement",
            description:
              "Défis culinaires, expériences et réactions énergiques.",
            imageAlt: "Visuel de la chaîne Zizo Saffah",
          },
          {
            id: "zizo-tales",
            name: "Zizo Tales",
            topic: "Récits",
            description:
              "Histoires, sujets d’actualité et explications concises.",
            imageAlt: "Visuel de la chaîne Zizo Tales",
          },
        ],
      },
      about: {
        locationCaption: "Abdelaziz Hachadi / Alger",
        axis: "04 / À propos",
        axisDetail: "Créateur multidisciplinaire",
        title: "C’est dans l’espace exigeant entre l’idée et la réalisation que je travaille le mieux.",
        summary:
          "Mon travail relie l’informatique, l’intelligence artificielle, la réflexion produit, l’entrepreneuriat et la création de contenu. Je m’intéresse surtout à l’étape intermédiaire : donner forme à une idée, construire le système qui la soutient et rendre l’expérience cohérente.",
        steps: [
          "Commencer par les preuves, les contraintes et le vrai problème.",
          "Faire progresser l’idée de l’architecture à l’interface puis à la livraison.",
          "Rendre le résultat assez clair pour être expliqué et assez solide pour être utilisé.",
        ],
        fullAboutLink: "En savoir plus sur Abdelaziz",
      },
      contact: {
        axis: "05 / Contact",
        axisDetail: "Plan résolu",
        titleLines: ["Construisons ce qui", "devrait exister."],
        introduction:
          "Pour une collaboration produit, un projet logiciel ou une discussion ciblée autour d’un système ambitieux, partagez quelques éléments de contexte.",
        inquiryLabel: "Demande de projet",
      },
    },
    aboutPage: {
      eyebrow: "À propos d’Abdelaziz Hachadi",
      title: "Transformer une idée en produit intelligent et opérationnel.",
      introduction:
        "Je travaille à la croisée de l’IA, de l’ingénierie logicielle, du développement produit et des expériences interactives, en suivant le problème de la preuve à la réalisation.",
      biography: [
        "Abdelaziz Hachadi est ingénieur en intelligence artificielle, développeur produit et entrepreneur. Il travaille à l’intersection de l’IA, de l’ingénierie logicielle, des expériences interactives en Three.js et de la création de produits numériques. Sa pratique relie l’architecture technique, l’interface et la mise en œuvre concrète.",
        "Ses projets publics comprennent FZAI, un produit fitness en ligne et authentifié ; LiqaaGo et Rooms, deux produits en développement ; ainsi qu’une expérience interactive trilingue pour Liqaa Alqawafil Group. Les états et limites des produits sont présentés sans inventer de résultats commerciaux ni d’impact non vérifié.",
      ],
      practiceLabel: "Méthode de travail",
      practiceTitle: "Un même problème, observé depuis plusieurs disciplines.",
      principles: [
        "Commencer par les preuves et la contrainte réelle.",
        "Relier l’architecture du système à une interface humaine claire.",
        "Décrire honnêtement le résultat, y compris ce qui reste à terminer.",
      ],
      selectedWorkLabel: "Projets sélectionnés",
      selectedWorkTitle: "Produits, systèmes et expériences interactives.",
      contactLabel: "Contact",
      contactTitle: "Un produit ou un système mérite d’être construit ?",
      contactAction: "Démarrer une conversation",
    },
    caseStudy: {
      navigationLabel: "Navigation de l’étude de cas",
      backToWork: "Retour aux projets sélectionnés",
      caseStudy: "Étude de cas",
      projectStatusLabel: "État du projet",
      projectLinksLabel: "Liens du projet",
      buildingInProgress: "Réalisation en cours",
      selectedWork: "Projets sélectionnés",
      statusLabel: "État",
      audienceLabel: "Public",
      roleLabel: "Rôle",
      visibilityLabel: "Visibilité",
      limitedPreview: "Aperçu public limité",
      publicCaseStudy: "Étude de cas publique",
      disclosureBoundary: "Limite de divulgation",
      publicScope: "Périmètre public",
      publicScopeDescription:
        "Seul le périmètre public vérifié de ce projet est présenté ici. Les détails qui ne reposent pas sur des éléments publics sont omis.",
      contextLabel: "01 · Contexte",
      objectiveTitle: "L’objectif",
      centralChallenge: "Le défi principal",
      contributionLabel: "02 · Contribution",
      whatIBuilt: "Ce que j’ai réalisé",
      systemLabel: "03 · Système",
      technicalApproach: "Approche technique",
      technologiesLabel: "Technologies",
      visualSystem: "Système visuel",
      acrossExperience: "À travers l’expérience",
      currentState: "État actuel",
      resultAndBoundaries: "Résultat et limites",
      whatIsNotClaimed: "Ce qui n’est pas affirmé",
      boundariesAndLimitations: "Périmètre et limites",
      nextCaseStudy: "Étude de cas suivante",
      fzaiEvidence: {
        label: "Vue vérifiée du système",
        title: "Un espace authentifié unique.",
        introduction:
          "Sélectionnez un périmètre de réalisation vérifié. Le schéma ne formule aucune affirmation sur l’échelle de production ni sur les résultats commerciaux.",
        authenticatedProduct: "Produit web authentifié",
        systemBoundariesLabel: "Périmètres vérifiés du système FZAI",
        modules: [
          "Identité et accès",
          "Nutrition et recettes",
          "Entraînements et accompagnement",
          "Données et médias privés",
        ],
        authBoundary: "Authentification Supabase · RLS · stockage privé",
        aiBoundary:
          "IA côté serveur avec solutions de démonstration explicites",
      },
    },
    contactForm: {
      subject: "Nouvelle demande depuis le portfolio",
      companyWebsite: "Site de l’entreprise",
      name: "Nom",
      namePlaceholder: "Votre nom",
      email: "E-mail",
      emailPlaceholder: "vous@exemple.com",
      message: "Que souhaitez-vous construire ?",
      messageLabel: "Que souhaitez-vous construire ?",
      messagePlaceholder:
        "Quelques éléments sur le contexte, le problème et l’aide recherchée.",
      sending: "Envoi en cours",
      sendingMessage: "Envoi de votre message…",
      sent: "Envoyé",
      send: "Envoyer le message",
      sendMessage: "Envoyer le message",
      trapSuccessMessage: "Merci — votre message a bien été reçu.",
      spamSuccess: "Merci — votre message a bien été reçu.",
      successMessage:
        "Message envoyé. Merci, je vous répondrai prochainement.",
      success: "Message envoyé. Merci, je vous répondrai prochainement.",
      errorMessage:
        "Le message n’a pas pu être envoyé. Veuillez réessayer dans un instant.",
      error:
        "Le message n’a pas pu être envoyé. Veuillez réessayer dans un instant.",
    },
    footer: {
      ariaLabel: "Informations du portfolio",
      eyebrow: "Résolution / canal ouvert",
      statement: "Des idées brutes transformées en systèmes opérationnels.",
      startConversation: "Démarrer une conversation",
      discipline: "IA · ingénierie · produit · systèmes interactifs",
      builtWithLabel: "Conçu avec",
      builtWith: "Next.js · TypeScript · Three.js · GSAP",
      accessLabel: "Accessibilité",
      access:
        "Clavier · réduction des animations · solution de repli WebGL",
      navigationLabel: "Profils professionnels et navigation des pages",
      backToTop: "Retour en haut",
      legalLabel: "Portfolio personnel / pratique sélectionnée",
      copyrightName: "Abdelaziz Hachadi",
    },
    projects: localizedProjects.fr,
  },
} as const satisfies Record<Locale, LocaleContent>;

export function getLocaleContent(locale: Locale): LocaleContent {
  return content[locale];
}
