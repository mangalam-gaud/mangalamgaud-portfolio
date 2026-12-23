"use client";

import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  ArrowUpRight,
  Download,
  ShieldCheck,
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
    trackResumeDownload("pdf", "general", "contact_text");
    setDownloading(true);
    setPdfError(null);
    try {
      const { buildAtsResumePdf } = await import("@/lib/atsResume.js");
      const pdf = await buildAtsResumePdf("general", false);
      pdf.save("Mangalam-Gaud-Resume-GENERAL.pdf");
    } catch (err) {
      console.error("PDF download failed", err);
      setPdfError("Unable to generate PDF right now. Please try again or visit the Résumé page.");
    } finally {
      setDownloading(false);
    }
  };

  const handleWhatsAppDispatch = (e) => {
    e.preventDefault();
    setFormError(null);
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address or leave it blank.");
      setDispatched(false);
      setPopupBlocked(false);
      return;
    }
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
      setFormError(`Clipboard unavailable — email directly at ${profile.email}`);
    }
  };

  return (
    <div ref={scopeRef} className="w-full overflow-x-clip">
      <header className="border-b-2 border-[#16121c] bg-[#2958d4] px-5 pb-12 pt-28 text-[#fff4c1] sm:px-8 lg:pt-32">
        <div className="mx-auto max-w-[1120px]">
          <span data-hero className="gx-tag bg-[#ffe24d] text-[#16121c]">
            Direct Hiring &amp; Inquiries
          </span>
          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h1 data-hero className="type-h1 text-[#fff4c1]">
              Contact &amp; Credentials
            </h1>
            <p data-hero className="max-w-md font-sans text-base text-[#eef2ff]">
              Download my ATS résumé PDF or send a note via WhatsApp, email, or copy.
            </p>
          </div>
        </div>
      </header>

      <div className="bg-[#fff4c1] px-5 pb-20 pt-14 sm:px-8">
        <div className="mx-auto grid max-w-[1120px] gap-8 lg:grid-cols-12">
          {/* Left Column: Candidate Deck & Channels */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div data-reveal className="gx-card-lg p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#16121c]/15 pb-4">
                <span className="gx-tag bg-[#3ed598] text-[#16121c]">
                  Availability: Immediate
                </span>
                <span className="font-mono text-xs font-medium text-[#2958d4]">
                  B.Sc. IT · Class of 2027
                </span>
              </div>

              <div className="mt-5 flex flex-col items-start gap-4 sm:flex-row">
                <img
                  src="/mangalam-gaud.webp"
                  alt="Mangalam Rajkeshkar Gaud portrait"
                  width={80}
                  height={80}
                  loading="lazy"
                  decoding="async"
                  className="h-20 w-20 shrink-0 rounded-2xl border-2 border-[#16121c] bg-[#f9eecf] object-cover object-top shadow-[3px_3px_0_#16121c]"
                />
                <div className="min-w-0">
                  <h2 className="font-display text-xl font-extrabold text-[#16121c] sm:text-2xl">
                    Software, Full-Stack, Security &amp; Embedded IoT
                  </h2>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#4f4759]">
                    Open to software engineering internships, entry-level full-stack teams, and embedded security roles.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border-2 border-[#16121c] bg-[#f9eecf] p-3.5">
                  <span className="block font-mono text-[10px] font-medium uppercase text-[#4f4759]">
                    Location
                  </span>
                  <span className="mt-0.5 block font-display text-sm font-extrabold text-[#16121c]">
                    {profile.location}
                  </span>
                </div>
                <div className="rounded-xl border-2 border-[#16121c] bg-[#f9eecf] p-3.5">
                  <span className="block font-mono text-[10px] font-medium uppercase text-[#4f4759]">
                    Education
                  </span>
                  <span className="mt-0.5 block font-display text-sm font-extrabold text-[#16121c]">
                    K.E.S. Shroff College
                  </span>
                </div>
                <div className="col-span-2 rounded-xl border-2 border-[#16121c] bg-[#e4f25c] p-3.5 sm:col-span-1">
                  <span className="block font-mono text-[10px] font-medium uppercase text-[#16121c]">
                    Cumulative Avg
                  </span>
                  <span className="mt-0.5 block tabular-mono text-sm font-bold text-[#16121c]">
                    {cumulativeAvg} / 10.00
                  </span>
                </div>
              </div>
            </div>

            {/* Verified CV Download Card */}
            <div data-reveal className="gx-card-lg bg-[#f9eecf] p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#16121c] bg-[#ffe24d] text-[#16121c]">
                    <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-extrabold text-[#16121c] break-all">
                      Mangalam-Gaud-Resume-GENERAL.pdf
                    </h3>
                    <p className="font-mono text-xs text-[#4f4759]">
                      ATS-Strict 1-Page PDF ·{" "}
                      {certifications.filter((c) => c.showInResume !== false && c.status !== "pursuing").length}{" "}
                      Completed Certifications
                    </p>
                    <Link
                      to="/resume"
                      className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#2958d4] hover:underline"
                    >
                      <span>Customize track or photo on /resume</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={downloadPdf}
                  disabled={downloading}
                  className="gx-pill-btn inline-flex min-h-11 shrink-0 items-center justify-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider disabled:opacity-50"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{downloading ? "Generating…" : "Download PDF"}</span>
                </button>
              </div>
              {pdfError && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border-2 border-[#16121c] bg-[#ff6fb1]/35 px-3.5 py-2.5 font-sans text-xs font-bold text-[#16121c]"
                >
                  {pdfError}
                </p>
              )}
            </div>

            {/* Verified Channels Grid */}
            <div data-reveal className="grid gap-3 sm:grid-cols-2">
              {CHANNELS.map(({ label, value, href, external, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  onClick={() => trackContactClick(label, value)}
                  className="gx-card gx-card-hover group flex items-center justify-between p-4"
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-[#2958d4]">
                      {label}
                    </span>
                    <p className="mt-0.5 truncate font-display text-sm font-extrabold text-[#16121c] transition-colors group-hover:text-[#2958d4]">
                      {value}
                    </p>
                  </div>
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#4f4759] transition-colors group-hover:text-[#2958d4]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Direct Dispatch Composer */}
          <div data-reveal className="gx-card-lg flex flex-col bg-white p-6 sm:p-8 lg:col-span-5 lg:self-start">
            <div className="flex items-center justify-between border-b-2 border-[#16121c]/15 pb-4">
              <h2 className="font-display text-xl font-extrabold text-[#16121c]">Send a Note</h2>
              <span className="gx-tag bg-[#b9a2ff] text-[#16121c]">Direct Reach</span>
            </div>

            <p className="mt-4 font-sans text-sm leading-relaxed text-[#4f4759]">
              Compose an inquiry below to launch pre-filled WhatsApp, open mail, or copy my email.
            </p>

            <form noValidate onSubmit={handleWhatsAppDispatch} className="mt-6 flex flex-col gap-5">
              <div className="space-y-4">
                <div>
                  <label htmlFor="sender-name" className="block font-mono text-xs font-medium uppercase tracking-wider text-[#16121c]">
                    Your Name / Organization
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    required
                    maxLength={100}
                    value={senderName}
                    aria-invalid={Boolean(formError && !senderName.trim())}
                    aria-describedby={formError ? "contact-form-error" : undefined}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="e.g. Priya Sharma / Acme Labs"
                    className="mt-1.5 w-full rounded-xl border-2 border-[#16121c] bg-[#f9eecf] px-3.5 py-2.5 font-sans text-sm text-[#16121c] placeholder:text-[#4f4759]/75 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="sender-email" className="block font-mono text-xs font-medium uppercase tracking-wider text-[#16121c]">
                    Return Email (Optional)
                  </label>
                  <input
                    id="sender-email"
                    type="email"
                    maxLength={150}
                    value={senderEmail}
                    aria-invalid={Boolean(formError && senderEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim()))}
                    aria-describedby={formError ? "contact-form-error" : undefined}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-xl border-2 border-[#16121c] bg-[#f9eecf] px-3.5 py-2.5 font-sans text-sm text-[#16121c] placeholder:text-[#4f4759]/75 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-mono text-xs font-medium uppercase tracking-wider text-[#16121c]">
                    Opportunity Summary or Note
                  </label>
                  <textarea
                    id="message"
                    required
                    maxLength={2000}
                    rows={4}
                    value={message}
                    aria-invalid={Boolean(formError && !message.trim())}
                    aria-describedby={formError ? "contact-form-error" : undefined}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Describe the opportunity, engineering scope, or role details…"
                    className="mt-1.5 w-full resize-none rounded-xl border-2 border-[#16121c] bg-[#f9eecf] px-3.5 py-2.5 font-sans text-sm text-[#16121c] placeholder:text-[#4f4759]/75 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {formError && (
                <div
                  id="contact-form-error"
                  role="alert"
                  className="rounded-xl border-2 border-[#16121c] bg-[#ff6fb1]/35 px-3.5 py-2.5 font-sans text-xs font-bold text-[#16121c]"
                >
                  {formError}
                </div>
              )}

              {popupBlocked && (
                <div
                  role="status"
                  className="rounded-xl border-2 border-[#16121c] bg-[#ffe24d] px-3.5 py-2.5 font-sans text-xs font-bold text-[#16121c]"
                >
                  Popup blocked by your browser.{" "}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContactClick("WhatsApp Popup Fallback", profile.phone)}
                    className="underline text-[#2958d4]"
                  >
                    Open WhatsApp directly
                  </a>
                  .
                </div>
              )}

              {dispatched && (
                <div className="rounded-xl border-2 border-[#16121c] bg-[#3ed598] px-3.5 py-2.5 font-sans text-xs font-bold text-[#16121c]">
                  Formatted WhatsApp message opened. You can also{" "}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContactClick("WhatsApp Reopen", profile.phone)}
                    className="underline text-[#16121c]"
                  >
                    reopen WhatsApp
                  </a>
                  .
                </div>
              )}

              {/* Compact WhatsApp · Mail · Icon-only Copy bar */}
              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="submit"
                  className="gx-pill-btn inline-flex flex-1 min-h-11 items-center justify-center gap-2 whitespace-nowrap px-4 py-2.5 text-sm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </button>
                <a
                  href={mailtoHref}
                  onClick={() => trackContactClick("Mailto Dispatch", profile.email)}
                  className="gx-pill-secondary inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap px-4 py-2.5 text-sm"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#2958d4]" aria-hidden="true" />
                  <span>Mail</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copiedEmail ? "Email copied" : "Copy email address"}
                  title={copiedEmail ? "Copied!" : `Copy ${profile.email}`}
                  className="gx-pill-secondary inline-flex h-11 w-11 shrink-0 items-center justify-center p-0"
                >
                  {copiedEmail ? <Check className="h-4 w-4 text-[#2958d4]" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
