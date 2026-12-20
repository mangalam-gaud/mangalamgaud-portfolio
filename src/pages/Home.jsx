"use client";

import { useState, useRef, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  Mail,
  Play,
  Image as ImageIcon,
  MessageCircle,
  Plus,
  Minus,
} from "lucide-react";
import { projects, education, profile } from "@/data.js";
import { SmartImage } from "@/components/ui/Skeleton.jsx";
import { usePageChoreography, useMagnetic } from "@/lib/motion.js";
import { trackProjectClick, trackContactClick, trackEvent } from "@/lib/analytics.js";

const ResumeDownloadModal = lazy(() =>
  import("@/components/ResumeDownloadModal.jsx").then((m) => ({ default: m.ResumeDownloadModal }))
);

const SPOTLIGHT_META = [
  { id: "drishtipath", badge: "1ST PLACE CIIE", badgeBg: "bg-[#ffe24d]" },
  { id: "stratavex", badge: "SIH 2026 SPOC", badgeBg: "bg-[#3ed598]" },
  { id: "mangaud-chatting", badge: "E2EE WEBRTC", badgeBg: "bg-[#b9a2ff]" },
];

const SPOTLIGHT_SYSTEMS = SPOTLIGHT_META.map((m) => ({
  ...projects.find((p) => p.id === m.id),
  badge: m.badge,
  badgeBg: m.badgeBg,
})).filter((p) => Boolean(p?.id));

const PIPELINE_EXPLORER_IDS = ["drishtipath", "stratavex", "restromart", "kes-lms"];
const PIPELINE_PROJECTS = PIPELINE_EXPLORER_IDS.map((id) =>
  projects.find((p) => p.id === id)
).filter(Boolean);

const STEP_FLOW = [
  { n: "1", title: "Scope & Schema", desc: "Normalized SQL tables, role matrices & hardware BOM.", bg: "bg-[#ffe24d]" },
  { n: "2", title: "Core Engine", desc: "React 19 UI, Express APIs & SSE/WebSocket buses.", bg: "bg-[#ffe24d]" },
  { n: "3", title: "Crypto & Auth", desc: "bcrypt, JWT rotation, AES-256-GCM & strict RBAC.", bg: "bg-[#ffe24d]" },
  { n: "4", title: "Edge & RF Link", desc: "ESP32-C3, RP2040, VL53L1X & Sub-GHz 865 MHz LoRa.", bg: "bg-[#ffe24d]" },
  { n: "5", title: "Stage & Ship", desc: "Automated tests, live demos & bare-metal deployment.", bg: "bg-[#3ed598]" },
];

const RECEIPT_DECK = [
  {
    bg: "bg-[#ffe24d] text-[#16121c]",
    rotate: -3,
    bigNum: "13",
    title: "shipped public repositories",
    desc: "Every tile opens source code, pipeline docs, and live builds.",
    icon: "alien",
  },
  {
    bg: "bg-[#2958d4] text-[#fff4c1]",
    rotate: 3,
    title: "Peak 9.01 SGPA in Sem IV",
    desc: "8.11 cumulative average across Sem I–V at K.E.S. Shroff College.",
    icon: "terminal",
  },
  {
    bg: "bg-[#b9a2ff] text-[#16121c]",
    rotate: -2,
    title: "1st & 3rd (Solo) at CIIE Hackathons",
    desc: "Won 1st Place with Drishtipath & 3rd Place (Solo) with Mangaud-FoodHelp.",
    icon: "bolt",
  },
  {
    bg: "bg-[#3ed598] text-[#16121c]",
    rotate: 3,
    title: "865 MHz LoRa Mine Mesh",
    desc: "Led Team Coal Crushers (SIH26025) to Smart India Hackathon 2026 shortlist.",
    icon: "sparkle",
  },
  {
    bg: "bg-[#ff6fb1] text-[#16121c]",
    rotate: -3,
    title: "Role-Tailored ATS PDFs",
    desc: "Compile 5 clean 1-page résumés right inside the browser in 1 click.",
    icon: "joystick",
  },
];

