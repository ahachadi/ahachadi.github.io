/**
 * The portfolio's public content contract.
 *
 * Product maturity and disclosure are deliberately separate: a project can be
 * in development and still have a small public preview, or be switched to
 * `hidden` here without changing any page component.
 */

export type ProjectStatus =
  | "Live"
  | "In development"
  | "Classroom UI practice";

export type ProjectVisibility = "public" | "preview" | "hidden";

export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectVisual = PortfolioImage & {
  kind: "brand" | "hero" | "detail" | "mobile";
  caption?: string;
};

export type PortfolioLink = {
  label: string;
  href: string;
  kind: "live" | "repository" | "profile" | "channel";
};

export type PortfolioProject = {
  id: string;
  name: string;
  /** A safe label that can later be replaced by the approved public name. */
  temporaryPublicName?: string;
  shortName: string;
  category: string;
  audience: string;
  status: ProjectStatus;
  visibility: ProjectVisibility;
  featured: boolean;
  summary: string;
  seoDescription: string;
  problem: string;
  role: string;
  contributions: readonly string[];
  technologies: readonly string[];
  technicalApproach?: string;
  challenge?: string;
  result?: string;
  limitations: readonly string[];
  visuals: readonly ProjectVisual[];
  links: readonly PortfolioLink[];
  caseStudySlug: string;
  confidential: boolean;
  comingSoon: boolean;
  disclaimer?: string;
};

export type Capability = {
  id: string;
  title: string;
  description: string;
  tools: readonly string[];
};

export type Venture = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  image: PortfolioImage;
  links: readonly PortfolioLink[];
};

export type MediaChannel = {
  id: string;
  name: string;
  topic: string;
  description: string;
  href: string;
  image: PortfolioImage;
};

export const site = {
  url: "https://ahachadi.github.io",
  title: "Abdelaziz Hachadi — AI, Product & Software",
  description:
    "Abdelaziz Hachadi builds evidence-led AI products, full-stack software, and interactive digital systems.",
  contactFormEndpoint: "https://formspree.io/f/xnjgpavz",
} as const;

export const publicCreativeEngineeringVisual = {
  src: "/images/liqaa/liqaq-site.jpg",
  alt: "Liqaa Alqawafil Group homepage with its exceptional journeys message and gold group emblem",
  width: 2200,
  height: 1263,
} satisfies PortfolioImage;

export const profile = {
  name: "Abdelaziz Hachadi",
  initials: "AH",
  eyebrow: "Independent product and software practice",
  headline: "I turn complex ideas into products that feel inevitable.",
  introduction:
    "My work moves between AI, full-stack engineering, product design, and creative technology—following the problem until the system and the experience agree.",
  about:
    "My work connects computer science, artificial intelligence, product thinking, entrepreneurship, and content. I am most interested in the difficult middle: shaping an idea, building the system behind it, and making the experience feel coherent.",
  portrait: {
    src: "/images/portfolio/abdelaziz.jpg",
    alt: "Portrait of Abdelaziz Hachadi",
    width: 1200,
    height: 1200,
  },
  headerPortrait: {
    src: "/images/portfolio/abdelaziz-header.jpg",
    alt: "Portrait of Abdelaziz Hachadi",
    width: 192,
    height: 192,
  },
  links: [
    {
      label: "GitHub",
      href: "https://github.com/ahachadi",
      kind: "profile",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ahachadi",
      kind: "profile",
    },
  ] satisfies readonly PortfolioLink[],
} as const;

