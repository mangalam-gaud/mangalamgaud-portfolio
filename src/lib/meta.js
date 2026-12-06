import { projects, siteUrl } from "@/data.js";

/** Pages with a fixed title/description. Project pages are derived below. */
export const staticRoutes = {
  "/": {
    title: "Mangalam Gaud | Systems & Security Engineer — Distributed Systems · IoT · Full-Stack",
    desc: "Portfolio of Mangalam Gaud — B.Sc. IT developer in Mumbai building full-stack web systems, Kali/Python security tooling, and ESP32/LoRa IoT hardware.",
    type: "WebSite",
  },
  "/about": {
    title: "About & Engineering Philosophy | Mangalam Gaud",
    desc: "B.Sc. Information Technology student in Kandivali, Mumbai building full-stack platforms (KES LMS), security tooling (mg-fi), and embedded IoT. Team lead for Drishtipath (1st place CIIE AI Innovation).",
    type: "ProfilePage",
  },
  "/skills": {
    title: "Capabilities & Technical Matrix | Mangalam Gaud",
    desc: "Systems architecture, security auditing suites, cloud distributed platforms, and embedded hardware.",
    type: "ProfilePage",
  },
  "/projects": {
    title: "Projects | Mangalam Gaud",
    desc: "Assistive IoT hardware (Drishtipath), 3-portal KES LMS, Sub-GHz LoRa mine telemetry (Stratavex), and Python wireless security tooling.",
    type: "CollectionPage",
  },
  "/experience": {
    title: "Leadership & Track Record | Mangalam Gaud",
    desc: "Hackathon leadership, technical tutoring, and open-source engineering work.",
    type: "ProfilePage",
  },
  "/education": {
    title: "Academic Honors & SGPA | Mangalam Gaud",
    desc: "B.Sc. Information Technology at K.E.S. Shroff College (KES Shroff College), Mumbai. Peak 9.01 SGPA and 8.11 / 10 cumulative average across Semesters I–V.",
    type: "ProfilePage",
  },
  "/contact": {
    title: "Contact & Résumé | Mangalam Gaud",
    desc: "Direct inquiry console, official verified PDF résumé download, and verified communication endpoints.",
    type: "ProfilePage",
  },
  "/resume": {
    title: "Résumé & Professional Profile | Mangalam Gaud",
    desc: "Official résumé and career profile of Mangalam Gaud — Systems & Security Engineer (Mumbai, India).",
    type: "ProfilePage",
  },
};

const DEFAULT_IMAGE_ALT = "Mangalam Gaud — Systems & Security Engineer";

const PROJECT_IMAGE_DIMENSIONS = {
  drishtipath: { imageWidth: 930, imageHeight: 1280 },
  restromart: { imageWidth: 1376, imageHeight: 768 },
};

function getImageType(imagePath) {
  const cleanPath = imagePath.split("?")[0].toLowerCase();
  if (cleanPath.endsWith(".jpg") || cleanPath.endsWith(".jpeg")) return "image/jpeg";
  if (cleanPath.endsWith(".webp")) return "image/webp";
  return "image/png";
}

const defaultImage = {
  image: `${siteUrl}/og.png`,
  imageType: "image/png",
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: DEFAULT_IMAGE_ALT,
};

/** Title, description and share image for a pathname. Unknown paths get the home meta. */
export function buildMeta(pathname) {
  const fixed = staticRoutes[pathname];
  if (fixed) return { ...fixed, ogType: "website", ...defaultImage };

  if (pathname.startsWith("/projects/")) {
    const project = projects.find((p) => p.id === pathname.split("/")[2]);
    if (project) {
      const dims = PROJECT_IMAGE_DIMENSIONS[project.id] || {
        imageWidth: 1200,
        imageHeight: 675,
      };
      return {
        title: `${project.title} | Mangalam Gaud`,
        desc: `${project.subtitle}. Built with ${project.stack.join(", ")}.`,
        type: "ProfilePage",
        ogType: "article",
        image: `${siteUrl}${project.image}`,
        imageType: getImageType(project.image),
        imageWidth: dims.imageWidth,
        imageHeight: dims.imageHeight,
        imageAlt: `${project.title} — ${project.subtitle}`,
      };
    }
  }

  return { ...staticRoutes["/"], ogType: "website", ...defaultImage };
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
