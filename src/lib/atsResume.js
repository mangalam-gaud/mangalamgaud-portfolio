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
  security: ["mg-fi", "samadhanpoint-web", "datatransfer"],
  fullstack: ["restromart", "mangaudfoodhelp", "kes-lms"],
  iot: ["drishtipath", "stratavex", "mg-fi"],
  database: ["restromart", "kes-lms", "stratavex"],
};

export const ROLE_HEADLINES = {
  general: "Software, Full-Stack & Embedded Systems Engineer",
  security: "Cybersecurity & Systems Engineer | Wireless Auditing, Cryptography & RBAC",
  fullstack: "Full-Stack Software Engineer | React, TypeScript, Node.js & PostgreSQL",
  iot: "Embedded IoT & Hardware Systems Engineer | ESP32, RP2040 & Sub-GHz LoRa",
  database: "Database & Backend Engineer | PostgreSQL, PostGIS, Redis & Data Systems",
};

export const ROLE_SUMMARIES = {
  general:
    "B.Sc. IT engineer in Mumbai (8.11/10 Avg, 9.01 Peak SGPA) focused on full-stack web systems and production databases. Shipped multi-portal React, TypeScript, Express, and PostgreSQL platforms with real-time SSE/WebSockets and automated testing.",
  security:
    "Security-focused B.Sc. IT developer working with Kali Linux, Python, AES-256-GCM, WebRTC, and RBAC hardening. Built automated 802.11 wireless auditing loops, air-gapped encrypted optical transfer, and zero-persistence P2P messaging.",
  fullstack:
    "Full-stack React, TypeScript, Node.js, Express, and PostgreSQL/Redis developer (8.11/10 Avg SGPA). Built B2B procurement PWAs with live SSE/WebSocket updates, 3-portal RBAC college platforms, and multilingual civic grievance systems.",
  iot:
    "Embedded IoT & hardware systems lead working with ESP32, RP2040, Sub-GHz LoRa (SX127x), BLE, and VL53L1X Time-of-Flight sensors. Led Drishtipath assistive navigation and Stratavex underground mine LoRa mesh monitoring.",
  database:
    "Database-oriented B.Sc. IT developer experienced with PostgreSQL, PostGIS, Neon, Redis, MySQL, MongoDB, and Oracle SQL. Designed normalized 15+ table schemas, spatial telemetry pipelines, Redis caching, and automated backups.",
};

