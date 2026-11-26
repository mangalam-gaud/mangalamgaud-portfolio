import { projects, siteUrl } from "@/data.js";

/** Pages with a fixed title/description. Project pages are derived below. */
export const staticRoutes = {
  "/": {
    title: "Mangalam Gaud | Systems & Security Engineer — Distributed Systems · IoT · Full-Stack",
    desc: "Portfolio of Mangalam Gaud — Software Engineer, Security Researcher & Systems Architect. Building resilient distributed architectures, embedded hardware and autonomous edge AI.",
    type: "WebSite",
  },
  "/about": {
    title: "About & Engineering Philosophy | Mangalam Gaud",
    desc: "B.Sc. Information Technology student with expertise in distributed systems, security auditing, edge AI, and embedded IoT. Team lead for Drishtipath (1st place CIIE AI Innovation).",
    type: "ProfilePage",
  },
  "/skills": {
    title: "Capabilities & Technical Matrix | Mangalam Gaud",
    desc: "Systems architecture, security auditing suites, cloud distributed platforms, and embedded hardware.",
    type: "ProfilePage",
  },
  "/projects": {
    title: "Selected Engineering Masterworks | Mangalam Gaud",
    desc: "Autonomous edge AI, distributed learning systems, wireless subsurface telemetry, and hardware security tooling.",
    type: "CollectionPage",
  },
  "/experience": {
    title: "Leadership & Track Record | Mangalam Gaud",
    desc: "Hackathon leadership, technical mentoring, and engineering execution across mission-critical platforms.",
    type: "ProfilePage",
  },
  "/education": {
    title: "Academic Honors & SGPA | Mangalam Gaud",
    desc: "B.Sc. Information Technology at K.E.S. Shroff College, Mumbai. Peak 9.01 SGPA (Rank 1) and 8.11 / 10 cumulative average across Semesters I–V.",
    type: "ProfilePage",
  },
  "/contact": {
    title: "Executive Dossier & Direct Channels | Mangalam Gaud",
    desc: "Direct inquiry console, official verified PDF résumé download, and verified communication endpoints.",
    type: "ProfilePage",
  },
  "/resume": {
    title: "Résumé & Professional Profile | Mangalam Gaud",
    desc: "Official résumé and career profile of Mangalam Gaud — Systems & Security Engineer (Mumbai, India).",
    type: "ProfilePage",
  },
};

const defaultImage = { image: `${siteUrl}/og.png`, imageWidth: 1200, imageHeight: 630 };

/** Title, description and share image for a pathname. Unknown paths get the home meta. */
export function buildMeta(pathname) {
  const fixed = staticRoutes[pathname];
  if (fixed) return { ...fixed, ...defaultImage };

  if (pathname.startsWith("/projects/")) {
    const project = projects.find((p) => p.id === pathname.split("/")[2]);
    if (project) {
      return {
        title: `${project.title} | Mangalam Gaud`,
        desc: `${project.subtitle}. Built with ${project.stack.join(", ")}.`,
        type: "ProfilePage",
        image: `${siteUrl}${project.image}`,
        imageWidth: 1200,
        imageHeight: 675,
      };
    }
  }

  return { ...staticRoutes["/"], ...defaultImage };
}

/** Every route that gets its own pre-rendered HTML for crawlers. */
export const prerenderPaths = [
  ...Object.keys(staticRoutes),
  ...projects.map((p) => `/projects/${p.id}`),
];

/** True for a real page, false for a soft-404 path. */
export function isKnownPath(pathname) {
  if (pathname in staticRoutes) return true;
  return projects.some((p) => `/projects/${p.id}` === pathname);
}
