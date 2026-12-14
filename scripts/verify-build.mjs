import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { createServer } from "vite";

const assertExists = async (path) => {
  await access(path);
};

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
const { projects, siteUrl } = await server.ssrLoadModule("/src/data.js");
const { prerenderPaths } = await server.ssrLoadModule("/src/lib/meta.js");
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
}

await assertExists("dist/robots.txt");
await assertExists("dist/sitemap.xml");
await assertExists("dist/googled91033921b1bb8ef.html");

console.log(
  `verify-build: OK (${assetChecks} public assets verified, ${prerenderPaths.length} prerendered routes + SEO files verified)`
);