export const ROLE_SKILL_ORDER = {
  general: ["Programming", "Embedded & IoT", "Web & Backend", "Databases", "Security", "Linux & Networking", "Cloud & Tools"],
  security: ["Security", "Linux & Networking", "Programming", "Web & Backend", "Databases", "Cloud & Tools"],
  fullstack: ["Web & Backend", "Programming", "Databases", "Cloud & Tools", "Security", "Linux & Networking"],
  iot: ["Embedded & IoT", "Programming", "Linux & Networking", "Databases", "Security", "Cloud & Tools"],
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

const PDF_EXPERIENCE_ROLES = [
  "Team Lead",
  "Technical & Academic Tutor",
  "Core Organising Committee Member",
];

const ROLE_CERT_ORDER = {
  general: [
    "Project Management (Elite)",
    "DevOps Essentials",
    "Google Cloud Skills Labs (ADK, Go Cloud Run, Ops Agent)",
    "Ethical Hacker",
    "Security Analyst",
  ],
  security: [
    "Ethical Hacker",
    "Security Analyst",
    "Ethical Hacking",
    "DevOps Essentials",
    "Google Cloud Skills Labs (ADK, Go Cloud Run, Ops Agent)",
  ],
  fullstack: [
    "Project Management (Elite)",
    "DevOps Essentials",
    "Google Cloud Skills Labs (ADK, Go Cloud Run, Ops Agent)",
    "Security Analyst",
    "Ethical Hacker",
  ],
  iot: [
    "Robotics Programming & Automation",
    "Arduino Programming",
    "Project Management (Elite)",
    "DevOps Essentials",
    "Google Cloud Skills Labs (ADK, Go Cloud Run, Ops Agent)",
  ],
  database: [
    "Project Management (Elite)",
    "DevOps Essentials",
    "Google Cloud Skills Labs (ADK, Go Cloud Run, Ops Agent)",
    "Security Analyst",
    "Ethical Hacker",
  ],
};

const NOISY_TOOL_ITEMS = new Set([
  "VS Code",
  "Arduino IDE",
  "VirtualBox",
  "Apache/XAMPP",
]);

const OFFENSIVE_SECURITY_ITEMS = new Set([
  "aircrack-ng",
  "hashcat",
  "hcxtools",
  "reaver",
  "bully",
  "airodump-ng",
  "wifite",
  "bettercap",
  "monitor mode",
  "packet injection",
  "MAC randomisation",
]);

const SECURITY_TRACK_NOISE = new Set([
  "wifite",
  "bettercap",
  "hcxtools",
  "monitor mode",
  "packet injection",
  "MAC randomisation",
]);

const RELEVANT_COURSEWORK =
  "Network Security, Operating Systems, Data Structures, Computer Networks, Core & Advanced Java, Cloud Computing, Embedded Systems";

/**
 * Normalizes any string to safe WinAnsi characters for Type1 Helvetica PDF streams.
 */
export function sanitizeWinAnsi(value) {
  if (value == null) return "";
  return String(value)
    .replace(/\u00D7/g, "x")
    .replace(/\u2192/g, "->")
    .replace(/\u2190/g, "<-")
    .replace(/\u2265/g, ">=")
    .replace(/\u2264/g, "<=")
    .replace(/\u00B1/g, "+/-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2026/g, "...")
    .replace(/\u2022/g, "-")
    .replace(/[^\x20-\x7E\xA0-\xFF\u2013\u2014]/g, "");
}

export function getResumeExperience() {
  const curated = PDF_EXPERIENCE_ROLES.map((role) =>
    experience.find((e) => e.role === role)
  ).filter(Boolean);
  return curated.length ? curated : experience.slice(0, 3);
}

function getFilteredSkills(role) {
  const order = ROLE_SKILL_ORDER[role] || ROLE_SKILL_ORDER.general;
  return order
    .map((cat) => skills.find((s) => s.category === cat))
    .filter(Boolean)
    .map((group) => {
      let items = group.items;
      if (group.category === "Cloud & Tools") {
        items = items.filter((item) => !NOISY_TOOL_ITEMS.has(item));
      } else if (group.category === "Security") {
        const blocked = role === "security" ? SECURITY_TRACK_NOISE : OFFENSIVE_SECURITY_ITEMS;
        items = items.filter((item) => !blocked.has(item));
      }
      return {
        category: group.category,
        items,
        text: items.join(", "),
      };
    })
    .filter((group) => group.items.length > 0);
}

function getCuratedProjects(role) {
  const selectedIds = ROLE_PROJECT_IDS[role] || ROLE_PROJECT_IDS.general;
  const tailored = selectedIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);
  const chosen = (tailored.length ? tailored : resumeProjects).slice(0, 3);

  return chosen.map((p, idx) => {
    const order = p.roleHighlightOrder?.[role];
    const orderedHighlights = Array.isArray(order)
      ? order.map((i) => p.highlights[i]).filter(Boolean)
      : p.highlights;
    const bulletLimit = idx === 0 ? 3 : 2;
    return {
      id: p.id,
      title: p.title,
      subtitle: p.subtitle,
      year: p.year || "",
      stack: p.stack,
      facts: p.facts,
      githubUrl: p.link,
      liveUrl: p.demo || null,
      highlights: orderedHighlights.slice(0, bulletLimit),
    };
  });
}

function getCuratedCertifications(role) {
  const eligible = certifications.filter(
    (c) => c.showInResume !== false && c.status !== "pursuing"
  );
  const preferredOrder = ROLE_CERT_ORDER[role] || ROLE_CERT_ORDER.general;
  const prioritized = preferredOrder
    .map((name) => eligible.find((c) => c.name === name))
    .filter(Boolean);
  const remaining = eligible.filter((c) => !prioritized.includes(c));
  return [...prioritized, ...remaining].slice(0, 5).map((c) => ({
    name: c.name,
    issuer: c.issuer,
    label: `${c.name} (${c.issuer})`,
  }));
}

/**
 * Single source of truth for /resume DOM preview, @media print, Copy Plain Text,
 * and buildAtsResumePdf().
 */
export function buildResumeViewModel(roleFocus = "general", includePhoto = false) {
  const role = ROLE_PROJECT_IDS[roleFocus] ? roleFocus : "general";
  const primaryEdu = education[0];
  const sgpaText = primaryEdu?.semesters
    ? `SGPA: ${primaryEdu.semesters
        .map((s) => `${s.label.replace("Semester", "Sem")}: ${s.sgpa.toFixed(2)}`)
        .join(" \u00b7 ")}`
    : primaryEdu?.details || "";

  return {
    roleFocus: role,
    includePhoto: Boolean(includePhoto),
    meta: ROLE_METADATA[role],
    header: {
      name: profile.name,
      headline: ROLE_HEADLINES[role] || ROLE_HEADLINES.general,
      subline: "B.Sc. IT Expected 2027 \u00b7 8.11/10 Avg SGPA (9.01 Peak) \u00b7 Mumbai, India",
      location: "Mumbai, India",
      phone: profile.phone,
      email: profile.email,
      links: {
        email: { label: profile.email, url: `mailto:${profile.email}` },
        phone: { label: profile.phone, url: `tel:${profile.phone.replace(/\s+/g, "")}` },
        portfolio: { label: "mangalamgaud.pages.dev", url: "https://mangalamgaud.pages.dev" },
        github: { label: "github.com/mangalam-gaud", url: profile.github },
        linkedin: { label: "linkedin.com/in/mangalam-gaud", url: profile.linkedin },
      },
    },
    education: {
      degree: primaryEdu?.degree || "B.Sc. Information Technology (TY)",
      org: primaryEdu?.org || "K.E.S. Shroff College, Mumbai",
      period: primaryEdu?.period || "Expected 2027",
      sgpaText,
      coursework: RELEVANT_COURSEWORK,
    },
    skills: getFilteredSkills(role),
    projects: getCuratedProjects(role),
    experience: getResumeExperience().map((exp) => ({
      role: exp.role,
      org: exp.org,
      period: exp.period,
      bullets: [exp.description],
    })),
    awards: awards.slice(0, 4),
    certifications: getCuratedCertifications(role),
  };
}

export function formatResumePlainText(vm) {
  const { header, education: edu, skills: skillList, projects: projList, experience: expList } = vm;
  const lines = [
    header.name,
    header.headline,
    header.subline,
    `${header.links.email.label} | ${header.links.phone.label} | ${header.links.portfolio.url} | ${header.links.github.url} | ${header.links.linkedin.url}`,
    "",
    "EDUCATION",
    `${edu.degree} — ${edu.org} (${edu.period})`,
    edu.sgpaText,
    `Relevant Coursework: ${edu.coursework}`,
    "",
    "TECHNICAL SKILLS",
    ...skillList.map((g) => `${g.category}: ${g.text}`),
    "",
    "PROJECTS",
    ...projList.flatMap((p) => [
      `${p.title} · ${p.subtitle} (${p.year})`,
      `Stack: ${p.stack.join(", ")} | GitHub: ${p.githubUrl}${p.liveUrl ? ` | Live: ${p.liveUrl}` : ""}`,
      ...p.highlights.map((h) => `- ${h}`),
      "",
    ]),
    "EXPERIENCE & LEADERSHIP",
    ...expList.flatMap((e) => [
      `${e.role} | ${e.org} (${e.period})`,
      ...e.bullets.map((b) => `- ${b}`),
    ]),
    "",
    "AWARDS & RECOGNITION",
    ...vm.awards.map((a) => `- ${a}`),
    "",
    "CERTIFICATIONS",
    ...vm.certifications.map((c) => `- ${c.label}`),
  ];
  return lines.join("\n");
}

async function fetchAsJpegDataUrl(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Portrait not available");
  const blob = await response.blob();
  if (typeof createImageBitmap !== "function" || typeof document === "undefined") {
    throw new Error("Canvas image encoding unavailable");
  }

  const bitmap = await createImageBitmap(blob);
  const size = 224;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Canvas context unavailable");
  }
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  const scale = Math.max(size / bitmap.width, size / bitmap.height);
  const drawW = bitmap.width * scale;
  const drawH = bitmap.height * scale;
  const offsetX = (size - drawW) / 2;
  const offsetY = 0;
  ctx.drawImage(bitmap, offsetX, offsetY, drawW, drawH);
  bitmap.close();
  return { data: canvas.toDataURL("image/jpeg", 0.88), format: "JPEG" };
}

