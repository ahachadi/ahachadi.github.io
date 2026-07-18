import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const siteOrigin = "https://ahachadi.github.io";

const locales = {
  en: {
    dir: "ltr",
    name: "Abdelaziz Hachadi",
    prefix: "",
    professionalTitles: ["AI Engineer & Entrepreneur"],
  },
  ar: {
    dir: "rtl",
    name: "عبدالعزيز حشادي",
    prefix: "/ar",
    professionalTitles: ["مهندس ذكاء اصطناعي ورائد أعمال"],
  },
  fr: {
    dir: "ltr",
    name: "Abdelaziz Hachadi",
    prefix: "/fr",
    professionalTitles: [
      "Ingénieur IA & Entrepreneur",
      "Ingénieur en intelligence artificielle et entrepreneur",
    ],
  },
};

const pages = [
  {
    path: "/",
    titles: {
      en: "Abdelaziz Hachadi — AI Engineer & Entrepreneur",
      ar: "عبدالعزيز حشادي — مهندس ذكاء اصطناعي ورائد أعمال",
      fr: "Abdelaziz Hachadi — Ingénieur IA & Entrepreneur",
    },
  },
  {
    path: "/about/",
    titles: {
      en: "About Abdelaziz Hachadi — AI Engineer & Entrepreneur",
      ar: "عن عبدالعزيز حشادي — مهندس ذكاء اصطناعي ورائد أعمال",
      fr: "À propos d’Abdelaziz Hachadi — Ingénieur IA & Entrepreneur",
    },
  },
  {
    path: "/work/fzai/",
    titles: {
      en: "FZAI — AI Fitness Product Case Study | Abdelaziz Hachadi",
      ar: "FZAI — دراسة حالة لمنتج لياقة مدعوم بالذكاء الاصطناعي | عبدالعزيز حشادي",
      fr: "FZAI — Étude de cas d’un produit de fitness assisté par l’IA | Abdelaziz Hachadi",
    },
  },
  {
    path: "/work/liqaoo/",
    titles: {
      en: "LiqaaGo — B2B Application Case Study | Abdelaziz Hachadi",
      ar: "LiqaaGo — دراسة حالة لتطبيق أعمال B2B | عبدالعزيز حشادي",
      fr: "LiqaaGo — Étude de cas d’une application B2B | Abdelaziz Hachadi",
    },
  },
  {
    path: "/work/consumer-product/",
    titles: {
      en: "Rooms — Consumer Product in Development | Abdelaziz Hachadi",
      ar: "Rooms — منتج استهلاكي قيد التطوير | عبدالعزيز حشادي",
      fr: "Rooms — Produit grand public en développement | Abdelaziz Hachadi",
    },
  },
];

const errors = [];

function localizedPath(locale, pagePath) {
  const { prefix } = locales[locale];
  if (pagePath === "/") return prefix ? `${prefix}/` : "/";
  return `${prefix}${pagePath}`;
}

function routeFile(route) {
  return route === "/"
    ? path.join(outDir, "index.html")
    : path.join(outDir, route.slice(1), "index.html");
}

function decodeHtml(value) {
  return value
    .replace(/&amp;/gi, "&")
    .replace(/&apos;|&#39;|&#x27;/gi, "'")
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&nbsp;/gi, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    );
}

function parseAttributes(tag) {
  const attributes = {};
  const pattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

  for (const match of tag.matchAll(pattern)) {
    const [, rawName, doubleQuoted, singleQuoted, unquoted] = match;
    const name = rawName.toLowerCase();
    if (name.startsWith("<")) continue;
    attributes[name] = decodeHtml(
      doubleQuoted ?? singleQuoted ?? unquoted ?? "",
    );
  }

  return attributes;
}

function tags(html, tagName) {
  return [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, "gi"))].map(
    ([tag]) => ({ attributes: parseAttributes(tag), tag }),
  );
}

