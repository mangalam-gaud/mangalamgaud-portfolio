"use client";

import { useRef } from "react";
import { Award } from "lucide-react";
import { profile, education, participation, certifications } from "@/data.js";
import { usePageChoreography } from "@/lib/motion.js";

const PILLARS = [
  {
    key: "Security & Cryptography",
    bg: "bg-[#ffe24d]",
    body: "Wireless auditing in Python with aircrack-ng and hashcat on Kali/Ubuntu, AES-256-GCM encryption, Web Crypto API, and JWT/RBAC.",
  },
  {
    key: "Full-Stack & Databases",
    bg: "bg-[#3ed598]",
    body: "Web applications built with React, TypeScript, Node.js, Express, PostgreSQL, PostGIS, and Redis, including the 3-portal KES LMS.",
  },
  {
    key: "Embedded Hardware & IoT",
    bg: "bg-[#b9a2ff]",
    body: "ESP32-C3, RP2040, BLE beacons, VL53L0X/L1X ToF sensors, and Sub-GHz LoRa hardware for Drishtipath and Stratavex.",
  },
];

export default function About() {
  const scopeRef = useRef(null);
  usePageChoreography(scopeRef);

  const semesters = education[0]?.semesters ?? [];
  const latest = semesters.length ? semesters[semesters.length - 1] : undefined;

  return (
    <div ref={scopeRef} className="w-full overflow-x-clip">
      <header className="border-b-2 border-[#16121c] bg-[#2958d4] px-5 pb-12 pt-28 text-[#fff4c1] sm:px-8 lg:pt-32">
        <div className="mx-auto max-w-[1120px]">
          <span data-hero className="gx-tag bg-[#3ed598] text-[#16121c]">
            Peak 9.01 SGPA · Mumbai, India
          </span>
          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h1 data-hero className="type-h1 text-[#fff4c1]">
              {profile.name}
            </h1>
            <p data-hero className="font-sans text-base font-medium text-[#eef2ff]">
              {profile.title}
            </p>
          </div>
        </div>
      </header>

      <div className="bg-[#fff4c1] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-[1120px]">
          <div className="grid gap-8 lg:grid-cols-12">
            <section data-reveal className="gx-card-lg p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <figure className="shrink-0 sm:max-w-[144px]">
                  <img
                    src="/mangalam-gaud.webp"
                    alt="Mangalam Rajkeshkar Gaud, B.Sc. IT Systems & Security Engineer in Mumbai"
                    width={120}
                    height={120}
                    loading="eager"
                    decoding="async"
                    className="h-30 w-30 rounded-2xl border-2 border-[#16121c] bg-[#f9eecf] object-cover object-top shadow-[3px_3px_0_#16121c]"
                  />
                  <figcaption className="mt-2.5 font-mono text-[11px] font-medium leading-snug text-[#4f4759]">
                    K.E.S. Shroff College, Mumbai
                  </figcaption>
                </figure>

                <div className="min-w-0">
                  <h2 className="type-h2 text-[#16121c]">
                    Background &amp; Engineering Focus
                  </h2>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#4f4759] sm:text-base">
                    {profile.bio}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {[
                      profile.location,
                      ...(latest
                        ? [`B.Sc. IT ${latest.label.replace("Semester", "Sem")} SGPA ${latest.sgpa.toFixed(2)}/10`]
                        : []),
                      "mangalamgaud.pages.dev",
                    ].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border-2 border-[#16121c] bg-[#f9eecf] px-3 py-1 font-mono text-xs font-medium text-[#16121c]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-4 border-t-2 border-dashed border-[#16121c]/20 pt-6 sm:grid-cols-3">
                {PILLARS.map((f) => (
                  <div
                    key={f.key}
                    className={`rounded-2xl border-2 border-[#16121c] p-4 shadow-[3px_3px_0_#16121c] ${f.bg}`}
                  >
                    <h3 className="font-display text-sm font-extrabold text-[#16121c]">{f.key}</h3>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#16121c]/85">
                      {f.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section data-reveal className="gx-card-lg bg-[#f9eecf] p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-between border-b-2 border-[#16121c] pb-4">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#2958d4]" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-extrabold text-[#16121c]">
                    Honors &amp; Events
                  </h2>
                </div>
                <span className="gx-tag bg-[#ffe24d] text-[#16121c]">
                  {participation.length}
                </span>
              </div>

              <ul className="mt-4 space-y-3">
                {participation.map((item) => (
                  <li
                    key={item.event}
                    className="rounded-xl border-2 border-[#16121c] bg-white p-4 shadow-[2px_2px_0_#16121c]"
                  >
                    <p className="font-display text-sm font-extrabold text-[#16121c]">
                      {item.event}
                    </p>
                    <p className="mt-1 font-mono text-xs font-medium text-[#2958d4]">
                      {item.outcome}
                    </p>
                    {item.note && (
                      <p className="mt-1 font-sans text-xs text-[#4f4759]">{item.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>

      {/* Night Plum Certifications Vault */}
      <section className="border-t-2 border-[#16121c] bg-[#21182d] px-5 py-16 text-[#fff4c1] sm:px-8">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="type-h2 text-[#fff4c1]">Certifications Vault</h2>
              <p className="mt-1 font-sans text-sm text-[#e6ecff]/85">
                Security auditing, robotics, DevOps, and systems credentials.
              </p>
            </div>
            <span className="gx-tag bg-[#e4f25c] text-[#16121c]">
              {certifications.filter((c) => c.status === "completed").length} Completed ·{" "}
              {certifications.filter((c) => c.status === "pursuing").length} Pursuing
            </span>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.name} className="gx-card gx-card-hover p-5">
                <span
                  className={`gx-tag text-[#16121c] ${
                    c.status === "pursuing" ? "bg-[#ffe24d]" : "bg-[#3ed598]"
                  }`}
                >
                  {c.status === "pursuing" ? "In Progress" : "Completed"}
                </span>
                <p className="mt-3 font-display text-lg font-extrabold text-[#16121c]">
                  {c.name}
                </p>
                <p className="mt-1 font-sans text-xs font-medium text-[#4f4759]">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
