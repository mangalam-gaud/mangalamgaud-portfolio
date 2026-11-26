"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Printer,
  Download,
  ArrowLeft,
  UserCheck,
  Copy,
  Check,
} from "lucide-react";
import {
  profile,
  skills,
  projects,
  experience,
  education,
  awards,
  certifications,
} from "@/data.js";
import {
  buildAtsResumePdf,
  ROLE_PROJECT_IDS,
  ROLE_SKILL_ORDER,
  ROLE_METADATA,
  ROLE_SUMMARIES,
} from "@/lib/atsResume.js";
import { playClick } from "@/lib/sound.js";
import { ResumeDownloadModal } from "@/components/ResumeDownloadModal.jsx";

export default function Resume() {
  const [roleFocus, setRoleFocus] = useState("general");
  const [includePhoto, setIncludePhoto] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedProjectIds = ROLE_PROJECT_IDS[roleFocus] || ROLE_PROJECT_IDS.general;
  const tailoredProjects = selectedProjectIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);

  const orderedSkillCategories = ROLE_SKILL_ORDER[roleFocus] || ROLE_SKILL_ORDER.general;
  const orderedSkills = orderedSkillCategories
    .map((cat) => skills.find((s) => s.category === cat))
    .filter(Boolean);

  const handleCopyPlainText = async () => {
    playClick();
    const lines = [
      profile.name,
      profile.title,
      `${profile.location} | ${profile.phone} | ${profile.email}`,
      `https://mangalamgaud.vercel.app | ${profile.github} | ${profile.linkedin}`,
      "",
      "PROFESSIONAL SUMMARY",
      profile.resumeSummary,
      "",
      `TECHNICAL SKILLS (${roleFocus.toUpperCase()} FOCUS)`,
      ...orderedSkills.map((g) => `${g.category}: ${g.items.join(", ")}`),
      "",
      "SELECTED ENGINEERED SYSTEMS",
      ...tailoredProjects.flatMap((p) => [
        `${p.title} — ${p.subtitle} (${p.facts})`,
        `Stack: ${p.stack.join(", ")}`,
        ...p.highlights.map((h) => `- ${h}`),
        "",
      ]),
      "EXPERIENCE & LEADERSHIP",
      ...experience.map((e) => `${e.role} | ${e.org} (${e.period})\n${e.description}`),
      "",
      "EDUCATION",
      ...education.map((ed) => {
        const line = `${ed.degree} — ${ed.org} (${ed.period})`;
        if (!ed.semesters) return `${line}\n${ed.details}`;
        const sgpaLine = `SGPA — ${ed.semesters
          .map((s) => `${s.label.replace("Semester", "Sem")} : ${s.sgpa.toFixed(2)}`)
          .join(" · ")}${ed.note ? ` · ${ed.note}` : ""}`;
        return `${line}\n${sgpaLine}`;
      }),
      "",
      "AWARDS & CERTIFICATIONS",
      ...awards.map((a) => `- ${a}`),
      ...certifications.map((c) => `- ${c.name} — ${c.issuer}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  const handleQuickDownload = async () => {
    setDownloading(true);
    try {
      const doc = await buildAtsResumePdf(roleFocus, includePhoto);
      doc.save(`Mangalam-Gaud-Resume-${roleFocus.toUpperCase()}.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mx-auto min-h-dvh w-full max-w-4xl px-4 pb-28 pt-28 sm:px-6 lg:pt-32">
      {/* Top Controls Bar (Hidden during print) */}
      <div className="print:hidden mb-8 flex flex-col gap-4 rounded-[4px] border border-[#121210] bg-[#f6f3ed] p-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 font-mono text-xs font-bold text-[#121210] transition-colors hover:text-[#ff3d00]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Overview</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-putty flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save PDF</span>
          </button>

          <button
            type="button"
            onClick={handleQuickDownload}
            disabled={downloading}
            className="btn-signal flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            <span>{downloading ? "Generating..." : "Download PDF"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              setIncludePhoto((p) => !p);
            }}
            className={`flex items-center gap-1.5 rounded-[4px] border px-3 py-2 font-mono text-xs font-bold transition-all ${
              includePhoto
                ? "border-[#121210] bg-[#ff3d00] text-white"
                : "border-[#d5d0c5] bg-[#ebe8e2] text-[#474741] hover:text-[#121210]"
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            <span>{includePhoto ? "Photo: ON" : "Photo: OFF"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyPlainText}
            className="btn-putty flex items-center gap-1.5 px-3 py-2 font-mono text-xs font-bold"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#ff3d00]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied Text" : "Copy Plain Text"}</span>
          </button>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn-putty px-3 py-2 font-mono text-xs font-bold"
          >
            Format Options
          </button>
        </div>
      </div>

      {/* Role Switcher Pill Bar (Hidden during print) */}
      <div className="print:hidden mb-8 flex flex-wrap items-center gap-2 rounded-[4px] border border-[#d5d0c5] bg-[#ebe8e2] p-2">
        <span className="px-2 font-mono text-[11px] uppercase tracking-wider text-[#474741] font-bold">
          Role Lens:
        </span>
        {Object.entries(ROLE_METADATA).map(([key, meta]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              playClick();
              setRoleFocus(key);
            }}
            className={`rounded-[3px] px-3.5 py-1.5 font-mono text-xs font-bold transition-all ${
              roleFocus === key
                ? "bg-[#121210] text-[#f2efe9]"
                : "text-[#474741] hover:text-[#121210] hover:bg-[#e3dec3]"
            }`}
          >
            {meta.label}
          </button>
        ))}
      </div>

      {/* The Printable ATS Document Sheet */}
      <article className="rounded-[4px] border border-[#121210] bg-white text-zinc-900 p-5 sm:p-12 shadow-[0_4px_0_#121210] break-words print:border-none print:p-0 print:shadow-none print:bg-transparent">
        {/* Header */}
        <header className="border-b-2 border-zinc-900 pb-5">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="font-display text-3xl font-black tracking-tight text-zinc-950 sm:text-4xl">
                {profile.name}
              </h1>
              <p className="mt-1 font-mono text-sm font-bold uppercase tracking-wider text-[#cc3100]">
                {profile.title}
              </p>
              <p className="mt-1.5 font-mono text-xs text-zinc-600">
                {profile.location} &bull; {profile.phone} &bull; {profile.email}
              </p>
              <div className="mt-2 flex flex-wrap gap-3 font-mono text-xs text-zinc-700">
                <a
                  href="https://mangalamgaud.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline hover:text-[#ff3d00]"
                >
                  mangalamgaud.vercel.app
                </a>
                <span>&bull;</span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#ff3d00]"
                >
                  github.com/mangalam-gaud
                </a>
                <span>&bull;</span>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#ff3d00]"
                >
                  linkedin.com/in/mangalam-gaud
                </a>
              </div>
            </div>

            {includePhoto && (
              <img
                src="/avatar.png"
                alt={profile.name}
                className="h-20 w-20 rounded-lg border border-zinc-400 object-cover shrink-0 print:h-16 print:w-16"
              />
            )}
          </div>
        </header>

        {/* 1. Summary & Key Impact */}
        <section className="mt-6">
          <h2 className="border-b-2 border-[#ff3d00] pb-1 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950">
            Summary
          </h2>
          <p className="mt-2.5 font-sans text-[13px] leading-relaxed text-zinc-800 print:text-[11px] print:leading-snug">
            {ROLE_SUMMARIES[roleFocus] || profile.resumeSummary}
          </p>
          <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10.5px] font-bold text-zinc-800">
            <span className="rounded-[2px] border border-zinc-300 bg-zinc-100 px-2 py-0.5">
              Peak 9.01 SGPA · 8.11 Avg · Rank 1 (B.Sc. IT)
            </span>
            <span className="rounded-[2px] border border-zinc-300 bg-zinc-100 px-2 py-0.5">
              10,000+ Daily LMS Learners
            </span>
            <span className="rounded-[2px] border border-zinc-300 bg-zinc-100 px-2 py-0.5">
              Sub-GHz LoRa 865 MHz · ESP32 · RP2040
            </span>
            <span className="rounded-[2px] border border-zinc-300 bg-zinc-100 px-2 py-0.5">
              CIIE 1st Place &amp; Avishkar 2025 Finalist
            </span>
          </div>
        </section>

        {/* 2. Technical Skills */}
        <section className="mt-6">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950">
            Technical Skills ({roleFocus.toUpperCase()} Focus)
          </h2>
          <div className="mt-2 space-y-1.5 text-xs text-zinc-800">
            {orderedSkills.map((grp) => (
              <div key={grp.category} className="flex flex-wrap gap-1">
                <span className="font-bold font-mono text-zinc-950">{grp.category}:</span>
                <span className="text-zinc-700">{grp.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Projects */}
        <section className="mt-6">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950">
            Projects
          </h2>
          <div className="mt-3 space-y-4 print:space-y-2.5">
            {tailoredProjects.slice(0, 3).map((p, idx) => (
              <div key={p.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="font-display text-xs font-bold text-zinc-950">
                    {p.title} &mdash; <span className="font-normal text-zinc-700">{p.subtitle}</span>
                  </h3>
                  <span className="font-mono text-[10px] text-zinc-500 font-semibold">{p.facts}</span>
                </div>
                <p className="font-mono text-[10.5px] text-zinc-600">
                  {p.stack.join(", ")}
                </p>
                <ul className="mt-1.5 space-y-1 list-disc pl-4 text-[12.5px] leading-relaxed text-zinc-800 print:text-[10.5px] print:leading-snug">
                  {p.highlights.slice(0, idx === 0 ? 3 : 2).map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Experience */}
        <section className="mt-6">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950">
            Experience
          </h2>
          <div className="mt-3 space-y-3 print:space-y-2">
            {experience.slice(0, 4).map((exp, idx) => (
              <div key={idx}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="font-display text-xs font-bold text-zinc-950">
                    {exp.role} &bull; <span className="font-semibold text-zinc-700">{exp.org}</span>
                  </h3>
                  <span className="font-mono text-[10px] text-zinc-500">{exp.period}</span>
                </div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-zinc-700 print:text-[10.5px] print:leading-snug">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Education & Academic Honors */}
        <section className="mt-6">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950">
            Education
          </h2>
          <div className="mt-3 space-y-2">
            {education.map((edu, idx) => (
              <div key={idx}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="font-display text-xs font-bold text-zinc-950">
                    {edu.degree} &mdash; {edu.org}
                  </h3>
                  <span className="font-mono text-[10px] text-zinc-500">{edu.period}</span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-700">
                  {edu.semesters
                    ? `SGPA — ${edu.semesters.map((s) => `${s.label.replace("Semester", "Sem")} : ${s.sgpa.toFixed(2)}`).join("  ·  ")}${
                        edu.note ? `  ·  ${edu.note}` : ""
                      }`
                    : edu.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Awards & Recognition */}
        <section className="mt-6">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950">
            Awards &amp; Recognition
          </h2>
          <ul className="mt-2 list-disc pl-4 text-[12.5px] leading-relaxed text-zinc-800 space-y-1">
            {awards.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </section>

        {/* 7. Certifications */}
        <section className="mt-6">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950">
            Certifications
          </h2>
          <ul className="mt-2 list-disc pl-4 text-[12.5px] leading-relaxed text-zinc-800 space-y-1">
            {certifications.map((c, i) => (
              <li key={i}>
                <strong>{c.name}</strong> &mdash; {c.issuer}
                {c.status === "pursuing" ? " (pursuing)" : ""}
              </li>
            ))}
          </ul>
        </section>
      </article>

      <ResumeDownloadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
