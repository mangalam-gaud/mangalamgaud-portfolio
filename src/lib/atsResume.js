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
    "Final-year B.Sc. IT student in Mumbai (Peak 9.01 SGPA, 8.11 Avg) seeking entry-level Software, Full-Stack, Security, Database, or IoT roles. Built the 3-portal KES LMS (RBAC, Redis, PostgreSQL, 25 automated tests) and led Drishtipath hardware to 1st Place at CIIE AI Innovation.",
  security:
    "Final-year B.Sc. IT student and security developer (Kali Linux, Python, AES-256-GCM, WebRTC, JWT/RBAC). Built mg-fi (automated 802.11 wireless auditing suite), client-side encrypted QR file transfer, and zero-storage P2P chat.",
  fullstack:
    "Final-year B.Sc. IT student and full-stack developer (React, TypeScript, Node.js, Express, PostgreSQL, Redis, MySQL). Built the 3-portal KES LMS with RBAC, offline PWA support, 25 automated tests, and automated PostgreSQL backups.",
  iot:
    "Final-year B.Sc. IT student and embedded hardware lead (ESP32, RP2040, Sub-GHz LoRa SX127x, VL53L0X/L1X ToF). Built Drishtipath assistive wearable (1st Place CIIE, Avishkar 2025 Finalist) and Stratavex LoRa mine mesh (SIH 2026 — SIH26025, SPOC Shortlisted).",
  database:
    "Final-year B.Sc. IT student focused on relational and spatial databases (PostgreSQL, PostGIS, Redis, MySQL, MongoDB, Oracle SQL). Built data layers and automated backups for KES LMS (3 portals) and Stratavex spatial mine telemetry.",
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
    subtitle: "React, TypeScript, Node.js, PostgreSQL, Redis & offline PWA",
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

