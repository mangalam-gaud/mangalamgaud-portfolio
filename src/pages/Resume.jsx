"use client";

import { useEffect, useRef, useState } from "react";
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
import { trackEvent, trackResumeDownload } from "@/lib/analytics.js";
import { ResumeDownloadModal } from "@/components/ResumeDownloadModal.jsx";

const SHORT_ROLE_LABELS = {
  general: "General",
  security: "Security",
  fullstack: "Full-Stack",
  iot: "IoT & Embedded",
  database: "Database",
};

export default function Resume() {
  const [roleFocus, setRoleFocus] = useState("general");
  const [includePhoto, setIncludePhoto] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const selectedProjectIds = ROLE_PROJECT_IDS[roleFocus] || ROLE_PROJECT_IDS.general;
  const tailoredProjects = selectedProjectIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);

  const orderedSkillCategories = ROLE_SKILL_ORDER[roleFocus] || ROLE_SKILL_ORDER.general;
  const orderedSkills = orderedSkillCategories
    .map((cat) => skills.find((s) => s.category === cat))
    .filter(Boolean);
  const resumeCertifications = certifications.filter((c) => c.showInResume !== false);

  const handleCopyPlainText = async () => {
    playClick();
    const lines = [
      profile.name,
      profile.title,
      `${profile.location} | ${profile.phone} | ${profile.email}`,
      `https://mangalamgaud.pages.dev | ${profile.github} | ${profile.linkedin}`,
      "",
      "SUMMARY",
      ROLE_SUMMARIES[roleFocus] || profile.resumeSummary,
      "",
      "TECHNICAL SKILLS",
      ...orderedSkills.map((g) => `${g.category}: ${g.items.join(", ")}`),
      "",
      "PROJECTS",
      ...tailoredProjects.slice(0, 3).flatMap((p, idx) => {
        const projectUrl = p.demo || p.link;
        return [
          `${p.title} · ${p.subtitle} (${p.facts})${projectUrl ? ` | ${projectUrl}` : ""}`,
          `Stack: ${p.stack.join(", ")}`,
          ...p.highlights.slice(0, idx === 0 ? 3 : 2).map((h) => `- ${h}`),
          "",
        ];
      }),
      "EXPERIENCE",
      ...experience.slice(0, 4).map((e) => `${e.role} | ${e.org} (${e.period})\n${e.description}`),
      "",
      "EDUCATION",
      ...education.map((ed) => {
        const line = `${ed.degree} · ${ed.org} (${ed.period})`;
        if (!ed.semesters) return `${line}\n${ed.details}`;
        const sgpaLine = `SGPA: ${ed.semesters
          .map((s) => `${s.label.replace("Semester", "Sem")} : ${s.sgpa.toFixed(2)}`)
          .join(" · ")}${ed.note ? ` · ${ed.note}` : ""}`;
        return `${line}\n${sgpaLine}`;
      }),
      "",
      "AWARDS & RECOGNITION",
      ...awards.slice(0, 3).map((a) => `- ${a}`),
      "",
      "CERTIFICATIONS",
      ...resumeCertifications.map(
        (c) => `- ${c.name} · ${c.issuer}${c.status === "pursuing" ? " (pursuing)" : ""}`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      trackEvent("resume_copy_text", { role: roleFocus, context: "resume_page" });
      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      // Clipboard fallback
    }
  };

  const handleQuickDownload = async () => {
    setDownloading(true);
    setDownloadError(null);
    trackResumeDownload("pdf", roleFocus, includePhoto ? "direct_photo" : "direct_text");
    try {
      const doc = await buildAtsResumePdf(roleFocus, includePhoto);
      doc.save(`Mangalam-Gaud-Resume-${roleFocus.toUpperCase()}${includePhoto ? "-Photo" : ""}.pdf`);
    } catch {
      trackEvent("resume_pdf_error", { role: roleFocus, include_photo: includePhoto, context: "resume_page" });
      setDownloadError("Unable to generate PDF right now. Please try Print or another browser.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mx-auto min-h-dvh w-full min-w-0 max-w-4xl overflow-x-hidden px-4 pb-28 pt-28 sm:px-6 lg:pt-32">
      {/* Top Controls Bar (Hidden during print) */}
      <div className="print:hidden mb-6 space-y-3 rounded-[4px] border border-[#121210] bg-[#f6f3ed] p-4 shadow-[0_2px_0_#121210]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d5d0c5] pb-3">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-bold text-[#121210] transition-colors hover:text-[#ff3d00]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Overview</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClick();
                const nextPhoto = !includePhoto;
                setIncludePhoto(nextPhoto);
                trackEvent("resume_photo_toggle", { include_photo: nextPhoto, context: "resume_page" });
              }}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border px-3 py-1.5 font-mono text-[11px] font-bold transition-all ${
                includePhoto
                  ? "border-[#121210] bg-[#ff3d00] text-white"
                  : "border-[#d5d0c5] bg-[#ebe8e2] text-[#474741] hover:border-[#121210] hover:text-[#121210]"
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              <span>{includePhoto ? "Photo: ON" : "Photo: OFF"}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyPlainText}
              className="btn-putty inline-flex min-h-11 items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-bold"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#ff3d00]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied" : "Copy Text"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                trackEvent("resume_modal_open", { role: roleFocus, context: "resume_page" });
                setModalOpen(true);
              }}
              className="btn-putty min-h-11 px-3 py-1.5 font-mono text-[11px] font-bold"
            >
              More Formats
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#787770]">
              Role:
            </span>
            {Object.keys(ROLE_METADATA).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  playClick();
                  setRoleFocus(key);
                  trackEvent("resume_role_switch", { role: key, context: "resume_page" });
                }}
                className={`min-h-11 rounded-[3px] px-2.5 py-1 font-mono text-[11px] font-bold transition-all ${
                  roleFocus === key
                    ? "bg-[#121210] text-[#f2efe9]"
                    : "border border-[#d5d0c5] bg-[#ebe8e2] text-[#474741] hover:border-[#121210] hover:text-[#121210]"
                }`}
              >
                {SHORT_ROLE_LABELS[key] || ROLE_METADATA[key].label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                trackEvent("resume_print", { role: roleFocus, include_photo: includePhoto });
                window.print();
              }}
              className="btn-putty inline-flex min-h-11 items-center gap-1.5 px-3.5 py-2 font-mono text-xs font-bold"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleQuickDownload}
              disabled={downloading}
              className="btn-signal inline-flex min-h-11 items-center gap-1.5 px-4 py-2 font-mono text-xs font-bold disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{downloading ? "Generating..." : "Download PDF"}</span>
            </button>
          </div>
        </div>

        {downloadError && (
          <p
            role="alert"
            className="rounded-[3px] border border-[#ff3d00] bg-[#ff3d00]/10 px-3 py-2 font-mono text-[11px] font-bold text-[#ff3d00]"
          >
            {downloadError}
          </p>
        )}
      </div>

      {/* The Printable ATS Document Sheet */}
      <article className="min-w-0 max-w-full overflow-hidden rounded-[4px] border border-[#121210] bg-white text-zinc-900 p-5 sm:p-10 md:p-12 shadow-[0_4px_0_#121210] break-words print:border-none print:p-0 print:shadow-none print:bg-transparent">
        {/* Header */}
        <header className="border-b-2 border-[#121210] pb-4">
          <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row">
            <div className="min-w-0">
              <h1 className="font-display text-xl font-black tracking-tight text-[#121210] break-normal sm:text-3xl">
                {profile.name}
              </h1>
              <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wider text-[#cc3100] sm:text-[13px]">
                {profile.title}
              </p>
              <p className="mt-2 font-mono text-[11.5px] leading-relaxed text-zinc-600">
                {profile.location} &middot; {profile.phone} &middot; {profile.email}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11.5px] text-zinc-700">
                <a
                  href="https://mangalamgaud.pages.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("resume_external_link", { label: "portfolio", url: "https://mangalamgaud.pages.dev" })}
                  className="font-semibold underline decoration-zinc-300 underline-offset-2 hover:text-[#ff3d00]"
                >
                  mangalamgaud.pages.dev
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("resume_external_link", { label: "github", url: profile.github })}
                  className="underline decoration-zinc-300 underline-offset-2 hover:text-[#ff3d00]"
                >
                  github.com/mangalam-gaud
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("resume_external_link", { label: "linkedin", url: profile.linkedin })}
                  className="underline decoration-zinc-300 underline-offset-2 hover:text-[#ff3d00]"
                >
                  linkedin.com/in/mangalam-gaud
                </a>
              </div>
            </div>

            {includePhoto && (
              <img
                src="/mangalam-gaud.webp"
                width={80}
                height={80}
                loading="eager"
                decoding="async"
                alt="Mangalam Rajkeshkar Gaud — Official Résumé Portrait, Mumbai"
                className="h-20 w-20 rounded-[4px] border border-[#121210] bg-[#ebe8e2] object-cover object-top shrink-0 print:h-16 print:w-16"
              />
            )}
          </div>
        </header>

        {/* 1. Summary */}
        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
            Summary
          </h2>
          <p className="mt-2 font-sans text-[13px] leading-relaxed text-zinc-800 print:text-[11px] print:leading-snug">
            {ROLE_SUMMARIES[roleFocus] || profile.resumeSummary}
          </p>
        </section>

        {/* 2. Technical Skills */}
        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
            Technical Skills
          </h2>
          <dl className="mt-2.5 space-y-1.5 text-[12.5px] leading-snug text-zinc-800">
            {orderedSkills.map((grp) => (
              <div key={grp.category} className="grid grid-cols-1 gap-0.5 sm:grid-cols-[155px_1fr] sm:gap-3">
                <dt className="font-mono text-[11.5px] font-bold text-[#121210]">{grp.category}</dt>
                <dd className="text-zinc-700">{grp.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3. Projects */}
        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
            Projects
          </h2>
          <div className="mt-2.5 space-y-3.5 print:space-y-2.5">
            {tailoredProjects.slice(0, 3).map((p, idx) => {
              const projectUrl = p.demo || p.link;
              return (
                <div key={p.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="font-display text-[13px] font-bold text-[#121210]">
                      {projectUrl ? (
                        <a
                          href={projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackEvent("resume_external_link", { label: "project", project_id: p.id, url: projectUrl })}
                          className="underline decoration-zinc-300 underline-offset-2 hover:text-[#ff3d00] print:no-underline"
                        >
                          {p.title}
                        </a>
                      ) : (
                        p.title
                      )}{" "}
                      <span className="font-normal text-zinc-600">&middot; {p.subtitle}</span>
                    </h3>
                    <span className="font-mono text-[10.5px] font-medium text-zinc-500">{p.facts}</span>
                  </div>
                  <p className="mt-0.5 font-mono text-[10.5px] text-zinc-500">
                    {p.stack.join(" · ")}
                  </p>
                  <ul className="mt-1.5 space-y-1 list-disc pl-4 text-[12.5px] leading-relaxed text-zinc-800 print:text-[10.5px] print:leading-snug">
                    {p.highlights.slice(0, idx === 0 ? 3 : 2).map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Experience */}
        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
            Experience
          </h2>
          <div className="mt-2.5 space-y-2.5 print:space-y-2">
            {experience.slice(0, 4).map((exp, idx) => (
              <div key={idx}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h3 className="font-display text-[13px] font-bold text-[#121210]">
                    {exp.role} <span className="font-normal text-zinc-600">&middot; {exp.org}</span>
                  </h3>
                  <span className="font-mono text-[10.5px] text-zinc-500">{exp.period}</span>
                </div>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-zinc-700 print:text-[10.5px] print:leading-snug">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Education */}
        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
            Education
          </h2>
          <div className="mt-2.5 space-y-2">
            {education.map((edu, idx) => (
              <div key={idx}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h3 className="font-display text-[13px] font-bold text-[#121210]">
                    {edu.degree} <span className="font-normal text-zinc-600">&middot; {edu.org}</span>
                  </h3>
                  <span className="font-mono text-[10.5px] text-zinc-500">{edu.period}</span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-600">
                  {edu.semesters
                    ? `SGPA: ${edu.semesters.map((s) => `${s.label.replace("Semester", "Sem")} ${s.sgpa.toFixed(2)}`).join(" · ")}${
                        edu.note ? ` · ${edu.note}` : ""
                      }`
                    : edu.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Awards & Certifications */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 print:grid-cols-1">
          <section>
            <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
              Awards &amp; Recognition
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[12px] leading-relaxed text-zinc-800">
              {awards.slice(0, 3).map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
              Certifications
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[12px] leading-relaxed text-zinc-800">
              {resumeCertifications.map((c, i) => (
                <li key={i}>
                  <span className="font-semibold text-[#121210]">{c.name}</span> &middot; {c.issuer}
                  {c.status === "pursuing" ? " (pursuing)" : ""}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <ResumeDownloadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
