/**
 * Writes one static HTML per route into dist/ with full Wave-1 semantic HTML
 * inside <div id="root"> and route-accurate meta tags + JSON-LD so Googlebot,
 * Bingbot, DuckDuckBot, Applebot, and social link previews index every route
 * immediately on initial HTML fetch without waiting for Wave-2 JS rendering.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { createServer } from "vite";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const setMeta = (html, attr, key, value) => {
  const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`missing meta ${attr}="${key}" in dist/index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
};

const setLink = (html, rel, value) => {
  const re = new RegExp(`(<link rel="${rel}" href=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`missing link rel="${rel}" in dist/index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
};

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
const { buildMeta, prerenderPaths } = await server.ssrLoadModule("/src/lib/meta.js");
const { profile, projects, skills, experience, education, awards, certifications, siteUrl } =
  await server.ssrLoadModule("/src/data.js");
await server.close();

const navHtml = `
  <header>
    <nav aria-label="Primary">
      <a href="/">Overview</a>
      <a href="/projects">Projects (${projects.length})</a>
      <a href="/skills">Skills</a>
      <a href="/about">About</a>
      <a href="/experience">Experience</a>
      <a href="/education">Education</a>
      <a href="/contact">Contact</a>
      <a href="/resume">Résumé</a>
    </nav>
  </header>
`;

const buildWave1Html = (path, meta) => {
  if (path.startsWith("/projects/")) {
    const id = path.slice("/projects/".length);
    const p = projects.find((item) => item.id === id);
    if (p) {
      const highlights = (p.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("");
      const stack = (p.stack || []).map((s) => `<li>${esc(s)}</li>`).join("");
      return `<main>
        ${navHtml}
        <article>
          <h1>${esc(p.title)} — ${esc(p.subtitle)}</h1>
          <p>${esc(p.description)}</p>
          <p><strong>Key Facts:</strong> ${esc(p.facts)}</p>
          <ul>${stack}</ul>
          <ul>${highlights}</ul>
          ${p.demo ? `<p><a href="${esc(p.demo)}">Live Demo</a></p>` : ""}
          ${p.link ? `<p><a href="${esc(p.link)}">GitHub Repository</a></p>` : ""}
        </article>
      </main>`;
    }
  }

  if (path === "/projects") {
    const items = projects
      .map(
        (p) =>
          `<li><a href="/projects/${esc(p.id)}">${esc(p.title)}</a> — ${esc(p.subtitle)}: ${esc(p.facts)}</li>`
      )
      .join("");
    return `<main>${navHtml}<section><h1>Projects (${projects.length} Shipped Systems)</h1><p>${esc(meta.desc)}</p><ul>${items}</ul></section></main>`;
  }

  if (path === "/experience") {
    const items = experience
      .map((e) => `<li><strong>${esc(e.role)}</strong> — ${esc(e.org)} (${esc(e.period)}): ${esc(e.description)}</li>`)
      .join("");
    return `<main>${navHtml}<section><h1>Experience &amp; Roles</h1><ul>${items}</ul></section></main>`;
  }

  if (path === "/about") {
    return `<main>${navHtml}<section><h1>About Mangalam Rajkeshkar Gaud</h1><p>${esc(profile.bio)}</p><h2>Honors &amp; Awards</h2><ul>${awards.map((a) => `<li>${esc(a)}</li>`).join("")}</ul><h2>Certifications</h2><ul>${certifications.map((c) => `<li>${esc(c.name)} — ${esc(c.issuer)}</li>`).join("")}</ul></section></main>`;
  }

  if (path === "/skills") {
    const skillItems = skills
      .map((grp) => `<li><strong>${esc(grp.category)}:</strong> ${esc(grp.items.join(", "))}</li>`)
      .join("");
    return `<main>${navHtml}<section><h1>Technical Skills Matrix</h1><p>${esc(meta.desc)}</p><ul>${skillItems}</ul></section></main>`;
  }

  if (path === "/resume") {
    return `<main>${navHtml}<section><h1>${esc(profile.name)} — Official Résumé</h1><p>${esc(profile.resumeSummary)}</p><p>${esc(profile.location)} · <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></p></section></main>`;
  }

  if (path === "/contact") {
    return `<main>${navHtml}<section><h1>Contact Mangalam Rajkeshkar Gaud</h1><p>${esc(meta.desc)}</p><ul><li>Email: <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></li><li>GitHub: <a href="${esc(profile.github)}">${esc(profile.github)}</a></li><li>LinkedIn: <a href="${esc(profile.linkedin)}">${esc(profile.linkedin)}</a></li></ul></section></main>`;
  }

  if (path === "/education") {
    const items = education
      .map((ed) => `<li><strong>${esc(ed.degree)}</strong> — ${esc(ed.org)} (${esc(ed.period)}): ${esc(ed.details)}</li>`)
      .join("");
    return `<main>${navHtml}<section><h1>Education &amp; Honors</h1><ul>${items}</ul><ul>${awards.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></section></main>`;
  }

  const projectLinks = projects
    .map((p) => `<li><a href="/projects/${esc(p.id)}">${esc(p.title)}</a> — ${esc(p.subtitle)}</li>`)
    .join("");

  return `<main>
    ${navHtml}
    <section>
      <h1>${esc(profile.name)} — ${esc(profile.title)}</h1>
      <p>${esc(profile.bio)}</p>
      <p>${esc(profile.location)} · <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a> · <a href="${esc(profile.github)}">GitHub</a> · <a href="${esc(profile.linkedin)}">LinkedIn</a></p>
      <ul>${projectLinks}</ul>
    </section>
  </main>`;
};

const buildRouteJsonLd = (path, meta, url) => {
  if (path === "/") return "";
  const crumbs = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
  ];
  if (path.startsWith("/projects/")) {
    const id = path.slice("/projects/".length);
    const p = projects.find((item) => item.id === id);
    crumbs.push({ "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/projects` });
    crumbs.push({ "@type": "ListItem", position: 3, name: p ? p.title : id, item: url });
    const graph = [
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs },
    ];
    if (p) {
      graph.push({
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: p.title,
        description: p.description,
        url,
        codeRepository: p.link || undefined,
        programmingLanguage: (p.stack || []).slice(0, 6),
        author: { "@id": `${siteUrl}/#person` },
      });
    }
    return `\n    <script type="application/ld+json">${JSON.stringify(graph)}</script>`;
  }
  const label = path.slice(1).replace(/^\w/, (c) => c.toUpperCase());
  crumbs.push({ "@type": "ListItem", position: 2, name: label, item: url });
  const graph = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs },
    {
      "@context": "https://schema.org",
      "@type": meta.type || "WebPage",
      name: meta.title,
      description: meta.desc,
      url,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#person` },
    },
  ];
  return `\n    <script type="application/ld+json">${JSON.stringify(graph)}</script>`;
};

const template = await readFile("dist/index.html", "utf8");
let written = 0;

for (const path of prerenderPaths) {
  const meta = buildMeta(path);
  const url = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;

  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = setLink(html, "canonical", url);
  html = html.replace(/(<link rel="alternate" hreflang="en-IN" href=")[^"]*(")/, `$1${esc(url)}$2`);
  html = html.replace(/(<link rel="alternate" hreflang="x-default" href=")[^"]*(")/, `$1${esc(url)}$2`);
  html = setMeta(html, "name", "description", meta.desc);
  if (meta.keywords) {
    html = setMeta(html, "name", "keywords", meta.keywords);
  }
  html = setMeta(html, "property", "og:type", meta.ogType);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:title", meta.title);
  html = setMeta(html, "property", "og:description", meta.desc);
  html = setMeta(html, "property", "og:image", meta.image);
  html = setMeta(html, "property", "og:image:type", meta.imageType);
  html = setMeta(html, "property", "og:image:width", String(meta.imageWidth));
  html = setMeta(html, "property", "og:image:height", String(meta.imageHeight));
  html = setMeta(html, "property", "og:image:alt", meta.imageAlt);
  html = setMeta(html, "name", "twitter:title", meta.title);
  html = setMeta(html, "name", "twitter:description", meta.desc);
  html = setMeta(html, "name", "twitter:image", meta.image);
  html = setMeta(html, "name", "twitter:image:alt", meta.imageAlt);

  const routeLd = buildRouteJsonLd(path, meta, url);
  if (routeLd) {
    html = html.replace("</head>", `${routeLd}\n  </head>`);
  }

  const wave1 = buildWave1Html(path, meta);
  html = html.replace("</body>", `<noscript>${wave1}</noscript>\n  </body>`);

  const file = path === "/" ? "dist/index.html" : join("dist", path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  written++;
}

console.log(`prerender-meta: wrote ${written} route pages with Wave-1 semantic HTML`);
