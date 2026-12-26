import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { inflateSync } from "node:zlib";
import { createServer } from "vite";

const assertExists = async (path) => {
  await access(path);
};

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
const { projects, siteUrl } = await server.ssrLoadModule("/src/data.js");
const { prerenderPaths } = await server.ssrLoadModule("/src/lib/meta.js");
const { buildAtsResumePdf, buildResumeViewModel, ROLE_PROJECT_IDS } = await server.ssrLoadModule(
  "/src/lib/atsResume.js"
);
await server.close();

// 1. Verify all project images, videos, and gallery files exist in public/
let assetChecks = 0;
for (const p of projects) {
  if (p.image) {
    await assertExists(join("public", p.image));
    assetChecks++;
  }
  if (p.localVideo) {
    await assertExists(join("public", p.localVideo));
    assetChecks++;
  }
  for (const g of p.gallery || []) {
    await assertExists(join("public", g.src));
    assetChecks++;
  }
}

// 2. Verify dist/ contains all prerendered routes, SEO tags, robots.txt, and sitemap.xml
for (const route of prerenderPaths) {
  const htmlPath = route === "/" ? "dist/index.html" : join("dist", route, "index.html");
  const html = await readFile(htmlPath, "utf8");
  const expectedUrl = route === "/" ? `${siteUrl}/` : `${siteUrl}${route}`;
  if (!html.includes(`<link rel="canonical" href="${expectedUrl}"`)) {
    throw new Error(`Missing canonical ${expectedUrl} in ${htmlPath}`);
  }
  if (!html.includes('name="google-site-verification"')) {
    throw new Error(`Missing google-site-verification in ${htmlPath}`);
  }
  if (!html.includes('<noscript><main>')) {
    throw new Error(`Missing <noscript><main> semantic HTML in ${htmlPath}`);
  }
  if (html.includes("— undefined</h1>")) {
    throw new Error(`Prerendered heading contains "undefined" in ${htmlPath}`);
  }
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ldBlocks.length) {
    throw new Error(`Missing JSON-LD structured data in ${htmlPath}`);
  }
  for (const [, rawJson] of ldBlocks) {
    JSON.parse(rawJson);
  }
}

await assertExists("dist/robots.txt");
await assertExists("dist/sitemap.xml");
await assertExists("dist/llms.txt");
await assertExists("dist/googled91033921b1bb8ef.html");

// 2b. Validate robots.txt, llms.txt & sitemap.xml parity with prerenderPaths
const robotsTxt = await readFile("dist/robots.txt", "utf8");
if (!robotsTxt.includes("Allow: /") || !robotsTxt.includes("Sitemap: https://mangalamgaud.pages.dev/sitemap.xml")) {
  throw new Error("dist/robots.txt is missing Allow: / or Sitemap directive");
}

const llmsTxt = await readFile("dist/llms.txt", "utf8");
if (!llmsTxt.includes("https://mangalamgaud.pages.dev") || !llmsTxt.includes("16 software, security")) {
  throw new Error("dist/llms.txt is missing canonical URL or 16-project coverage");
}

const sitemapXml = await readFile("dist/sitemap.xml", "utf8");
if (!sitemapXml.includes("<urlset") || !sitemapXml.includes("</urlset>")) {
  throw new Error("dist/sitemap.xml is malformed XML");
}
for (const path of prerenderPaths) {
  const expectedLoc = path === "/" ? "https://mangalamgaud.pages.dev/" : `https://mangalamgaud.pages.dev${path}`;
  if (!sitemapXml.includes(`<loc>${expectedLoc}</loc>`)) {
    throw new Error(`dist/sitemap.xml missing route <loc>${expectedLoc}</loc>`);
  }
}
const imageLocs = [...sitemapXml.matchAll(/<image:loc>https:\/\/mangalamgaud\.pages\.dev\/([^<]+)<\/image:loc>/g)].map(
  (m) => m[1]
);
for (const imgRel of imageLocs) {
  await assertExists(join("dist", imgRel));
}