export const projects: readonly PortfolioProject[] = [
  {
    id: "fzai",
    name: "FZAI",
    shortName: "FZAI",
    category: "AI-assisted fitness product",
    audience: "People managing nutrition, training, and fitness progress",
    status: "Live",
    visibility: "public",
    featured: true,
    summary:
      "A live authenticated fitness workspace connecting nutrition, workouts, progress, wellness tracking, and AI-assisted guidance, with documented service and feature boundaries.",
    seoDescription:
      "FZAI is a live authenticated fitness web product connecting nutrition, workouts, progress, wellness tracking, and AI-assisted guidance.",
    problem:
      "Build one coherent web foundation for food tracking, training, coaching, and body-progress workflows while keeping each person's application data and photos private.",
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
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "OpenAI API",
      "Stripe foundation",
      "Tailwind CSS 4",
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
    visuals: [
      {
        src: "/images/portfolio/fzai.svg",
        alt: "FZAI brand mark",
        width: 805,
        height: 639,
        kind: "brand",
        caption: "FZAI product identity",
      },
    ],
    links: [
      {
        label: "Visit FZAI",
        href: "https://www.fzai.app",
        kind: "live",
      },
    ],
    caseStudySlug: "fzai",
    confidential: false,
    comingSoon: false,
  },
  {
    id: "liqaoo",
    name: "LiqaaGo",
    shortName: "LiqaaGo",
    category: "B2B product",
    audience: "Business users",
    status: "In development",
    visibility: "preview",
    featured: true,
    summary:
      "A new B2B application in active development. This public preview confirms the product category and stage while intentionally withholding its mechanics and operating context.",
    seoDescription:
      "LiqaaGo is a B2B application in development; no workflow, implementation, or release details are claimed in this public preview.",
    problem:
      "The available public evidence does not establish the specific product problem or workflow.",
    role: "In-development product work",
    contributions: [],
    technologies: [],
    challenge:
      "Share an honest signal of ongoing product work without turning private screens, workflows, or plans into marketing claims.",
    limitations: [
      "This preview makes no claims about product mechanics, user roles, screens, architecture, technology stack, integrations, or release plans.",
    ],
    visuals: [],
    links: [],
    caseStudySlug: "liqaoo",
    confidential: true,
    comingSoon: true,
  },
  {
    id: "consumer-product",
    name: "Rooms",
    shortName: "Rooms",
    category: "Consumer product",
    audience: "Consumer audience",
    status: "In development",
    visibility: "preview",
    featured: true,
    summary:
      "Rooms is a consumer application currently in development. No additional product details are claimed in this public preview.",
    seoDescription:
      "Rooms is a consumer application in development, presented with its verified status while further product details remain undisclosed.",
    problem:
      "The available public evidence does not establish the consumer problem space or product strategy.",
    role: "In-development product work",
    contributions: [],
    technologies: [],
    challenge:
      "Maintain a clear boundary between the verified development status and details not available for a public case study.",
    limitations: [
      "No claims are made here about product mechanics, market research, screens, technology, launch plans, pricing, or commercial strategy.",
    ],
    visuals: [],
    links: [],
    caseStudySlug: "consumer-product",
    confidential: true,
    comingSoon: true,
  },
  {
    id: "liqaa",
    name: "Liqaa Alqawafil Group",
    shortName: "Liqaa",
    category: "Trilingual interactive web experience",
    audience: "Arabic-, English-, and French-speaking visitors",
    status: "Live",
    visibility: "public",
    featured: false,
    summary:
      "A public trilingual corporate experience built as one cinematic, responsive system across Arabic, English, and French, with a Makkah-inspired 3D composition and restrained scroll storytelling.",
    seoDescription:
      "A live trilingual Next.js experience for Liqaa Alqawafil Group with RTL localization, Three.js, and GSAP-driven visual storytelling.",
    problem:
      "Translate a group identity into a coherent digital experience that could move between three languages, right-to-left and left-to-right layouts, 3D storytelling, and conventional content without fragmenting into separate sites.",
    role:
      "Product and visual direction, frontend architecture, 3D and motion development, localization, and deployment",
    contributions: [
      "Built Arabic, English, and French route experiences with right-to-left behavior for Arabic.",
      "Developed the interactive scene with Three.js and React Three Fiber, including the Makkah and Clock Tower visual composition.",
      "Composed the motion narrative with GSAP and ScrollTrigger while keeping the underlying content navigable without the effects.",
      "Created responsive desktop and mobile presentations from one content and design system.",
      "Prepared public metadata and deployment for Cloudflare Workers.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "GSAP",
      "ScrollTrigger",
      "Cloudflare Workers",
    ],
    technicalApproach:
      "Localized routes share a typed content and component structure while the presentation switches direction for Arabic. The WebGL layer remains a progressive visual enhancement around semantic content, with responsive compositions for smaller screens.",
    challenge:
      "The main engineering tension was keeping a cinematic 3D and motion language consistent across writing directions, language lengths, screen sizes, and a static content hierarchy.",
    result:
      "The trilingual experience is publicly accessible. No traffic, conversion, or business-impact claims are attached to the work.",
    limitations: [
      "The case study describes the design and implementation only; it does not make claims about the group's commercial performance.",
    ],
    visuals: [
      {
        src: "/images/liqaa/liqaq-site.jpg",
        alt: "Live Liqaa Alqawafil Group website composition",
        width: 2200,
        height: 1263,
        kind: "hero",
        caption: "Live website composition",
      },
    ],
    links: [
      {
        label: "View live experience",
        href: "https://liqaq.hashadixto.workers.dev",
        kind: "live",
      },
    ],
    caseStudySlug: "liqaa",
    confidential: false,
    comingSoon: false,
  },
  {
    id: "boat-rockerz",
    name: "boAt Rockerz UI concept",
    shortName: "boAt UI concept",
    category: "Classroom frontend exercise",
    audience: "Classroom practice brief",
    status: "Classroom UI practice",
    visibility: "public",
    featured: false,
    summary:
      "A classroom interface exercise exploring product hierarchy, focused calls to action, and responsive CSS around a headphone landing page.",
    seoDescription:
      "A classroom frontend exercise exploring responsive product hierarchy and focused calls to action for a headphone landing-page concept.",
    problem:
      "Practice translating a consumer-product brief into a direct, responsive landing-page interface.",
    role: "Student frontend implementation",
    contributions: [
      "Structured a product-focused landing page with clear content hierarchy and purchase actions.",
      "Adapted the presentation for smaller screens with responsive HTML and CSS.",
    ],
    technologies: ["HTML", "CSS", "Responsive design"],
    result:
      "Published as a learning artifact with both a live page and source repository.",
    limitations: [
      "This is a classroom UI practice concept, not a commissioned product, commercial storefront, or production case study.",
    ],
    visuals: [],
    links: [
      {
        label: "View live concept",
        href: "https://ahachadi.github.io/boat-rockerz-2/",
        kind: "live",
      },
      {
        label: "View repository",
        href: "https://github.com/ahachadi/boat-rockerz-2",
        kind: "repository",
      },
    ],
    caseStudySlug: "boat-rockerz",
    confidential: false,
    comingSoon: false,
    disclaimer:
      "Independent classroom work. Not affiliated with, endorsed by, or commissioned by boAt.",
  },
];

