"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  X,
  Download,
  FileText,
  CheckCircle2,
  Shield,
  Layers,
  Radio,
  ExternalLink,
  UserCheck,
  Database,
} from "lucide-react";
import { buildAtsResumePdf, ROLE_METADATA } from "@/lib/atsResume.js";
import { playClick, playPulse } from "@/lib/sound.js";
import { trackEvent, trackResumeDownload } from "@/lib/analytics.js";

const ROLE_ICONS = {
  general: FileText,
  security: Shield,
  fullstack: Layers,
  iot: Radio,
  database: Database,
};

export function ResumeDownloadModal({ open, onClose }) {
  const [selectedRole, setSelectedRole] = useState("general");
  const [includePhoto, setIncludePhoto] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(null);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      const prevEl = previousFocusRef.current;
      if (prevEl && typeof prevEl.focus === "function") {
        prevEl.focus();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = async () => {
    setDownloading(true);
    setDownloadError(null);
    playPulse();
    trackResumeDownload("pdf", selectedRole, includePhoto ? "modal_photo" : "modal_text");
    try {
      const doc = await buildAtsResumePdf(selectedRole, includePhoto);
      const filename = `Mangalam-Gaud-Resume-${selectedRole.toUpperCase()}${
        includePhoto ? "-Photo" : ""
      }.pdf`;
      doc.save(filename);
    } catch {
      setDownloadError("PDF compilation failed. Please try again or use the web-printable résumé.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#121210]/70 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-[4px] border border-[#121210] bg-[#f2efe9] p-6 sm:p-8 shadow-[0_6px_0_#121210]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#d5d0c5] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#ff3d00] animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#ff3d00] font-bold">
                ATS PDF Builder
              </span>
            </div>
            <h2
              id="resume-modal-title"
              className="mt-1.5 font-display text-2xl font-bold text-[#121210] tracking-tight"
            >
              Download Résumé
            </h2>
            <p className="mt-1 text-xs text-[#474741]">
              Select your target engineering focus and preferred document format.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => {
              playClick();
              onClose();
            }}
            aria-label="Close modal"
            className="btn-putty flex min-h-11 min-w-11 items-center justify-center p-1.5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 1. Target Role Selection */}
        <div className="mt-6">
          <label
            id="role-focus-label"
            htmlFor="role-focus-general"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#121210] font-bold"
          >
            1. Select Role Focus
          </label>
          <div
            role="group"
            aria-labelledby="role-focus-label"
            className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
          >
            {Object.entries(ROLE_METADATA).map(([roleKey, meta]) => {
              const Icon = ROLE_ICONS[roleKey] || FileText;
              const isSelected = selectedRole === roleKey;
              return (
                <button
                  key={roleKey}
                  id={`role-focus-${roleKey}`}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    playClick();
                    setSelectedRole(roleKey);
                    trackEvent("resume_role_switch", { role: roleKey, context: "resume_modal" });
                  }}
                  className={`flex flex-col text-left rounded-[4px] border p-3 transition-all duration-150 ${
                    isSelected
                      ? "border-[#121210] bg-[#e3dec3] shadow-[0_2px_0_#121210]"
                      : "border-[#d5d0c5] bg-[#f6f3ed] hover:border-[#121210]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className={`h-4 w-4 ${isSelected ? "text-[#ff3d00]" : "text-[#474741]"}`} />
                      <span className="font-display text-xs font-bold text-[#121210]">
                        {meta.label}
                      </span>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#ff3d00] shrink-0" />
                    )}
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] leading-snug text-[#474741]">
                    {meta.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Format Compliance Option */}
        <div className="mt-6 border-t border-[#d5d0c5] pt-5">
          <label
            id="format-mode-label"
            htmlFor="format-mode-text"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#121210] font-bold"
          >
            2. Format &amp; Compliance Mode
          </label>
          <div
            role="group"
            aria-labelledby="format-mode-label"
            className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
          >
            <button
              id="format-mode-text"
              type="button"
              aria-pressed={!includePhoto}
              onClick={() => {
                playClick();
                setIncludePhoto(false);
                trackEvent("resume_photo_toggle", { include_photo: false, context: "resume_modal" });
              }}
              className={`flex items-center gap-3 rounded-[4px] border p-3 transition-all ${
                !includePhoto
                  ? "border-[#121210] bg-[#e3dec3] shadow-[0_2px_0_#121210]"
                  : "border-[#d5d0c5] bg-[#f6f3ed] hover:border-[#121210]"
              }`}
            >
              <FileText className={`h-5 w-5 shrink-0 ${!includePhoto ? "text-[#ff3d00]" : "text-[#474741]"}`} />
              <div className="text-left">
                <span className="block font-display text-xs font-bold text-[#121210]">
                  Standard Text-Only (ATS-Strict)
                </span>
                <span className="block font-mono text-[10px] text-[#474741]">
                  Clean single-column layout · No photo
                </span>
              </div>
            </button>

            <button
              type="button"
              aria-pressed={includePhoto}
              onClick={() => {
                playClick();
                setIncludePhoto(true);
                trackEvent("resume_photo_toggle", { include_photo: true, context: "resume_modal" });
              }}
              className={`flex items-center gap-3 rounded-[4px] border p-3 transition-all ${
                includePhoto
                  ? "border-[#121210] bg-[#e3dec3] shadow-[0_2px_0_#121210]"
                  : "border-[#d5d0c5] bg-[#f6f3ed] hover:border-[#121210]"
              }`}
            >
              <UserCheck className={`h-5 w-5 shrink-0 ${includePhoto ? "text-[#ff3d00]" : "text-[#474741]"}`} />
              <div className="text-left">
                <span className="block font-display text-xs font-bold text-[#121210]">
                  With Portrait Photo
                </span>
                <span className="block font-mono text-[10px] text-[#474741]">
                  Includes verified portrait thumbnail
                </span>
              </div>
            </button>
          </div>
        </div>

        {downloadError && (
          <p
            role="alert"
            className="mt-5 rounded-[4px] border border-[#ff3d00] bg-[#ff3d00]/10 px-3.5 py-2.5 font-mono text-xs font-bold text-[#ff3d00]"
          >
            {downloadError}
          </p>
        )}

        {/* 3. Action Buttons */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#d5d0c5] pt-5">
          <Link
            to="/resume"
            onClick={() => {
              trackEvent("resume_web_printable_click", { role: selectedRole, context: "resume_modal" });
              onClose();
            }}
            className="flex min-h-11 items-center gap-1.5 font-mono text-xs font-bold text-[#474741] transition-colors hover:text-[#ff3d00]"
          >
            <span>Or read web-printable résumé</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="btn-signal flex min-h-[44px] items-center justify-center gap-2 px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            <span>{downloading ? "Compiling PDF..." : `Download ${selectedRole.toUpperCase()} Résumé (PDF)`}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
