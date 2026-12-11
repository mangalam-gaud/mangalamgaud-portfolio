"use client";

import { useRef } from "react";
import { experience } from "@/data.js";
import { usePageChoreography } from "@/lib/motion.js";
import { useUiMode } from "@/lib/uiMode.js";

const STEP_COLORS = [
  "bg-[#ffe24d]",
  "bg-[#3ed598]",
  "bg-[#ff6fb1]",
  "bg-[#b9a2ff]",
  "bg-[#e4f25c]",
];

export default function Experience() {
  const scopeRef = useRef(null);
  const [uiMode] = useUiMode();
  const isLab = uiMode === "lab";
  usePageChoreography(scopeRef);

  return (
    <div ref={scopeRef} className="w-full overflow-x-clip">
      <header className="border-b-2 border-[#16121c] bg-[#2958d4] px-5 pb-12 pt-28 text-[#fff4c1] sm:px-8 lg:pt-32">
        <div className="mx-auto max-w-[1120px]">
          <span data-hero className="gx-tag bg-[#ff6fb1] text-[#16121c]">
            Leadership &amp; Delivery
          </span>
          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h1 data-hero className="type-h1 text-[#fff4c1]">
              Experience &amp; Roles
            </h1>
            <p data-hero className="max-w-md font-sans text-base text-[#eef2ff]">
              Open-source security software, SIH 2026 leadership, technical tutoring, and community work.
            </p>
          </div>
        </div>
      </header>

      <div className="bg-[#fff4c1] px-5 pb-20 pt-14 sm:px-8">
        <div data-scrub-container className="relative mx-auto max-w-[920px] pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3 top-4 w-[2px] border-l-2 border-dashed border-[#16121c] sm:left-4"
          />

          <div className="space-y-6">
            {experience.map((exp, i) => (
              <article
                key={exp.role}
                data-reveal
                data-parallax-y={String(-(i * 5 + 6))}
                className="gx-card-lg gx-card-lg-hover relative p-6 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  style={isLab ? { color: "#ffffff" } : undefined}
                  className={`absolute -left-[34px] top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 font-display text-xs font-extrabold sm:-left-[44px] ${
                    isLab
                      ? "border-[#121210] bg-[#c83200] text-white"
                      : `border-[#16121c] text-[#16121c] shadow-[2px_2px_0_#16121c] ${STEP_COLORS[i % STEP_COLORS.length]}`
                  }`}
                >
                  {i + 1}
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-[#16121c]/15 pb-4">
                  <div>
                    <h2 className="font-display text-xl font-extrabold text-[#16121c] sm:text-2xl">
                      {exp.role}
                    </h2>
                    <p className="mt-1 font-sans text-sm font-bold text-[#2958d4]">{exp.org}</p>
                  </div>
                  <span className="rounded-full border-2 border-[#16121c] bg-[#f9eecf] px-3.5 py-1 tabular-mono text-xs font-medium text-[#16121c]">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-4 font-sans text-sm leading-relaxed text-[#4f4759] sm:text-base">
                  {exp.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
