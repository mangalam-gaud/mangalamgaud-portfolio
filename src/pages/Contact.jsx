"use client";

import { useEffect, useState, useRef } from "react";
import {
  Mail,
  Phone,
  ArrowUpRight,
  Download,
  ShieldCheck,
  FileText,
  Copy,
  Check,
  MessageCircle,
} from "lucide-react";
import { profile, education, certifications } from "@/data.js";
import { usePageChoreography } from "@/lib/motion.js";
import { trackContactClick, trackEvent, trackResumeDownload } from "@/lib/analytics.js";

const DEFAULT_WA_TEXT = [
  "*Portfolio Inquiry — mangalamgaud.pages.dev*",
  "",
  "Hi Mangalam, I reviewed your portfolio and would like to connect regarding an opportunity.",
].join("\n");

const CHANNELS = [
  {
    label: "WhatsApp Chat",
    value: profile.phone,
    href: `https://wa.me/918591681592?text=${encodeURIComponent(DEFAULT_WA_TEXT)}`,
    external: true,
    Icon: MessageCircle,
  },
  {
    label: "Direct Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
    Icon: Mail,
  },
  {
    label: "Direct Phone",
    value: profile.phone,
    href: "tel:+918591681592",
    external: false,
    Icon: Phone,
  },
  {
    label: "GitHub Profile",
    value: "github.com/mangalam-gaud",
    href: profile.github,
    external: true,
    Icon: ArrowUpRight,
  },
  {
    label: "LinkedIn Network",
    value: "Mangalam Gaud",
    href: profile.linkedin,
    external: true,
    Icon: ArrowUpRight,
  },
  {
    label: "X / Twitter",
    value: "@mangalam_gaud",
    href: profile.x,
    external: true,
    Icon: ArrowUpRight,
  },
  {
    label: "Instagram",
    value: "@mangalam_gaud",
    href: profile.instagram,
    external: true,
    Icon: ArrowUpRight,
  },
  {
    label: "YouTube",
    value: "@mangalam_gaud",
    href: profile.youtube,
    external: true,
    Icon: ArrowUpRight,
  },
];

