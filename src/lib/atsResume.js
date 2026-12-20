import { jsPDF } from "jspdf";
import {
  profile,
  skills,
  projects,
  resumeProjects,
  experience,
  education,
  awards,
  certifications,
} from "@/data";

export const ROLE_PROJECT_IDS = {
  general: ["restromart", "kes-lms", "drishtipath"],
  security: ["mg-fi", "datatransfer", "mangaud-chatting"],
  fullstack: ["restromart", "kes-lms", "support-system"],
  iot: ["drishtipath", "stratavex", "mg-fi"],
  database: ["restromart", "kes-lms", "stratavex"],
};

export const ROLE_SUMMARIES = {
  general:
    "B.Sc. IT engineer in Mumbai (8.11/10 Avg, 9.01 Peak SGPA) focused on full-stack web systems and production databases. Shipped multi-portal React 19, TypeScript, Express, and PostgreSQL platforms with real-time SSE/WebSockets and automated testing.",
  security:
    "Security-focused B.Sc. IT developer working with Kali Linux, Python, AES-256-GCM, WebRTC, and RBAC hardening. Built automated 802.11 wireless auditing loops, air-gapped encrypted optical transfer, and zero-persistence P2P messaging.",
  fullstack:
    "Full-stack React 19, TypeScript, Node.js, Express, and PostgreSQL/Redis developer (8.11/10 Avg SGPA). Built B2B procurement PWAs with live SSE/WebSocket updates, 3-portal RBAC college platforms, and multilingual civic grievance systems.",
  iot:
    "Embedded IoT & hardware systems lead working with ESP32, RP2040, Sub-GHz LoRa (SX127x), BLE, and VL53L1X Time-of-Flight sensors. Led Drishtipath assistive navigation and Stratavex underground mine LoRa mesh monitoring.",
  database:
    "Database-oriented B.Sc. IT developer experienced with PostgreSQL, PostGIS, Neon, Redis, MySQL, MongoDB, and Oracle SQL. Designed normalized 15+ table schemas, spatial telemetry pipelines, Redis caching, and automated backups.",
};

const PROJECT_YEARS = {
  restromart: "2026",
  mangaudfoodhelp: "2026",
  stratavex: "2026",
  "samadhanpoint-web": "2026",
  "samadhanpoint-java": "2026",
  datatransfer: "2026",
  "kes-lms": "2025",
  drishtipath: "2025 – 2026",
  "mg-fi": "2025",
  "mangaud-chatting": "2025",
  "support-system": "2025",
};

const PDF_EXPERIENCE_ROLES = [
  "Open-Source Developer",
  "Team Lead",
  "Technical & Academic Tutor",
  "Core Organising Committee Member",
];

export const ROLE_SKILL_ORDER = {
  general: ["Programming", "Security", "Web & Backend", "Linux & Networking", "Databases", "Cloud & Tools"],
  security: ["Security", "Linux & Networking", "Programming", "Cloud & Tools", "Web & Backend", "Databases"],
  fullstack: ["Web & Backend", "Programming", "Databases", "Cloud & Tools", "Security", "Linux & Networking"],
  iot: ["Programming", "Linux & Networking", "Security", "Cloud & Tools", "Web & Backend", "Databases"],
  database: ["Databases", "Programming", "Web & Backend", "Cloud & Tools", "Linux & Networking", "Security"],
};

export const ROLE_METADATA = {
  general: {
    label: "General Software & Systems",
    subtitle: "Full-stack web, databases, security & embedded IoT",
  },
  security: {
    label: "Cybersecurity & Auditing",
    subtitle: "Wireless auditing, cryptography, Kali Linux & hardening",
  },
  fullstack: {
    label: "Full-Stack & Web Systems",
    subtitle: "React, Node.js, Express, PostgreSQL, Redis & offline PWA",
  },
  iot: {
    label: "IoT & Embedded Hardware",
    subtitle: "Drishtipath assistive wearable, Sub-GHz LoRa & ESP32",
  },
  database: {
    label: "Database & Data Systems",
    subtitle: "PostgreSQL, PostGIS, Redis, MySQL, MongoDB & Oracle SQL",
  },
};

async function fetchAsPngDataUrl(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Portrait not available");
  const blob = await response.blob();

  if (blob.type === "image/png" || typeof createImageBitmap !== "function" || typeof document === "undefined") {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  const bitmap = await createImageBitmap(blob);
  const size = 240;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Canvas context unavailable");
  }
  const scale = Math.max(size / bitmap.width, size / bitmap.height);
  const drawW = bitmap.width * scale;
  const drawH = bitmap.height * scale;
  const offsetX = (size - drawW) / 2;
  const offsetY = 0;
  ctx.drawImage(bitmap, offsetX, offsetY, drawW, drawH);
  bitmap.close();
  return canvas.toDataURL("image/png");
}

async function loadPhoto() {
  try {
    return await fetchAsPngDataUrl("/mangalam-gaud.webp");
  } catch {
    return fetchAsPngDataUrl("/avatar.png");
  }
}

