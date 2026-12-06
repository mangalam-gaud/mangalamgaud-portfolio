"use client";

import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Layers } from "lucide-react";
import { projects } from "@/data.js";
import { SmartImage } from "@/components/ui/Skeleton.jsx";
import { usePageChoreography, gsap, useGSAP } from "@/lib/motion.js";
import { trackProjectFilter, trackProjectClick } from "@/lib/analytics.js";

const FILTERS = ["All", "Featured", "Security", "IoT", "Database", "Full-stack", "Live"];

function matchesFilter(p, filter) {
  if (filter === "All") return true;
  if (filter === "Featured") return Boolean(p.featured);
  if (filter === "Live") return Boolean(p.demo);
  const blob = `${p.title} ${p.subtitle} ${p.stack.join(" ")}`.toLowerCase();
  if (filter === "Security") {
    return /(kali|aircrack|aes|crypto|security|audit|webrtc|aws)/.test(blob);
  }
  if (filter === "IoT") {
    return /(esp32|rp2040|lora|ble|iot|mine|assistive)/.test(blob);
  }
  if (filter === "Database") {
    return /(postgres|postgis|mysql|mongo|redis|sql|oracle|jdbc)/.test(blob);
  }
  return /(react|express|node|postgres|mongo|php|java|html)/.test(blob);
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const scopeRef = useRef(null);
  const gridRef = useRef(null);
  const isFirstRender = useRef(true);

  const visible = useMemo(() => projects.filter((p) => matchesFilter(p, filter)), [filter]);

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
    { scope: gridRef, dependencies: [filter], revertOnUpdate: true }
  );

  return (
    <div
      ref={scopeRef}
      className="mx-auto min-h-dvh w-full max-w-7xl px-4 pb-28 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      <header className="max-w-3xl">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ff3d00] font-semibold">
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>Systems, Security &amp; Hardware</span>
        </div>
        <h1 data-hero className="type-h1 mt-3 font-bold text-[#121210] tracking-tight">
          Selected Projects
        </h1>
        <p data-hero className="mt-3 text-base text-[#474741] sm:text-lg">
          B2B voice-AI procurement (RestroMart), assistive IoT hardware, 3-portal KES LMS, LoRa telemetry, and Python/Kali security tools.
        </p>
      </header>

      {/* Filter Pill Strip */}
      <div
        data-hero
        role="group"
        aria-label="Filter projects by domain"
        className="mt-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const active = filter === f;
          const count = projects.filter((p) => matchesFilter(p, f)).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(f);
                trackProjectFilter(f);
              }}
              className={`inline-flex min-h-11 items-center gap-2 rounded-[4px] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all ${
                active
                  ? "btn-signal"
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

      {/* Projects Grid */}
      <div ref={gridRef} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => (
          <article
            key={p.id}
            data-filter-item
            className="cyber-card group flex flex-col justify-between overflow-hidden p-6"
          >
            <div>
              <Link
                to={`/projects/${p.id}`}
                onClick={() => trackProjectClick(p.id, p.title, "card_image")}
                aria-label={`Open ${p.title} system architecture`}
                className="relative mb-5 block overflow-hidden rounded-[4px] border border-[#121210] bg-[#ebe8e2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3d00]"
              >
                <SmartImage
                  src={p.image}
                  alt={p.title}
                  width={640}
                  height={360}
                  className="transition-transform duration-300 group-hover:scale-105"
                />
                {p.featured && (
                  <span className="absolute left-2.5 top-2.5 rounded-[2px] border border-[#121210] bg-[#ff3d00] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-white">
                    Featured
                  </span>
                )}
                {p.demo && (
                  <span className="absolute right-2.5 top-2.5 rounded-[2px] border border-[#121210] bg-[#e3dec3] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#121210]">
                    Live Demo
                  </span>
                )}
              </Link>

              <div className="flex items-center justify-between gap-2 border-b border-[#d5d0c5] pb-3">
                <span className="font-mono text-xs font-semibold text-[#ff3d00]">
                  {i + 1 < 10 ? `0${i + 1}` : i + 1}
                </span>
                <span className="font-mono text-[11px] text-[#787770] truncate">{p.facts}</span>
              </div>

              <h2 className="mt-3 font-display text-xl font-bold text-[#121210] group-hover:text-[#ff3d00] transition-colors">
                <Link
                  to={`/projects/${p.id}`}
                  onClick={() => trackProjectClick(p.id, p.title, "card_title")}
                >
                  {p.title}
                </Link>
              </h2>
              <p className="mt-1 text-xs font-mono text-[#121210] font-medium">{p.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#474741] line-clamp-3">
                {p.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#d5d0c5] bg-[#f6f3ed] px-2 py-0.5 font-mono text-[10.5px] text-[#474741]"
                  >
                    {tech}
                  </span>
                ))}
                {p.stack.length > 5 && (
                  <span className="rounded-md border border-[#d5d0c5] bg-[#ebe8e2] px-1.5 py-0.5 font-mono text-[10.5px] text-[#787770]">
                    +{p.stack.length - 5}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#d5d0c5] pt-4">
              <div className="flex items-center gap-2.5">
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackProjectClick(p.id, p.title, "demo")}
                    className="btn-signal inline-flex min-h-11 items-center gap-1 px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                <Link
                  to={`/projects/${p.id}`}
                  onClick={() => trackProjectClick(p.id, p.title, "card")}
                  className="inline-flex min-h-11 items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#121210] hover:text-[#ff3d00] transition-colors"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectClick(p.id, p.title, "github")}
                  className="inline-flex min-h-11 items-center font-mono text-xs font-semibold text-[#474741] hover:text-[#121210]"
                >
                  GitHub
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
