"use client";

import { useRef } from "react";
import { experience } from "@/data.js";
import { usePageChoreography } from "@/lib/motion.js";
import { ShieldCheck } from "lucide-react";

export default function Experience() {
  const scopeRef = useRef(null);
  usePageChoreography(scopeRef);

  return (
    <div
      ref={scopeRef}
      className="mx-auto min-h-dvh w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      <header className="max-w-3xl">
        <div data-hero className="inline-flex items-center gap-2 rounded-[3px] border border-[#121210] bg-[#e3dec3] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#121210]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#ff3d00]" />
          <span>Leadership &amp; Execution</span>
        </div>
        <h1 data-hero className="type-h1 mt-4 font-bold tracking-tight text-[#121210]">
          Engineering Leadership &amp; Impact
        </h1>
        <p data-hero className="mt-3 text-base text-[#474741] sm:text-lg">
          Open-source software, Smart India Hackathon team leadership, technical tutoring, and campus community service.
        </p>
      </header>

      {/* Timeline container */}
      <div data-scrub-container className="relative mt-12 max-w-4xl pl-6 sm:pl-10">
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-2 top-4 w-[2px] bg-[#d5d0c5] sm:left-3"
        />
        <div
          aria-hidden="true"
          data-scrub-spine
          className="absolute bottom-4 left-2 top-4 w-[2px] origin-top bg-[#ff3d00] sm:left-3"
        />

        <div className="space-y-6">
          {experience.map((exp, i) => (
            <article
              key={exp.role}
              data-batch-item
              className="cyber-card relative p-6 sm:p-8"
            >
              {/* Timeline marker node */}
              <div
                aria-hidden="true"
                className="absolute -left-[23px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-[#121210] bg-[#f2efe9] sm:-left-[31px]"
              >
                <div className="h-2 w-2 rounded-full bg-[#ff3d00]" />
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#d5d0c5] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[#ff3d00]">
                      0{i + 1}
                    </span>
                    <span className="text-[#787770]">/</span>
                    <h2 className="font-display text-xl font-bold text-[#121210]">
                      {exp.role}
                    </h2>
                  </div>
                  <p className="mt-1 font-mono text-xs font-medium text-[#121210]">
                    {exp.org}
                  </p>
                </div>
                <span className="inline-flex items-center rounded-[3px] border border-[#d5d0c5] bg-[#ebe8e2] px-3 py-1 font-mono text-xs font-medium text-[#474741]">
                  {exp.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#474741] sm:text-base">
                {exp.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
