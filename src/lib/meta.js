import { projects, siteUrl } from "@/data.js";

/** Pages with a fixed title/description. Project pages are derived below. */
export const staticRoutes = {
  "/": {
    title: "Mangalam Gaud | Systems & Security Engineer — Distributed Systems · IoT · Full-Stack",
    desc: "Portfolio of Mangalam Gaud — B.Sc. IT developer in Mumbai building full-stack web systems, Kali/Python security tooling, and ESP32/LoRa IoT hardware.",
    keywords: "Mangalam Gaud, Manglam Gaud, MANGAUD, Software Engineer Mumbai, Full-Stack Developer, Cybersecurity, Embedded IoT, React, PostgreSQL, Kali Linux, ESP32",
    type: "WebSite",
  },
  "/about": {
    title: "About & Engineering Philosophy | Mangalam Gaud",
    desc: "B.Sc. Information Technology student in Kandivali, Mumbai building full-stack platforms (KES LMS), security tooling (mg-fi), and embedded IoT. Team lead for Drishtipath (1st place CIIE AI Innovation).",
    keywords: "About Mangalam Gaud, K.E.S. Shroff College, CIIE Hackathon Winner, Avishkar 2025 Finalist, SIH 2026 Team Lead, Mumbai Developer",
    type: "ProfilePage",
  },
  "/skills": {
    title: "Capabilities & Technical Matrix | Mangalam Gaud",
    desc: "Systems architecture, security auditing suites, cloud distributed platforms, and embedded hardware.",
    keywords: "Mangalam Gaud Skills, React, TypeScript, Node.js, Java Spring Boot, PostgreSQL, Kali Linux, ESP32, RP2040, Sub-GHz LoRa, Docker, AWS",
    type: "ProfilePage",
  },
  "/projects": {
    title: "Projects | Mangalam Gaud",
    desc: "Assistive IoT hardware (Drishtipath), 3-portal KES LMS, Sub-GHz LoRa mine telemetry (Stratavex), and Python wireless security tooling.",
    keywords: "Mangalam Gaud Projects, RestroMart, Mangaud-FoodHelp, Stratavex, KES LMS, SamadhanPoint, Drishtipath, mg-fi, Mangaud Data Transfer",
    type: "CollectionPage",
  },
  "/experience": {
    title: "Leadership & Track Record | Mangalam Gaud",
    desc: "Hackathon leadership, technical tutoring, and open-source engineering work.",
    keywords: "Mangalam Gaud Experience, SIH 2026 Team Lead, IndiaNext Hackathon Core Organising Committee, GDG DevFest Mumbai 2026, Keshavi Tutorial",
    type: "ProfilePage",
  },
  "/education": {
    title: "Academic Honors & SGPA | Mangalam Gaud",
    desc: "B.Sc. Information Technology at K.E.S. Shroff College (KES Shroff College), Mumbai. Peak 9.01 SGPA and 8.11 / 10 cumulative average across Semesters I–V.",
    keywords: "Mangalam Gaud Education, B.Sc. IT K.E.S. Shroff College, 8.11 SGPA, 9.01 SGPA, NPTEL Elite, L&T EduTech DevOps, Cisco Ethical Hacker",
    type: "ProfilePage",
  },
  "/contact": {
    title: "Contact & Résumé | Mangalam Gaud",
    desc: "Direct inquiry console, official verified PDF résumé download, and verified communication endpoints.",
    keywords: "Contact Mangalam Gaud, Hire Software Engineer Intern Mumbai, GitHub mangalam-gaud, LinkedIn Mangalam Gaud",
    type: "ProfilePage",
  },
  "/resume": {
    title: "Résumé & Professional Profile | Mangalam Gaud",
    desc: "Official résumé and career profile of Mangalam Gaud — Systems & Security Engineer (Mumbai, India).",
    keywords: "Mangalam Gaud Resume, Mangalam Gaud CV, ATS Resume Software Engineer Security IoT Mumbai",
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
        keywords: `Mangalam Gaud, ${project.title}, ${project.subtitle}, ${project.stack.join(", ")}, Mumbai Developer Portfolio`,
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
