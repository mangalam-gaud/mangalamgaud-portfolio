"use client";

import { useRef } from "react";
import { playClick } from "@/lib/sound.js";
import { trackEvent } from "@/lib/analytics.js";

/**
 * Teenage Engineering / Braun-inspired Tactile Rotary Potentiometer.
 * Supports pointer drag rotation and keyboard ArrowUp/ArrowDown accessibility.
 */
export function RotaryEncoder({
  label,
  unit = "",
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
}) {
  const dragRef = useRef({ active: false, startY: 0, startVal: value });

  const norm = Math.max(0, Math.min(1, (value - min) / (max - min)));
  const angle = -135 + norm * 270;

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, startY: e.clientY, startVal: value };
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dy = dragRef.current.startY - e.clientY;
    const range = max - min;
    const delta = Math.round((dy / 110) * (range / step)) * step;
    const next = Math.max(min, Math.min(max, dragRef.current.startVal + delta));
    if (next !== value) {
      onChange(next);
    }
  };

  const endDrag = (e, shouldPlayClick = true) => {
    if (dragRef.current.active) {
      dragRef.current.active = false;
      try {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore if pointer capture was already released
      }
      if (shouldPlayClick) {
        playClick();
        if (value !== dragRef.current.startVal) {
          trackEvent("rotary_encoder_adjust", { label, value, unit, input: "pointer" });
        }
      }
    }
  };

  const onPointerUp = (e) => endDrag(e, true);
  const onPointerCancel = (e) => endDrag(e, false);

  const onKeyDown = (e) => {
    if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      playClick();
      const next = Math.min(max, value + step);
      onChange(next);
      if (next !== value) {
        trackEvent("rotary_encoder_adjust", { label, value: next, unit, input: "keyboard" });
      }
    } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      playClick();
      const next = Math.max(min, value - step);
      onChange(next);
      if (next !== value) {
        trackEvent("rotary_encoder_adjust", { label, value: next, unit, input: "keyboard" });
      }
    }
  };

  // 11 perimeter calibration ticks from -135 to +135 deg
  const ticks = Array.from({ length: 11 }, (_, i) => -135 + i * 27);

  return (
    <div className="flex flex-col items-center gap-1.5 select-none">
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onKeyDown={onKeyDown}
        className="relative flex h-16 w-16 cursor-ns-resize items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3d00] [touch-action:none]"
      >
        {/* Perimeter Calibration Scale */}
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {ticks.map((deg, idx) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const x1 = 32 + Math.cos(rad) * 26;
            const y1 = 32 + Math.sin(rad) * 26;
            const x2 = 32 + Math.cos(rad) * 30;
            const y2 = 32 + Math.sin(rad) * 30;
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={deg <= angle ? "#ff3d00" : "#787770"}
                strokeWidth="1.5"
                strokeLinecap="square"
              />
            );
          })}
        </svg>

        {/* Machined Anodized Knob Body */}
        <div
          style={{ transform: `rotate(${angle}deg)` }}
          className="relative h-11 w-11 rounded-full border border-[#121210] bg-[#161513] shadow-[0_2px_0_#121210] transition-transform duration-75"
        >
          {/* Signal Vermilion Indicator Slot */}
          <span className="absolute top-1.5 left-1/2 h-3 w-1 -translate-x-1/2 rounded-full bg-[#ff3d00]" />
        </div>
      </div>

      <div className="text-center font-mono">
        <span className="block text-[9px] font-bold uppercase tracking-wider text-[#5e5d56]">
          {label}
        </span>
        <span className="text-[11px] font-bold text-[#121210]">
          {value}
          {unit}
        </span>
      </div>
    </div>
  );
}
