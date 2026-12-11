"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowUpRight, Compass, FolderGit2, Terminal } from "lucide-react";
import { projects } from "@/data.js";
import { CLI_COMMAND_NAMES, executeCliCommand } from "@/lib/cliEngine.js";
import { setUiMode } from "@/lib/uiMode.js";
import { trackCommandPalette } from "@/lib/analytics.js";

const PAGE_ITEMS = [
  { path: "/", label: "Overview", hint: "Flagship Showcase & Overview", group: "Sections" },
  { path: "/projects", label: "Selected Works", hint: `All ${projects.length} Engineering Projects`, group: "Sections" },
  { path: "/skills", label: "Technical Skills", hint: "Systems, Security & Hardware", group: "Sections" },
  { path: "/about", label: "About", hint: "Honors, Academic Record & Awards", group: "Sections" },
  { path: "/experience", label: "Experience", hint: "Hackathon Track Record & Roles", group: "Sections" },
  { path: "/education", label: "Education & SGPA", hint: "B.Sc. IT (Peak 9.01 · Avg 8.11/10)", group: "Sections" },
  { path: "/resume", label: "Résumé", hint: "Download PDF & Printable Curriculum Vitae", group: "Sections" },
  { path: "/contact", label: "Contact & Résumé", hint: "Direct Inquiries & Verified PDF", group: "Sections" },
];

const UI_SWITCH_ITEMS = [
  { actionMode: "arcade", label: "UI Mode: Arcade", hint: "Switch to GrowthX-inspired default showcase", group: "Modes" },
  { actionMode: "lab", label: "UI Mode: Hardware Lab", hint: "3D PCB rig, drafting grid & color customizer", group: "Modes" },
  { actionMode: "cli", label: "UI Mode: Linux CLI", hint: "Open full Matrix TUI terminal (`help` / `man`)", group: "Modes" },
];

const PROJECT_ITEMS = projects.map((p) => ({
  path: `/projects/${p.id}`,
  label: p.title,
  hint: p.subtitle,
  group: "Projects",
}));

const ALL_ITEMS = [...PAGE_ITEMS, ...UI_SWITCH_ITEMS, ...PROJECT_ITEMS];

function looksLikeCliCommand(raw) {
  const first = raw.trim().split(/\s+/)[0]?.toLowerCase() || "";
  return CLI_COMMAND_NAMES.includes(first) || first === "?";
}

