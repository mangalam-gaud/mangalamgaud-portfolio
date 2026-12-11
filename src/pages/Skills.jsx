"use client";

import { useRef, useState } from "react";
import { skills } from "@/data.js";
import { usePageChoreography, useFilterReveal } from "@/lib/motion.js";
import { trackEvent } from "@/lib/analytics.js";

const CARD_BADGES = [
  "bg-[#ffe24d]",
  "bg-[#ff6fb1]",
  "bg-[#3ed598]",
  "bg-[#b9a2ff]",
  "bg-[#e4f25c]",
  "bg-[#ffe24d]",
];

export default function Skills() {
  const [selected, setSelected] = useState(null);
  const scopeRef = useRef(null);
  const gridRef = useRef(null);

  usePageChoreography(scopeRef);
  useFilterReveal(gridRef, selected);

  const groups = selected ? skills.filter((c) => c.category === selected) : skills;
  const totalTools = skills.reduce((acc, cat) => acc + cat.items.length, 0);

  return (
    <div ref={scopeRef} className="w-full overflow-x-clip">
      <header className="border-b-2 border-[#16121c] bg-[#2958d4] px-5 pb-12 pt-28 text-[#fff4c1] sm:px-8 lg:pt-32">
        <div className="mx-auto max-w-[1120px]">
          <span data-hero className="gx-tag bg-[#ffe24d] text-[#16121c]">
            {totalTools} Verified Tools &amp; Stacks
          </span>
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 data-hero className="type-h1 text-[#fff4c1]">
              Capabilities Matrix
            </h1>
            <p data-hero className="max-w-md font-sans text-base text-[#eef2ff]">
              Languages, Linux security suites, production databases, and embedded hardware.
            </p>
          </div>

          <div
            data-hero
            role="group"
            aria-label="Filter skill categories"
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            <button
              type="button"
              aria-pressed={selected === null}
              onClick={() => {
                setSelected(null);
                trackEvent("skill_filter", { category: "all" });
              }}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-[#16121c] px-4 py-1.5 font-sans text-xs font-bold transition-all ${
                selected === null
                  ? "bg-[#ffe24d] text-[#16121c] shadow-[3px_3px_0_#16121c]"
                  : "bg-white text-[#16121c] hover:bg-[#fff4c1]"
              }`}
            >
              <span>All Disciplines</span>
              <span className="tabular-mono rounded-full border border-[#16121c] bg-white px-2 py-0.5 text-[11px]">
                {totalTools}
              </span>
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
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-[#16121c] px-4 py-1.5 font-sans text-xs font-bold transition-all ${
                    active
                      ? "bg-[#3ed598] text-[#16121c] shadow-[3px_3px_0_#16121c]"
                      : "bg-white text-[#16121c] hover:bg-[#fff4c1]"
                  }`}
                >
                  <span>{cat.category}</span>
                  <span className="tabular-mono rounded-full border border-[#16121c] bg-white px-2 py-0.5 text-[11px]">
                    {cat.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div ref={gridRef} className="bg-[#fff4c1] px-5 pb-20 pt-14 sm:px-8">
        <div className="mx-auto grid max-w-[1120px] gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((cat, idx) => (
            <section
              key={cat.category}
              data-filter-item
              className="gx-card gx-card-hover p-6"
            >
              <div className="flex items-center justify-between gap-2 border-b-2 border-[#16121c]/15 pb-4">
                <h2 className="font-display text-xl font-extrabold text-[#16121c]">
                  {cat.category}
                </h2>
                <span className={`gx-tag text-[#16121c] ${CARD_BADGES[idx % CARD_BADGES.length]}`}>
                  {cat.items.length} Tools
                </span>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border-2 border-[#16121c] bg-[#f9eecf] px-3 py-1 font-mono text-xs font-medium text-[#16121c] transition-colors hover:bg-[#ffe24d]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
