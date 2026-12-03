"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SEGMENTS = 20;

/**
 * Tactile Hardware Calibration Preloader (Precision Industrial Hardware Lab).
 * Draws the machined MG monogram, increments a calibrated 20-segment LED gauge,
 * and sweeps cleanly upward once per session (~1.1s). Respects reduced-motion.
 */
export function HardwareLoader() {
  const [phase, setPhase] = useState(() => {
    if (typeof window === "undefined") return "done";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = window.sessionStorage?.getItem("mg_calibrated") === "1";
    } catch {
      seen = false;
    }
    return reduced || seen ? "done" : "running";
  });
  const [progress, setProgress] = useState(0);
  const timersRef = useRef({ frame: 0, exitTimer: 0, doneTimer: 0 });

  const clearScheduled = useCallback(() => {
    const { frame, exitTimer, doneTimer } = timersRef.current;
    if (frame) cancelAnimationFrame(frame);
    if (exitTimer) clearTimeout(exitTimer);
    if (doneTimer) clearTimeout(doneTimer);
    timersRef.current = { frame: 0, exitTimer: 0, doneTimer: 0 };
  }, []);

  const handleSkip = useCallback(() => {
    clearScheduled();
    try {
      window.sessionStorage?.setItem("mg_calibrated", "1");
    } catch {
      // Ignore
    }
    setPhase("done");
  }, [clearScheduled]);

  useEffect(() => {
    if (phase !== "running") return;

    let cancelled = false;
    const start = performance.now();
    const duration = 980; // crisp sub-1s calibration sweep

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease-out cubic progression
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        timersRef.current.frame = requestAnimationFrame(tick);
      } else {
        try {
          window.sessionStorage?.setItem("mg_calibrated", "1");
        } catch {
          // Ignore storage error
        }
        timersRef.current.exitTimer = window.setTimeout(() => {
          if (!cancelled) setPhase("exiting");
        }, 140);
        timersRef.current.doneTimer = window.setTimeout(() => {
          if (!cancelled) setPhase("done");
        }, 540);
      }
    };

    timersRef.current.frame = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      clearScheduled();
    };
  }, [phase, clearScheduled]);

  if (phase === "done") return null;

  const activeSegments = Math.round((progress / 100) * SEGMENTS);

  return (
    <div
      role="status"
      aria-label="Calibrating portfolio workspace"
      onClick={handleSkip}
      className={`fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-y-auto bg-[#f2efe9] px-6 py-12 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        phase === "exiting" ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      {/* Subtle 32px Drafting Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(18, 18, 16, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(18, 18, 16, 0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Corner Calibration Registration Marks */}
      <div className="pointer-events-none absolute top-6 left-6 font-mono text-[10px] font-bold tracking-widest text-[#787770]">
        + CHASSIS_INIT
      </div>
      <div className="pointer-events-none absolute top-6 right-6 font-mono text-[10px] font-bold tracking-widest text-[#787770]">
        REV_2026 +
      </div>

      {/* Center Animated Hardware Monogram + Gauge */}
      <div className="relative flex flex-col items-center">
        {/* Precision MG Machined Badge */}
        <div className="relative flex h-16 w-16 sm:h-24 sm:w-24 items-center justify-center rounded-[10px] border-2 border-[#121210] bg-[#161513] shadow-[0_4px_0_#121210]">
          <img
            src="/logo.svg?v=5"
            alt="MG Monogram"
            width={80}
            height={80}
            className="h-12 w-12 sm:h-20 sm:w-20 transition-transform duration-300"
            style={{
              transform: `scale(${0.92 + (progress / 100) * 0.08})`,
            }}
          />
          <span
            className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 rounded-full border border-[#121210] bg-[#ff3d00]"
            style={{ opacity: progress > 15 ? 1 : 0.3 }}
          />
        </div>

        {/* Brand & Instrument Readout */}
        <div className="mt-6 text-center">
          <p className="font-display text-lg font-black tracking-tight text-[#121210]">
            MANGALAM GAUD
          </p>
          <p className="mt-0.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#ff3d00]">
            Systems &amp; Security Lab
          </p>
        </div>

        {/* 20-Segment LED Calibration Bar */}
        <div className="mt-6 flex items-center gap-1 rounded-[4px] border border-[#121210] bg-[#ebe8e2] p-1.5">
          {Array.from({ length: SEGMENTS }).map((_, i) => {
            const lit = i < activeSegments;
            const isSignal = i >= SEGMENTS - 4;
            return (
              <span
                key={i}
                className={`h-3.5 w-2 rounded-[1px] transition-colors duration-75 ${
                  lit
                    ? isSignal
                      ? "bg-[#ff3d00]"
                      : "bg-[#121210]"
                    : "bg-[#d5d0c5]"
                }`}
              />
            );
          })}
        </div>

        {/* Digital Calibration Percentage */}
        <div className="mt-3 flex w-full items-center justify-between font-mono text-[10px] font-bold uppercase tracking-widest text-[#474741]">
          <span>{progress < 100 ? "CALIBRATING WEBGL2..." : "READY"}</span>
          <span className="tabular-nums text-[#121210]">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleSkip();
        }}
        className="absolute bottom-6 rounded px-2 py-1 font-mono text-[9.5px] uppercase tracking-widest text-[#787770] transition-colors hover:text-[#121210] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3d00]"
      >
        Click anywhere to skip
      </button>
    </div>
  );
}