// 3. Verify all 10 ATS PDF resume variants (5 tracks x photo false/true)
function inspectPdfStreams(pdfBuffer) {
  const raw = Buffer.from(pdfBuffer).toString("latin1");
  const uris = [...raw.matchAll(/\/URI\s*\(([^)]+)\)/g)].map((m) => m[1]);
  const streamMatches = raw.match(/stream\r?\n([\s\S]*?)\r?\nendstream/g) || [];
  let minX = Infinity;
  let maxBaselineY = -Infinity;
  const textChunks = [];

  for (const st of streamMatches) {
    const inner = st.replace(/^stream\r?\n/, "").replace(/\r?\nendstream$/, "");
    let decoded = inner;
    try {
      decoded = inflateSync(Buffer.from(inner, "latin1")).toString("latin1");
    } catch {
      // Uncompressed or image stream; keep raw
    }
    if (/BT[\s\S]*ET/.test(decoded)) {
      textChunks.push(decoded);
      for (const td of decoded.matchAll(/([\d.-]+)\s+([\d.-]+)\s+Td/g)) {
        const x = parseFloat(td[1]);
        const y = 841.89 - parseFloat(td[2]);
        if (x < minX) minX = x;
        if (y > maxBaselineY) maxBaselineY = y;
      }
    }
  }

  return { uris, minX, maxBaselineY, textStream: textChunks.join("\n") };
}

const tracks = Object.keys(ROLE_PROJECT_IDS);
let pdfChecks = 0;

for (const track of tracks) {
  for (const includePhoto of [false, true]) {
    const label = `${track} (photo=${includePhoto})`;
    const vm = buildResumeViewModel(track, includePhoto);
    const doc = await buildAtsResumePdf(track, includePhoto);
    const pages = doc.getNumberOfPages();
    if (pages !== 1) {
      throw new Error(`ATS PDF ${label} spilled onto ${pages} pages (expected 1)`);
    }

    const buf = doc.output("arraybuffer");
    const sizeLimit = includePhoto ? 100 * 1024 : 25 * 1024;
    if (buf.byteLength >= sizeLimit) {
      throw new Error(
        `ATS PDF ${label} exceeded size budget: ${buf.byteLength} bytes (limit ${sizeLimit})`
      );
    }

    const { uris, minX, maxBaselineY, textStream } = inspectPdfStreams(buf);
    if (!Number.isFinite(maxBaselineY) || maxBaselineY > 770) {
      throw new Error(
        `ATS PDF ${label} maxBaselineY=${maxBaselineY.toFixed(2)}pt exceeds 770pt`
      );
    }
    if (!Number.isFinite(minX) || minX < 40) {
      throw new Error(`ATS PDF ${label} minX=${minX.toFixed(2)}pt violates 40pt left margin`);
    }
    if (/\b(NaN|undefined)\b/.test(textStream)) {
      throw new Error(`ATS PDF ${label} contains NaN or undefined in text stream`);
    }
    if (!textStream.includes("[GitHub]")) {
      throw new Error(`ATS PDF ${label} missing visible [GitHub] link text`);
    }

    const expectedUris = [
      vm.header.links.email.url,
      vm.header.links.phone.url,
      vm.header.links.portfolio.url,
      vm.header.links.github.url,
      vm.header.links.linkedin.url,
      ...vm.projects.map((p) => p.githubUrl),
      ...vm.projects.filter((p) => p.liveUrl).map((p) => p.liveUrl),
    ];
    for (const url of expectedUris) {
      if (!uris.includes(url)) {
        throw new Error(`ATS PDF ${label} missing /URI annotation for ${url}`);
      }
    }

    pdfChecks++;
  }
}

console.log(
  `verify-build: OK (${assetChecks} public assets verified, ${prerenderPaths.length} prerendered routes + SEO files verified, ${pdfChecks} 1-page ATS PDF variants verified)`
);