export default function Contact() {
  const scopeRef = useRef(null);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [downloading, setDownloading] = useState(false);
  const [pdfError, setPdfError] = useState(null);
  const [dispatched, setDispatched] = useState(false);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [formError, setFormError] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  usePageChoreography(scopeRef);

  const semesters = education[0]?.semesters ?? [];
  const cumulativeAvg = semesters.length
    ? (semesters.reduce((sum, s) => sum + s.sgpa, 0) / semesters.length).toFixed(2)
    : "8.11";

  const whatsappHref = (() => {
    const lines = [
      "*Portfolio Inquiry — mangalamgaud.pages.dev*",
      "",
      `*Name / Organization:* ${senderName.trim() || "Portfolio Visitor"}`,
    ];
    if (senderEmail.trim()) {
      lines.push(`*Email:* ${senderEmail.trim()}`);
    }
    lines.push(
      "",
      "*Message:*",
      message.trim() || "Hi Mangalam, I reviewed your portfolio and would like to discuss an opportunity.",
      "",
      "— Sent via Mangalam Gaud Portfolio"
    );
    return `https://wa.me/918591681592?text=${encodeURIComponent(lines.join("\n"))}`;
  })();

  const mailtoHref = (() => {
    const subject = `Portfolio Inquiry from ${senderName.trim() || "Visitor"}`;
    const bodyLines = [
      `Name / Organization: ${senderName.trim() || "Portfolio Visitor"}`,
    ];
    if (senderEmail.trim()) {
      bodyLines.push(`Return Email: ${senderEmail.trim()}`);
    }
    bodyLines.push(
      "",
      message.trim() || "Hi Mangalam, I reviewed your portfolio and would like to discuss an opportunity.",
      "",
      "— Sent via mangalamgaud.pages.dev"
    );
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  })();

  const downloadPdf = async () => {
    trackResumeDownload("pdf", "general", "contact_photo");
    setDownloading(true);
    setPdfError(null);
    try {
      const { buildAtsResumePdf } = await import("@/lib/atsResume.js");
      const pdf = await buildAtsResumePdf("general");
      pdf.save("Mangalam-Gaud-Resume-GENERAL-Photo.pdf");
    } catch (err) {
      console.error("PDF download failed", err);
      setPdfError("Unable to generate PDF right now. Please try again or visit the Résumé page.");
    } finally {
      setDownloading(false);
    }
  };

  const handleWhatsAppDispatch = (e) => {
    e.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) {
      trackEvent("whatsapp_form_validation_error", {
        missing_name: !trimmedName,
        missing_message: !trimmedMessage,
      });
      setFormError(
        !trimmedName && !trimmedMessage
          ? "Please enter your name/organization and a message."
          : !trimmedName
            ? "Please enter your name or organization."
            : "Please enter a message before sending."
      );
      setDispatched(false);
      setPopupBlocked(false);
      return;
    }

    setFormError(null);
    trackContactClick("WhatsApp Form", profile.phone);
    const popup = window.open(whatsappHref, "_blank", "noopener,noreferrer");
    if (!popup) {
      trackEvent("whatsapp_popup_blocked", { context: "contact_page" });
      setPopupBlocked(true);
      setDispatched(false);
      return;
    }
    setPopupBlocked(false);
    setDispatched(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      trackEvent("contact_email_copy", { email: profile.email, context: "contact_page" });
      setCopiedEmail(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopiedEmail(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div
      ref={scopeRef}
      className="mx-auto min-h-dvh w-full max-w-7xl px-4 pb-28 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      {/* Header */}
      <header className="max-w-3xl">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ff3d00] font-semibold">
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>Contact &amp; Résumé</span>
        </div>
        <h1 data-hero className="type-h1 mt-3 font-bold text-[#121210] tracking-tight">
          Contact
        </h1>
        <p data-hero className="mt-3 text-base text-[#474741] sm:text-lg">
          Download my résumé or reach out via email, phone, or WhatsApp.
        </p>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* Left Column: Dossier & Verified Credentials (7 cols) */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* Status Card */}
          <div data-reveal className="cyber-card p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#d5d0c5] pb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-[#ff3d00] font-semibold">
                AVAILABILITY: IMMEDIATE
              </span>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#ff3d00]" />
                <span className="font-mono text-xs text-[#121210]">Verified Candidate</span>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-start gap-4 sm:flex-row">
              <img
                src="/mangalam-gaud.webp"
                alt="Mangalam Rajkeshkar Gaud, B.Sc. IT Software, Security & IoT Developer in Mumbai"
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                className="h-20 w-20 shrink-0 rounded-[4px] border border-[#121210] bg-[#ebe8e2] object-cover object-top shadow-[0_2px_0_#121210]"
              />
              <div className="min-w-0">
                <h2 className="font-display text-xl font-bold text-[#121210] sm:text-2xl">
                  Seeking Software, Full-Stack, Security, or IoT Roles
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[#474741]">
                  Looking for entry-level Software Engineer, Full-Stack, Security, or Embedded IoT roles.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-[4px] border border-[#d5d0c5] bg-[#f6f3ed] p-3.5">
                <span className="font-mono text-[10px] uppercase text-[#787770] block">LOCATION</span>
                <span className="font-display text-sm font-semibold text-[#121210]">{profile.location}</span>
              </div>
              <div className="rounded-[4px] border border-[#d5d0c5] bg-[#f6f3ed] p-3.5">
                <span className="font-mono text-[10px] uppercase text-[#787770] block">EDUCATION</span>
                <span className="font-display text-sm font-semibold text-[#121210]">B.Sc. IT (2027)</span>
              </div>
              <div className="rounded-[4px] border border-[#d5d0c5] bg-[#f6f3ed] p-3.5 col-span-2 sm:col-span-1">
                <span className="font-mono text-[10px] uppercase text-[#787770] block">CUMULATIVE AVG</span>
                <span className="font-display text-sm font-semibold text-[#ff3d00]">{cumulativeAvg} / 10.00</span>
              </div>
            </div>
          </div>

          {/* Verified CV Download Card */}
          <div data-reveal className="cyber-card p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-[4px] bg-[#ebe8e2] text-[#ff3d00] border border-[#d5d0c5]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-[#121210] break-all">
                    Mangalam-Gaud-Resume-GENERAL-Photo.pdf
                  </h3>
                  <p className="font-mono text-xs text-[#474741]">
                    ATS-Ready PDF Résumé &bull; {certifications.filter((c) => c.showInResume !== false).length} Technical Certifications
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={downloadPdf}
                disabled={downloading}
                className="inline-flex items-center justify-center gap-2 rounded-[4px] btn-signal px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider disabled:opacity-50"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{downloading ? "Generating…" : "Download PDF"}</span>
              </button>
            </div>
            {pdfError && (
              <p
                role="alert"
                className="mt-4 rounded-[4px] border border-[#ff3d00] bg-[#ff3d00]/10 px-3.5 py-2.5 font-mono text-xs font-bold text-[#ff3d00]"
              >
                {pdfError}
              </p>
            )}
          </div>

          {/* Verified Comms Channels Grid */}
          <div data-reveal className="grid gap-3 sm:grid-cols-2">
            {CHANNELS.map(({ label, value, href, external, Icon }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                onClick={() => trackContactClick(label, value)}
                className="cyber-card group flex items-center justify-between p-4 transition-all hover:border-[#121210]"
              >
                <div className="min-w-0">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#787770] block">
                    {label}
                  </span>
                  <p className="mt-0.5 truncate font-display text-sm font-semibold text-[#121210] group-hover:text-[#ff3d00] transition-colors">
                    {value}
                  </p>
                </div>
                <Icon className="h-4 w-4 shrink-0 text-[#787770] group-hover:text-[#ff3d00] transition-colors" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: Direct Dispatch Console (5 cols) */}
        <div data-reveal className="cyber-card flex flex-col p-6 sm:p-8 lg:col-span-5 lg:self-start">
          <div className="flex items-center justify-between border-b border-[#d5d0c5] pb-4">
            <h2 className="font-display text-lg font-bold text-[#121210]">Direct Dispatch Console</h2>
            <span className="font-mono text-xs text-[#ff3d00] font-semibold">DIRECT INQUIRY</span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#474741]">
            Compose your inquiry below. It formats cleanly with your details and opens directly in WhatsApp.
          </p>

          <form onSubmit={handleWhatsAppDispatch} className="mt-6 flex flex-col gap-5">
            <div className="space-y-4">
              <div>
                <label htmlFor="sender-name" className="block font-mono text-xs uppercase tracking-wider text-[#474741]">
                  Your Name / Organization
                </label>
                <input
                  id="sender-name"
                  type="text"
                  required
                  maxLength={100}
                  value={senderName}
                  onChange={(e) => {
                    setSenderName(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="e.g. Priya Sharma / Acme Labs"
                  className="mt-1.5 w-full rounded-[4px] border border-[#d5d0c5] bg-[#f6f3ed] px-3.5 py-2.5 font-sans text-sm text-[#121210] placeholder:text-zinc-500 focus:border-[#ff3d00] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="sender-email" className="block font-mono text-xs uppercase tracking-wider text-[#474741]">
                  Return Email (Optional)
                </label>
                <input
                  id="sender-email"
                  type="email"
                  maxLength={150}
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-[4px] border border-[#d5d0c5] bg-[#f6f3ed] px-3.5 py-2.5 font-sans text-sm text-[#121210] placeholder:text-zinc-500 focus:border-[#ff3d00] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-xs uppercase tracking-wider text-[#474741]">
                  Opportunity Summary or Project Brief
                </label>
                <textarea
                  id="message"
                  required
                  maxLength={2000}
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="Describe the opportunity, engineering scope, or role specifications…"
                  className="mt-1.5 w-full resize-none rounded-[4px] border border-[#d5d0c5] bg-[#f6f3ed] px-3.5 py-2.5 font-sans text-sm text-[#121210] placeholder:text-zinc-500 focus:border-[#ff3d00] focus:outline-none"
                />
              </div>
            </div>

            {formError && (
              <div
                role="alert"
                className="rounded-[4px] border border-[#ff3d00] bg-[#ff3d00]/10 px-3.5 py-2.5 font-mono text-xs font-bold text-[#ff3d00]"
              >
                {formError}
              </div>
            )}

            {popupBlocked && (
              <div
                role="status"
                className="rounded-[4px] border border-[#ff3d00] bg-[#e3dec3] px-3.5 py-2.5 font-mono text-xs font-bold text-[#121210]"
              >
                Popup blocked by your browser.{" "}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactClick("WhatsApp Popup Fallback", profile.phone)}
                  className="underline text-[#ff3d00]"
                >
                  Open WhatsApp directly
                </a>
                .
              </div>
            )}

            {dispatched && (
              <div className="rounded-[4px] border border-[#121210] bg-[#e3dec3] px-3.5 py-2.5 font-mono text-xs font-bold text-[#121210]">
                ● Formatted WhatsApp message opened. You can also{" "}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactClick("WhatsApp Reopen", profile.phone)}
                  className="underline text-[#ff3d00]"
                >
                  reopen WhatsApp
                </a>
                .
              </div>
            )}

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="submit"
                className="inline-flex flex-1 min-h-11 items-center justify-center gap-2 whitespace-nowrap btn-signal px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </button>
              <a
                href={mailtoHref}
                onClick={() => trackContactClick("Mailto Dispatch", profile.email)}
                className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap btn-putty px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Mail</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copiedEmail ? "Email copied" : "Copy email address"}
                title={copiedEmail ? "Copied!" : `Copy ${profile.email}`}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center btn-putty p-0"
              >
                {copiedEmail ? <Check className="h-4 w-4 text-[#c42f00]" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
