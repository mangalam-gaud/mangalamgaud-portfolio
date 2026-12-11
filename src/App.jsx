"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  Search,
  Home as HomeIcon,
  FolderKanban,
  Cpu,
  FileCheck2,
  User,
  Briefcase,
  GraduationCap,
  MoreHorizontal,
  X,
  ArrowUpRight,
  FileText,
  Sparkles,
  Terminal,
  ChevronDown,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead.jsx";
import { PWAInstall } from "@/components/PWAInstall.jsx";
import { SkipToContent } from "@/components/SkipToContent.jsx";
import { ErrorBoundary } from "@/components/ErrorBoundary.jsx";
import { UpdateToast } from "@/components/UpdateToast.jsx";
import { CommandPalette } from "@/components/CommandPalette.jsx";
import { BrandLogo } from "@/components/BrandLogo.jsx";
import { RouteSkeleton } from "@/components/ui/Skeleton.jsx";
import { gsap, ScrollTrigger } from "@/lib/motion.js";
import { profile } from "@/data.js";
import { useUiMode } from "@/lib/uiMode.js";
import { isSoundEnabled, subscribeSound, toggleSound } from "@/lib/sound.js";
import { trackPageView, trackCommandPalette, trackEvent, trackContactClick } from "@/lib/analytics.js";

function lazyPage(load) {
  let reloaded = false;
  return React.lazy(() =>
    load()
      .then((mod) => {
        try {
          sessionStorage.removeItem("chunk-reload");
        } catch {
          // Storage blocked
        }
        return mod;
      })
      .catch((error) => {
        if (!reloaded) {
          reloaded = true;
          try {
            if (!sessionStorage.getItem("chunk-reload")) {
              sessionStorage.setItem("chunk-reload", "1");
              window.location.reload();
            }
          } catch {
            // Fall through to error boundary
          }
        }
        throw error;
      })
  );
}

import Home from "@/pages/Home.jsx";
const LabHome = lazyPage(() => import("@/pages/LabHome.jsx"));
const CliTerminal = lazyPage(() => import("@/components/CliTerminal.jsx"));
const About = lazyPage(() => import("@/pages/About.jsx"));
const Skills = lazyPage(() => import("@/pages/Skills.jsx"));
const Projects = lazyPage(() => import("@/pages/Projects.jsx"));
const ProjectDetail = lazyPage(() => import("@/pages/ProjectDetail.jsx"));
const Experience = lazyPage(() => import("@/pages/Experience.jsx"));
const Education = lazyPage(() => import("@/pages/Education.jsx"));
const Contact = lazyPage(() => import("@/pages/Contact.jsx"));
const Resume = lazyPage(() => import("@/pages/Resume.jsx"));

const DESKTOP_NAV = [
  { path: "/", label: "Overview" },
  { path: "/projects", label: "Projects" },
  { path: "/skills", label: "Skills" },
  { path: "/about", label: "Bio" },
  { path: "/experience", label: "Experience" },
  { path: "/contact", label: "Contact" },
];

const MOBILE_PRIMARY = [
  { path: "/", label: "Home", Icon: HomeIcon },
  { path: "/projects", label: "Works", Icon: FolderKanban },
  { path: "/resume", label: "Résumé", Icon: FileText },
  { path: "/contact", label: "Contact", Icon: FileCheck2 },
];

const MOBILE_MORE = [
  { path: "/skills", label: "Capabilities Matrix", Icon: Cpu },
  { path: "/about", label: "Bio & Credentials", Icon: User },
  { path: "/experience", label: "Experience & Roles", Icon: Briefcase },
  { path: "/education", label: "Education & SGPA", Icon: GraduationCap },
];

const MODE_OPTIONS = [
  { id: "arcade", label: "Arcade", Icon: Sparkles },
  { id: "lab", label: "Lab", Icon: Cpu },
  { id: "cli", label: "CLI", Icon: Terminal },
];

function PortfolioShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const routeWrapRef = useRef(null);
  const progressRef = useRef(null);
  const moreTriggerRef = useRef(null);
  const modeWrapRef = useRef(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [modeMenuOpen, setModeMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [soundOn, setSoundOn] = useState(isSoundEnabled);
  const [uiMode, setUiMode] = useUiMode();

  useEffect(() => subscribeSound(setSoundOn), []);
  const lastScrollY = useRef(0);
  const isFirstRender = useRef(true);

  const isLab = uiMode === "lab";
  const isCli = uiMode === "cli";

  const activeModeObj = MODE_OPTIONS.find((m) => m.id === uiMode) || MODE_OPTIONS[0];
  const ActiveModeIcon = activeModeObj.Icon;

  const switchMode = (next) => {
    setUiMode(next);
    setModeMenuOpen(false);
    trackEvent("ui_mode_switch", { mode: next });
    if (next === "lab" && location.pathname !== "/") {
      navigate("/");
    }
  };

  useEffect(() => {
    if (!modeMenuOpen) return undefined;
    const onDown = (e) => {
      if (modeWrapRef.current && !modeWrapRef.current.contains(e.target)) {
        setModeMenuOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setModeMenuOpen(false);
      }
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [modeMenuOpen]);

  useEffect(() => {
    if (!moreOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        moreTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [moreOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 60) {
        setHeaderVisible(true);
      } else if (currentScrollY > lastScrollY.current + 10) {
        setHeaderVisible(false);
      } else if (currentScrollY < lastScrollY.current - 8) {
        setHeaderVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openPalette = () => {
    trackCommandPalette("open");
    setPaletteOpen(true);
  };

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (document.querySelector('[aria-modal="true"]') && !paletteOpen) {
          return;
        }
        setPaletteOpen((o) => {
          if (!o) trackCommandPalette("open");
          return !o;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen]);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [location.pathname, uiMode]);

  useEffect(() => {
    setMoreOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
    trackPageView(location.pathname + location.search, document.title);
    const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return () => window.cancelAnimationFrame(raf);
    }

    const el = routeWrapRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.cancelAnimationFrame(raf);
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0 },
        { opacity: 1, duration: 0.2, ease: "power2.out", clearProps: "opacity" }
      );
    }, el);

    return () => {
      window.cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [location.pathname, location.search]);

  return (
    <div
      className={`flex min-h-dvh flex-col overflow-x-clip ${
        isCli
          ? "bg-[#050a06] text-[#d1fae5]"
          : isLab
            ? "bg-[var(--lab-bg)] text-[var(--lab-ink)]"
            : "bg-[var(--gx-cream)] text-[var(--gx-ink)]"
      }`}
    >
      <SEOHead pathname={location.pathname} />
      <PWAInstall />
      <UpdateToast />

      {/* Top Reading Progress Indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-[3.5px] print:hidden"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left"
          style={{
            transform: "scaleX(0)",
            backgroundColor: isCli ? "#22c55e" : isLab ? "var(--lab-accent, #c83200)" : "var(--gx-yellow)",
          }}
        />
      </div>

      <SkipToContent />

      {/* Navigation Header Bar */}
      <header
        onFocusCapture={() => setHeaderVisible(true)}
        className={`fixed inset-x-0 top-0 z-[100] px-3 pt-3 sm:px-6 lg:px-8 transition-transform duration-300 ease-out print:hidden ${
          headerVisible || isCli ? "translate-y-0" : "-translate-y-full pointer-events-none"
        }`}
      >
        <div
          className={`mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-2 px-3 sm:px-5 ${
            isCli
              ? "rounded-xl border border-[#22c55e]/40 bg-[#071109]/95 text-[#d1fae5] backdrop-blur-md"
              : isLab
                ? "lab-header-bar"
                : "gx-header-bar"
          }`}
        >
          <NavLink
            to="/"
            onClick={() => {
              if (isCli) switchMode("arcade");
            }}
            className="group flex min-w-0 shrink items-center gap-2.5"
          >
            <BrandLogo
              mode={uiMode}
              size={32}
              className="transition-transform duration-150 group-hover:scale-105"
            />
            <div className="flex min-w-0 flex-col">
              <span
                className={`truncate font-display text-sm font-extrabold tracking-tight ${
                  isCli ? "text-[#f0fdf4]" : isLab ? "text-[var(--lab-ink)]" : "text-[#16121c]"
                }`}
              >
                Mangalam Gaud
              </span>
              <span
                className={`hidden truncate font-mono text-[10px] font-medium uppercase tracking-wider sm:block ${
                  isCli
                    ? "text-[#4ade80]"
                    : isLab
                      ? "text-[var(--lab-accent, #c83200)]"
                      : "text-[#2958d4]"
                }`}
              >
                Software · Security · IoT
              </span>
            </div>
          </NavLink>

          {!isCli && (
            <nav
              aria-label="Primary navigation"
              className={`hidden items-center gap-1 lg:flex ${
                isLab
                  ? "rounded-[4px] border border-[#d5d0c5] bg-[#ebe8e2] p-1"
                  : "rounded-full border-2 border-[#16121c] bg-white px-1.5 py-1"
              }`}
            >
              {DESKTOP_NAV.map(({ path, label }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === "/"}
                  className={({ isActive }) =>
                    isLab
                      ? `rounded-[3px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all ${
                          isActive
                            ? "bg-[#121210] font-bold text-[#f2efe9]"
                            : "text-[#474741] hover:bg-[#e3dec3]/60 hover:text-[#121210]"
                        }`
                      : `rounded-full px-3 py-1 font-sans text-[13px] transition-colors ${
                          isActive
                            ? "border border-[#16121c] bg-[#ffe24d] font-bold text-[#16121c]"
                            : "font-medium text-[#4f4759] hover:text-[#16121c]"
                        }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-2">
            {isLab && (
              <button
                type="button"
                onClick={() => {
                  trackEvent("sound_toggle", { enabled: !soundOn });
                  toggleSound();
                }}
                aria-label={soundOn ? "Mute interface tactile audio" : "Enable tactile sound synthesizer"}
                className="lab-btn-putty flex h-9 w-9 items-center justify-center rounded-[6px]"
              >
                {soundOn ? (
                  <Volume2 className="h-4 w-4 text-[#ff3d00]" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4 text-[#474741]" aria-hidden="true" />
                )}
              </button>
            )}

            {/* Compact Mode Dropdown */}
            <div ref={modeWrapRef} className="relative flex items-center">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={modeMenuOpen}
                onClick={() => {
                  setModeMenuOpen((o) => !o);
                }}
                className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold transition-colors ${
                  isCli
                    ? "min-h-10 rounded-full border border-[#22c55e]/50 bg-[#0b190e] px-3.5 py-1.5 text-[#4ade80] hover:border-[#4ade80]"
                    : isLab
                      ? "lab-btn-putty h-9 rounded-[6px] px-3 text-[#121210]"
                      : "min-h-10 rounded-full border-2 border-[#16121c] bg-[#2958d4] px-3.5 py-1.5 text-[#fff4c1] shadow-[2px_2px_0_#16121c]"
                }`}
              >
                <ActiveModeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeModeObj.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${modeMenuOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {modeMenuOpen && (
                <div
                  role="menu"
                  aria-label="Select interface mode"
                  className={`absolute right-0 top-12 z-[150] w-48 rounded-xl p-1.5 shadow-xl ${
                    isCli
                      ? "border border-[#22c55e]/45 bg-[#071109] text-[#d1fae5]"
                      : isLab
                        ? "lab-card"
                        : "border-2 border-[#16121c] bg-[#fff4c1] shadow-[4px_4px_0_#16121c]"
                  }`}
                >
                  {MODE_OPTIONS.map(({ id, label, Icon }) => {
                    const active = uiMode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => switchMode(id)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 font-mono text-xs font-bold transition-colors ${
                          active
                            ? isCli
                              ? "bg-[#22c55e] text-[#050a06]"
                              : isLab
                                ? "bg-[var(--lab-accent,#c83200)] text-white"
                                : "border-2 border-[#16121c] bg-[#ffe24d] text-[#16121c]"
                            : isCli
                              ? "text-[#86efac] hover:bg-[#112917]"
                              : isLab
                                ? "text-[var(--lab-ink)] hover:bg-[var(--lab-card-2)]"
                                : "text-[#16121c] hover:bg-white"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{label}</span>
                        </span>
                        {active && <span className="text-[10px]">●</span>}
                      </button>
                    );
                  })}

                </div>
              )}
            </div>

            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command palette"
              className={`flex items-center justify-center gap-1.5 font-mono text-xs font-medium ${
                isCli
                  ? "min-h-10 rounded-full border border-[#22c55e]/45 bg-[#0b190e] px-3 py-1.5 text-[#86efac] hover:border-[#4ade80]"
                  : isLab
                    ? "lab-btn-putty h-9 rounded-[6px] px-2.5 font-bold"
                    : "gx-pill-secondary min-h-10 px-3 py-1.5"
              }`}
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">⌘K</span>
            </button>

            {!isCli && (
              <NavLink
                to="/resume"
                className={`hidden items-center text-xs tracking-wide sm:inline-flex ${
                  isLab
                    ? "lab-btn-signal h-9 rounded-[6px] px-4 font-mono text-[11px] font-bold uppercase tracking-wider"
                    : "gx-pill-btn min-h-10 px-4 py-1.5"
                }`}
              >
                Résumé
              </NavLink>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main" tabIndex={-1} className="relative z-10 flex-grow outline-none">
        <div ref={routeWrapRef} className="min-h-dvh">
          <ErrorBoundary key={`${uiMode}-${location.pathname}`}>
            <Suspense fallback={<RouteSkeleton />}>
              {isCli ? (
                <CliTerminal />
              ) : (
                <Routes location={location}>
                  <Route path="/" element={isLab ? <LabHome /> : <Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/skills" element={<Skills />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/projects/:id" element={<ProjectDetail />} />
                  <Route path="/experience" element={<Experience />} />
                  <Route path="/education" element={<Education />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/resume" element={<Resume />} />
                  <Route
                    path="*"
                    element={
                      <div className="mx-auto flex min-h-dvh max-w-[1120px] flex-col justify-center px-5 pt-24 sm:px-8">
                        <div className="gx-card-lg max-w-xl p-8 sm:p-10">
                          <span className="gx-tag bg-[#ff6fb1] text-[#16121c]">404 Route</span>
                          <h1 className="type-h1 mt-4 text-[#16121c]">Destination Not Found</h1>
                          <p className="mt-3 text-base text-[#4f4759]">
                            This destination does not exist on mangalamgaud.pages.dev.
                          </p>
                          <div className="mt-7">
                            <button
                              type="button"
                              onClick={() => {
                                trackEvent("not_found_return_home", { from_path: location.pathname });
                                navigate("/");
                              }}
                              className="gx-pill-btn inline-flex min-h-11 items-center px-6 py-2.5 text-sm"
                            >
                              Return Home
                            </button>
                          </div>
                        </div>
                      </div>
                    }
                  />
                </Routes>
              )}
            </Suspense>
          </ErrorBoundary>
        </div>
      </main>

      {/* Footer (Hidden cleanly inside full-screen CLI TUI) */}
      {!isCli && (
        <footer
          className={`relative z-10 pb-24 pt-12 lg:pb-12 print:hidden ${
            isLab
              ? "border-t border-[var(--lab-border)] bg-[var(--lab-card-2)] text-[var(--lab-ink)]"
              : "border-t-2 border-[#16121c] bg-[#2958d4] text-[#fff4c1]"
          }`}
        >
          <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-3.5">
              <BrandLogo mode={uiMode} size={36} />
              <div>
                <p className="font-display text-lg font-extrabold">Mangalam Rajkeshkar Gaud</p>
                <p
                  className={`mt-0.5 font-mono text-xs ${
                    isLab ? "text-[var(--lab-muted)]" : "text-[#dce4ff]"
                  }`}
                >
                  mangalamgaud.pages.dev · Mumbai, India
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-sans text-sm font-medium">
              {[
                { label: "GitHub", href: profile.github, key: "github" },
                { label: "LinkedIn", href: profile.linkedin, key: "linkedin" },
                { label: "X", href: profile.x, key: "x" },
                { label: "Instagram", href: profile.instagram, key: "instagram" },
                { label: "YouTube", href: profile.youtube, key: "youtube" },
              ].map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactClick(item.key, "footer")}
                  className={`inline-flex min-h-10 items-center gap-1 transition-colors lg:min-h-0 ${
                    isLab ? "hover:text-[var(--lab-accent)]" : "hover:text-[#ffe24d]"
                  }`}
                >
                  {item.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </footer>
      )}

      {/* Mobile Drawer Backdrop */}
      {moreOpen && !isCli && (
        <div
          aria-hidden="true"
          onClick={() => setMoreOpen(false)}
          className="fixed inset-0 z-[95] bg-[#16121c]/50 backdrop-blur-xs lg:hidden print:hidden"
        />
      )}

      {/* Mobile Bottom Dock */}
      {!isCli && (
        <nav
          aria-label="Mobile navigation"
          className={`fixed inset-x-0 bottom-0 z-[96] pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden print:hidden ${
            isLab
              ? "border-t border-[var(--lab-border)] bg-[var(--lab-card)]/95"
              : "border-t-2 border-[#16121c] bg-[#fff4c1]/96"
          }`}
        >
          {moreOpen && (
            <div
              id="mobile-more-drawer"
              className={`p-4 ${
                isLab
                  ? "border-b border-[var(--lab-border)] bg-[var(--lab-card-2)]"
                  : "border-b-2 border-[#16121c] bg-[#f9eecf]"
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs font-medium uppercase tracking-wider">
                  Interface Mode &amp; Pages
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMoreOpen(false);
                    moreTriggerRef.current?.focus();
                  }}
                  aria-label="Close drawer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#16121c] bg-white text-[#16121c]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Mobile Mode Switcher */}
              <div className="mb-3 grid grid-cols-3 gap-2">
                {MODE_OPTIONS.map(({ id, label, Icon }) => {
                  const active = uiMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        switchMode(id);
                        setMoreOpen(false);
                      }}
                      className={`flex min-h-10 items-center justify-center gap-1.5 rounded-xl border-2 border-[#16121c] font-mono text-xs font-bold ${
                        active ? "bg-[#2958d4] text-[#fff4c1]" : "bg-white text-[#16121c]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-1.5">
                {MOBILE_MORE.map(({ path, label, Icon }) => (
                  <NavLink
                    key={path}
                    to={path}
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-11 items-center gap-3 rounded-xl border-2 px-3 font-sans text-sm font-semibold ${
                        isActive
                          ? "border-[#16121c] bg-[#ffe24d] text-[#16121c] shadow-[2px_2px_0_#16121c]"
                          : "border-transparent hover:bg-white/70"
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 text-[#2958d4]" aria-hidden="true" />
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-5">
            {MOBILE_PRIMARY.map(({ path, label, Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `flex min-h-14 flex-col items-center justify-center gap-1 font-sans text-[11px] font-semibold ${
                    isActive
                      ? isLab
                        ? "bg-[var(--lab-accent,#c83200)] text-white"
                        : "bg-[#ffe24d] text-[#16121c]"
                      : isLab
                        ? "text-[var(--lab-muted)]"
                        : "text-[#4f4759]"
                  }`
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
            <button
              ref={moreTriggerRef}
              type="button"
              onClick={() =>
                setMoreOpen((o) => {
                  const next = !o;
                  trackEvent("mobile_more_drawer_toggle", { open: next });
                  return next;
                })
              }
              aria-controls="mobile-more-drawer"
              aria-expanded={moreOpen}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 font-sans text-[11px] font-semibold ${
                moreOpen ? "bg-[#ffe24d] text-[#16121c]" : "text-[#4f4759]"
              }`}
            >
              <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>More</span>
            </button>
          </div>
        </nav>
      )}

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <PortfolioShell />
    </Router>
  );
}
