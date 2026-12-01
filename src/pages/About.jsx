"use client";

import { useRef } from "react";
import { User, Award, HelpCircle } from "lucide-react";
import { profile, education, participation, certifications, faqItems } from "@/data.js";
import { usePageChoreography } from "@/lib/motion.js";

const PILLARS = [
  {
    key: "Cybersecurity & Cryptography",
    body: "Wireless network auditing in Python with aircrack-ng and hashcat on Kali/Ubuntu, AES-256-GCM encryption, Web Crypto API, and JWT/RBAC hardening.",
  },
  {
    key: "Distributed Systems",
    body: "Full-stack platforms built with React 19, Node.js, Express, PostgreSQL, and Redis caching — including KES LMS serving 10,000+ daily learners.",
  },
  {
    key: "Embedded Systems & IoT",
    body: "ESP32-C3, RP2040, BLE beacons, VL53L0X/L1X ToF sensors, and Sub-GHz LoRa mesh hardware for Drishtipath and Stratavex.",
  },
];

export default function About() {
  const scopeRef = useRef(null);
  usePageChoreography(scopeRef);

  const semesters = education[0]?.semesters ?? [];
  const latest = semesters.length ? semesters[semesters.length - 1] : undefined;

  return (
    <div
      ref={scopeRef}
      className="mx-auto min-h-dvh w-full max-w-7xl px-4 pb-28 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      <header className="max-w-3xl">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ff3d00] font-semibold">
          <User className="h-4 w-4" aria-hidden="true" />
          <span>Profile &amp; Credentials</span>
        </div>
        <h1 data-hero className="type-h1 mt-3 font-bold text-[#121210] tracking-tight">
          {profile.name}
        </h1>
        <p data-hero className="mt-2 font-display text-base text-[#ff3d00] font-semibold">
          {profile.title} &bull; Mumbai, India
        </p>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* Left Column: Biography & Pillars (7 cols) */}
        <section data-reveal className="cyber-card p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#d5d0c5] pb-4">
            <h2 className="font-display text-lg font-bold text-[#121210]">Executive Profile</h2>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#ff3d00] animate-pulse" />
              <span className="font-mono text-xs text-[#ff3d00] font-semibold">AVAILABLE FOR ROLES</span>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start">
            <img
              src="/mangalam-gaud.webp"
              alt="Mangalam Rajkeshkar Gaud — Systems & Security Engineer in Mumbai"
              width={96}
              height={96}
              className="h-24 w-24 shrink-0 rounded-[4px] border border-[#121210] object-cover shadow-[0_2px_0_#121210]"
            />
            <p className="text-base leading-relaxed text-[#474741]">{profile.bio}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              profile.location,
              ...(latest ? [`B.Sc. IT ${latest.label.replace("Semester", "Sem")} SGPA ${latest.sgpa.toFixed(2)}/10`] : []),
              "mangalamgaud.vercel.app",
            ].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-[#d5d0c5] bg-[#f6f3ed] px-3.5 py-1 font-mono text-xs text-[#474741]"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-8 border-t border-[#d5d0c5] pt-6">
            <h3 className="font-display text-xs font-bold text-[#474741] uppercase tracking-wider">
              Core Technical Pillars
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {PILLARS.map((f) => (
                <div key={f.key} className="rounded-xl border border-[#d5d0c5] bg-[#f6f3ed] p-4">
                  <h4 className="font-display text-sm font-bold text-[#ff3d00]">
                    {f.key}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#474741]">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right Column: Hackathons & Honours (5 cols) */}
        <section data-reveal className="cyber-card p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-baseline justify-between border-b border-[#d5d0c5] pb-4">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-[#ff3d00]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#121210]">Honours &amp; Recognition</h2>
            </div>
            <span className="font-mono text-xs text-[#787770]">({participation.length} Honors)</span>
          </div>

          <ul className="mt-5 divide-y divide-[#d5d0c5]">
            {participation.map((item) => (
              <li key={item.event} className="py-4 first:pt-0 last:pb-0">
                <p className="font-display text-sm font-bold text-[#121210]">{item.event}</p>
                <p className="mt-1 font-mono text-xs font-semibold text-[#ff3d00]">{item.outcome}</p>
                {item.note && <p className="mt-1 text-xs text-[#474741]">{item.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Verified Certifications */}
      <section data-reveal className="mt-12">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#d5d0c5] pt-8">
          <div>
            <h2 className="font-display text-xl font-bold text-[#121210]">Verified Certifications</h2>
            <p className="text-sm text-[#474741]">Security auditing, robotics, systems engineering, and cloud credentials.</p>
          </div>
          <span className="font-mono text-xs text-[#787770]">
            {certifications.filter((c) => c.status === "completed").length} Verified &bull;{" "}
            {certifications.filter((c) => c.status === "pursuing").length} In Progress
          </span>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <li key={c.name} data-batch-item className="cyber-card p-5">
              <div className="flex items-center justify-between font-mono text-xs text-[#787770]">
                <span>0{i + 1}</span>
                <span className={c.status === "pursuing" ? "text-[#121210] font-semibold" : "text-[#ff3d00] font-semibold"}>
                  {c.status === "pursuing" ? "○ IN PROGRESS" : "● VERIFIED"}
                </span>
              </div>
              <p className="mt-3 font-display text-base font-bold text-[#121210]">{c.name}</p>
              <p className="mt-1 font-mono text-xs text-[#474741]">{c.issuer}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Multilingual FAQ (English / Hindi / Hinglish) */}
      <section data-reveal className="mt-12">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#d5d0c5] pt-8">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-[#ff3d00]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#121210]">
              Common Questions (EN · हिन्दी · Hinglish)
            </h2>
          </div>
          <span className="font-mono text-xs text-[#787770]">Multilingual Quick Answers</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {faqItems.map((item) => (
            <article key={item.q} className="cyber-card p-5">
              <span className="inline-block rounded-[2px] border border-[#121210] bg-[#e3dec3] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#121210]">
                {item.lang}
              </span>
              <h3 className="mt-2.5 font-display text-sm font-bold text-[#121210]">{item.q}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#474741]">{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