const FAQ_LEFT = [
  {
    q: "What engineering roles am I targeting?",
    a: "Software Engineer, Full-Stack Developer (React / Node / PostgreSQL), Cybersecurity Analyst / Pentesting Tooling, and Embedded IoT Engineer.",
  },
  {
    q: "Which web & database systems are verified in production?",
    a: "RestroMart (15+ Neon PostgreSQL tables, Haversine routing, Gemini Live Voice + Backup Engine) and KES LMS (3 separate Admin/Faculty/Student portals, Redis caching, 25 automated tests).",
  },
  {
    q: "How does the Drishtipath assistive wearable work?",
    a: "Started on ESP32 BLE + RSSI proximity estimation (V1) and evolved to ESP32-C3 Mini + LoRa SX127x (RFM95) + VL53L1X time-of-flight sensing (V2), winning 1st Place at CIIE and reaching Avishkar 2025 Finals.",
  },
];

const FAQ_RIGHT = [
  {
    q: "What security & cryptography builds are in this portfolio?",
    a: "mg-fi (automated Python/Kali wireless auditing loop over airodump-ng, bully, reaver, hashcat), MANGAUD Chat (AES-256-GCM over ephemeral WebRTC), and Mangaud Data Transfer (air-gapped animated QR encryption).",
  },
  {
    q: "How can recruiters test or inspect projects live?",
    a: "Flagship builds include direct live demos (RestroMart, Stratavex, MANGAUD Chat, Data Transfer) plus full GitHub repositories, architectural node pipelines, and a live Drishtipath hardware video.",
  },
  {
    q: "How can we reach out or grab an ATS-ready résumé?",
    a: "Click Résumé anywhere in the navigation bar to compile a role-specific 1-page PDF instantaneously, or jump to /contact for one-tap WhatsApp, email, and address copy.",
  },
];

function DeckSticker({ kind }) {
  if (kind === "alien") {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M11 6h4v4h6V6h4v4h4v6h3v6h-4v4h-4v4h-4v-4h-4v4h-4v-4H8v-4H4v-6h3v-6h4V6z"
          fill="#3ed598"
          stroke="#16121c"
          strokeWidth="2.2"
        />
        <rect x="11" y="14" width="4" height="4" fill="#16121c" />
        <rect x="21" y="14" width="4" height="4" fill="#16121c" />
      </svg>
    );
  }
  if (kind === "terminal") {
    return (
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <rect x="5" y="7" width="32" height="22" rx="4" fill="#ffe24d" stroke="#16121c" strokeWidth="2.5" />
        <rect x="10" y="12" width="22" height="12" rx="2" fill="#16121c" />
        <path d="M13 17l3 2.5-3 2.5M18 22h6" stroke="#3ed598" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 29v5h14v-5" stroke="#16121c" strokeWidth="2.5" />
      </svg>
    );
  }
  if (kind === "bolt") {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M21 3L8 20h9l-2 13 13-17h-9l2-13z"
          fill="#ffe24d"
          stroke="#16121c"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "sparkle") {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M18 3l3.5 11.5L33 18l-11.5 3.5L18 33l-3.5-11.5L3 18l11.5-3.5L18 3z"
          fill="#fff4c1"
          stroke="#16121c"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="42" height="38" viewBox="0 0 42 38" fill="none" aria-hidden="true">
      <rect x="4" y="18" width="34" height="14" rx="4" fill="#2958d4" stroke="#16121c" strokeWidth="2.4" />
      <circle cx="13" cy="25" r="3" fill="#ffe24d" stroke="#16121c" strokeWidth="1.8" />
      <circle cx="29" cy="25" r="2.5" fill="#3ed598" stroke="#16121c" strokeWidth="1.8" />
      <path d="M21 18V9" stroke="#16121c" strokeWidth="3" strokeLinecap="round" />
      <circle cx="21" cy="7" r="4.5" fill="#ffe24d" stroke="#16121c" strokeWidth="2.2" />
    </svg>
  );
}

