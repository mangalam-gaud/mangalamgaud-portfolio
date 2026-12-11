"use client";

import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Play, Code2, ExternalLink, Layers } from "lucide-react";
import { projects } from "@/data.js";
import { SmartImage } from "@/components/ui/Skeleton.jsx";
import { usePageChoreography, useFilterReveal } from "@/lib/motion.js";
import { useUiMode } from "@/lib/uiMode.js";
import { trackProjectClick, trackProjectFilter } from "@/lib/analytics.js";

const FILTERS = [
  { id: "all", label: "All Systems", badgeBg: "bg-[#ffe24d]" },
  { id: "software", label: "Software & Cloud", badgeBg: "bg-[#3ed598]" },
  { id: "security", label: "Security & Crypto", badgeBg: "bg-[#ff6fb1]" },
  { id: "hardware", label: "Embedded IoT", badgeBg: "bg-[#b9a2ff]" },
];

const HARDWARE_IDS = new Set(["drishtipath", "stratavex"]);
const SECURITY_IDS = new Set(["mg-fi", "mangaud-chatting", "datatransfer"]);

const LAB_FILTERS = ["All", "Featured", "Security", "IoT", "Database", "Full-stack", "Live"];

function matchesLabFilter(p, f) {
  if (f === "All") return true;
  if (f === "Featured") return Boolean(p.featured);
  if (f === "Live") return Boolean(p.demo);
  const blob = `${p.title} ${p.subtitle} ${p.stack.join(" ")}`.toLowerCase();
  if (f === "Security") {
    return /(kali|aircrack|aes|crypto|security|audit|webrtc|aws)/.test(blob);
  }
  if (f === "IoT") {
    return /(esp32|rp2040|lora|ble|iot|mine|assistive)/.test(blob);
  }
  if (f === "Database") {
    return /(postgres|postgis|mysql|mongo|redis|sql|oracle|jdbc)/.test(blob);
  }
  return /(react|express|node|postgres|mongo|php|java|html)/.test(blob);
}

const ACCENT_CYCLE = [
  "bg-[#ffe24d]",
  "bg-[#3ed598]",
  "bg-[#b9a2ff]",
  "bg-[#ff6fb1]",
  "bg-[#e4f25c]",
];

