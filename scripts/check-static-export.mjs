import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const root = process.cwd();
const outDir = path.join(root, "out");
const siteUrl = "https://ahachadi.github.io";
const kibibyte = 1024;
const mebibyte = kibibyte * 1024;

const expectedRoutes = [
  "/",
  "/about/",
  "/ar/",
  "/ar/about/",
  "/fr/",
  "/fr/about/",
  "/work/fzai/",
  "/work/liqaoo/",
  "/work/consumer-product/",
  "/ar/work/fzai/",
  "/ar/work/liqaoo/",
  "/ar/work/consumer-product/",
  "/fr/work/fzai/",
  "/fr/work/liqaoo/",
  "/fr/work/consumer-product/",
  "/work/liqaa/",
  "/work/boat-rockerz/",
];

const expectedAssets = [
  "/404.html",
  "/manifest.webmanifest",
  "/robots.txt",
  "/sitemap.xml",
  "/og.png",
  "/og/en.png",
  "/og/ar.png",
  "/og/fr.png",
  "/icons/Ah.svg",
  "/icons/favicon-32.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/apple-touch-icon.png",
  "/images/portfolio/blueprint-fallback.jpg",
];

const budgets = {
  cssRaw: 180 * kibibyte,
  fallbackRaw: 150 * kibibyte,
  initialGzip: 500 * kibibyte,
  initialRaw: 1.3 * mebibyte,
  // Total export size scales with 17 pre-rendered route documents. Initial
  // payload and WebGL chunk budgets remain the visitor-facing constraints.
  outRaw: 8 * mebibyte,
  rasterRaw: 250 * kibibyte,
  webglGzip: 350 * kibibyte,
  webglRaw: 1.2 * mebibyte,
};

const errors = [];

function formatBytes(bytes) {
  if (bytes >= mebibyte) return `${(bytes / mebibyte).toFixed(2)} MiB`;
  return `${(bytes / kibibyte).toFixed(1)} KiB`;
}

function walk(directory) {
  const entries = [];

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolutePath = path.join(directory, entry.name);
    entries.push(absolutePath);
    if (entry.isDirectory()) entries.push(...walk(absolutePath));
  }

  return entries;
}

function routeFile(route) {
  if (route === "/") return path.join(outDir, "index.html");
  return path.join(outDir, route.slice(1), "index.html");
}

function parseAttributes(html) {
  return [...html.matchAll(/\b(href|src)=["']([^"'<>]+)["']/g)].map(
    ([, attribute, value]) => ({ attribute, value }),
  );
}

function stripReference(reference) {
  const hashIndex = reference.indexOf("#");
  const queryIndex = reference.indexOf("?");
  const end = Math.min(
    hashIndex === -1 ? reference.length : hashIndex,
    queryIndex === -1 ? reference.length : queryIndex,
  );
  return reference.slice(0, end);
}

function isExternalReference(reference) {
  return /^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(reference)
    || /^[a-z][a-z\d+.-]*:/i.test(reference);
}

function resolveLocalTarget(fromHtml, reference) {
  const pathname = stripReference(reference);
  if (!pathname) return fromHtml;

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    errors.push(
      `${path.relative(outDir, fromHtml)} contains an invalid URL encoding: ${reference}`,
    );
    return null;
  }

  const candidate = decodedPath.startsWith("/")
    ? path.resolve(outDir, `.${decodedPath}`)
    : path.resolve(path.dirname(fromHtml), decodedPath);

  if (candidate !== outDir && !candidate.startsWith(`${outDir}${path.sep}`)) {
    errors.push(
      `${path.relative(outDir, fromHtml)} references a path outside out/: ${reference}`,
    );
    return null;
  }

  if (decodedPath.endsWith("/")) return path.join(candidate, "index.html");
  if (!path.extname(decodedPath)) return path.join(candidate, "index.html");
  return candidate;
}

function referenceHash(reference) {
  const index = reference.indexOf("#");
  if (index === -1) return "";

  try {
    return decodeURIComponent(reference.slice(index + 1));
  } catch {
    return reference.slice(index + 1);
  }
}

function failBudget(label, actual, limit) {
  if (actual > limit) {
    errors.push(
      `${label} is ${formatBytes(actual)}; budget is ${formatBytes(limit)}`,
    );
  }
}

if (!fs.existsSync(outDir)) {
  console.error("Static export not found. Run `npm run build` first.");
  process.exit(1);
}

const entries = walk(outDir);
const files = entries.filter((entry) => fs.statSync(entry).isFile());
const htmlFiles = files.filter((file) => file.endsWith(".html"));
const idSets = new Map();

for (const route of expectedRoutes) {
  const file = routeFile(route);
  if (!fs.existsSync(file)) {
    errors.push(`Missing statically exported route: ${route}`);
    continue;
  }

  const html = fs.readFileSync(file, "utf8");
  const canonical = html.match(
    /<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["']([^"']+)["'][^>]*>/i,
  )?.[1];
  const expectedCanonical = `${siteUrl}${route}`;

  if (canonical !== expectedCanonical) {
    errors.push(
      `${route} canonical is ${canonical ?? "missing"}; expected ${expectedCanonical}`,
    );
  }
}

for (const asset of expectedAssets) {
  const file = path.resolve(outDir, `.${asset}`);
  if (!fs.existsSync(file)) errors.push(`Missing required export asset: ${asset}`);
}