function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makePngChunk(type, data) {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length, false);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)), false);
  return out;
}

/**
 * Downsamples an 8-bit RGB non-interlaced PNG 2x (400x400 -> 200x200) in pure Node
 * so Node-generated Photo PDFs stay well under the 100 KB budget.
 */
async function downsampleRgbPng2x(pngBytes, zlib) {
  const view = new DataView(pngBytes.buffer, pngBytes.byteOffset, pngBytes.byteLength);
  let pos = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idatParts = [];

  while (pos < pngBytes.length) {
    const len = view.getUint32(pos, false);
    const type = String.fromCharCode(
      pngBytes[pos + 4],
      pngBytes[pos + 5],
      pngBytes[pos + 6],
      pngBytes[pos + 7]
    );
    const payload = pngBytes.subarray(pos + 8, pos + 8 + len);
    if (type === "IHDR") {
      width = view.getUint32(pos + 8, false);
      height = view.getUint32(pos + 12, false);
      bitDepth = payload[8];
      colorType = payload[9];
    } else if (type === "IDAT") {
      idatParts.push(payload);
    } else if (type === "IEND") {
      break;
    }
    pos += 12 + len;
  }

  if (bitDepth !== 8 || colorType !== 2 || width < 2 || height < 2) {
    return pngBytes;
  }

  const totalIdatLen = idatParts.reduce((sum, p) => sum + p.length, 0);
  const rawCompressed = new Uint8Array(totalIdatLen);
  let idatOffset = 0;
  for (const p of idatParts) {
    rawCompressed.set(p, idatOffset);
    idatOffset += p.length;
  }
  const raw = zlib.inflateSync(rawCompressed);
  const bpp = 3;
  const stride = width * bpp;
  const pixels = new Uint8Array(height * stride);

  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + stride);
    const filter = raw[rowStart];
    const outRow = y * stride;
    const prevRow = (y - 1) * stride;
    for (let x = 0; x < stride; x++) {
      const val = raw[rowStart + 1 + x];
      const a = x >= bpp ? pixels[outRow + x - bpp] : 0;
      const b = y > 0 ? pixels[prevRow + x] : 0;
      const c = y > 0 && x >= bpp ? pixels[prevRow + x - bpp] : 0;
      let recon = val;
      if (filter === 1) recon = (val + a) & 0xff;
      else if (filter === 2) recon = (val + b) & 0xff;
      else if (filter === 3) recon = (val + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) recon = (val + paethPredictor(a, b, c)) & 0xff;
      pixels[outRow + x] = recon;
    }
  }

  const newW = Math.floor(width / 2);
  const newH = Math.floor(height / 2);
  const newStride = newW * bpp;
  const scanlines = new Uint8Array(newH * (1 + newStride));
  for (let ny = 0; ny < newH; ny++) {
    const dstRow = ny * (1 + newStride);
    scanlines[dstRow] = 1; // Sub filter for tighter zlib compression
    const sy0 = ny * 2 * stride;
    const sy1 = (ny * 2 + 1) * stride;
    for (let nx = 0; nx < newW; nx++) {
      const sx0 = nx * 2 * bpp;
      const sx1 = (nx * 2 + 1) * bpp;
      for (let ch = 0; ch < bpp; ch++) {
        const avg = Math.round(
          (pixels[sy0 + sx0 + ch] +
            pixels[sy0 + sx1 + ch] +
            pixels[sy1 + sx0 + ch] +
            pixels[sy1 + sx1 + ch]) /
            4
        );
        const left =
          nx > 0
            ? Math.round(
                (pixels[sy0 + (nx * 2 - 2) * bpp + ch] +
                  pixels[sy0 + (nx * 2 - 1) * bpp + ch] +
                  pixels[sy1 + (nx * 2 - 2) * bpp + ch] +
                  pixels[sy1 + (nx * 2 - 1) * bpp + ch]) /
                  4
              )
            : 0;
        scanlines[dstRow + 1 + nx * bpp + ch] = (avg - left) & 0xff;
      }
    }
  }

  const ihdr = new Uint8Array(13);
  const ihdrView = new DataView(ihdr.buffer);
  ihdrView.setUint32(0, newW, false);
  ihdrView.setUint32(4, newH, false);
  ihdr[8] = 8;
  ihdr[9] = 2;
  const compressed = zlib.deflateSync(scanlines, { level: 9 });
  const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdrChunk = makePngChunk("IHDR", ihdr);
  const idatChunk = makePngChunk("IDAT", new Uint8Array(compressed));
  const iendChunk = makePngChunk("IEND", new Uint8Array(0));
  const out = new Uint8Array(sig.length + ihdrChunk.length + idatChunk.length + iendChunk.length);
  let outOffset = 0;
  for (const part of [sig, ihdrChunk, idatChunk, iendChunk]) {
    out.set(part, outOffset);
    outOffset += part.length;
  }
  return out;
}

