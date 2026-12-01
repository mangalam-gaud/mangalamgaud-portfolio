"use client";

import { useState, useRef } from "react";
import {
  Mail,
  Phone,
  ArrowUpRight,
  Download,
  Send,
  ShieldCheck,
  FileText,
  Copy,
  Check,
  MessageCircle,
} from "lucide-react";
import { profile, education, certifications } from "@/data.js";
import { usePageChoreography } from "@/lib/motion.js";
import { trackContactClick, trackContactEmailInitiate, trackResumeDownload } from "@/lib/analytics.js";

const DEFAULT_WA_TEXT =
  "Hi Mangalam, I reviewed your portfolio on mangalamgaud.vercel.app and would like to discuss an opportunity.";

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
  const [sending, setSending] = useState(false);
  const [sentStatus, setSentStatus] = useState("idle"); // idle | sent | fallback
  const [copiedEmail, setCopiedEmail] = useState(false);

  usePageChoreography(scopeRef);

  const semesters = education[0]?.semesters ?? [];
  const cumulativeAvg = semesters.length
    ? (semesters.reduce((sum, s) => sum + s.sgpa, 0) / semesters.length).toFixed(2)
    : "8.11";

  const whatsappHref = (() => {
    const parts = [];
    if (senderName.trim()) parts.push(`Hi Mangalam, I'm ${senderName.trim()}.`);
    else parts.push("Hi Mangalam,");
    if (message.trim()) {
      parts.push(message.trim());
    } else {
      parts.push("I reviewed your portfolio on mangalamgaud.vercel.app and would like to discuss an opportunity.");
    }
    if (senderEmail.trim()) parts.push(`Reply-to: ${senderEmail.trim()}`);
    return `https://wa.me/918591681592?text=${encodeURIComponent(parts.join(" "))}`;
  })();

  const mailSubject = `Engineering Inquiry from ${senderName || "Portfolio Visitor"}`;
  const mailBody = `Hi Mangalam,\n\n${
    message || "I reviewed your portfolio on mangalamgaud.vercel.app."
  }\n\nFrom: ${senderName || "Visitor"}\nContact: ${senderEmail || "Not provided"}`;

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    mailSubject
  )}&body=${encodeURIComponent(mailBody)}`;

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}&su=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

  const downloadPdf = async () => {
    trackResumeDownload("pdf", "general", "direct");
    setDownloading(true);
    try {
      const { buildAtsResumePdf } = await import("@/lib/atsResume.js");
      const pdf = await buildAtsResumePdf("general");
      pdf.save("Mangalam-Gaud-Resume.pdf");
    } catch (err) {
      console.error("PDF download failed", err);
    } finally {
      setDownloading(false);
    }
  };

  const handleTransmit = async (e) => {
    e.preventDefault();
    trackContactEmailInitiate("contact_page");
    setSending(true);
    setSentStatus("idle");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: senderName || "Portfolio Visitor",
          email: senderEmail,
          message,
          _subject: `Portfolio Inquiry from ${senderName || "Visitor"}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await res.json().catch(() => null);
      if (res.ok && (data?.success === "true" || data?.success === true)) {
        setSentStatus("sent");
        setSenderName("");
        setSenderEmail("");
        setMessage("");
        return;
      }
      throw new Error(data?.message || "FormSubmit delivery unavailable");
    } catch {
      setSentStatus("fallback");
    } finally {
      setSending(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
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
          <span>Executive Dossier &amp; Direct Channels</span>
        </div>
        <h1 data-hero className="type-h1 mt-3 font-bold text-[#121210] tracking-tight">
          Connect &amp; Candidate Evaluation
        </h1>
        <p data-hero className="mt-3 text-base text-[#474741] sm:text-lg">
          Evaluate credentials, download official verified documentation, or initiate a direct technical inquiry.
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
                <span className="h-2 w-2 rounded-full bg-[#ff3d00] animate-ping" />
                <span className="font-mono text-xs text-[#121210]">Verified Candidate</span>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-4">
              <img
                src="/mangalam-gaud.webp"
                alt="Mangalam Rajkeshkar Gaud — Systems & Security Engineer in Mumbai"
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-[4px] border border-[#121210] object-cover shadow-[0_2px_0_#121210]"
              />
              <div>
                <h2 className="font-display text-2xl font-bold text-[#121210]">
                  Open to High-Impact Software Engineering Roles
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[#474741]">
                  Targeting Software Engineer, Distributed Systems Architect, and Cybersecurity Analyst positions.
                  Ready to deliver robust, high-performance systems and production architectures.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#d5d0c5] bg-[#f6f3ed] p-3.5">
                <span className="font-mono text-[10px] uppercase text-[#787770] block">LOCATION</span>
                <span className="font-display text-sm font-semibold text-[#121210]">{profile.location}</span>
              </div>
              <div className="rounded-xl border border-[#d5d0c5] bg-[#f6f3ed] p-3.5">
                <span className="font-mono text-[10px] uppercase text-[#787770] block">EDUCATION</span>
                <span className="font-display text-sm font-semibold text-[#121210]">B.Sc. IT (2027)</span>
              </div>
              <div className="rounded-xl border border-[#d5d0c5] bg-[#f6f3ed] p-3.5 col-span-2 sm:col-span-1">
                <span className="font-mono text-[10px] uppercase text-[#787770] block">CUMULATIVE AVG</span>
                <span className="font-display text-sm font-semibold text-[#ff3d00]">{cumulativeAvg} / 10.00</span>
              </div>
            </div>
          </div>

          {/* Verified CV Download Card */}
          <div data-reveal className="cyber-card p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ebe8e2] text-[#ff3d00] border border-[#d5d0c5]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#121210]">
                    Mangalam-Gaud-Resume.pdf
                  </h3>
                  <p className="font-mono text-xs text-[#474741]">
                    Official Executive Résumé • {certifications.length} Verified Certifications
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={downloadPdf}
                disabled={downloading}
                className="inline-flex items-center justify-center gap-2 rounded-xl btn-signal px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider disabled:opacity-50"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{downloading ? "Generating…" : "Download PDF"}</span>
              </button>
            </div>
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
        <div data-reveal className="cyber-card flex flex-col p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#d5d0c5] pb-4">
            <h2 className="font-display text-lg font-bold text-[#121210]">Direct Dispatch Console</h2>
            <span className="font-mono text-xs text-[#ff3d00] font-semibold">DIRECT INQUIRY</span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#474741]">
            Send a direct message regarding full-time opportunities, team roles, or project collaborations.
          </p>

          <form onSubmit={handleTransmit} className="mt-6 flex flex-1 flex-col justify-between gap-5">
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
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
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Elena Rostova / Acme Systems"
                  className="mt-1.5 w-full rounded-[4px] border border-[#d5d0c5] bg-[#f6f3ed] px-3.5 py-2.5 font-sans text-sm text-[#121210] placeholder:text-zinc-500 focus:border-[#ff3d00] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="sender-email" className="block font-mono text-xs uppercase tracking-wider text-[#474741]">
                  Return Communication Email
                </label>
                <input
                  id="sender-email"
                  type="email"
                  required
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
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the opportunity, engineering scope, or role specifications…"
                  className="mt-1.5 w-full resize-none rounded-[4px] border border-[#d5d0c5] bg-[#f6f3ed] px-3.5 py-2.5 font-sans text-sm text-[#121210] placeholder:text-zinc-500 focus:border-[#ff3d00] focus:outline-none"
                />
              </div>
            </div>

            {sentStatus === "sent" && (
              <div className="rounded-[4px] border border-[#121210] bg-[#e3dec3] px-3.5 py-2.5 font-mono text-xs font-bold text-[#121210]">
                ● Inquiry transmitted directly to {profile.email}. Thank you for reaching out.
              </div>
            )}
            {sentStatus === "fallback" && (
              <div className="space-y-2.5 rounded-[4px] border border-[#121210] bg-[#ebe8e2] px-4 py-3 font-mono text-xs text-[#121210]">
                <p className="font-semibold">
                  Your message is pre-filled and ready — send directly via:
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-signal inline-flex items-center px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider"
                  >
                    Send via Gmail
                  </a>
                  <a
                    href={mailtoHref}
                    className="btn-putty inline-flex items-center px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider"
                  >
                    Email App
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-putty inline-flex items-center px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:flex-wrap">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex flex-1 min-h-11 items-center justify-center gap-2 btn-signal px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{sending ? "Sending..." : "Send Inquiry"}</span>
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("WhatsApp Console", profile.phone)}
                className="inline-flex min-h-11 items-center justify-center gap-2 btn-putty px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider"
              >
                <MessageCircle className="h-4 w-4 text-[#ff3d00]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 items-center justify-center gap-2 btn-putty px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider"
              >
                {copiedEmail ? <Check className="h-4 w-4 text-[#ff3d00]" /> : <Copy className="h-4 w-4" />}
                <span>{copiedEmail ? "Copied" : "Copy Email"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