for (const htmlFile of htmlFiles) {
  const html = fs.readFileSync(htmlFile, "utf8");
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(
    ([, id]) => id,
  );
  const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  idSets.set(htmlFile, new Set(ids));

  if (duplicateIds.length > 0) {
    errors.push(
      `${path.relative(outDir, htmlFile)} contains duplicate IDs: ${duplicateIds.join(", ")}`,
    );
  }

  for (const { attribute, value } of parseAttributes(html)) {
    if (
      !value
      || value.startsWith("data:")
      || value.startsWith("blob:")
      || isExternalReference(value)
    ) {
      continue;
    }

    const pathname = stripReference(value);
    if (
      attribute === "href"
      && pathname
      && pathname !== "/"
      && !path.extname(pathname)
      && !pathname.endsWith("/")
    ) {
      errors.push(
        `${path.relative(outDir, htmlFile)} has a non-trailing-slash route href: ${value}`,
      );
    }

    const target = resolveLocalTarget(htmlFile, value);
    if (!target) continue;
    if (!fs.existsSync(target)) {
      errors.push(
        `${path.relative(outDir, htmlFile)} has a missing ${attribute} target: ${value}`,
      );
      continue;
    }

    const hash = referenceHash(value);
    if (attribute === "href" && hash && target.endsWith(".html")) {
      let targetIds = idSets.get(target);
      if (!targetIds) {
        const targetHtml = fs.readFileSync(target, "utf8");
        targetIds = new Set(
          [...targetHtml.matchAll(/\bid=["']([^"']+)["']/g)].map(
            ([, id]) => id,
          ),
        );
        idSets.set(target, targetIds);
      }
      if (!targetIds.has(hash)) {
        errors.push(
          `${path.relative(outDir, htmlFile)} links to missing fragment ${value}`,
        );
      }
    }
  }
}

const dotEntries = entries
  .map((entry) => path.relative(outDir, entry))
  .filter((relativePath) =>
    relativePath.split(path.sep).some((segment) => segment.startsWith(".")),
  );
if (dotEntries.length > 0) {
  errors.push(`Dotfiles must not ship in out/: ${dotEntries.join(", ")}`);
}

const outSize = files.reduce((total, file) => total + fs.statSync(file).size, 0);
failBudget("Static export", outSize, budgets.outRaw);

const rasterExtensions = new Set([".avif", ".jpeg", ".jpg", ".png", ".webp"]);
for (const file of files.filter((candidate) =>
  rasterExtensions.has(path.extname(candidate).toLowerCase()),
)) {
  failBudget(
    `Raster ${path.relative(outDir, file)}`,
    fs.statSync(file).size,
    budgets.rasterRaw,
  );
}

const fallbackFile = path.join(
  outDir,
  "images",
  "portfolio",
  "blueprint-fallback.jpg",
);
if (fs.existsSync(fallbackFile)) {
  failBudget(
    "Blueprint fallback poster",
    fs.statSync(fallbackFile).size,
    budgets.fallbackRaw,
  );
}

const cssFiles = files.filter((file) => file.endsWith(".css"));
const cssSize = cssFiles.reduce(
  (total, file) => total + fs.statSync(file).size,
  0,
);
failBudget("Exported CSS", cssSize, budgets.cssRaw);

const homepage = routeFile("/");
const homepageHtml = fs.readFileSync(homepage, "utf8");
const head = homepageHtml.match(/<head>([\s\S]*?)<\/head>/i)?.[1] ?? "";
const initialFiles = new Set();
for (const { value } of parseAttributes(head)) {
  if (!value || isExternalReference(value)) continue;
  const target = resolveLocalTarget(homepage, value);
  if (target && fs.existsSync(target) && fs.statSync(target).isFile()) {
    initialFiles.add(target);
  }
}

const initialRaw = [...initialFiles].reduce(
  (total, file) => total + fs.statSync(file).size,
  0,
);
const initialGzip = [...initialFiles].reduce(
  (total, file) => total + gzipSync(fs.readFileSync(file)).length,
  0,
);
failBudget("Initial referenced assets (raw)", initialRaw, budgets.initialRaw);
failBudget("Initial referenced assets (gzip)", initialGzip, budgets.initialGzip);

const javascriptFiles = files.filter((file) => file.endsWith(".js"));
const webglChunks = javascriptFiles.filter((file) => {
  const source = fs.readFileSync(file, "utf8");
  return source.includes("WebGLRenderer");
});
if (webglChunks.length === 0) {
  errors.push("Could not identify the lazy WebGLRenderer chunk.");
} else {
  for (const chunk of webglChunks) {
    const raw = fs.statSync(chunk).size;
    const gzip = gzipSync(fs.readFileSync(chunk)).length;
    const relativeChunk = `/${path.relative(outDir, chunk).split(path.sep).join("/")}`;

    failBudget(`WebGL chunk ${relativeChunk} (raw)`, raw, budgets.webglRaw);
    failBudget(`WebGL chunk ${relativeChunk} (gzip)`, gzip, budgets.webglGzip);
    if (head.includes(relativeChunk)) {
      errors.push(`WebGL chunk must stay lazy but is referenced in <head>: ${relativeChunk}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Static export validation failed with ${errors.length} issue(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log("Static export validation passed.");
console.log(`- Routes: ${expectedRoutes.length}`);
console.log(`- HTML files crawled: ${htmlFiles.length}`);
console.log(`- Export size: ${formatBytes(outSize)}`);
console.log(
  `- Initial assets: ${formatBytes(initialRaw)} raw / ${formatBytes(initialGzip)} gzip`,
);
console.log(`- CSS: ${formatBytes(cssSize)}`);
console.log(`- WebGL chunks: ${webglChunks.length}`);
