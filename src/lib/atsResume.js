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
  general: ["kes-lms", "drishtipath", "stratavex"],
  security: ["mg-fi", "datatransfer", "mangaud-chatting"],
  fullstack: ["kes-lms", "support-system", "collegehub"],
  iot: ["drishtipath", "stratavex", "mg-fi"],
  database: ["kes-lms", "stratavex", "collegehub"],
};

export const ROLE_SUMMARIES = {
  general:
    "Final-year B.Sc. IT student in Mumbai (Peak 9.01 SGPA, 8.11/10 Avg) seeking entry-level Software, Full-Stack, Security, Database, or IoT roles. Built the 3-portal KES LMS (RBAC, PostgreSQL, Redis) and led Drishtipath assistive hardware to 1st Place at CIIE AI Innovation.",
  security:
    "Final-year B.Sc. IT student and security developer (Kali Linux, Python, AES-256-GCM, WebRTC, JWT/RBAC). Built mg-fi (automated 802.11 wireless auditing suite), client-side encrypted QR file transfer, and zero-storage P2P chat.",
  fullstack:
    "Final-year B.Sc. IT student and full-stack developer (React, Node.js, Express, PostgreSQL, Redis, MySQL). Built the 3-portal KES LMS with role-based access control, offline PWA support, and automated PostgreSQL backups.",
  iot:
    "Final-year B.Sc. IT student and embedded hardware lead (ESP32, RP2040, Sub-GHz LoRa SX127x, VL53L0X/L1X ToF). Built Drishtipath assistive wearable (1st Place CIIE, Avishkar 2025 Finalist) and Stratavex LoRa mine mesh (SIH26025, SPOC Shortlisted).",
  database:
    "Final-year B.Sc. IT student focused on relational and spatial databases (PostgreSQL, PostGIS, Redis, MySQL, MongoDB, Oracle SQL). Designed schemas, indexing, and automated backups for KES LMS (3 portals) and Stratavex spatial mine telemetry.",
};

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
export async function buildAtsResumePdf(roleFocus = "general", includePhoto = true) {
  const photo = includePhoto ? await loadPhoto().catch(() => null) : null;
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
    set(8.4, "bold");
    const lead = `${group.category}: `;
    const leadW = doc.getTextWidth(lead);
    set(8.4);
    const lines = doc.splitTextToSize(group.items.join(", "), CW - leadW);
    ensure(lines.length * 10.4);
    set(8.4, "bold");
    doc.text(lead, M, y);
    set(8.4);
    doc.text(lines, M + leadW, y);
    y += lines.length * 10.4;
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
    set(8.9, "bold");
    const headingLines = doc.splitTextToSize(`${p.title} \u2014 ${p.subtitle}`, CW);
    set(7.9);
    const stack = doc.splitTextToSize(`${p.stack.join(", ")}  |  ${p.facts}`, CW);
    ensure(headingLines.length * 10.5 + stack.length * 9.5 + 14);

    set(8.9, "bold");
    ink();
    const projectUrl = ("demo" in p && p.demo) || p.link;
    if (projectUrl) {
      headingLines.forEach((line, lineIdx) => {
        doc.textWithLink(line, M, y + lineIdx * 10.5, { url: projectUrl });
      });
    } else {
      doc.text(headingLines, M, y);
    }
    y += headingLines.length * 10.5;

    set(7.9);
    grey();
    doc.text(stack, M, y);
    y += stack.length * 9.5 + 2;
    ink();
    const bulletLimit = idx === 0 ? 3 : 2;
    p.highlights.slice(0, bulletLimit).forEach((h) => bullet(h, 8.5, 10.6));
    y += 3.5;
  });

  // Experience (top 4 relevant technical/teaching roles for 1-page fit)
  section("Experience");
  ink();
  experience.slice(0, 4).forEach((exp) => {
    inlineSplit(`${exp.role}  |  ${exp.org}`, exp.period, 8.6, 10.4);
    wrapped(exp.description, 8.3, "normal", 0, 10.2);
    y += 3;
  });

  // Education (Primary degree + compact secondary line)
  section("Education");
  ink();
  const primaryEdu = education[0];
  if (primaryEdu) {
    inlineSplit(`${primaryEdu.degree} \u2014 ${primaryEdu.org}`, primaryEdu.period, 8.6, 10.4);
    const marks = primaryEdu.semesters
      ? `SGPA \u2014 ${primaryEdu.semesters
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

  // Awards (top 3 engineering awards)
  section("Awards & Recognition");
  ink();
  awards.slice(0, 3).forEach((a) => bullet(a, 8.3, 10.2));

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
    bullet(`Completed: ${completedCerts.join(" \u00b7 ")}`, 8.1, 10.0);
  }
  if (pursuingCerts.length) {
    bullet(`Pursuing: ${pursuingCerts.join(" \u00b7 ")}`, 8.1, 10.0);
  }

  return doc;
}
