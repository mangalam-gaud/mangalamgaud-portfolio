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
  Volume2,
  VolumeX,
  FileText,
} from "lucide-react";
import { isSoundEnabled, toggleSound, subscribeSound } from "@/lib/sound.js";
import { SEOHead } from "@/components/SEOHead.jsx";
import { PWAInstall } from "@/components/PWAInstall.jsx";
import { SkipToContent } from "@/components/SkipToContent.jsx";
import { ErrorBoundary } from "@/components/ErrorBoundary.jsx";
import { UpdateToast } from "@/components/UpdateToast.jsx";
import { CommandPalette } from "@/components/CommandPalette.jsx";
import { RouteSkeleton } from "@/components/ui/Skeleton.jsx";
import { ThreeSceneProvider } from "@/components/ThreeSceneProvider.jsx";
import { gsap, ScrollTrigger } from "@/lib/motion.js";
import { profile } from "@/data.js";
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

const Home = lazyPage(() => import("@/pages/Home.jsx"));
const About = lazyPage(() => import("@/pages/About.jsx"));
const Skills = lazyPage(() => import("@/pages/Skills.jsx"));
const Projects = lazyPage(() => import("@/pages/Projects.jsx"));
const ProjectDetail = lazyPage(() => import("@/pages/ProjectDetail.jsx"));
const Experience = lazyPage(() => import("@/pages/Experience.jsx"));
const Education = lazyPage(() => import("@/pages/Education.jsx"));
const Contact = lazyPage(() => import("@/pages/Contact.jsx"));
const Resume = lazyPage(() => import("@/pages/Resume.jsx"));

const MOBILE_PRIMARY = [
  { path: "/", label: "Home", Icon: HomeIcon },
  { path: "/projects", label: "Works", Icon: FolderKanban },
  { path: "/resume", label: "Résumé", Icon: FileText },
  { path: "/contact", label: "Contact", Icon: FileCheck2 },
];

const MOBILE_MORE = [
  { path: "/skills", label: "Capabilities Matrix", Icon: Cpu },
  { path: "/about", label: "Philosophy & Bio", Icon: User },
  { path: "/experience", label: "Leadership & Impact", Icon: Briefcase },
  { path: "/education", label: "Education & SGPA", Icon: GraduationCap },
];

function PortfolioShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const routeWrapRef = useRef(null);
  const progressRef = useRef(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const lastScrollY = useRef(0);
  const isFirstRender = useRef(true);

  useEffect(() => {
    return subscribeSound(setSoundOn);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 60) {
        setHeaderVisible(true);
      } else if (currentScrollY > lastScrollY.current + 8) {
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
        setPaletteOpen((o) => {
          if (!o) trackCommandPalette("open");
          return !o;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Top scroll progress hairline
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
  }, [location.pathname]);

  // Route change hygiene & analytics tracking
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
        { opacity: 1, duration: 0.24, ease: "power2.out", clearProps: "opacity" }
      );
    }, el);

    return () => {
      window.cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [location.pathname, location.search]);

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-[#f2efe9] text-[#121210] selection:bg-[#ff3d00] selection:text-white">
      <SEOHead pathname={location.pathname} />
      <PWAInstall />
      <UpdateToast />

      {/* Top reading progress hairline */}
      <div
        aria-hidden="true"
        className="ScrollProgress pointer-events-none fixed inset-x-0 top-0 z-[110] h-[3px]"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-[#ff3d00]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <SkipToContent />

      {/* Top Precision Instrument Rail */}
      <header
        inert={!headerVisible}
        aria-hidden={!headerVisible}
        className={`fixed inset-x-0 top-0 z-[100] px-3 pt-3 sm:px-6 lg:px-8 transition-transform duration-300 ease-out ${
          headerVisible ? "translate-y-0" : "-translate-y-full pointer-events-none"
        }`}
      >
        <div className="hardware-bar mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="group flex min-w-0 shrink items-center gap-2.5 sm:gap-3">
            <img src="/logo.svg?v=5" alt="MG" width={32} height={32} className="h-8 w-8 shrink-0 rounded-[4px] border border-[#121210]" />
            <div className="flex min-w-0 flex-col">
              <span className="truncate font-display text-sm font-bold tracking-tight text-[#121210]">
                Mangalam Gaud
              </span>
              <span className="truncate font-mono text-[9px] sm:text-[9.5px] uppercase tracking-wider text-[#ff3d00] font-bold">
                Systems &amp; Security Engineer
              </span>
            </div>
          </NavLink>

          {/* Clean Swiss Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 rounded-[4px] border border-[#d5d0c5] bg-[#ebe8e2] p-1 lg:flex">
            {[
              { path: "/", label: "Overview" },
              { path: "/projects", label: "Projects" },
              { path: "/skills", label: "Skills" },
              { path: "/about", label: "Bio" },
              { path: "/experience", label: "Experience" },
              { path: "/contact", label: "Contact" },
            ].map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-[3px] font-mono text-[11px] uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3d00] ${
                    isActive
                      ? "bg-[#121210] text-[#f2efe9] font-bold"
                      : "text-[#474741] hover:text-[#121210] hover:bg-[#e3dec3]/60"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                trackEvent("sound_toggle", { enabled: !soundOn });
                toggleSound();
              }}
              aria-label={soundOn ? "Mute interface tactile audio" : "Enable tactile sound synthesizer"}
              className="btn-putty flex min-h-11 min-w-11 lg:h-9 lg:w-9 lg:min-h-0 lg:min-w-0 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3d00]"
            >
              {soundOn ? (
                <Volume2 className="h-4 w-4 text-[#ff3d00]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#474741]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command palette"
              className="btn-putty flex min-h-11 min-w-11 lg:h-9 lg:min-h-0 lg:min-w-0 items-center justify-center gap-2 px-2.5 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3d00]"
            >
              <Search className="h-3.5 w-3.5 text-[#121210]" aria-hidden="true" />
              <span className="hidden sm:inline">⌘K</span>
            </button>

            <NavLink
              to="/resume"
              className="btn-signal hidden min-h-11 lg:h-9 lg:min-h-0 items-center px-4 font-mono text-[11px] font-bold uppercase tracking-wider sm:inline-flex"
            >
              Résumé
            </NavLink>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="main" tabIndex={-1} className="relative z-10 flex-grow outline-none">
        <div ref={routeWrapRef} className="min-h-dvh">
          <ErrorBoundary key={location.pathname}>
            <Suspense fallback={<RouteSkeleton />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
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
                    <div className="mx-auto flex min-h-dvh max-w-7xl flex-col justify-center px-5 sm:px-8">
                      <h1 className="type-h1 mt-3 font-bold text-[#121210]">Destination Not Found</h1>
                      <p className="mt-4 max-w-md text-[#474741]">
                        This route does not exist on mangalamgaud.pages.dev.
                      </p>
                      <div className="mt-8">
                        <button
                          type="button"
                          onClick={() => {
                            trackEvent("not_found_return_home", { from_path: location.pathname });
                            navigate("/");
                          }}
                          className="btn-signal inline-flex min-h-11 items-center px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider"
                        >
                          Return Home
                        </button>
                      </div>
                    </div>
                  }
                />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </div>
      </main>

      {/* Editorial Footer */}
      <footer className="relative z-10 border-t border-[#d5d0c5] bg-[#ebe8e2] pb-24 pt-8 lg:pb-12">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-5 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <img src="/logo.svg?v=5" alt="MG" width={24} height={24} className="h-6 w-6 rounded-[3px] border border-[#121210]" />
            <div>
              <p className="font-display text-sm font-bold text-[#121210]">Mangalam Rajkeshkar Gaud</p>
              <p className="font-mono text-xs text-[#474741] mt-0.5">
                mangalamgaud.pages.dev · Mumbai, India
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#474741]">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("github", "footer")}
              className="inline-flex min-h-11 px-1.5 lg:min-h-0 items-center gap-1 transition-colors hover:text-[#ff3d00]"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("linkedin", "footer")}
              className="inline-flex min-h-11 px-1.5 lg:min-h-0 items-center gap-1 transition-colors hover:text-[#ff3d00]"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.x}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("x", "footer")}
              className="inline-flex min-h-11 px-1.5 lg:min-h-0 items-center gap-1 transition-colors hover:text-[#ff3d00]"
            >
              X <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("instagram", "footer")}
              className="inline-flex min-h-11 px-1.5 lg:min-h-0 items-center gap-1 transition-colors hover:text-[#ff3d00]"
            >
              Instagram <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.youtube}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("youtube", "footer")}
              className="inline-flex min-h-11 px-1.5 lg:min-h-0 items-center gap-1 transition-colors hover:text-[#ff3d00]"
            >
              YouTube <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile / Tablet Ergonomic Bottom Dock */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-[96] border-t border-[#121210] bg-[#f2efe9]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        {moreOpen && (
          <div className="border-b border-[#d5d0c5] bg-[#ebe8e2] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[#474741] font-bold">
                More Destinations
              </span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Close drawer"
                className="flex h-11 w-11 items-center justify-center rounded border border-[#d5d0c5] text-[#121210]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              {MOBILE_MORE.map(({ path, label, Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={() => setMoreOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center gap-3 rounded px-3 font-mono text-xs font-semibold ${
                      isActive ? "bg-[#121210] text-[#f2efe9]" : "text-[#474741] hover:text-[#121210]"
                    }`
                  }
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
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
                `flex min-h-14 flex-col items-center justify-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.1em] ${
                  isActive ? "text-[#ff3d00] font-bold" : "text-[#474741]"
                }`
              }
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() =>
              setMoreOpen((o) => {
                const next = !o;
                trackEvent("mobile_more_drawer_toggle", { open: next });
                return next;
              })
            }
            aria-expanded={moreOpen}
            className={`flex min-h-14 flex-col items-center justify-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.1em] ${
              moreOpen ? "text-[#ff3d00] font-bold" : "text-[#474741]"
            }`}
          >
            <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>More</span>
          </button>
        </div>
      </nav>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}

function RouterApp() {
  const location = useLocation();
  return (
    <ThreeSceneProvider pathname={location.pathname}>
      <PortfolioShell />
    </ThreeSceneProvider>
  );
}

export default function App() {
  return (
    <Router>
      <RouterApp />
    </Router>
  );
}
