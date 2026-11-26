"use client";

import { useEffect, useState } from "react";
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
import { trackResumeDownload } from "@/lib/analytics.js";

const ROLE_ICONS = {
  general: FileText,
  security: Shield,
  fullstack: Layers,
  iot: Radio,
  database: Database,
};

export function ResumeDownloadModal({ open, onClose }) {
  const [selectedRole, setSelectedRole] = useState("general");
  const [includePhoto, setIncludePhoto] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = async () => {
    setDownloading(true);
    playPulse();
    trackResumeDownload(`modal_${selectedRole}_${includePhoto ? "photo" : "text"}`);
    try {
      const doc = await buildAtsResumePdf(selectedRole, includePhoto);
      const filename = `Mangalam-Gaud-Resume-${selectedRole.toUpperCase()}${
        includePhoto ? "-Photo" : ""
      }.pdf`;
      doc.save(filename);
    } catch {
      // PDF generation fallback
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
        className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-[4px] border border-[#121210] bg-[#f2efe9] p-6 sm:p-8 shadow-[0_6px_0_#121210]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#d5d0c5] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#ff3d00] animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#ff3d00] font-bold">
                Official Career Dossier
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
            type="button"
            onClick={() => {
              playClick();
              onClose();
            }}
            aria-label="Close modal"
            className="btn-putty p-1.5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 1. Target Role Selection */}
        <div className="mt-6">
          <label className="block font-mono text-[11px] uppercase tracking-wider text-[#121210] font-bold">
            1. Select Role Focus
          </label>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {Object.entries(ROLE_METADATA).map(([roleKey, meta]) => {
              const Icon = ROLE_ICONS[roleKey] || FileText;
              const isSelected = selectedRole === roleKey;
              return (
                <button
                  key={roleKey}
                  type="button"
                  onClick={() => {
                    playClick();
                    setSelectedRole(roleKey);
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
          <label className="block font-mono text-[11px] uppercase tracking-wider text-[#121210] font-bold">
            2. Format &amp; Compliance Mode
          </label>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                playClick();
                setIncludePhoto(false);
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
                  Standard Text-Only (Recommended)
                </span>
                <span className="block font-mono text-[10px] text-[#474741]">
                  Clean single-column layout · No photo
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                setIncludePhoto(true);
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
                  Executive Technical Dossier
                </span>
                <span className="block font-mono text-[10px] text-[#474741]">
                  Includes verified portrait thumbnail
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* 3. Action Buttons */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#d5d0c5] pt-5">
          <Link
            to="/resume"
            onClick={onClose}
            className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#474741] transition-colors hover:text-[#ff3d00]"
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