export default function Home() {
  const scopeRef = useRef(null);
  const resumeCtaRef = useRef(null);
  const bottomResumeRef = useRef(null);

  const [playDrishtiVideo, setPlayDrishtiVideo] = useState(false);
  const [selectedPipelineId, setSelectedPipelineId] = useState(
    PIPELINE_PROJECTS[0]?.id || "drishtipath"
  );
  const [modalOpen, setModalOpen] = useState(false);

  usePageChoreography(scopeRef);
  useMagnetic(resumeCtaRef, 0.2);
  useMagnetic(bottomResumeRef, 0.2);

  const selectedPipelineProject =
    PIPELINE_PROJECTS.find((p) => p.id === selectedPipelineId) || PIPELINE_PROJECTS[0];

  const semesters = education[0]?.semesters ?? [];
  const avgSgpa = semesters.length
    ? (semesters.reduce((sum, s) => sum + s.sgpa, 0) / semesters.length).toFixed(2)
    : "8.11";
  const peakSgpa = semesters.length
    ? Math.max(...semesters.map((s) => s.sgpa)).toFixed(2)
    : "9.01";

  const tickerText =
    "DRISHTIPATH · 1ST PLACE CIIE   ✦   MANGAUD-FOODHELP · 3RD PLACE SOLO CIIE   ✦   STRATAVEX · SIH 2026 SPOC   ✦   RESTROMART · 15+ POSTGRES TABLES   ✦   KES LMS · 3 PORTALS   ✦   MG-FI · KALI WIRELESS SUITE   ✦   MANGAUD CHAT · ZERO PERSISTENCE   ✦   PEAK 9.01 SGPA · MUMBAI   ✦   ";

  return (
    <div ref={scopeRef} className="w-full overflow-x-clip">
      {/* ===================================================================== */}
      {/* 1. HERO — Electric Royal Cobalt with Parallax Stickers & Clouds       */}
      {/* ===================================================================== */}
      <section className="relative flex min-h-[calc(100svh-84px)] flex-col justify-center overflow-hidden bg-[#2958d4] px-5 pb-20 pt-24 text-center sm:px-8 sm:pb-20 sm:pt-24">
        {/* Parallax Floating Arcade & Hardware Vectors (Desktop perimeter) */}
        <div
          aria-hidden="true"
          data-parallax-y="-52"
          className="pointer-events-none absolute left-[5%] top-24 hidden lg:block"
        >
          <svg width="86" height="86" viewBox="0 0 86 86" fill="none">
            <path
              d="M50 10L18 48h21l-5 28 34-39H46l4-27z"
              fill="#ff6fb1"
              stroke="#16121c"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div
          aria-hidden="true"
          data-parallax-y="-72"
          className="pointer-events-none absolute right-[6%] top-44 hidden lg:block"
        >
          <svg width="78" height="66" viewBox="0 0 78 66" fill="none" className="rotate-[10deg]">
            <path
              d="M22 6h8v8h18V6h8v8h10v14h8v14h-8v8H54v8H44v-8H34v8H24v-8H12v-8H4V28h8V14h10V6z"
              fill="#3ed598"
              stroke="#16121c"
              strokeWidth="3.2"
            />
            <rect x="24" y="24" width="8" height="8" fill="#16121c" />
            <rect x="46" y="24" width="8" height="8" fill="#16121c" />
          </svg>
        </div>

        <div
          aria-hidden="true"
          data-parallax-y="-34"
          className="pointer-events-none absolute bottom-16 left-[4%] z-20 hidden -rotate-[12deg] md:block"
        >
          <svg width="112" height="92" viewBox="0 0 112 92" fill="none">
            <rect
              x="8"
              y="34"
              width="96"
              height="44"
              rx="10"
              fill="#7c3aed"
              stroke="#16121c"
              strokeWidth="3.5"
            />
            <circle cx="34" cy="52" r="8" fill="#3ed598" stroke="#16121c" strokeWidth="2.5" />
            <circle cx="56" cy="56" r="8" fill="#ff6fb1" stroke="#16121c" strokeWidth="2.5" />
            <circle cx="48" cy="40" r="6" fill="#ffe24d" stroke="#16121c" strokeWidth="2.5" />
            <path d="M80 46V20" stroke="#16121c" strokeWidth="5" strokeLinecap="round" />
            <circle cx="80" cy="16" r="10" fill="#ff5424" stroke="#16121c" strokeWidth="3" />
          </svg>
        </div>

        {/* Spinning Subtle Cream Stars */}
        <svg
          aria-hidden="true"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="#fff4c1"
          className="gx-star-spin pointer-events-none absolute left-[12%] top-[56%] hidden sm:block"
        >
          <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
        </svg>
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="#fff4c1"
          className="gx-star-spin pointer-events-none absolute right-[13%] top-[24%] hidden sm:block"
          style={{ animationDelay: "-2s" }}
        >
          <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
        </svg>

        {/* Hero Centerpiece Content */}
        <div className="relative z-10 mx-auto max-w-[780px]">
          <div data-hero className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#16121c] bg-[#fff4c1] px-4 py-1.5 shadow-[3px_3px_0_#16121c]">
            <img
              src="/mangalam-gaud.webp"
              alt="Mangalam Gaud"
              width={24}
              height={24}
              className="h-6 w-6 rounded-full border border-[#16121c] object-cover object-top"
            />
            <span className="font-mono text-xs font-medium text-[#16121c]">
              Mangalam Gaud presents
            </span>
          </div>

          {/* Chunky Outlined Display Lockup Inspired by OFF CAMPUS */}
          <div data-hero className="mt-4 select-none sm:mt-5">
            <p
              className="font-display text-5xl font-extrabold tracking-tight text-[#fff4c1] sm:text-7xl lg:text-[5.25rem]"
              style={{
                lineHeight: 0.94,
                paintOrder: "stroke fill",
                WebkitTextStroke: "6px #16121c",
                textShadow: "5px 5px 0 #16121c",
              }}
            >
              SYSTEMS
              <br />
              ENGINEERING
            </p>
          </div>

          <div data-hero className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <span className="gx-tag bg-[#3ed598] text-[#16121c]">
              B.Sc. IT · Mumbai
            </span>
            <span className="gx-tag bg-[#ffe24d] text-[#16121c]">
              Peak {peakSgpa} SGPA
            </span>
            <span className="gx-tag bg-[#ffffff] text-[#16121c]">
              {projects.length} Shipped Builds
            </span>
          </div>

          <h1
            data-hero
            className="mx-auto mt-4 max-w-[24ch] font-display text-[32px] font-extrabold leading-[1.1] text-[#fff4c1] sm:mt-5 sm:text-[42px]"
          >
            Real software, Linux security &amp; embedded IoT hardware.
          </h1>

          <p
            data-hero
            className="mx-auto mt-4 max-w-[48ch] font-sans text-base leading-relaxed text-[#eef2ff] sm:text-[17px]"
          >
            From multi-portal React &amp; PostgreSQL applications to Kali Linux security suites and
            award-winning Sub-GHz LoRa wearables. Built in Mumbai.
          </p>

          <div
            data-hero
            className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:mt-7"
          >
            <a
              href="#spotlights"
              className="gx-pill-btn inline-flex min-h-[52px] items-center gap-2 px-7 text-[16px]"
            >
              <span>Pick a system to inspect</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              ref={resumeCtaRef}
              type="button"
              onClick={() => {
                trackEvent("open_resume_modal", { source: "hero" });
                setModalOpen(true);
              }}
              className="gx-pill-secondary inline-flex min-h-[52px] items-center gap-2 px-6 text-[15px]"
            >
              <Download className="h-4 w-4 text-[#2958d4]" aria-hidden="true" />
              <span>Download Résumé</span>
            </button>
          </div>
        </div>

        {/* Layered Bottom Cream Clouds */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 130"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-1 left-0 z-10 h-20 w-[55%] sm:h-28"
        >
          <path
            d="M0 130V55c28-22 65-18 85 8 18-36 74-42 102-8 25-26 70-20 88 12 24-18 65-12 78 18 22-8 50 4 62 24 22-4 45 6 58 21H0z"
            fill="#fff4c1"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 600 130"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-1 right-0 z-10 h-20 w-[55%] sm:h-28"
        >
          <path
            d="M600 130V45c-32-24-75-16-94 14-22-38-80-36-104-2-24-22-66-14-84 16-24-16-62-8-76 20-26-6-52 8-64 26-24-2-48 4-62 11H600z"
            fill="#fff4c1"
          />
        </svg>
      </section>

      {/* ===================================================================== */}
      {/* 2. DIAGONAL -2deg ACID LIME TICKER (Overlaps Seam Cleanly)             */}
      {/* ===================================================================== */}
      <div className="relative z-20 -mt-7 overflow-hidden py-5 -my-4">
        <div className="gx-ticker-band -mx-16 py-2.5 sm:py-3">
          <div className="gx-marquee-track font-mono text-[13px] font-medium uppercase tracking-wide">
            <span>{tickerText}</span>
            <span aria-hidden="true">{tickerText}</span>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3. WARM CREAM SPOTLIGHTS — Strictly 3 Flagship Home Cards             */}
      {/* ===================================================================== */}
      <section
        id="spotlights"
        aria-labelledby="spotlights-heading"
        className="bg-[#fff4c1] px-5 pb-20 pt-16 sm:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="spotlights-heading"
                className="font-display text-[34px] font-extrabold leading-[1.1] text-[#16121c] sm:text-[40px]"
              >
                Pick a featured system
              </h2>
              <p className="mt-2 font-sans text-base text-[#4f4759]">
                Inspect three flagship deployments across hardware, Sub-GHz LoRa, and WebRTC crypto.
              </p>
            </div>
            <Link
              to="/projects"
              className="gx-pill-secondary inline-flex min-h-10 shrink-0 items-center gap-2 px-4 py-2 text-xs font-bold"
            >
              <span>All {projects.length} projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {SPOTLIGHT_SYSTEMS.map((p, idx) => {
              const isDrishti = p.id === "drishtipath";
              return (
                <article
                  key={p.id}
                  data-reveal
                  className="gx-card gx-card-hover flex flex-col justify-between p-4"
                >
                  <div>
                    {/* 16:10 Parallax Frame */}
                    <div
                      data-parallax-frame
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-[#16121c] bg-[#16121c]"
                    >
                      {isDrishti && playDrishtiVideo && p.localVideo ? (
                        <video
                          src={p.localVideo}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <SmartImage
                          src={p.image}
                          alt={`${p.title} visual showcase`}
                          width={1200}
                          height={750}
                          loading={idx === 0 ? "eager" : "lazy"}
                          fetchPriority={idx === 0 ? "high" : undefined}
                          wrapperClassName="h-full w-full"
                          className="parallax-media h-full w-full object-cover"
                          data-parallax-img
                        />
                      )}
                      <span
                        className={`absolute left-3 top-3 z-20 rounded-full border-2 border-[#16121c] px-2.5 py-0.5 font-mono text-[10.5px] font-medium uppercase text-[#16121c] ${p.badgeBg}`}
                      >
                        {p.badge}
                      </span>
                    </div>

                    <div className="mt-4">
                      <h3 className="font-display text-xl font-extrabold text-[#16121c]">
                        {p.title}
                      </h3>
                      <p className="mt-0.5 font-sans text-sm text-[#4f4759]">
                        {p.subtitle}
                      </p>
                      <p className="mt-2 tabular-mono text-xs font-medium text-[#2958d4]">
                        {p.facts}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2">
                    <Link
                      to={`/projects/${p.id}`}
                      onClick={() => trackProjectClick(p.id, p.title, "home_flagship_card")}
                      className="gx-pill-btn inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 px-4 text-sm"
                    >
                      <span>Inspect</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {isDrishti && p.localVideo && (
                      <button
                        type="button"
                        onClick={() => setPlayDrishtiVideo((v) => !v)}
                        aria-label={playDrishtiVideo ? "Show Drishtipath photo" : "Play Drishtipath hardware video"}
                        className="gx-pill-secondary flex h-11 w-11 shrink-0 items-center justify-center p-0"
                        title={playDrishtiVideo ? "View Photo" : "Watch Hardware Reel"}
                      >
                        {playDrishtiVideo ? (
                          <ImageIcon className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-5 font-sans text-xs font-medium text-[#4f4759]">
            Explore all {projects.length} shipped systems with stack breakdowns, source links, and interactive filters on{" "}
            <Link to="/projects" className="font-bold text-[#2958d4] underline underline-offset-2">
              Engineering Works
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. ROYAL COBALT SPLIT NARRATIVE — "Real systems. Zero fluff."         */}
      {/* ===================================================================== */}
      <section className="border-y-2 border-[#16121c] bg-[#2958d4] px-5 py-20 text-[#fff4c1] sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1120px] gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2
              className="font-display text-[36px] font-extrabold leading-[1.06] tracking-[-0.01em] text-[#fff4c1] sm:text-[48px]"
            >
              What makes this engineering real?
            </h2>
            <p className="mt-4 font-sans text-lg font-medium leading-snug text-[#eef2ff]">
              Built cleanly across{" "}
              <span className="font-bold text-[#ffe24d]">
                full-stack cloud, Linux security &amp; edge RF hardware.
              </span>
            </p>
            <p className="mt-4 font-sans text-base text-[#ffffff]/70">
              Not{" "}
              <span className="line-through decoration-[#ffe24d] decoration-2">mock dashboards</span>
              ,{" "}
              <span className="line-through decoration-[#ffe24d] decoration-2">toy wrappers</span>{" "}
              or{" "}
              <span className="line-through decoration-[#ffe24d] decoration-2">
                fake metrics
              </span>
              .
            </p>
            <p className="mt-4 max-w-[48ch] font-sans text-base leading-relaxed text-[#e6ecff]">
              Final-year B.Sc. IT builder in Mumbai ({peakSgpa} Peak SGPA). Everything listed
              here is backed by shipped source repositories, multi-portal SQL schemas, Kali Python
              auditing tools, or physical hardware prototypes.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="gx-pill-btn inline-flex min-h-11 items-center gap-2 px-5 text-sm"
              >
                <span>Read full bio &amp; awards</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 3 Stacked Color-Coded Tactile Beat Cards */}
          <div className="flex flex-col gap-5" data-parallax-y="-22">
            <article className="gx-card-lg gx-card-lg-hover bg-[#ffe24d] p-6">
              <h3 className="font-display text-xl font-extrabold text-[#16121c]">
                Production systems don&rsquo;t wait for graduation.
              </h3>
              <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#16121c]/85">
                Shipped RestroMart (15+ Neon PostgreSQL tables, Haversine routing &amp; live Voice
                AI) and 3-portal KES LMS with RBAC and Redis caching.
              </p>
            </article>

            <article className="gx-card-lg gx-card-lg-hover bg-[#3ed598] p-6">
              <h3 className="font-display text-xl font-extrabold text-[#16121c]">
                Security built at packet &amp; cipher level.
              </h3>
              <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#16121c]/85">
                Wrote automated Kali wireless auditing (`mg-fi` with aircrack-ng/hashcat) plus
                zero-persistence AES-256-GCM WebRTC and animated QR air-gapped transfer.
              </p>
            </article>

            <article className="gx-card-lg gx-card-lg-hover bg-[#ff6fb1] p-6">
              <h3 className="font-display text-xl font-extrabold text-[#16121c]">
                Hardware tested from breadboard to finals.
              </h3>
              <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#16121c]/85">
                Led Drishtipath wearable (ESP32-C3 + LoRa SX127x + VL53L1X) to 1st Place at CIIE
                and Avishkar 2025 Finals, plus SIH 2026 shortlisting for Stratavex.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. BUTTERCREAM INTERACTIVE STEPPER + LIVE ARCHITECTURE EXPLORER       */}
      {/* ===================================================================== */}
      <section className="bg-[#f9eecf] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="font-display text-[34px] font-extrabold leading-[1.1] text-[#16121c] sm:text-[40px]">
            How every system ships
          </h2>

          {/* 5-Column Horizontal Stepper */}
          <div className="relative mt-10 grid gap-6 md:grid-cols-5">
            {STEP_FLOW.map((step, i) => (
              <div key={step.n} className="relative">
                {/* Dashed connector on desktop */}
                {i < STEP_FLOW.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-14 right-0 top-6 hidden border-t-2 border-dashed border-[#16121c] md:block"
                  />
                )}
                <div
                  className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#16121c] font-display text-lg font-extrabold text-[#16121c] shadow-[3px_3px_0_#16121c] ${step.bg}`}
                >
                  {step.n}
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-[#16121c]">
                  {step.title}
                </h3>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#4f4759]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Signature GrowthX White Rounded Explorer Deck */}
          {selectedPipelineProject && (
            <div className="gx-card-lg mt-12 p-6 sm:p-9">
              <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
                <div>
                  <span className="gx-tag bg-[#ffe24d] text-[#16121c]">
                    LIVE SYSTEM TOPOLOGY · PICK ONE
                  </span>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {PIPELINE_PROJECTS.map((proj) => {
                      const active = proj.id === selectedPipelineProject.id;
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setSelectedPipelineId(proj.id);
                            trackEvent("home_topology_select", { project_id: proj.id });
                          }}
                          className={`rounded-full border-2 border-[#16121c] px-4 py-1.5 font-sans text-xs font-bold transition-colors duration-150 ${
                            active
                              ? "bg-[#2958d4] text-[#fff4c1] shadow-[2px_2px_0_#16121c]"
                              : "bg-[#f9eecf] text-[#16121c] hover:bg-[#ffe24d]"
                          }`}
                        >
                          {proj.title}
                        </button>
                      );
                    })}
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold text-[#16121c]">
                    {selectedPipelineProject.title} — {selectedPipelineProject.subtitle}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-[#4f4759]">
                    {selectedPipelineProject.description}
                  </p>

                  {/* Arrow-Connected Pill Pipeline Flow */}
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {selectedPipelineProject.pipeline.map((node, idx) => (
                      <div key={node} className="flex items-center gap-2">
                        <span
                          className={`rounded-full border-2 border-[#16121c] px-3.5 py-1.5 font-sans text-xs font-bold text-[#16121c] ${
                            idx === selectedPipelineProject.pipeline.length - 1
                              ? "bg-[#ffe24d] shadow-[2px_2px_0_#16121c]"
                              : "bg-[#f9eecf]"
                          }`}
                        >
                          {node}
                        </span>
                        {idx < selectedPipelineProject.pipeline.length - 1 && (
                          <span aria-hidden="true" className="font-mono text-sm font-bold text-[#16121c]">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stacked Cream & Acid-Lime Callouts */}
                <div className="flex flex-col gap-4">
                  <div className="rounded-2xl border-2 border-[#16121c] bg-[#fff4c1] p-4 sm:p-5">
                    <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#16121c]">
                      Verified Highlights
                    </p>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-[#16121c]">
                      {selectedPipelineProject.highlights?.[0] || selectedPipelineProject.facts}
                    </p>
                  </div>

                  <div className="rounded-2xl border-2 border-[#16121c] bg-[#e4f25c] p-4 sm:p-5">
                    <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#16121c]">
                      Academic &amp; Award Record
                    </p>
                    <p className="mt-2 font-sans text-sm font-medium leading-relaxed text-[#16121c]">
                      Peak {peakSgpa} SGPA (Avg {avgSgpa}) · K.E.S. Shroff College · 1st Place CIIE
                      &amp; SIH 2026 SPOC Shortlisted.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#16121c]/35 pt-4 font-sans text-xs text-[#4f4759]">
                <span>
                  <strong className="text-[#16121c]">Stack:</strong>{" "}
                  {selectedPipelineProject.stack.join(" · ")}
                </span>
                <Link
                  to={`/projects/${selectedPipelineProject.id}`}
                  className="inline-flex items-center gap-1 font-bold text-[#2958d4] underline underline-offset-4"
                >
                  <span>Open full {selectedPipelineProject.title} breakdown</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. DEEP NIGHT PLUM — 5-Card Tilted Playing-Card Receipt Deck          */}
      {/* ===================================================================== */}
      <section className="border-y-2 border-[#16121c] bg-[#21182d] px-5 py-20 text-[#fff4c1] sm:px-8">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="font-display text-[34px] font-extrabold leading-[1.1] text-[#fff4c1] sm:text-[40px]">
            Verified by the numbers
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {RECEIPT_DECK.map((card, i) => (
              <article
                key={card.title}
                data-parallax-tilt={card.rotate}
                style={{ "--r": `${card.rotate}deg` }}
                className={`gx-deck-card flex flex-col justify-between p-5 ${card.bg}`}
              >
                <div className="flex items-start justify-between gap-2">
                  {card.bigNum ? (
                    <span
                      data-count-to={card.bigNum}
                      className="gx-big-num text-[64px]"
                    >
                      {card.bigNum}
                    </span>
                  ) : (
                    <DeckSticker kind={card.icon} />
                  )}
                  {card.bigNum && <DeckSticker kind={card.icon} />}
                  {!card.bigNum && (
                    <span className="tabular-mono rounded-full border-2 border-[#16121c] bg-white/90 px-2 py-0.5 text-[10px] font-bold text-[#16121c]">
                      0{i + 1}
                    </span>
                  )}
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-lg font-extrabold leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed opacity-90">
                    {card.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. WARM CREAM — 2-Column Tactile Native <details> Q&A + Quick Connect */}
      {/* ===================================================================== */}
      <section className="bg-[#fff4c1] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="font-display text-[34px] font-extrabold leading-[1.1] text-[#16121c] sm:text-[40px]">
            Quick answers for teams
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[FAQ_LEFT, FAQ_RIGHT].map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-3.5">
                {col.map((item) => (
                  <details
                    key={item.q}
                    className="gx-faq group rounded-[14px] border-2 border-[#16121c] bg-white px-5 py-4 shadow-[3px_3px_0_#16121c] transition-shadow open:shadow-[4px_4px_0_#16121c]"
                  >
                    <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-bold text-[#16121c]">
                      <span>{item.q}</span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#16121c] bg-[#ffe24d]">
                        <Plus className="h-3.5 w-3.5 group-open:hidden" aria-hidden="true" />
                        <Minus className="hidden h-3.5 w-3.5 group-open:block" aria-hidden="true" />
                      </span>
                    </summary>
                    <p className="mt-3 border-t-2 border-dashed border-[#16121c]/20 pt-3 font-sans text-sm leading-relaxed text-[#4f4759]">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            ))}
          </div>

          {/* Direct Action Box */}
          <div className="gx-card-lg mt-12 flex flex-col items-start justify-between gap-6 bg-[#f9eecf] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-[#16121c]">
                Ready to collaborate or schedule an interview?
              </h3>
              <p className="mt-1 font-sans text-sm text-[#4f4759]">
                Reach out directly on WhatsApp, email, or grab a customized 1-page PDF résumé.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                ref={bottomResumeRef}
                type="button"
                onClick={() => {
                  trackEvent("open_resume_modal", { source: "home_bottom" });
                  setModalOpen(true);
                }}
                className="gx-pill-btn inline-flex min-h-11 items-center gap-2 px-5 text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Résumé PDF</span>
              </button>

              <Link
                to="/contact"
                className="gx-pill-secondary inline-flex min-h-11 items-center gap-2 px-5 text-sm"
              >
                <MessageCircle className="h-4 w-4 text-[#2958d4]" aria-hidden="true" />
                <span>WhatsApp &amp; Mail</span>
              </Link>

              <a
                href={`mailto:${profile.email}`}
                onClick={() => trackContactClick("email", "home_bottom")}
                className="gx-pill-secondary inline-flex h-11 w-11 items-center justify-center p-0"
                aria-label={`Email ${profile.email}`}
                title={profile.email}
              >
                <Mail className="h-4 w-4 text-[#16121c]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {modalOpen && (
        <Suspense fallback={null}>
          <ResumeDownloadModal open={modalOpen} onClose={() => setModalOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
