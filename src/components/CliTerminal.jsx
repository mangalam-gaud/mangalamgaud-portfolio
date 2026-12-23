"use client";

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data.js";
import { setUiMode } from "@/lib/uiMode.js";
import { executeCliCommand, CLI_COMMAND_NAMES } from "@/lib/cliEngine.js";
import { trackEvent } from "@/lib/analytics.js";

const INITIAL_LINES = [
  { type: "prompt", cmd: "--help" },
  { type: "text", text: "Usage: mangalam [COMMAND]... [OPTION]..." },
  { type: "text", text: "   or: cat <project-id>" },
  { type: "text", text: "   or: man <command>" },
  { type: "text", text: "Interactive Linux portfolio shell for Mangalam Gaud (B.Sc. IT, Mumbai)." },
  { type: "text", text: "" },
  { type: "text", text: "  neofetch            system summary, SGPA (9.01 peak) & repository telemetry" },
  { type: "text", text: "  whoami              engineer profile, college & role focus" },
  { type: "text", text: "  ls [iot|security]   list all 16 shipped repositories" },
  { type: "text", text: "  cat <project-id>    inspect architecture, stack & live links" },
  { type: "text", text: "  nmap                scan exposed engineering services & ports" },
  { type: "text", text: "  sgpa                B.Sc. IT Sem I-V academic progression" },
  { type: "text", text: "  awards              CIIE 1st & 3rd (Solo), Avishkar 2025 & SIH 2026" },
  { type: "text", text: "  skills [domain]     stack across software, security & embedded IoT" },
  { type: "text", text: "  resume [--pdf]      compile 1-page ATS PDF or open /resume" },
  { type: "text", text: "  contact             WhatsApp, mail, GitHub & LinkedIn" },
  { type: "text", text: "  ui <arcade|lab>     switch UI mode (or type `exit`)" },
  { type: "text", text: "  -h, --help, man     display command help or UNIX manual page" },
  { type: "text", text: "  clear               clear terminal scrollback" },
  { type: "text", text: "" },
  { type: "text", text: "Use Tab for autocomplete and Up/Down arrows for command history." },
];

function MatrixRainCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const glyphs = "01アイウエオカキクケコAES256LORA865MHZ";
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops = [];
    let rafId = null;
    let lastTick = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.max(10, Math.floor(width / 18));
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * 25));
    };

    const drawStaticFrame = () => {
      ctx.fillStyle = "#020503";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "rgba(34, 197, 94, 0.16)";
      ctx.font = '13px "DM Mono", monospace';
      for (let i = 0; i < columns; i++) {
        const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
        ctx.fillText(ch, i * 18, (drops[i] % Math.ceil(height / 18)) * 18);
      }
    };

    const tick = (now) => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      if (now - lastTick >= 65) {
        lastTick = now;
        ctx.fillStyle = "rgba(2, 5, 3, 0.16)";
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = "rgba(34, 197, 94, 0.18)";
        ctx.font = '13px "DM Mono", monospace';

        for (let i = 0; i < drops.length; i++) {
          const text = glyphs[Math.floor(Math.random() * glyphs.length)];
          ctx.fillText(text, i * 18, drops[i] * 18);
          if (drops[i] * 18 > height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    if (reduced) {
      drawStaticFrame();
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

function KaliPrompt({ cmd }) {
  return (
    <span className="inline-flex flex-wrap items-baseline">
      <span className="font-bold text-[#ef4444]">mangaud@kali</span>
      <span className="text-[#e5e7eb]">:</span>
      <span className="font-bold text-[#3b82f6]">~</span>
      <span className="text-[#e5e7eb]">$&nbsp;</span>
      {cmd !== undefined ? <span className="text-[#e5e7eb]">{cmd}</span> : null}
    </span>
  );
}

export default function CliTerminal() {
  const navigate = useNavigate();
  const [entries, setEntries] = useState(INITIAL_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [entries]);

  const runCommand = async (raw) => {
    const cmdText = raw.trim();
    if (!cmdText) {
      setEntries((prev) => [...prev, { type: "prompt", cmd: "" }]);
      return;
    }

    setHistory((prev) => [cmdText, ...prev.slice(0, 29)]);
    setHistIdx(-1);
    setInput("");
    trackEvent("cli_terminal_command", { command: cmdText.split(/\s+/)[0] });

    const res = await executeCliCommand(cmdText);
    if (res.action === "clear") {
      setEntries([]);
      return;
    }

    setEntries((prev) => [
      ...prev,
      { type: "prompt", cmd: cmdText },
      ...res.lines,
    ]);

    if (res.action === "navigate" && res.route) {
      navigate(res.route);
      if (!res.route.startsWith("/resume")) {
        setUiMode("arcade");
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = Math.min(history.length - 1, histIdx + 1);
      setHistIdx(next);
      setInput(history[next]);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput("");
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      if (val.startsWith("cat ")) {
        const q = val.slice(4);
        const match = projects.find((p) => p.id.startsWith(q));
        if (match) setInput(`cat ${match.id}`);
        return;
      }
      const cmdMatch = CLI_COMMAND_NAMES.find((c) => c.startsWith(val));
      if (cmdMatch) {
        setInput(
          cmdMatch + (cmdMatch === "cat" || cmdMatch === "man" || cmdMatch === "ui" ? " " : "")
        );
      }
    }
  };

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#020503] px-3 pb-6 pt-22 font-mono text-[13.5px] leading-[1.45] text-[#22c55e] sm:px-6 sm:text-[15px]">
      <MatrixRainCanvas />

      <div
        onClick={() => inputRef.current?.focus()}
        className="relative z-10 mx-auto h-full max-w-[1160px] cursor-text overflow-y-auto rounded-lg border border-[#22c55e]/35 bg-[#000000]/94 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-6"
      >
        <div className="w-full space-y-0.5">
          {entries.map((item, idx) => {
            if (item.type === "prompt") {
              return (
                <div key={idx} className={idx > 0 ? "pt-1" : ""}>
                  <KaliPrompt cmd={item.cmd} />
                </div>
              );
            }

            const color =
              item.type === "error"
                ? "text-[#ef4444]"
                : item.type === "heading" || item.type === "success"
                  ? "text-[#4ade80]"
                  : "text-[#22c55e]";

            if (item.href || item.route) {
              return (
                <div key={idx} className={`whitespace-pre-wrap break-words ${color}`}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (item.href) {
                        window.open(item.href, "_blank", "noopener,noreferrer");
                      } else if (item.route) {
                        if (!item.route.startsWith("/resume")) {
                          setUiMode("arcade");
                        }
                        navigate(item.route);
                      }
                    }}
                    className="inline-flex items-center gap-1 text-left underline decoration-[#22c55e]/60 underline-offset-4 hover:text-[#86efac]"
                  >
                    <span>{item.text}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              );
            }

            return (
              <pre key={idx} className={`whitespace-pre-wrap break-words font-mono ${color}`}>
                {item.text || " "}
              </pre>
            );
          })}

          {/* Active Prompt Line */}
          <div className="flex items-center pt-0.5">
            <KaliPrompt />
            <div className="relative flex flex-1 items-center">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Kali Linux terminal command input"
                spellCheck={false}
                autoCapitalize="none"
                autoComplete="off"
                className="w-full bg-transparent text-[#e5e7eb] caret-[#22c55e] focus:outline-none"
                style={input.length === 0 ? { width: "2px", minWidth: "2px" } : undefined}
              />
              {input.length === 0 && (
                <span
                  aria-hidden="true"
                  className="inline-block h-[1.15em] w-[9px] bg-[#22c55e]"
                />
              )}
            </div>
          </div>

          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}