export const visibleProjects: readonly PortfolioProject[] = projects.filter(
  (project) => project.visibility !== "hidden",
);

export const featuredProjects: readonly PortfolioProject[] = visibleProjects.filter(
  (project) => project.featured,
);

export const caseStudyProjects: readonly PortfolioProject[] = visibleProjects.filter(
  (project) => project.caseStudySlug.length > 0,
);

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return caseStudyProjects.find((project) => project.caseStudySlug === slug);
}

export function getNextProject(project: PortfolioProject): PortfolioProject {
  const index = caseStudyProjects.findIndex(
    (candidate) => candidate.id === project.id,
  );

  return caseStudyProjects[(index + 1) % caseStudyProjects.length] ?? project;
}

export const capabilities: readonly Capability[] = [
  {
    id: "applied-ai",
    title: "Applied AI",
    description:
      "AI-assisted product flows with server-side boundaries, explicit fallbacks, and interfaces that keep people in control of generated output.",
    tools: [
      "OpenAI API",
      "Machine learning",
      "Server-side AI integration",
      "Fallback design",
    ],
  },
  {
    id: "product-engineering",
    title: "Product engineering",
    description:
      "Authenticated applications, user-owned data, API integrations, and maintainable systems carried from product structure through QA.",
    tools: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    id: "creative-frontend",
    title: "Creative frontend",
    description:
      "Expressive web experiences where 3D, motion, multilingual layouts, and accessibility reinforce the story instead of obscuring it.",
    tools: ["Three.js", "React Three Fiber", "GSAP", "RTL", "Responsive UI"],
  },
  {
    id: "product-thinking",
    title: "Product thinking",
    description:
      "Turning uncertain ideas into scoped interfaces, honest release stages, design systems, and evidence-backed product narratives.",
    tools: ["Product strategy", "Prototyping", "Content systems", "QA"],
  },
];

export const ventures: readonly Venture[] = [
  {
    id: "fzai",
    name: "FZAI",
    description:
      "A live AI-assisted fitness web product connecting nutrition, workouts, progress, and guided coaching.",
    status: "Live",
    image: {
      src: "/images/portfolio/fzai.svg",
      alt: "FZAI brand mark",
      width: 805,
      height: 639,
    },
    links: [
      {
        label: "Visit FZAI",
        href: "https://www.fzai.app",
        kind: "live",
      },
    ],
  },
  {
    id: "liqaa-group",
    name: "Liqaa Alqawafil Group",
    description:
      "A trilingual interactive web experience with a public deployment.",
    status: "Live",
    image: {
      src: "/images/portfolio/liqaa-group-mark.svg",
      alt: "Liqaa Alqawafil Group emblem",
      width: 891,
      height: 698,
    },
    links: [
      {
        label: "Visit website",
        href: "https://liqaq.hashadixto.workers.dev",
        kind: "live",
      },
    ],
  },
];

export const channels: readonly MediaChannel[] = [
  {
    id: "zizo-health",
    name: "Zizo Health",
    topic: "Health",
    description: "Fitness, nutrition, and practical lifestyle content.",
    href: "https://www.youtube.com/@ZizoHealth",
    image: {
      src: "/images/channels/zizo-health.webp",
      alt: "Zizo Health channel artwork",
      width: 720,
      height: 720,
    },
  },
  {
    id: "zizo-saffah",
    name: "Zizo Saffah",
    topic: "Entertainment",
    description: "Food challenges, experiments, and energetic reactions.",
    href: "https://www.youtube.com/@ZizoSaffah",
    image: {
      src: "/images/channels/zizo-saffah.webp",
      alt: "Zizo Saffah channel artwork",
      width: 720,
      height: 720,
    },
  },
  {
    id: "zizo-tales",
    name: "Zizo Tales",
    topic: "Stories",
    description: "Narratives, trending ideas, and concise explainers.",
    href: "https://www.youtube.com/@ZizoTales",
    image: {
      src: "/images/channels/zizo-tales.webp",
      alt: "Zizo Tales channel artwork",
      width: 720,
      height: 720,
    },
  },
];