/**
 * 2026 ATS-Compliant & Human-Readable Single-Column PDF Resume Builder.
 * Supports 5 tailored engineering tracks and optional portrait toggle.
 */
export async function buildAtsResumePdf(roleFocus = "general", includePhoto = false) {
  const canFetchPhoto = includePhoto && typeof window !== "undefined" && typeof fetch === "function";
  const photo = canFetchPhoto ? await loadPhoto().catch(() => null) : null;
  const doc = new jsPDF({ unit: "pt", format: "a4", compress: false });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const M = 40;
  const CW = pageW - M * 2;
  const BOTTOM = pageH - 36;
  let y = M;

  const ink = () => doc.setTextColor(18, 18, 16);
  const grey = () => doc.setTextColor(78, 78, 74);
  const set = (size, style = "normal") => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
  };
  const ensure = (h) => {
    if (y + h > BOTTOM) {
      doc.addPage();
      y = M;
    }
  };
  const wrapped = (text, size, style = "normal", indent = 0, lh = 11.2) => {
    set(size, style);
    const lines = doc.splitTextToSize(text, CW - indent);
    ensure(lines.length * lh + 2);
    doc.text(lines, M + indent, y);
    y += lines.length * lh;
  };
  const bullet = (text, size = 8.6, lh = 10.8) => {
    set(size);
    const lines = doc.splitTextToSize(text, CW - 12);
    ensure(lines.length * lh);
    doc.text("-", M + 2, y);
    doc.text(lines, M + 12, y);
    y += lines.length * lh;
  };
  const section = (title) => {
    y += 7;
    ensure(26);
    set(9.4, "bold");
    ink();
    doc.text(title.toUpperCase(), M, y);
    y += 3.5;
    doc.setDrawColor(255, 61, 0);
    doc.setLineWidth(1.2);
    doc.line(M, y, M + 44, y);
    doc.setDrawColor(210, 206, 198);
    doc.setLineWidth(0.5);
    doc.line(M + 44, y, pageW - M, y);
    y += 11;
  };
  const inlineSplit = (lead, rightText, size = 8.8, lh = 11) => {
    ensure(lh);
    set(size, "bold");
    ink();
    doc.text(lead, M, y);
    if (rightText) {
      set(8.1, "normal");
      grey();
      doc.text(rightText, pageW - M, y, { align: "right" });
    }
    y += lh;
  };

  // Header geometry
  const PHOTO = 62;
  const HEADER_W = photo ? CW - PHOTO - 16 : CW;

  set(20, "bold");
  ink();
  doc.text(profile.name, M, y + 13);
  y += 26;

  set(9.8);
  const titleLines = doc.splitTextToSize(profile.title, HEADER_W);
  doc.text(titleLines, M, y);
  y += titleLines.length * 12.2;

  set(8.5);
  grey();
  const contact = doc.splitTextToSize(
    `${profile.location}  |  ${profile.phone}  |  ${profile.email}`,
    HEADER_W
  );
  doc.text(contact, M, y);
  y += contact.length * 10.6;

  const siteLabel = "mangalamgaud.pages.dev";
  const sep = "  |  ";
  const ghLabel = "github.com/mangalam-gaud";
  const liLabel = "linkedin.com/in/mangalam-gaud";
  doc.textWithLink(siteLabel, M, y, { url: "https://mangalamgaud.pages.dev" });
  const x1 = M + doc.getTextWidth(siteLabel);
  doc.text(sep, x1, y);
  const x2 = x1 + doc.getTextWidth(sep);
  doc.textWithLink(ghLabel, x2, y, { url: profile.github });
  const x3 = x2 + doc.getTextWidth(ghLabel);
  doc.text(sep, x3, y);
  doc.textWithLink(liLabel, x3 + doc.getTextWidth(sep), y, { url: profile.linkedin });
  y += 10.8;

  if (photo) {
    doc.addImage(photo, "PNG", pageW - M - PHOTO, M - 4, PHOTO, PHOTO);
    doc.setDrawColor(18, 18, 16);
    doc.setLineWidth(0.7);
    doc.rect(pageW - M - PHOTO, M - 4, PHOTO, PHOTO);
  }

  y = Math.max(y, photo ? M - 4 + PHOTO : 0) + 9;
  doc.setDrawColor(18, 18, 16);
  doc.setLineWidth(1.1);
  doc.line(M, y, pageW - M, y);
  y += 10;

  // Summary
  section("Summary");
  ink();
  wrapped(ROLE_SUMMARIES[roleFocus] || profile.resumeSummary, 8.7, "normal", 0, 11.2);

  // Ordered Skills
  const orderedSkills = (ROLE_SKILL_ORDER[roleFocus] || ROLE_SKILL_ORDER.general)
    .map((cat) => skills.find((s) => s.category === cat))
    .filter(Boolean);

  section("Technical Skills");
  ink();
  orderedSkills.forEach((group) => {
    set(8.3, "bold");
    const lead = `${group.category}: `;
    const leadW = doc.getTextWidth(lead);
    set(8.3);
    const lines = doc.splitTextToSize(group.items.slice(0, 8).join(", "), CW - leadW);
    ensure(lines.length * 10.1);
    set(8.3, "bold");
    doc.text(lead, M, y);
    set(8.3);
    doc.text(lines, M + leadW, y);
    y += lines.length * 10.1;
  });

  // Tailored Projects (top 3 for crisp 1-page fit, natural 3/2/2 bullet cadence)
  const selectedIds = ROLE_PROJECT_IDS[roleFocus] || ROLE_PROJECT_IDS.general;
  const tailoredProjects = selectedIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);
  const finalProjects = (tailoredProjects.length ? tailoredProjects : resumeProjects).slice(0, 3);

  section("Projects");
  ink();
  finalProjects.forEach((p, idx) => {
    const yearLabel = PROJECT_YEARS[p.id] || "";
    const titleMaxW = yearLabel ? CW - 54 : CW;
    set(8.8, "bold");
    const headingLines = doc.splitTextToSize(`${p.title} \u00b7 ${p.subtitle}`, titleMaxW);
    set(7.8);
    const stack = doc.splitTextToSize(`${p.stack.join(", ")}  |  ${p.facts}`, CW);
    ensure(headingLines.length * 10.3 + stack.length * 9.3 + 12);

    set(8.8, "bold");
    ink();
    const projectUrl = ("demo" in p && p.demo) || p.link;
    if (projectUrl) {
      headingLines.forEach((line, lineIdx) => {
        doc.textWithLink(line, M, y + lineIdx * 10.3, { url: projectUrl });
      });
    } else {
      doc.text(headingLines, M, y);
    }
    if (yearLabel) {
      set(8.0, "normal");
      grey();
      doc.text(yearLabel, pageW - M, y, { align: "right" });
    }
    y += headingLines.length * 10.3;

    set(7.8);
    grey();
    doc.text(stack, M, y);
    y += stack.length * 9.3 + 1.5;
    ink();
    const bulletLimit = idx === 0 ? 3 : 2;
    p.highlights.slice(0, bulletLimit).forEach((h) => bullet(h, 8.4, 10.3));
    y += 2.5;
  });

  // Experience (curated top 4 technical/leadership roles for 1-page fit)
  const pdfExperience = PDF_EXPERIENCE_ROLES
    .map((role) => experience.find((e) => e.role === role))
    .filter(Boolean);
  section("Experience");
  ink();
  (pdfExperience.length ? pdfExperience : experience.slice(0, 4)).forEach((exp) => {
    inlineSplit(`${exp.role}  |  ${exp.org}`, exp.period, 8.5, 10.2);
    wrapped(exp.description, 8.2, "normal", 0, 10.0);
    y += 2.5;
  });

  // Education (Primary degree + compact secondary line)
  section("Education");
  ink();
  const primaryEdu = education[0];
  if (primaryEdu) {
    inlineSplit(`${primaryEdu.degree} \u00b7 ${primaryEdu.org}`, primaryEdu.period, 8.6, 10.4);
    const marks = primaryEdu.semesters
      ? `SGPA: ${primaryEdu.semesters
          .map((s) => `${s.label.replace("Semester", "Sem")} : ${s.sgpa.toFixed(2)}`)
          .join("  \u00b7  ")}${primaryEdu.note ? `  \u00b7  ${primaryEdu.note}` : ""}`
      : primaryEdu.details;
    wrapped(marks, 8.2, "normal", 0, 10.0);
    y += 2;
  }
  const secondaryEdu = education.slice(1);
  if (secondaryEdu.length) {
    const secLine = secondaryEdu.map((e) => `${e.degree} (${e.period}): ${e.details}, ${e.org}`).join("  |  ");
    grey();
    wrapped(secLine, 8.0, "normal", 0, 9.8);
    ink();
  }

  // Awards (all 4 core engineering recognitions)
  section("Awards & Recognition");
  ink();
  awards.slice(0, 4).forEach((a) => bullet(a, 8.2, 10.0));

  // Certifications (exclude non-technical items marked showInResume: false)
  const resumeCerts = certifications.filter((c) => c.showInResume !== false);
  section("Certifications");
  ink();
  const completedCerts = resumeCerts
    .filter((c) => c.status !== "pursuing")
    .map((c) => `${c.name} (${c.issuer})`);
  const pursuingCerts = resumeCerts
    .filter((c) => c.status === "pursuing")
    .map((c) => `${c.name} (${c.issuer})`);
  if (completedCerts.length) {
    bullet(`Completed: ${completedCerts.join(" \u00b7 ")}`, 8.0, 9.7);
  }
  if (pursuingCerts.length) {
    bullet(`Pursuing: ${pursuingCerts.join(" \u00b7 ")}`, 8.0, 9.7);
  }

  return doc;
}