function matchesFilter(project, filterId) {
  if (filterId === "all") return true;
  if (filterId === "hardware") return HARDWARE_IDS.has(project.id);
  if (filterId === "security") return SECURITY_IDS.has(project.id);
  return !HARDWARE_IDS.has(project.id) && !SECURITY_IDS.has(project.id);
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [labFilter, setLabFilter] = useState("All");
  const [uiMode] = useUiMode();
  const isLab = uiMode === "lab";
  const scopeRef = useRef(null);
  const gridRef = useRef(null);

  usePageChoreography(scopeRef, [filter, labFilter, uiMode]);
  useFilterReveal(gridRef, isLab ? labFilter : filter);

  const visible = projects.filter((p) => matchesFilter(p, filter));
  const labVisible = projects.filter((p) => matchesLabFilter(p, labFilter));

  if (isLab) {
    return (
      <div
        ref={scopeRef}
        className="mx-auto min-h-dvh w-full max-w-7xl px-4 pb-28 pt-28 sm:px-6 lg:px-8 lg:pt-32"
      >
        <header className="max-w-3xl">
          <div
            data-hero
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#ff3d00]"
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>Systems, Security &amp; Hardware</span>
          </div>
          <h1 data-hero className="mt-3 font-display text-4xl font-bold tracking-tight text-[#121210] sm:text-5xl">
            Selected Projects
          </h1>
          <p data-hero className="mt-3 text-base text-[#474741] sm:text-lg">
            B2B voice-AI procurement (RestroMart), assistive IoT hardware, 3-portal KES LMS, LoRa telemetry, and Python/Kali security tools.
          </p>
        </header>

        <div
          data-hero
          role="group"
          aria-label="Filter projects by domain"
          className="mt-8 flex flex-wrap gap-2"
        >
          {LAB_FILTERS.map((f) => {
            const active = labFilter === f;
            const count = projects.filter((p) => matchesLabFilter(p, f)).length;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setLabFilter(f);
                  trackProjectFilter(f);
                }}
                className={`inline-flex min-h-11 items-center gap-2 rounded-[4px] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all ${
                  active
                    ? "lab-btn-signal"
                    : "border border-[#d5d0c5] bg-[#f6f3ed] text-[#474741] hover:border-[#121210] hover:text-[#121210]"
                }`}
              >
                <span>{f}</span>
                <span className={`font-mono text-[10px] ${active ? "text-white/85" : "text-[#787770]"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div ref={gridRef} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {labVisible.map((p, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            const visibleStack = p.stack.slice(0, 5);
            const extraCount = p.stack.length - visibleStack.length;
            return (
              <article
                key={p.id}
                data-filter-item
                className="group flex min-w-0 flex-col justify-between rounded-[6px] border border-[#d5d0c5] bg-[#f6f3ed] p-5 transition-colors hover:border-[#121210]"
              >
                <div className="min-w-0">
                  <Link
                    to={`/projects/${p.id}`}
                    onClick={() => trackProjectClick(p.id, p.title, "projects_grid_image")}
                    className="block aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#d5d0c5] bg-[#111317]"
                  >
                    <SmartImage
                      src={p.image}
                      alt={`${p.title} visual showcase`}
                      width={1200}
                      height={750}
                      loading={idx < 3 ? "eager" : "lazy"}
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="mt-4 flex items-center justify-between gap-3 border-b border-[#d5d0c5] pb-2.5 font-mono text-xs">
                    <span className="font-bold text-[#c42f00]">{indexLabel}</span>
                    <span className="truncate text-[#5e5d56]">{p.facts}</span>
                  </div>

                  <h2 className="mt-3.5 font-display text-xl font-bold text-[#121210] transition-colors group-hover:text-[#c42f00]">
                    <Link
                      to={`/projects/${p.id}`}
                      onClick={() => trackProjectClick(p.id, p.title, "projects_grid_title")}
                    >
                      {p.title}
                    </Link>
                  </h2>
                  <p className="mt-1 font-mono text-xs font-semibold leading-snug text-[#121210]">
                    {p.subtitle}
                  </p>
                  <p className="mt-3 line-clamp-3 font-sans text-sm leading-relaxed text-[#474741]">
                    {p.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {visibleStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-[3px] border border-[#d5d0c5] bg-[#ebe8e2] px-2 py-0.5 font-mono text-[11px] text-[#474741]"
                      >
                        {t}
                      </span>
                    ))}
                    {extraCount > 0 && (
                      <span className="rounded-[3px] border border-[#d5d0c5] bg-[#ebe8e2] px-2 py-0.5 font-mono text-[11px] text-[#5e5d56]">
                        +{extraCount}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#d5d0c5] pt-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackProjectClick(p.id, p.title, "projects_grid_demo")}
                        className="lab-btn-signal inline-flex h-9 items-center gap-1.5 rounded-[4px] px-3.5 font-mono text-[11px] font-bold uppercase tracking-wider"
                      >
                        <span>LIVE DEMO</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <Link
                      to={`/projects/${p.id}`}
                      onClick={() => trackProjectClick(p.id, p.title, "projects_grid_inspect")}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#121210] transition-colors hover:text-[#c42f00]"
                    >
                      <span>VIEW CASE STUDY</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectClick(p.id, p.title, "projects_grid_source")}
                      className="font-mono text-xs font-medium text-[#474741] transition-colors hover:text-[#121210]"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={scopeRef} className="w-full overflow-x-clip">
      {/* Cobalt Blue Header Band */}
      <header className="border-b-2 border-[#16121c] bg-[#2958d4] px-5 pb-12 pt-28 text-[#fff4c1] sm:px-8 lg:pt-32">
        <div className="mx-auto max-w-[1120px]">
          <span data-hero className="gx-tag bg-[#e4f25c] text-[#16121c]">
            {projects.length} Shipped Systems
          </span>
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 data-hero className="type-h1 text-[#fff4c1]">
              Engineering Works
            </h1>
            <p data-hero className="max-w-md font-sans text-base text-[#eef2ff]">
              Production web platforms, Kali/Python security utilities, and physical IoT hardware.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            data-hero
            role="group"
            aria-label="Filter projects by discipline"
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              const count = projects.filter((p) => matchesFilter(p, f.id)).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(f.id);
                    trackProjectFilter(f.id);
                  }}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-[#16121c] px-4 py-1.5 font-sans text-xs font-bold transition-all ${
                    active
                      ? `${f.badgeBg} text-[#16121c] shadow-[3px_3px_0_#16121c] -translate-y-0.5`
                      : "bg-white text-[#16121c] hover:bg-[#fff4c1]"
                  }`}
                >
                  <span>{f.label}</span>
                  <span className="tabular-mono rounded-full border border-[#16121c] bg-white px-2 py-0.5 text-[11px]">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Warm Cream 3-Column Card Grid */}
      <div ref={gridRef} className="bg-[#fff4c1] px-5 pb-20 pt-14 sm:px-8">
        <div className="mx-auto grid max-w-[1120px] gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, idx) => {
            const accentBg = ACCENT_CYCLE[idx % ACCENT_CYCLE.length];
            const indexLabel = String(idx + 1).padStart(2, "0");
            return (
              <article
                key={p.id}
                data-filter-item
                className="gx-card gx-card-hover flex flex-col justify-between p-4"
              >
                <div>
                  <Link
                    to={`/projects/${p.id}`}
                    onClick={() => trackProjectClick(p.id, p.title, "projects_grid_image")}
                    data-parallax-frame
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-[#16121c] bg-[#16121c]"
                  >
                    <SmartImage
                      src={p.image}
                      alt={`${p.title} visual showcase`}
                      width={1200}
                      height={750}
                      loading={idx < 3 ? "eager" : "lazy"}
                      wrapperClassName="h-full w-full"
                      className="parallax-media h-full w-full object-cover"
                      data-parallax-img
                    />
                    <span
                      className={`absolute left-3 top-3 z-20 rounded-full border-2 border-[#16121c] px-2.5 py-0.5 font-mono text-[10.5px] font-medium uppercase text-[#16121c] ${accentBg}`}
                    >
                      {indexLabel} {p.featured ? "· FEATURED" : ""}
                    </span>
                  </Link>

                  <div className="mt-4">
                    <h2 className="font-display text-xl font-extrabold text-[#16121c]">
                      <Link
                        to={`/projects/${p.id}`}
                        onClick={() => trackProjectClick(p.id, p.title, "projects_grid_title")}
                        className="transition-colors hover:text-[#2958d4]"
                      >
                        {p.title}
                      </Link>
                    </h2>
                    <p className="mt-0.5 font-sans text-sm text-[#4f4759] line-clamp-1">
                      {p.subtitle}
                    </p>
                    <p className="mt-2 tabular-mono text-xs font-medium text-[#2958d4] line-clamp-1">
                      {p.facts}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#16121c] bg-[#f9eecf] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#16121c]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <Link
                    to={`/projects/${p.id}`}
                    onClick={() => trackProjectClick(p.id, p.title, "projects_grid_inspect")}
                    className="gx-pill-btn inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 px-4 text-sm"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectClick(p.id, p.title, "projects_grid_demo")}
                      aria-label={`${p.title} live demo`}
                      title="Open Live Demo"
                      className="gx-pill-secondary flex h-11 w-11 shrink-0 items-center justify-center p-0"
                    >
                      <ExternalLink className="h-4 w-4 text-[#2958d4]" aria-hidden="true" />
                    </a>
                  )}

                  {(p.video || p.localVideo) && (
                    <Link
                      to={`/projects/${p.id}`}
                      aria-label={`${p.title} video walkthrough`}
                      title="Watch Hardware / Demo Video"
                      className="gx-pill-secondary flex h-11 w-11 shrink-0 items-center justify-center p-0"
                    >
                      <Play className="h-4 w-4 fill-current text-[#16121c]" aria-hidden="true" />
                    </Link>
                  )}

                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectClick(p.id, p.title, "projects_grid_source")}
                      aria-label={`${p.title} GitHub source`}
                      title="GitHub Repository"
                      className="gx-pill-secondary flex h-11 w-11 shrink-0 items-center justify-center p-0"
                    >
                      <Code2 className="h-4 w-4 text-[#16121c]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
