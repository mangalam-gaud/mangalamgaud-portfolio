"use client";

import { useRef } from "react";
import { education } from "@/data.js";
import { usePageChoreography } from "@/lib/motion.js";
import { CheckCircle2, TrendingUp } from "lucide-react";

export default function Education() {
  const scopeRef = useRef(null);
  usePageChoreography(scopeRef);

  return (
    <div ref={scopeRef} className="w-full overflow-x-clip">
      <header className="border-b-2 border-[#16121c] bg-[#2958d4] px-5 pb-12 pt-28 text-[#fff4c1] sm:px-8 lg:pt-32">
        <div className="mx-auto max-w-[1120px]">
          <span data-hero className="gx-tag bg-[#e4f25c] text-[#16121c]">
            K.E.S. Shroff College · Mumbai
          </span>
          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h1 data-hero className="type-h1 text-[#fff4c1]">
              Education &amp; Academic Honors
            </h1>
            <p data-hero className="max-w-md font-sans text-base text-[#eef2ff]">
              B.Sc. Information Technology Semesters I–V alongside HSC and SSC credentials.
            </p>
          </div>
        </div>
      </header>

      <div className="bg-[#fff4c1] px-5 pb-20 pt-14 sm:px-8">
        <div className="mx-auto max-w-[960px] space-y-6">
          {education.map((edu, i) => {
            const semesters = edu.semesters ?? [];
            const avg = semesters.length
              ? semesters.reduce((sum, s) => sum + s.sgpa, 0) / semesters.length
              : 0;

            return (
              <article key={edu.degree} data-reveal className="gx-card-lg p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-[#16121c]/15 pb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="tabular-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#16121c] bg-[#ffe24d] text-xs font-bold text-[#16121c]">
                      {i + 1}
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-extrabold text-[#16121c] sm:text-2xl">
                        {edu.degree}
                      </h2>
                      <p className="mt-0.5 font-sans text-sm font-semibold text-[#4f4759]">
                        {edu.org}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border-2 border-[#16121c] bg-[#3ed598] px-3.5 py-1 tabular-mono text-xs font-medium text-[#16121c]">
                    {edu.period}
                  </span>
                </div>

                {semesters.length > 0 ? (
                  <div className="mt-6 rounded-2xl border-2 border-[#16121c] bg-[#f9eecf] p-5 sm:p-6">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-[#2958d4]" aria-hidden="true" />
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#16121c]">
                          Semester SGPA Trajectory
                        </span>
                      </div>
                      <span className="rounded-full border-2 border-[#16121c] bg-[#ffe24d] px-3.5 py-1 tabular-mono text-xs font-bold text-[#16121c]">
                        Cumulative Avg: {avg.toFixed(2)} / 10.00
                      </span>
                    </div>

                    <dl className="space-y-4">
                      {semesters.map((s) => (
                        <div
                          key={s.label}
                          className="grid grid-cols-[88px_1fr_48px] items-center gap-3 sm:grid-cols-[110px_1fr_64px] sm:gap-4"
                        >
                          <dt className="font-mono text-xs font-medium text-[#16121c]">
                            {s.label}
                          </dt>
                          <div
                            className="h-3 overflow-hidden rounded-full border-2 border-[#16121c] bg-white"
                            aria-hidden="true"
                          >
                            <div
                              data-bar-fill
                              className="h-full origin-left bg-[#2958d4]"
                              style={{ width: `${(s.sgpa / 10) * 100}%` }}
                            />
                          </div>
                          <dd className="text-right tabular-mono text-xs font-bold text-[#16121c]">
                            {s.sgpa.toFixed(2)}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {edu.note && (
                      <div className="mt-5 flex items-center gap-2 border-t-2 border-dashed border-[#16121c]/20 pt-4 font-sans text-xs font-medium text-[#4f4759]">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#2958d4]"
                          aria-hidden="true"
                        />
                        <span>{edu.note}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="mt-4 tabular-mono text-sm font-medium text-[#16121c]">
                    {edu.details}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
