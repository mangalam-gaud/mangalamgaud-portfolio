"use client";

import { useRef, useState } from "react";
import { Cpu } from "lucide-react";
import { skills } from "@/data.js";
import { usePageChoreography, gsap, useGSAP } from "@/lib/motion.js";
import { trackEvent } from "@/lib/analytics.js";

export default function Skills() {
  const [selected, setSelected] = useState(null);
  const scopeRef = useRef(null);
  const gridRef = useRef(null);
  const isFirstRender = useRef(true);

  usePageChoreography(scopeRef);

  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray("[data-filter-item]", gridRef.current);
        if (items.length) {
          gsap.fromTo(
            items,
            { opacity: 0, y: 20, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.48,
              stagger: { each: 0.04, from: "start" },
              ease: "power2.out",
              clearProps: "transform,opacity",
            }
          );
        }
      });
      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [selected], revertOnUpdate: true }
  );

  const groups = selected ? skills.filter((c) => c.category === selected) : skills;
  const totalTools = skills.reduce((acc, cat) => acc + cat.items.length, 0);

  return (
    <div
      ref={scopeRef}
      className="mx-auto min-h-dvh w-full max-w-7xl px-4 pb-28 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      <header className="max-w-3xl">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ff3d00] font-semibold">
          <Cpu className="h-4 w-4" aria-hidden="true" />
          <span>Technical Stack &amp; Tools</span>
        </div>
        <h1 data-hero className="type-h1 mt-3 font-bold text-[#121210] tracking-tight">
          Technical Skills
        </h1>
        <p data-hero className="mt-3 text-base text-[#474741] sm:text-lg">
          Programming languages, Linux security auditing frameworks, distributed cloud infrastructure, and embedded hardware ({totalTools} tools &amp; technologies).
        </p>
      </header>

      {/* Modern Filter Pill Buttons */}
      <div
        data-hero
        role="group"
        aria-label="Filter skill categories"
        className="mt-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          aria-pressed={selected === null}
          onClick={() => {
            setSelected(null);
            trackEvent("skill_filter", { category: "all" });
          }}
          className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-medium transition-all ${
            selected === null
              ? "btn-signal"
              : "border border-[#d5d0c5] bg-[#f6f3ed] text-[#474741] hover:border-[#121210] hover:text-[#121210]"
          }`}
        >
          <span>All Disciplines</span>
          <span className={`font-mono text-[10px] ${selected === null ? "text-white/90" : "text-[#787770]"}`}>({totalTools})</span>
        </button>

        {skills.map((cat) => {
          const active = selected === cat.category;
          return (
            <button
              key={cat.category}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSelected(cat.category);
                trackEvent("skill_filter", { category: cat.category });
              }}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-medium transition-all ${
                active
                  ? "btn-signal"
                  : "border border-[#d5d0c5] bg-[#f6f3ed] text-[#474741] hover:border-[#121210] hover:text-[#121210]"
              }`}
            >
              <span>{cat.category}</span>
              <span className={`font-mono text-[10px] ${active ? "text-white/90" : "text-[#787770]"}`}>
                ({cat.items.length})
              </span>
            </button>
          );
        })}
      </div>

      {/* Categorized Skills Grid */}
      <div ref={gridRef} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((cat, idx) => (
          <section
            key={cat.category}
            data-filter-item
            className="cyber-card p-6 sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-[#d5d0c5] pb-3">
              <span className="font-mono text-xs font-semibold text-[#ff3d00]">
                0{idx + 1}
              </span>
              <span className="font-mono text-xs text-[#787770]">
                {cat.items.length} Technologies
              </span>
            </div>

            <h2 className="mt-3 font-display text-lg font-bold text-[#121210]">
              {cat.category}
            </h2>

            <ul className="mt-5 flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-[#d5d0c5] bg-[#f6f3ed] px-3 py-1 font-mono text-xs text-[#474741] hover:border-[#121210] hover:text-[#121210] transition-colors"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
