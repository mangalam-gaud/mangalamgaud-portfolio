"use client";

import { useRef } from "react";
import { experience } from "@/data.js";
import { usePageChoreography } from "@/lib/motion.js";
import { Users, Award, ShieldCheck } from "lucide-react";

export default function Experience() {
  const scopeRef = useRef(null);
  usePageChoreography(scopeRef);

  return (
    <div
      ref={scopeRef}
      className="mx-auto min-h-dvh w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      <header className="max-w-3xl">
        <div data-hero className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-medium text-violet-300 backdrop-blur-md">
          <ShieldCheck className="h-3.5 w-3.5 text-[#ff3d00]" />
          <span>Leadership &amp; Execution</span>
        </div>
        <h1 data-hero className="type-h1 mt-4 font-bold tracking-tight text-[#121210]">
          Engineering Leadership &amp; Impact
        </h1>
        <p data-hero className="mt-3 text-base text-[#474741] sm:text-lg">
          Leading high-velocity engineering squads across national hackathons, architecting mission-critical prototypes, and mentoring developer communities.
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
          className="absolute bottom-4 left-2 top-4 w-[2px] origin-top bg-gradient-to-b from-violet-500 via-cyan-400 to-violet-500 sm:left-3"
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
                className="absolute -left-[23px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-[#040406] sm:-left-[31px]"
              >
                <div className="h-2.5 w-2.5 rounded-full bg-[#ff3d00] border border-[#121210]" />
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#d5d0c5] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[#ff3d00]">
                      0{i + 1}
                    </span>
                    <span className="text-zinc-600">/</span>
                    <h2 className="font-display text-xl font-bold text-[#121210]">
                      {exp.role}
                    </h2>
                  </div>
                  <p className="mt-1 font-mono text-xs font-medium text-[#121210]">
                    {exp.org}
                  </p>
                </div>
                <span className="inline-flex items-center rounded-full border border-[#d5d0c5] bg-[#ebe8e2] px-3 py-1 font-mono text-xs font-medium text-[#474741]">
                  {exp.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#474741] sm:text-base">
                {exp.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 pt-2 text-xs text-[#474741]">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#ebe8e2] px-2.5 py-1">
                  <Users className="h-3.5 w-3.5 text-[#ff3d00]" />
                  Cross-functional Team Lead
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#ebe8e2] px-2.5 py-1">
                  <Award className="h-3.5 w-3.5 text-[#121210]" />
                  National Hackathon Record
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
