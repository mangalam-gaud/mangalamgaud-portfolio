"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowUpRight, Compass, FolderGit2 } from "lucide-react";
import { projects } from "@/data.js";
import { trackCommandPalette } from "@/lib/analytics.js";

const PAGE_ITEMS = [
  { path: "/", label: "Overview", hint: "Hardware Lab & Overview", group: "Sections" },
  { path: "/projects", label: "Selected Works", hint: "All 12 Engineering Projects", group: "Sections" },
  { path: "/skills", label: "Technical Skills", hint: "Systems, Security & Hardware", group: "Sections" },
  { path: "/about", label: "About", hint: "Honors, Academic Record & Awards", group: "Sections" },
  { path: "/experience", label: "Experience", hint: "Hackathon Track Record & Roles", group: "Sections" },
  { path: "/education", label: "Education & SGPA", hint: "B.Sc. IT (Peak 9.01 · Avg 8.11/10)", group: "Sections" },
  { path: "/resume", label: "Résumé", hint: "Download PDF & Printable Curriculum Vitae", group: "Sections" },
  { path: "/contact", label: "Contact & Résumé", hint: "Direct Inquiries & Verified PDF", group: "Sections" },
];

const PROJECT_ITEMS = projects.map((p) => ({
  path: `/projects/${p.id}`,
  label: p.title,
  hint: p.subtitle,
  group: "Projects",
}));

const ALL_ITEMS = [...PAGE_ITEMS, ...PROJECT_ITEMS];

export function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PAGE_ITEMS;
    return ALL_ITEMS.filter((i) => `${i.label} ${i.hint} ${i.group}`.toLowerCase().includes(q));
  }, [query]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement;
      setQuery("");
      setActive(0);
      inputRef.current?.focus();
    } else if (previousFocusRef.current) {
      const prev = previousFocusRef.current;
      previousFocusRef.current = null;
      if (typeof prev.focus === "function" && prev.isConnected !== false) {
        prev.focus();
      }
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    const q = query.trim();
    if (!open || !q || results.length > 0) return;
    const timer = window.setTimeout(() => {
      trackCommandPalette("no_results", q);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [open, query, results.length]);

  if (!open) return null;

  const handleDismiss = (method) => {
    trackCommandPalette("dismiss", method);
    onClose();
  };

  const go = (path, label) => {
    trackCommandPalette("select", label || path);
    onClose();
    navigate(path);
  };

  const onKeyDown = (e) => {
    if (e.key === "Tab") {
      const focusables = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables || focusables.length === 0) {
        e.preventDefault();
        return;
      }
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
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      handleDismiss("escape");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (results.length ? (a + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active].path, results[active].label);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[130] flex items-start justify-center bg-[#f2efe9]/95 px-4 pt-4 sm:pt-[12dvh] backdrop-blur-xl"
      onClick={() => handleDismiss("backdrop")}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-xl flex-col overflow-hidden rounded-[4px] border border-[#121210] bg-[#f6f3ed] shadow-[0_6px_0_#121210]"
      >
        <div className="flex items-center gap-3 border-b border-[#d5d0c5] bg-[#f6f3ed] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#ff3d00]" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search systems, capabilities, or sections…"
            aria-label="Search navigation"
            className="h-10 w-full bg-transparent font-sans text-sm text-[#121210] placeholder:text-[#5e5d56] focus:outline-none"
          />
          <kbd className="rounded-md border border-[#d5d0c5] bg-[#ebe8e2] px-2 py-0.5 font-mono text-[10px] text-[#474741]">
            ESC
          </kbd>
        </div>

        <ul role="listbox" aria-label="Destinations" className="max-h-[min(50dvh,calc(100dvh-9rem))] overflow-y-auto p-2">
          {results.map((r, i) => {
            const Icon = r.group === "Sections" ? Compass : FolderGit2;
            const isSelected = i === active;
            return (
              <li key={r.path}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r.path, r.label)}
                  className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-[4px] px-3.5 py-2.5 text-left transition-all ${
                    isSelected
                      ? "bg-[#e3dec3] text-[#121210]"
                      : "text-[#474741] hover:text-[#121210]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${isSelected ? "text-[#c42f00]" : "text-[#5e5d56]"}`}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-display text-sm font-medium">{r.label}</span>
                      <span className="block truncate font-mono text-[11px] text-[#5e5d56]">
                        {r.hint}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 shrink-0 ${isSelected ? "text-[#c42f00]" : "opacity-0"}`}
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
          {results.length === 0 && (
            <li className="px-4 py-8 text-center font-mono text-xs text-[#5e5d56]">
              No matching results
            </li>
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-[#d5d0c5] bg-[#ebe8e2] px-4 py-2.5 text-[11px] text-[#5e5d56] font-mono">
          <span>Navigate with ↑↓ • Select with ↵</span>
          <span>mangalamgaud.pages.dev</span>
        </div>
      </div>
    </div>
  );
}