async function loadPhoto() {
  const response = await fetch("/avatar.png");
  if (!response.ok) throw new Error("Portrait not available");
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/**
 * 2026 ATS-Compliant Single-Column Text Resume Builder.
 * Supports tailored role configurations and EEOC-compliant photo exclusion.
 */
export async function buildAtsResumePdf(roleFocus = "general", includePhoto = false) {
  const photo = includePhoto ? await loadPhoto().catch(() => null) : null;
  const doc = new jsPDF({ unit: "pt", format: "a4", compress: false });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const M = 36;
  const CW = pageW - M * 2;
  const BOTTOM = pageH - 34;
  let y = M;

  const ink = () => doc.setTextColor(17, 17, 17);
  const grey = () => doc.setTextColor(82, 82, 88);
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
  const wrapped = (
    text,
    size,
    style = "normal",
    indent = 0,
    lh = 9.5
  ) => {
    set(size, style);
    const lines = doc.splitTextToSize(text, CW - indent);
    ensure(lines.length * lh + 2);
    doc.text(lines, M + indent, y);
    y += lines.length * lh;
  };
  const bullet = (text, size = 8.5) => {
    set(size);
    const lines = doc.splitTextToSize(text, CW - 10);
    ensure(lines.length * 9.8);
    doc.text("-", M + 2, y);
    doc.text(lines, M + 10, y);
    y += lines.length * 9.8;
  };
  const section = (title) => {
    y += 5;
    ensure(24);
    set(8.8, "bold");
    ink();
    doc.text(title.toUpperCase(), M, y);
    y += 3;
    doc.setDrawColor(255, 61, 0);
    doc.setLineWidth(1.1);
    doc.line(M, y, M + 42, y);
    doc.setDrawColor(210, 208, 200);
    doc.setLineWidth(0.5);
    doc.line(M + 42, y, pageW - M, y);
    y += 9;
  };
  const inlineSplit = (lead, rightText, size = 8.4, lh = 9.8) => {
    ensure(lh);
    set(size, "bold");
    ink();
    doc.text(lead, M, y);
    if (rightText) {
      set(7.8, "normal");
      grey();
      doc.text(rightText, pageW - M, y, { align: "right" });
    }
    y += lh;
  };

  // Header geometry
  const PHOTO = 60;
  const HEADER_W = photo ? CW - PHOTO - 14 : CW;

  set(19, "bold");
  ink();
  doc.text(profile.name, M, y + 12);
  y += 24;
  set(9.6);
  const titleLines = doc.splitTextToSize(profile.title, HEADER_W);
  doc.text(titleLines, M, y);
  y += titleLines.length * 12;
  set(8.2);
  grey();
  const contact = doc.splitTextToSize(
    `${profile.location}  |  ${profile.phone}  |  ${profile.email}`,
    HEADER_W
  );
  doc.text(contact, M, y);
  y += contact.length * 9.4;

  const siteLabel = "mangalamgaud.pages.dev";
  const sep = "  |  ";
  const ghLabel = "github.com/mangalam-gaud";
  doc.textWithLink(siteLabel, M, y, { url: "https://mangalamgaud.pages.dev" });
  const x1 = M + doc.getTextWidth(siteLabel);
  doc.text(sep, x1, y);
  const x2 = x1 + doc.getTextWidth(sep);
  doc.textWithLink(ghLabel, x2, y, { url: profile.github });
  const x3 = x2 + doc.getTextWidth(ghLabel);
  doc.text(sep, x3, y);
  doc.textWithLink("LinkedIn", x3 + doc.getTextWidth(sep), y, { url: profile.linkedin });
  y += 9.4;

  if (photo) {
    doc.addImage(photo, "PNG", pageW - M - PHOTO, 30, PHOTO, PHOTO);
    doc.setDrawColor(24, 24, 28);
    doc.setLineWidth(0.6);
    doc.rect(pageW - M - PHOTO, 30, PHOTO, PHOTO);
  }

  y = Math.max(y, photo ? 30 + PHOTO : 0) + 8;
  doc.setDrawColor(20, 20, 24);
  doc.setLineWidth(1);
  doc.line(M, y, pageW - M, y);
  y += 9;

  // Summary
  section("Summary");
  ink();
  wrapped(ROLE_SUMMARIES[roleFocus] || profile.resumeSummary, 8.4);

  // Ordered Skills
  const orderedSkills = (ROLE_SKILL_ORDER[roleFocus] || ROLE_SKILL_ORDER.general)
    .map((cat) => skills.find((s) => s.category === cat))
    .filter(Boolean);

  section("Technical Skills");
  ink();
  orderedSkills.forEach((group) => {
    set(8.0, "bold");
    const lead = `${group.category}: `;
    const leadW = doc.getTextWidth(lead);
    set(8.0);
    const lines = doc.splitTextToSize(group.items.join(", "), CW - leadW);
    ensure(lines.length * 9.2);
    set(8.0, "bold");
    doc.text(lead, M, y);
    set(8.0);
    doc.text(lines, M + leadW, y);
    y += lines.length * 9.2;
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
    set(8.5, "bold");
    const headingLines = doc.splitTextToSize(`${p.title} \u2014 ${p.subtitle}`, CW);
    set(7.6);
    const stack = doc.splitTextToSize(`${p.stack.join(", ")}  |  ${p.facts}`, CW);
    ensure(headingLines.length * 9.2 + stack.length * 8.4 + 12);

    set(8.5, "bold");
    ink();
    const projectUrl = ("demo" in p && p.demo) || p.link;
    if (projectUrl) {
      headingLines.forEach((line, lineIdx) => {
        doc.textWithLink(line, M, y + lineIdx * 9.2, { url: projectUrl });
      });
    } else {
      doc.text(headingLines, M, y);
    }
    y += headingLines.length * 9.2;

    set(7.6);
    grey();
    doc.text(stack, M, y);
    y += stack.length * 8.4 + 1;
    ink();
    const bulletLimit = idx === 0 ? 3 : 2;
    p.highlights.slice(0, bulletLimit).forEach((h) => bullet(h, 8.2));
    y += 1.5;
  });

  // Experience (top 4 relevant technical/teaching roles for 1-page fit)
  section("Experience");
  ink();
  experience.slice(0, 4).forEach((exp) => {
    inlineSplit(`${exp.role}  |  ${exp.org}`, exp.period, 8.3, 9.4);
    wrapped(exp.description, 8.0, "normal", 0, 9.1);
    y += 2;
  });

  // Education (Primary degree + compact secondary line)
  section("Education");
  ink();
  const primaryEdu = education[0];
  if (primaryEdu) {
    inlineSplit(`${primaryEdu.degree} — ${primaryEdu.org}`, primaryEdu.period, 8.3, 9.4);
    const marks = primaryEdu.semesters
      ? `SGPA — ${primaryEdu.semesters
          .map((s) => `${s.label.replace("Semester", "Sem")} : ${s.sgpa.toFixed(2)}`)
          .join("  ·  ")}${primaryEdu.note ? `  ·  ${primaryEdu.note}` : ""}`
      : primaryEdu.details;
    wrapped(marks, 7.9, "normal", 0, 9.0);
    y += 1.5;
  }
  const secondaryEdu = education.slice(1);
  if (secondaryEdu.length) {
    const secLine = secondaryEdu.map((e) => `${e.degree} (${e.period}): ${e.details}, ${e.org}`).join("  |  ");
    grey();
    wrapped(secLine, 7.7, "normal", 0, 8.8);
    ink();
  }

  // Awards (top 3 engineering awards)
  section("Awards & Recognition");
  ink();
  awards.slice(0, 3).forEach((a) => bullet(a, 8.0));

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
    bullet(`Completed: ${completedCerts.join(" · ")}`, 7.8);
  }
  if (pursuingCerts.length) {
    bullet(`Pursuing: ${pursuingCerts.join(" · ")}`, 7.8);
  }

  doc.setProperties({
    title: `${profile.name} — Resume (${roleFocus})`,
    author: profile.name,
    subject: `Curriculum Vitae — ${roleFocus.toUpperCase()} Focus`,
    creator: "mangalamgaud.pages.dev",
  });

  return doc;
}
