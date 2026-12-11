"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Play, Image as ImageIcon } from "lucide-react";
import { projects } from "@/data.js";
import { SEOHead } from "@/components/SEOHead.jsx";
import { usePageChoreography } from "@/lib/motion.js";
import { trackProjectClick, trackEvent } from "@/lib/analytics.js";

function parseYouTubeEmbed(url) {
  if (!url) return null;
  const regExp = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const m = url.match(regExp);
  return m?.[1] ? `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0` : null;
}

export default function ProjectDetail() {
  const { id } = useParams();
  const scopeRef = useRef(null);
  const [mediaMode, setMediaMode] = useState("image"); // "image" | "video"
  const [selectedImage, setSelectedImage] = useState(null);

  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex >= 0 && projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  useEffect(() => {
    setMediaMode("image");
    setSelectedImage(null);
  }, [id]);

  usePageChoreography(scopeRef, [id]);

  if (!project) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-[1120px] flex-col justify-center bg-[#fff4c1] px-5 pt-24 sm:px-8">
        <div className="gx-card-lg max-w-xl p-8">
          <h1 className="type-h1 text-[#16121c]">Project Not Found</h1>
          <p className="mt-3 font-sans text-base text-[#4f4759]">
            No matching project exists for &ldquo;{id}&rdquo;.
          </p>
          <div className="mt-7">
            <Link
              to="/projects"
              className="gx-pill-btn inline-flex min-h-11 items-center gap-2 px-6 py-2.5 text-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const youtubeEmbed = parseYouTubeEmbed(project.video);
  const localVideo = project.localVideo || null;
  const hasVideo = Boolean(localVideo || youtubeEmbed);
  const activeImageSrc = selectedImage || project.image;
  const indexLabel = `${String(projectIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

  return (
    <div ref={scopeRef} className="w-full overflow-x-clip">
      <SEOHead
        pathname={`/projects/${project.id}`}
        customTitle={`${project.title} — Mangalam Gaud`}
        customDescription={project.description}
        customImage={project.image}
      />

      {/* 1. COMPACT COBALT CASE-STUDY HERO (Fits cleanly above the fold) */}
      <header className="border-b-2 border-[#16121c] bg-[#2958d4] px-5 pb-12 pt-24 text-[#fff4c1] sm:px-8 lg:pb-14 lg:pt-28">
        <div className="mx-auto max-w-[1160px]">
          <nav
            aria-label="Breadcrumb"
            data-hero
            className="mb-6 flex flex-wrap items-center justify-between gap-3"
          >
            <Link
              to="/projects"
              className="gx-pill-secondary inline-flex min-h-9 items-center gap-2 px-4 py-1.5 text-xs font-bold"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>
            <span className="rounded-full border-2 border-[#16121c] bg-[#fff4c1] px-3 py-1 font-mono text-[11px] font-bold text-[#16121c] shadow-[2px_2px_0_#16121c]">
              SYSTEM {indexLabel}
            </span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Title, Clear Summary & Primary Actions */}
            <div className="lg:col-span-6">
              <span data-hero className="gx-tag bg-[#ffe24d] text-[#16121c]">
                {project.facts}
              </span>
              <h1
                data-hero
                className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#fff4c1] sm:text-5xl"
              >
                {project.title}
              </h1>
              <p
                data-hero
                className="mt-2 font-sans text-lg font-semibold text-[#dbeafe]"
              >
                {project.subtitle}
              </p>
              <p
                data-hero
                className="mt-4 max-w-[54ch] font-sans text-[15px] leading-relaxed text-[#eef2ff]"
              >
                {project.description}
              </p>

              <div data-hero className="mt-6 flex flex-wrap items-center gap-3">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackProjectClick(project.id, project.title, "detail_demo")}
                    className="gx-pill-btn inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackProjectClick(project.id, project.title, "detail_source")}
                    className="gx-pill-secondary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {hasVideo && (
                  <button
                    type="button"
                    onClick={() => {
                      const nextMode = mediaMode === "video" ? "image" : "video";
                      setMediaMode(nextMode);
                      if (nextMode === "video") {
                        trackEvent("project_video_play", { project_id: project.id });
                      }
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[#16121c] bg-[#3ed598] px-5 py-2.5 font-sans text-sm font-bold text-[#16121c] shadow-[3px_3px_0_#16121c] transition-transform hover:-translate-y-0.5"
                  >
                    {mediaMode === "video" ? (
                      <>
                        <ImageIcon className="h-4 w-4" aria-hidden="true" />
                        <span>Show Preview</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        <span>Watch Demo</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Right: Focused Interactive Media Frame */}
            <div data-hero className="lg:col-span-6">
              <div className="gx-card-lg overflow-hidden bg-[#16121c] p-2 sm:p-2.5">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-[#16121c] bg-[#0f172a]">
                  {mediaMode === "video" && localVideo ? (
                    <video
                      controls
                      autoPlay
                      playsInline
                      poster={project.image}
                      className="h-full w-full bg-black object-contain"
                    >
                      <source src={localVideo} type="video/mp4" />
                    </video>
                  ) : mediaMode === "video" && youtubeEmbed ? (
                    <iframe
                      src={youtubeEmbed}
                      title={`${project.title} video walkthrough`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <img
                      src={activeImageSrc}
                      alt={`${project.title} preview`}
                      width={1200}
                      height={750}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                {/* Compact Gallery / Video Switcher Strip when extra media exists */}
                {(project.gallery?.length > 0 || hasVideo) && (
                  <div className="mt-2 flex flex-wrap items-center gap-2 px-1 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMediaMode("image");
                        setSelectedImage(null);
                      }}
                      className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                        mediaMode === "image" && selectedImage === null
                          ? "border-[#ffe24d] bg-[#ffe24d] text-[#16121c]"
                          : "border-white/20 bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      Overview
                    </button>
                    {project.gallery?.map((g, idx) => (
                      <button
                        key={g.src}
                        type="button"
                        onClick={() => {
                          setMediaMode("image");
                          setSelectedImage(g.src);
                        }}
                        className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                          mediaMode === "image" && selectedImage === g.src
                            ? "border-[#ffe24d] bg-[#ffe24d] text-[#16121c]"
                            : "border-white/20 bg-white/10 text-white hover:bg-white/20"
                        }`}
                      >
                        Figure {idx + 1}
                      </button>
                    ))}
                    {hasVideo && (
                      <button
                        type="button"
                        onClick={() => {
                          setMediaMode("video");
                          trackEvent("project_video_play", { project_id: project.id });
                        }}
                        className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                          mediaMode === "video"
                            ? "border-[#3ed598] bg-[#3ed598] text-[#16121c]"
                            : "border-white/20 bg-white/10 text-white hover:bg-white/20"
                        }`}
                      >
                        <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                        <span>Video</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. CREAM ARCHITECTURE & MILESTONES BODY */}
      <div className="bg-[#fff4c1] px-5 py-12 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-[1160px] space-y-10">
          {/* Tech Stack Strip */}
          <section
            data-reveal
            aria-label="Technology Stack"
            className="gx-card flex flex-wrap items-center justify-between gap-4 bg-white px-5 py-4 sm:px-6"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2958d4]">
              Core Stack
            </span>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border-2 border-[#16121c] bg-[#f9eecf] px-3 py-1 font-mono text-xs font-medium text-[#16121c]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* 2-Column Case Study Breakdown */}
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Key Engineering Highlights + Prototypes */}
            <div className="space-y-8 lg:col-span-7">
              {project.highlights?.length > 0 && (
                <section
                  data-reveal
                  aria-labelledby="highlights-heading"
                  className="gx-card-lg bg-white p-6 sm:p-8"
                >
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2958d4]">
                    Engineering Impact
                  </span>
                  <h2 id="highlights-heading" className="type-h2 mt-1 text-[#16121c]">
                    Key Highlights &amp; Outcomes
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl border-2 border-[#16121c] bg-[#fffcf0] p-3.5"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2958d4]"
                          aria-hidden="true"
                        />
                        <span className="font-sans text-sm leading-relaxed text-[#16121c]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.gallery?.length > 0 && (
                <section
                  data-reveal
                  aria-labelledby="gallery-heading"
                  className="gx-card-lg bg-white p-6 sm:p-8"
                >
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2958d4]">
                    Visual Evidence
                  </span>
                  <h2 id="gallery-heading" className="type-h2 mt-1 text-[#16121c]">
                    Architecture &amp; Prototypes
                  </h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {project.gallery.map((g) => (
                      <button
                        key={g.src}
                        type="button"
                        onClick={() => {
                          setMediaMode("image");
                          setSelectedImage(g.src);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="group overflow-hidden rounded-2xl border-2 border-[#16121c] bg-[#f9eecf] p-2 text-left transition-transform hover:-translate-y-0.5"
                      >
                        <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[#16121c] bg-white">
                          <img
                            src={g.src}
                            alt={g.label}
                            width={800}
                            height={500}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <p className="px-1 pt-2 font-mono text-[11px] font-medium text-[#16121c]">
                          {g.label}
                        </p>
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right: Connected Architecture Pipeline */}
            {project.pipeline?.length > 0 && (
              <aside data-reveal className="lg:col-span-5">
                <div className="gx-card-lg sticky top-24 bg-[#f9eecf] p-6 sm:p-7">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2958d4]">
                    Execution Pipeline
                  </span>
                  <h2 className="type-h2 mt-1 text-[#16121c]">System Architecture</h2>

                  <ol className="relative mt-6 space-y-4 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-0.5 before:bg-[#16121c]/25">
                    {project.pipeline.map((step, idx) => (
                      <li key={step} className="relative flex items-start gap-3.5 pl-0">
                        <span className="tabular-mono relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#16121c] bg-[#3ed598] text-xs font-bold text-[#16121c] shadow-[2px_2px_0_#16121c]">
                          {idx + 1}
                        </span>
                        <div className="flex-1 rounded-xl border-2 border-[#16121c] bg-white px-4 py-3">
                          <span className="font-sans text-sm font-semibold text-[#16121c]">
                            {step}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </aside>
            )}
          </div>

          {/* Balanced Adjacent Project Navigation */}
          <nav
            aria-label="Adjacent project navigation"
            className="grid gap-4 pt-2 sm:grid-cols-2"
          >
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.id}`}
                className="gx-card gx-card-hover flex flex-col justify-between bg-white p-6"
              >
                <span className="font-mono text-xs font-bold uppercase text-[#2958d4]">
                  ← Previous System
                </span>
                <span className="mt-2 font-display text-2xl font-extrabold text-[#16121c]">
                  {prevProject.title}
                </span>
                <span className="mt-1 font-sans text-xs text-[#4f4759]">
                  {prevProject.subtitle}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.id}`}
                className="gx-card gx-card-hover flex flex-col justify-between bg-white p-6 sm:items-end sm:text-right"
              >
                <span className="font-mono text-xs font-bold uppercase text-[#2958d4]">
                  Next System →
                </span>
                <span className="mt-2 font-display text-2xl font-extrabold text-[#16121c]">
                  {nextProject.title}
                </span>
                <span className="mt-1 font-sans text-xs text-[#4f4759]">
                  {nextProject.subtitle}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}