async function loadPhotoNode() {
  const fsName = "node:fs/promises";
  const pathName = "node:path";
  const zlibName = "node:zlib";
  const { readFile } = await import(/* @vite-ignore */ fsName);
  const { resolve } = await import(/* @vite-ignore */ pathName);
  const zlib = await import(/* @vite-ignore */ zlibName);
  const cwd = globalThis.process?.cwd?.() || ".";
  const fileBuf = await readFile(resolve(cwd, "public/avatar.png"));
  const compact = await downsampleRgbPng2x(new Uint8Array(fileBuf), zlib.default || zlib);
  return { data: compact, format: "PNG" };
}

async function loadPhoto() {
  if (typeof window === "undefined") {
    return loadPhotoNode();
  }
  try {
    return await fetchAsJpegDataUrl("/mangalam-gaud.webp");
  } catch {
    return fetchAsJpegDataUrl("/avatar.png");
  }
}

/**
 * 2026 ATS-Compliant & Human-Readable Single-Column PDF Resume Builder.
 * Supports 5 tailored engineering tracks and optional portrait toggle.
 */
export async function buildAtsResumePdf(roleFocus = "general", includePhoto = false) {
  const vm = buildResumeViewModel(roleFocus, includePhoto);
  const photo = includePhoto ? await loadPhoto().catch(() => null) : null;

  const doc = new jsPDF({ unit: "pt", format: "a4", compress: true });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const M = 40;
  const CW = pageW - M * 2;
  const BOTTOM = pageH - 34;
  let y = M;

  const ink = () => doc.setTextColor(18, 18, 16);
  const grey = () => doc.setTextColor(72, 72, 68);
  const linkColor = () => doc.setTextColor(32, 64, 118);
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
  const textSafe = (str) => sanitizeWinAnsi(str);

  const wrapped = (text, size, style = "normal", indent = 0, lh = 11.4) => {
    set(size, style);
    const lines = doc.splitTextToSize(textSafe(text), CW - indent);
    ensure(lines.length * lh);
    doc.text(lines, M + indent, y);
    y += lines.length * lh;
  };

  const bullet = (text, size = 9.2, lh = 11.1) => {
    set(size, "normal");
    const lines = doc.splitTextToSize(textSafe(text), CW - 12);
    ensure(lines.length * lh);
    doc.text("-", M + 2, y);
    doc.text(lines, M + 12, y);
    y += lines.length * lh;
  };

  const section = (title) => {
    y += 6.5;
    ensure(24);
    set(10.0, "bold");
    ink();
    doc.text(textSafe(title.toUpperCase()), M, y);
    y += 3.2;
    doc.setDrawColor(18, 18, 16);
    doc.setLineWidth(0.75);
    doc.line(M, y, pageW - M, y);
    y += 11.5;
  };

  const inlineSplit = (lead, rightText, size = 9.6, lh = 11.5) => {
    ensure(lh);
    set(size, "bold");
    ink();
    doc.text(textSafe(lead), M, y);
    if (rightText) {
      set(9.0, "normal");
      grey();
      doc.text(textSafe(rightText), pageW - M, y, { align: "right" });
    }
    y += lh;
  };

  const drawLinkedText = (label, x, baselineY, url) => {
    const clean = textSafe(label);
    linkColor();
    doc.textWithLink(clean, x, baselineY, { url });
    const w = doc.getTextWidth(clean);
    doc.setDrawColor(32, 64, 118);
    doc.setLineWidth(0.4);
    doc.line(x, baselineY + 1.2, x + w, baselineY + 1.2);
    return w;
  };

  // Header
  const PHOTO = 56;
  const HEADER_W = photo ? CW - PHOTO - 16 : CW;

  set(18.5, "bold");
  ink();
  const nameLines = doc.splitTextToSize(textSafe(vm.header.name), HEADER_W);
  doc.text(nameLines, M, y + 12);
  y += nameLines.length * 19 + 4;

  set(9.8, "bold");
  doc.setTextColor(184, 44, 0);
  const headlineLines = doc.splitTextToSize(textSafe(vm.header.headline), HEADER_W);
  doc.text(headlineLines, M, y);
  y += headlineLines.length * 11.6;

  set(9.2, "normal");
  grey();
  const subLines = doc.splitTextToSize(textSafe(vm.header.subline), HEADER_W);
  doc.text(subLines, M, y);
  y += subLines.length * 11.0;

  // Contact row 1: Email (mailto:) | Phone (tel:)
  set(9.2, "normal");
  const sep = "  |  ";
  let cx = M;
  cx += drawLinkedText(vm.header.links.email.label, cx, y, vm.header.links.email.url);
  grey();
  doc.text(sep, cx, y);
  cx += doc.getTextWidth(sep);
  drawLinkedText(vm.header.links.phone.label, cx, y, vm.header.links.phone.url);
  y += 11.2;

  // Contact row 2: Portfolio | GitHub | LinkedIn
  cx = M;
  cx += drawLinkedText(vm.header.links.portfolio.label, cx, y, vm.header.links.portfolio.url);
  grey();
  doc.text(sep, cx, y);
  cx += doc.getTextWidth(sep);
  cx += drawLinkedText(vm.header.links.github.label, cx, y, vm.header.links.github.url);
  grey();
  doc.text(sep, cx, y);
  cx += doc.getTextWidth(sep);
  drawLinkedText(vm.header.links.linkedin.label, cx, y, vm.header.links.linkedin.url);
  y += 10.5;

  if (photo) {
    doc.addImage(photo.data, photo.format, pageW - M - PHOTO, M, PHOTO, PHOTO);
    doc.setDrawColor(213, 208, 197);
    doc.setLineWidth(0.5);
    doc.rect(pageW - M - PHOTO, M, PHOTO, PHOTO);
  }

  y = Math.max(y, photo ? M + PHOTO : 0) + 5;
  doc.setDrawColor(18, 18, 16);
  doc.setLineWidth(0.9);
  doc.line(M, y, pageW - M, y);
  y += 7;

  // 1. Education
  section("Education");
  ink();
  inlineSplit(`${vm.education.degree} · ${vm.education.org}`, vm.education.period, 9.6, 11.5);
  wrapped(vm.education.sgpaText, 9.2, "normal", 0, 11.2);
  grey();
  wrapped(`Relevant Coursework: ${vm.education.coursework}`, 9.2, "normal", 0, 11.2);
  ink();

  // 2. Technical Skills (fixed LABEL_W column)
  section("Technical Skills");
  ink();
  set(9.2, "bold");
  const LABEL_W = Math.max(
    108,
    ...vm.skills.map((g) => doc.getTextWidth(textSafe(`${g.category}:`)))
  ) + 8;

  vm.skills.forEach((group) => {
    set(9.2, "normal");
    const lines = doc.splitTextToSize(textSafe(group.text), CW - LABEL_W);
    ensure(lines.length * 11.2);
    set(9.2, "bold");
    ink();
    doc.text(textSafe(`${group.category}:`), M, y);
    set(9.2, "normal");
    doc.text(lines, M + LABEL_W, y);
    y += lines.length * 11.2;
  });

  // 3. Projects
  section("Projects");
  ink();
  vm.projects.forEach((p) => {
    set(9.6, "bold");
    const titleStr = textSafe(`${p.title} - ${p.subtitle}`);
    const yearStr = textSafe(p.year);
    const yearW = yearStr ? doc.getTextWidth(yearStr) + 10 : 0;

    set(9.2, "normal");
    const ghLabel = "[GitHub]";
    const liveLabel = "[Live]";
    const linksW =
      doc.getTextWidth(ghLabel) +
      (p.liveUrl ? doc.getTextWidth("  ") + doc.getTextWidth(liveLabel) : 0) +
      10;

    set(9.6, "bold");
    const titleMaxW = CW - yearW - linksW;
    const titleLines = doc.splitTextToSize(titleStr, titleMaxW);

    set(9.2, "italic");
    const stackLines = doc.splitTextToSize(textSafe(`${p.stack.join(", ")}  |  ${p.facts}`), CW);

    ensure(titleLines.length * 11.4 + stackLines.length * 10.8 + 14);

    set(9.6, "bold");
    ink();
    doc.text(titleLines, M, y);

    // Place [GitHub] and [Live] right after the last title line (or on first line)
    const lastLineText = titleLines[titleLines.length - 1];
    const linkStartX = M + doc.getTextWidth(lastLineText) + 8;
    const linkBaselineY = y + (titleLines.length - 1) * 11.4;
    set(9.2, "normal");
    let lx = linkStartX;
    lx += drawLinkedText(ghLabel, lx, linkBaselineY, p.githubUrl);
    if (p.liveUrl) {
      lx += 6;
      drawLinkedText(liveLabel, lx, linkBaselineY, p.liveUrl);
    }

    if (yearStr) {
      set(9.2, "normal");
      grey();
      doc.text(yearStr, pageW - M, y, { align: "right" });
    }

    y += titleLines.length * 11.4;
    set(9.2, "normal");
    grey();
    doc.text(stackLines, M, y);
    y += stackLines.length * 10.9 + 1.5;

    ink();
    p.highlights.forEach((h) => bullet(h, 9.2, 11.1));
    y += 3.0;
  });

  // 4. Experience & Leadership
  section("Experience & Leadership");
  ink();
  vm.experience.forEach((exp) => {
    inlineSplit(`${exp.role} | ${exp.org}`, exp.period, 9.5, 11.3);
    exp.bullets.forEach((b) => bullet(b, 9.2, 11.0));
    y += 1.5;
  });

  // 5. Awards & Certifications
  section("Awards & Certifications");
  ink();
  vm.awards.forEach((a) => bullet(a, 9.2, 11.0));
  y += 1.5;
  const certLine = `Certifications: ${vm.certifications.map((c) => c.label).join(" · ")}`;
  bullet(certLine, 9.2, 11.0);

  return doc;
}