function visibleText(html) {
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? html;
  return decodeHtml(
    body
      .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

function findLink(html, predicate) {
  return tags(html, "link").find(({ attributes }) => predicate(attributes));
}

function normalizedInternalPath(href) {
  if (
    !href
    || href.startsWith("#")
    || /^(?:mailto|tel|data|blob|javascript):/i.test(href)
  ) {
    return null;
  }

  let url;
  try {
    url = new URL(href, `${siteOrigin}/`);
  } catch {
    return null;
  }

  if (url.origin !== siteOrigin) return null;
  return url.pathname;
}

function structuredData(html, route) {
  const values = [];
  const pattern =
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;

  for (const [, rawAttributes, content] of html.matchAll(pattern)) {
    const attributes = parseAttributes(`<script ${rawAttributes}>`);
    if (attributes.type?.toLowerCase() !== "application/ld+json") continue;

    try {
      values.push(JSON.parse(content));
    } catch (error) {
      errors.push(`${route} has invalid JSON-LD: ${error.message}`);
    }
  }

  return values;
}

function validateLocalAnchors(html, file, route, equivalents) {
  const anchors = tags(html, "a");
  const internalPaths = anchors
    .map(({ attributes }) => normalizedInternalPath(attributes.href))
    .filter(Boolean);

  if (internalPaths.length === 0) {
    errors.push(`${route} has no internal links`);
  }

  for (const equivalent of equivalents) {
    if (!internalPaths.includes(equivalent)) {
      errors.push(
        `${route} has no language-switch link to equivalent page ${equivalent}`,
      );
    }
  }

  for (const internalPath of new Set(internalPaths)) {
    if (path.extname(internalPath)) continue;

    const target = routeFile(
      internalPath.endsWith("/") ? internalPath : `${internalPath}/`,
    );
    if (!fs.existsSync(target)) {
      errors.push(
        `${path.relative(outDir, file)} links to missing internal route ${internalPath}`,
      );
    }
  }
}

if (!fs.existsSync(outDir)) {
  console.error("Static export not found. Run `npm run build` first.");
  process.exit(1);
}

for (const page of pages) {
  const equivalents = Object.keys(locales).map((locale) =>
    localizedPath(locale, page.path),
  );

  for (const [locale, localeConfig] of Object.entries(locales)) {
    const route = localizedPath(locale, page.path);
    const file = routeFile(route);

    if (!fs.existsSync(file)) {
      errors.push(`Missing localized static route: ${route}`);
      continue;
    }

    const html = fs.readFileSync(file, "utf8");
    const htmlTag = tags(html, "html")[0]?.attributes ?? {};
    const title = decodeHtml(
      html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "",
    ).trim();
    const canonical = findLink(
      html,
      (attributes) =>
        attributes.rel?.toLowerCase().split(/\s+/).includes("canonical"),
    )?.attributes.href;
    const expectedCanonical = `${siteOrigin}${route}`;

    if (htmlTag.lang !== locale) {
      errors.push(
        `${route} html lang is ${htmlTag.lang || "missing"}; expected ${locale}`,
      );
    }
    if (htmlTag.dir !== localeConfig.dir) {
      errors.push(
        `${route} html dir is ${htmlTag.dir || "missing"}; expected ${localeConfig.dir}`,
      );
    }
    const pageText = visibleText(html);
    if (!pageText.includes(localeConfig.name)) {
      errors.push(`${route} does not render the localized public name`);
    }
    if (
      !localeConfig.professionalTitles.some((professionalTitle) =>
        pageText.includes(professionalTitle),
      )
    ) {
      errors.push(`${route} does not render the localized professional title`);
    }
    if (title !== page.titles[locale]) {
      errors.push(
        `${route} title is ${JSON.stringify(title)}; expected ${JSON.stringify(page.titles[locale])}`,
      );
    }
    if (canonical !== expectedCanonical) {
      errors.push(
        `${route} canonical is ${canonical || "missing"}; expected ${expectedCanonical}`,
      );
    }

    for (const alternateLocale of [...Object.keys(locales), "x-default"]) {
      const expectedPath =
        alternateLocale === "x-default"
          ? localizedPath("en", page.path)
          : localizedPath(alternateLocale, page.path);
      const expectedHref = `${siteOrigin}${expectedPath}`;
      const alternate = findLink(
        html,
        (attributes) =>
          attributes.rel?.toLowerCase().split(/\s+/).includes("alternate")
          && attributes.hreflang?.toLowerCase() === alternateLocale,
      )?.attributes.href;

      if (alternate !== expectedHref) {
        errors.push(
          `${route} hreflang ${alternateLocale} is ${alternate || "missing"}; expected ${expectedHref}`,
        );
      }
    }

    const jsonLd = structuredData(html, route);
    const serializedJsonLd = JSON.stringify(jsonLd);
    if (jsonLd.length === 0) {
      errors.push(`${route} has no server-rendered JSON-LD`);
    } else {
      if (!serializedJsonLd.includes("https://schema.org")) {
        errors.push(`${route} JSON-LD has no schema.org context`);
      }
      if (!serializedJsonLd.includes(expectedCanonical)) {
        errors.push(`${route} JSON-LD does not reference its canonical URL`);
      }
      if (!serializedJsonLd.includes("Abdelaziz Hachadi")) {
        errors.push(`${route} JSON-LD does not identify Abdelaziz Hachadi`);
      }
    }

    const forbiddenSource = [
      /\blocalhost(?::\d+)?\b/i,
      /\b127\.0\.0\.1(?::\d+)?\b/,
      /\b0\.0\.0\.0(?::\d+)?\b/,
      /\bfile:\/\//i,
      /(?:^|["'\s(])\/Users\//,
      /(?:^|["'\s(])\/home\/[^/]+\//,
      /[A-Z]:\\Users\\/i,
    ].find((pattern) => pattern.test(html));
    if (forbiddenSource) {
      errors.push(
        `${route} contains a localhost or local filesystem reference (${forbiddenSource})`,
      );
    }

    validateLocalAnchors(html, file, route, equivalents);
  }
}

if (errors.length > 0) {
  console.error(`Localized export validation failed (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Localized export validation passed for ${pages.length * Object.keys(locales).length} routes.`,
);
