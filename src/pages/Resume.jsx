"use client";

import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Printer,
  Download,
  ArrowLeft,
  UserCheck,
  Copy,
  Check,
} from "lucide-react";
import {
  buildAtsResumePdf,
  buildResumeViewModel,
  formatResumePlainText,
  ROLE_METADATA,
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

function parseRoleParam(value) {
  return value && ROLE_METADATA[value] ? value : "general";
}

function parsePhotoParam(value) {
  return value === "1" || value === "true";
}

export default function Resume() {
  const [searchParams, setSearchParams] = useSearchParams();
  const roleFocus = parseRoleParam(searchParams.get("role"));
  const includePhoto = parsePhotoParam(searchParams.get("photo"));

  const [modalOpen, setModalOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const vm = buildResumeViewModel(roleFocus, includePhoto);

  const updateParams = (nextRole, nextPhoto) => {
    setSearchParams(
      {
        role: nextRole,
        photo: nextPhoto ? "1" : "0",
      },
      { replace: true }
    );
  };

  const handleCopyPlainText = async () => {
    playClick();
    setActionError(null);
    const plainText = formatResumePlainText(vm);
    try {
      await navigator.clipboard.writeText(plainText);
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
      setActionError("Clipboard permission denied. Use More Formats -> Download .TXT instead.");
    }
  };

  const handleQuickDownload = async () => {
    setDownloading(true);
    setActionError(null);
    trackResumeDownload("pdf", roleFocus, includePhoto ? "direct_photo" : "direct_text");
    try {
      const doc = await buildAtsResumePdf(roleFocus, includePhoto);
      doc.save(`Mangalam-Gaud-Resume-${roleFocus.toUpperCase()}${includePhoto ? "-Photo" : ""}.pdf`);
    } catch {
      trackEvent("resume_pdf_error", { role: roleFocus, include_photo: includePhoto, context: "resume_page" });
      setActionError("Unable to generate PDF right now. Please try Print or another browser.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mx-auto min-h-dvh w-full min-w-0 max-w-4xl overflow-x-hidden px-4 pb-28 pt-28 sm:px-6 lg:pt-32 print:min-h-0 print:max-w-none print:p-0">
      {/* Top Controls Bar (Hidden during print) */}
      <div className="print:hidden gx-card-lg mb-6 space-y-3 bg-[#f9eecf] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#16121c]/15 pb-3">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 font-sans text-xs font-bold text-[#16121c] transition-colors hover:text-[#2958d4]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Overview</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={includePhoto}
              onClick={() => {
                playClick();
                const nextPhoto = !includePhoto;
                updateParams(roleFocus, nextPhoto);
                trackEvent("resume_photo_toggle", { include_photo: nextPhoto, context: "resume_page" });
              }}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-[#16121c] px-4 py-1.5 font-sans text-xs font-bold transition-all ${
                includePhoto
                  ? "bg-[#3ed598] text-[#16121c] shadow-[2px_2px_0_#16121c]"
                  : "bg-white text-[#4f4759] hover:bg-[#fff4c1]"
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              <span>{includePhoto ? "Photo: ON" : "Photo: OFF (ATS)"}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyPlainText}
              className="gx-pill-secondary inline-flex min-h-11 items-center gap-1.5 px-4 py-1.5 font-sans text-xs font-bold"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#2958d4]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied" : "Copy Text"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                trackEvent("resume_modal_open", { role: roleFocus, context: "resume_page" });
                setModalOpen(true);
              }}
              className="gx-pill-secondary min-h-11 px-4 py-1.5 font-sans text-xs font-bold"
            >
              More Formats
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#4f4759]">
              Role:
            </span>
            {Object.keys(ROLE_METADATA).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={roleFocus === key}
                onClick={() => {
                  playClick();
                  updateParams(key, includePhoto);
                  trackEvent("resume_role_switch", { role: key, context: "resume_page" });
                }}
                className={`min-h-10 rounded-full border-2 border-[#16121c] px-3.5 py-1 font-sans text-xs font-bold transition-all ${
                  roleFocus === key
                    ? "bg-[#2958d4] text-[#fff4c1] shadow-[2px_2px_0_#16121c]"
                    : "bg-white text-[#16121c] hover:bg-[#ffe24d]"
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
                playClick();
                trackEvent("resume_print", { role: roleFocus, include_photo: includePhoto });
                window.print();
              }}
              className="gx-pill-secondary inline-flex min-h-11 items-center gap-1.5 px-4 py-2 text-xs font-bold"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleQuickDownload}
              disabled={downloading}
              className="gx-pill-btn inline-flex min-h-11 items-center gap-1.5 px-5 py-2 text-xs font-bold disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{downloading ? "Generating..." : "Download PDF"}</span>
            </button>
          </div>
        </div>

        {actionError && (
          <p
            role="alert"
            className="rounded-xl border-2 border-[#16121c] bg-[#ff6fb1]/35 px-3 py-2 font-sans text-xs font-bold text-[#16121c]"
          >
            {actionError}
          </p>
        )}
      </div>

      {/* The Printable ATS Document Sheet */}
      <article className="resume-paper gx-card-lg min-w-0 max-w-full overflow-hidden bg-white p-5 text-[#121210] sm:p-10 md:p-12 break-words print:border-none print:bg-transparent print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b-2 border-[#121210] pb-4">
          <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row">
            <div className="min-w-0">
              <h1 className="font-display text-xl font-black tracking-tight text-[#121210] break-normal sm:text-3xl">
                {vm.header.name}
              </h1>
              <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wider text-[#cc3100] sm:text-[13px]">
                {vm.header.headline}
              </p>
              <p className="mt-1.5 font-mono text-[11.5px] leading-relaxed text-zinc-700">
                {vm.header.subline}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11.5px] text-zinc-700">
                <a
                  href={vm.header.links.email.url}
                  className="underline decoration-zinc-300 underline-offset-2 hover:text-[#2958d4]"
                >
                  {vm.header.links.email.label}
                </a>
                <span aria-hidden="true">&middot;</span>
                <a
                  href={vm.header.links.phone.url}
                  className="underline decoration-zinc-300 underline-offset-2 hover:text-[#2958d4]"
                >
                  {vm.header.links.phone.label}
                </a>
                <span aria-hidden="true">&middot;</span>
                <a
                  href={vm.header.links.portfolio.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("resume_external_link", {
                      label: "portfolio",
                      url: vm.header.links.portfolio.url,
                    })
                  }
                  className="font-semibold underline decoration-zinc-300 underline-offset-2 hover:text-[#2958d4]"
                >
                  {vm.header.links.portfolio.label}
                </a>
                <span aria-hidden="true">&middot;</span>
                <a
                  href={vm.header.links.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("resume_external_link", {
                      label: "github",
                      url: vm.header.links.github.url,
                    })
                  }
                  className="underline decoration-zinc-300 underline-offset-2 hover:text-[#2958d4]"
                >
                  {vm.header.links.github.label}
                </a>
                <span aria-hidden="true">&middot;</span>
                <a
                  href={vm.header.links.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("resume_external_link", {
                      label: "linkedin",
                      url: vm.header.links.linkedin.url,
                    })
                  }
                  className="underline decoration-zinc-300 underline-offset-2 hover:text-[#2958d4]"
                >
                  {vm.header.links.linkedin.label}
                </a>
              </div>
            </div>

            {vm.includePhoto && (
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

        {/* 1. Education */}
        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
            Education
          </h2>
          <div className="mt-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <h3 className="font-display text-[13px] font-bold text-[#121210]">
                {vm.education.degree}{" "}
                <span className="font-normal text-zinc-600">&mdash; {vm.education.org}</span>
              </h3>
              <span className="font-mono text-[10.5px] text-zinc-600">{vm.education.period}</span>
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-zinc-700">{vm.education.sgpaText}</p>
            <p className="mt-1 font-sans text-[12px] leading-snug text-zinc-700 print:text-[10.5px]">
              <span className="font-semibold text-[#121210]">Relevant Coursework:</span>{" "}
              {vm.education.coursework}
            </p>
          </div>
        </section>

        {/* 2. Technical Skills */}
        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
            Technical Skills
          </h2>
          <dl className="mt-2.5 space-y-1.5 text-[12.5px] leading-snug text-zinc-800 print:text-[10.5px]">
            {vm.skills.map((grp) => (
              <div key={grp.category} className="grid grid-cols-1 gap-0.5 sm:grid-cols-[155px_1fr] sm:gap-3">
                <dt className="font-mono text-[11.5px] font-bold text-[#121210] print:text-[10.5px]">
                  {grp.category}
                </dt>
                <dd className="text-zinc-700">{grp.text}</dd>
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
            {vm.projects.map((p) => (
              <div key={p.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h3 className="font-display text-[13px] font-bold text-[#121210]">
                    {p.title}{" "}
                    <span className="font-normal text-zinc-600">&middot; {p.subtitle}</span>
                  </h3>
                  <span className="font-mono text-[10.5px] font-medium text-zinc-600">{p.year}</span>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10.5px] text-zinc-600">
                  <span>{p.stack.join(" · ")}</span>
                  <span aria-hidden="true">|</span>
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("resume_external_link", {
                        label: "project_github",
                        project_id: p.id,
                        url: p.githubUrl,
                      })
                    }
                    className="font-semibold text-[#2958d4] underline decoration-zinc-300 underline-offset-2 print:no-underline print:text-[#121210]"
                  >
                    [GitHub]
                  </a>
                  <span className="hidden print:inline text-zinc-600">({p.githubUrl})</span>
                  {p.liveUrl && (
                    <>
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("resume_external_link", {
                            label: "project_live",
                            project_id: p.id,
                            url: p.liveUrl,
                          })
                        }
                        className="font-semibold text-[#2958d4] underline decoration-zinc-300 underline-offset-2 print:no-underline print:text-[#121210]"
                      >
                        [Live]
                      </a>
                      <span className="hidden print:inline text-zinc-600">({p.liveUrl})</span>
                    </>
                  )}
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[12.5px] leading-relaxed text-zinc-800 print:text-[10.5px] print:leading-snug">
                  {p.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Experience & Leadership */}
        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
            Experience &amp; Leadership
          </h2>
          <div className="mt-2.5 space-y-2.5 print:space-y-2">
            {vm.experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h3 className="font-display text-[13px] font-bold text-[#121210]">
                    {exp.role}{" "}
                    <span className="font-normal text-zinc-600">&middot; {exp.org}</span>
                  </h3>
                  <span className="font-mono text-[10.5px] text-zinc-600">{exp.period}</span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12.5px] leading-relaxed text-zinc-700 print:text-[10.5px] print:leading-snug">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Awards & Certifications */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 print:grid-cols-1 print:gap-4">
          <section>
            <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
              Awards &amp; Recognition
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[12px] leading-relaxed text-zinc-800 print:text-[10.5px] print:leading-snug">
              {vm.awards.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="border-b border-zinc-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#121210]">
              Certifications
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[12px] leading-relaxed text-zinc-800 print:text-[10.5px] print:leading-snug">
              {vm.certifications.map((c, i) => (
                <li key={i}>
                  <span className="font-semibold text-[#121210]">{c.name}</span> &middot; {c.issuer}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <ResumeDownloadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialRole={roleFocus}
        initialPhoto={includePhoto}
        hideWebLink
      />
    </div>
  );
}