export function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [cliOutput, setCliOutput] = useState(null);
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  const isCliInput = useMemo(() => looksLikeCliCommand(query), [query]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [...PAGE_ITEMS, ...UI_SWITCH_ITEMS];
    return ALL_ITEMS.filter((i) => `${i.label} ${i.hint} ${i.group}`.toLowerCase().includes(q));
  }, [query]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement;
      setQuery("");
      setActive(0);
      setCliOutput(null);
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

  if (!open) return null;

  const handleDismiss = (method) => {
    trackCommandPalette("dismiss", method);
    onClose();
  };

  const runPaletteCommand = async (raw) => {
    trackCommandPalette("cli_exec", raw);
    const res = await executeCliCommand(raw);
    if (res.action === "clear") {
      setCliOutput(null);
      setQuery("");
      return;
    }
    if (res.action === "switch_ui") {
      onClose();
      return;
    }
    if (res.action === "navigate" && res.route) {
      onClose();
      navigate(res.route);
      return;
    }
    setCliOutput({ cmd: raw.trim(), lines: res.lines });
  };

  const selectItem = (item) => {
    if (item.actionMode) {
      trackCommandPalette("switch_mode", item.actionMode);
      setUiMode(item.actionMode);
      onClose();
      return;
    }
    trackCommandPalette("select", item.label || item.path);
    onClose();
    navigate(item.path);
  };

  const onKeyDown = (e) => {
    if (e.key === "Tab") {
      const focusables = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (isCliInput) {
        runPaletteCommand(query);
      } else if (results[active]) {
        selectItem(results[active]);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[210] flex items-start justify-center bg-[#16121c]/65 px-4 pt-4 sm:pt-[10dvh] backdrop-blur-sm"
      onClick={() => handleDismiss("backdrop")}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette and quick CLI"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        className="gx-card-lg flex max-h-[calc(100dvh-2rem)] w-full max-w-2xl flex-col overflow-hidden bg-[#fff4c1]"
      >
        <div className="flex items-center gap-3 border-b-2 border-[#16121c] bg-[#ffffff] px-4 py-3">
          {isCliInput ? (
            <Terminal className="h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
          ) : (
            <Search className="h-4 w-4 shrink-0 text-[#2958d4]" aria-hidden="true" />
          )}
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects OR type CLI command (whoami, sgpa, awards, help, ui cli)…"
            aria-label="Search navigation or execute CLI command"
            className="h-10 w-full bg-transparent font-sans text-sm font-medium text-[#16121c] placeholder:text-[#4f4759] focus:outline-none"
          />
          {isCliInput && (
            <button
              type="button"
              onClick={() => runPaletteCommand(query)}
              className="rounded-full border-2 border-[#16121c] bg-[#3ed598] px-3 py-1 font-mono text-[11px] font-bold text-[#16121c]"
            >
              Run ↵
            </button>
          )}
          <kbd className="rounded-full border-2 border-[#16121c] bg-[#ffe24d] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#16121c]">
            ESC
          </kbd>
        </div>

        {/* Inline CLI Output Drawer */}
        {cliOutput && (
          <div className="max-h-56 overflow-y-auto border-b-2 border-[#16121c] bg-[#071109] px-4 py-3 font-mono text-xs text-[#d1fae5]">
            <div className="mb-1.5 flex items-center justify-between text-[#4ade80]">
              <span>$ {cliOutput.cmd}</span>
              <button
                type="button"
                onClick={() => setCliOutput(null)}
                className="text-[10px] text-[#86efac] underline"
              >
                Clear output
              </button>
            </div>
            <div className="space-y-1">
              {cliOutput.lines.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.type === "heading"
                      ? "font-bold text-[#fde047]"
                      : line.type === "error"
                        ? "text-[#fca5a5]"
                        : line.type === "accent"
                          ? "text-[#67e8f9]"
                          : line.type === "success"
                            ? "text-[#4ade80]"
                            : "text-[#d1fae5]"
                  }
                >
                  {line.route ? (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate(line.route);
                      }}
                      className="underline hover:text-[#fde047]"
                    >
                      {line.text}
                    </button>
                  ) : (
                    line.text
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <ul
          role="listbox"
          aria-label="Destinations and commands"
          className="max-h-[min(46dvh,calc(100dvh-10rem))] overflow-y-auto p-2.5"
        >
          {results.map((r, i) => {
            const Icon =
              r.group === "Modes" ? Terminal : r.group === "Sections" ? Compass : FolderGit2;
            const isSelected = i === active && !isCliInput;
            return (
              <li key={r.path || r.actionMode}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => selectItem(r)}
                  className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left transition-all ${
                    isSelected
                      ? "border-[#16121c] bg-[#ffe24d] text-[#16121c] shadow-[2px_2px_0_#16121c]"
                      : "border-transparent text-[#16121c] hover:bg-[#ffffff]/70"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${isSelected ? "text-[#16121c]" : "text-[#2958d4]"}`}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-display text-sm font-bold">{r.label}</span>
                      <span className="block truncate font-mono text-[11px] text-[#4f4759]">
                        {r.hint}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 shrink-0 ${isSelected ? "text-[#16121c]" : "opacity-0"}`}
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
          {results.length === 0 && !isCliInput && (
            <li className="px-4 py-6 text-center font-mono text-xs text-[#4f4759]">
              No matching routes — try typing CLI command `help`, `whoami`, `sgpa`, or `awards`.
            </li>
          )}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#16121c] bg-[#f9eecf] px-4 py-2 font-mono text-[10.5px] text-[#16121c]">
          <span>CLI: help · whoami · sgpa · awards · resume --pdf · ui cli</span>
          <span>↑↓ Navigate · ↵ Run/Open</span>
        </div>
      </div>
    </div>
  );
}
