"use client";

import { useRef } from "react";
import { education } from "@/data.js";
import { usePageChoreography } from "@/lib/motion.js";
import { GraduationCap, CheckCircle2, TrendingUp } from "lucide-react";

export default function Education() {
  const scopeRef = useRef(null);
  usePageChoreography(scopeRef);

  return (
    <div
      ref={scopeRef}
      className="mx-auto min-h-dvh w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      <header className="max-w-3xl">
        <div data-hero className="inline-flex items-center gap-2 rounded-[3px] border border-[#121210] bg-[#e3dec3] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#121210]">
          <GraduationCap className="h-3.5 w-3.5 text-[#ff3d00]" />
          <span>Academic Foundation</span>
        </div>
        <h1 data-hero className="type-h1 mt-4 font-bold tracking-tight text-[#121210]">
          Education &amp; Academic Honors
        </h1>
        <p data-hero className="mt-3 text-base text-[#474741] sm:text-lg">
          Information Technology degree curriculum with continuous semester-over-semester SGPA growth, computer science fundamentals, and applied software engineering.
        </p>
      </header>

      <div className="mt-12 max-w-4xl space-y-6">
        {education.map((edu, i) => {
          const semesters = edu.semesters ?? [];
          const avg = semesters.length
            ? semesters.reduce((sum, s) => sum + s.sgpa, 0) / semesters.length
            : 0;

          return (
            <article key={edu.degree} data-batch-item className="cyber-card p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#d5d0c5] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[#ff3d00]">
                      0{i + 1}
                    </span>
                    <span className="text-zinc-600">/</span>
                    <h2 className="font-display text-xl font-bold text-[#121210]">
                      {edu.degree}
                    </h2>
                  </div>
                  <p className="mt-1 font-mono text-xs font-medium text-[#121210]">
                    {edu.org}
                  </p>
                </div>
                <span className="inline-flex items-center rounded-full border border-[#d5d0c5] bg-[#ebe8e2] px-3 py-1 font-mono text-xs font-medium text-[#474741]">
                  {edu.period}
                </span>
              </div>

              {semesters.length > 0 ? (
                <div className="mt-6 rounded-xl border border-[#d5d0c5] bg-[#f6f3ed] p-5 sm:p-6 backdrop-blur-md">
                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-[#ff3d00]" />
                      <span className="text-xs font-medium uppercase tracking-wider text-[#474741]">
                        Semester SGPA Trajectory
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#121210] bg-[#e3dec3] px-2.5 py-0.5 font-mono text-xs font-bold text-[#121210]">
                      Cumulative Avg: {avg.toFixed(2)} / 10.00
                    </span>
                  </div>

                  <dl className="space-y-3.5">
                    {semesters.map((s) => (
                      <div
                        key={s.label}
                        className="grid grid-cols-[100px_1fr_60px] items-center gap-4"
                      >
                        <dt className="font-mono text-xs font-medium text-[#474741]">
                          {s.label}
                        </dt>
                        <div
                          className="h-2.5 overflow-hidden rounded-full bg-[#ebe8e2] border border-[#d5d0c5]"
                          aria-hidden="true"
                        >
                          <div
                            data-bar-fill
                            className="h-full origin-left rounded-full bg-[#ff3d00]"
                            style={{ width: `${(s.sgpa / 10) * 100}%` }}
                          />
                        </div>
                        <dd className="text-right font-mono text-xs font-bold tabular-nums text-[#121210]">
                          {s.sgpa.toFixed(2)}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {edu.note && (
                    <div className="mt-5 flex items-center gap-2 border-t border-[#d5d0c5] pt-3.5 text-xs text-[#474741]">
                      <CheckCircle2 className="h-4 w-4 text-[#ff3d00] shrink-0" />
                      <span>{edu.note}</span>
                    </div>
                  )}
                </div>
              ) : (
                <p className="mt-4 font-mono text-sm text-[#474741]">{edu.details}</p>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
