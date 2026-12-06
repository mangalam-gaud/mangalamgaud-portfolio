"use client";

import { useEffect, useRef } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Play, Code2, Mail, Layers, CheckCircle2 } from "lucide-react";
import { projects, profile } from "@/data.js";
import { Button } from "@/components/ui/Button.jsx";
import { SmartImage } from "@/components/ui/Skeleton.jsx";
import { usePageChoreography } from "@/lib/motion.js";
import { trackProjectClick, trackContactEmailInitiate, trackEvent } from "@/lib/analytics.js";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const scopeRef = useRef(null);

  const idx = projects.findIndex((p) => p.id === id);
  const project = idx >= 0 ? projects[idx] : undefined;
  const nextProject = idx >= 0 ? projects[(idx + 1) % projects.length] : undefined;

  usePageChoreography(scopeRef, [id]);

  useEffect(() => {
    if (project) {
      trackEvent("project_detail_view", {
        project_id: project.id,
        project_title: project.title,
      });
    }
  }, [project]);

  const sendEmail = () => {
    trackContactEmailInitiate("project_detail");
    const subject = encodeURIComponent(`Regarding ${project?.title ?? "Portfolio"} — Mangalam Gaud`);
    const body = encodeURIComponent(
      `Hi Mangalam,\n\nI reviewed ${project?.title ?? "your project"} on mangalamgaud.pages.dev and would like to discuss it.\n\nBest regards,\n[Your Name]`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  if (!project) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-5 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-[#ff3d00] font-semibold">NOT FOUND</p>
        <h1 className="type-h1 mt-2 font-bold text-[#121210]">Project Not Found</h1>
        <Button
          className="mt-6 min-h-11"
          onClick={() => {
            trackEvent("project_detail_back", { project_id: id, source: "not_found" });
            navigate("/projects");
          }}
        >
          Back to Selected Works
        </Button>
      </div>
    );
  }

  const demo = project.demo;
  const video = project.video;
  const localVideo = project.localVideo;
  const gallery = project.gallery;

  const getYouTubeEmbed = (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([a-zA-Z0-9_-]{11})/);
    return match ? `https://www.youtube.com/embed/${match[1]}?rel=0` : null;
  };
  const youtubeEmbed = getYouTubeEmbed(video);

  return (
    <div
      ref={scopeRef}
      className="mx-auto min-h-dvh w-full max-w-7xl px-4 pb-28 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      <button
        type="button"
        data-hero
        onClick={() => {
          trackEvent("project_detail_back", { project_id: project.id, source: "header" });
          navigate("/projects");
        }}
        className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-[#d5d0c5] bg-[#ebe8e2] px-4 py-2 font-display text-xs font-semibold text-[#474741] transition-colors hover:border-[#121210] hover:text-[#121210]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Projects
      </button>

      <header className="mt-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ff3d00] font-semibold">
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>{project.facts}</span>
        </div>
        <h1 data-hero className="type-h1 mt-2.5 font-bold text-[#121210] tracking-tight">
          {project.title}
        </h1>
        <p data-hero className="mt-3 text-lg text-[#474741]">
          {project.subtitle}
        </p>
        {demo && (
          <div data-hero className="mt-5">
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackProjectClick(project.id, project.title, "demo_hero")}
              className="btn-signal inline-flex min-h-11 items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider"
            >
              <span>● Launch Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div data-reveal className="cyber-card overflow-hidden p-2">
            <SmartImage
              src={project.image}
              alt={`${project.title} — ${project.subtitle}`}
              width={1200}
              height={675}
              loading="eager"
              wrapperClassName="aspect-video w-full rounded-[4px]"
            />
          </div>

          {(youtubeEmbed || localVideo) && (
            <section data-reveal className="cyber-card p-4 sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#ff3d00]">
                  ● Live Hardware &amp; Video Demonstration
                </span>
                <span className="font-mono text-[10px] uppercase text-[#787770]">
                  {localVideo ? "LOCAL_MP4_CAPTURE" : "YOUTUBE_EMBED"}
                </span>
              </div>
              <div className="recessed-viewport aspect-video w-full overflow-hidden">
                {localVideo ? (
                  <video
                    src={localVideo}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() =>
                      trackEvent("project_video_play", {
                        project_id: project.id,
                        project_title: project.title,
                      })
                    }
                    onEnded={() =>
                      trackEvent("project_video_ended", {
                        project_id: project.id,
                        project_title: project.title,
                      })
                    }
                    className="h-full w-full object-contain bg-[#161513]"
                  >
                    Your browser does not support embedded MP4 playback.
                  </video>
                ) : (
                  <iframe
                    src={youtubeEmbed}
                    title={`${project.title} Demonstration`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                )}
              </div>
            </section>
          )}

          {Array.isArray(gallery) && gallery.length > 0 && (
            <section data-reveal className="cyber-card p-6">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#121210]">
                {project.galleryTitle ||
                  (project.id === "drishtipath"
                    ? "Physical Hardware Prototype Evolution"
                    : "Architecture & Interface Gallery")}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {gallery.map((item) => (
                  <figure
                    key={item.src}
                    className="overflow-hidden rounded-[4px] border border-[#d5d0c5] bg-[#ebe8e2]"
                  >
                    <img
                      src={item.src}
                      alt={item.label}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <figcaption className="border-t border-[#d5d0c5] bg-[#f6f3ed] px-3 py-2 font-mono text-[10.5px] font-medium text-[#474741]">
                      {item.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section data-reveal className="cyber-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#121210]">Overview</h2>
            <p className="mt-4 text-base leading-relaxed text-[#474741]">{project.description}</p>

            {Array.isArray(project.pipeline) && project.pipeline.length > 0 && (
              <div className="mt-6 rounded-[4px] border border-[#d5d0c5] bg-[#f2efe9] p-4">
                <span className="mb-2.5 block font-mono text-[10px] font-bold uppercase tracking-wider text-[#121210]">
                  Architecture &amp; Signal Flow
                </span>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  {project.pipeline.map((step, i) => (
                    <span key={step} className="flex items-center gap-2">
                      <span className="rounded-[3px] border border-[#121210] bg-[#f6f3ed] px-2.5 py-1 font-medium text-[#121210]">
                        {step}
                      </span>
                      {i < project.pipeline.length - 1 && (
                        <span className="font-bold text-[#ff3d00]" aria-hidden="true">
                          &rarr;
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <h3 className="font-display text-lg font-bold text-[#121210] mt-8 border-t border-[#d5d0c5] pt-6">
              Implementation Highlights
            </h3>
            <ul className="mt-4 space-y-3.5">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#474741] sm:text-base"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[#ff3d00]"
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-4">
          <div data-reveal className="cyber-card sticky top-24 space-y-6 p-6 sm:p-8 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#474741] font-semibold">
                Technology Stack
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-[#121210] bg-[#e3dec3] px-3 py-1 font-mono text-xs text-[#ff3d00]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {(demo || video || project.link) && (
              <div className="border-t border-[#d5d0c5] pt-5">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#474741] font-semibold">
                  Verification Links
                </h2>
                <div className="mt-3 flex flex-col gap-2.5">
                  {demo && (
                    <a
                      href={demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectClick(project.id, project.title, "demo")}
                      className="inline-flex min-h-11 items-center justify-between rounded-[4px] bg-[#ff3d00]/15 border border-[#121210] px-4 py-2 font-display text-xs font-semibold text-[#ff3d00] transition-colors hover:bg-[#ff3d00]/25"
                    >
                      <span>● Live Deployment</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {video && (
                    <a
                      href={video}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectClick(project.id, project.title, "video")}
                      className="inline-flex min-h-11 items-center justify-between rounded-[4px] border border-[#d5d0c5] bg-[#f6f3ed] px-4 py-2 font-display text-xs font-medium text-[#121210] transition-colors hover:border-[#121210] hover:text-[#ff3d00]"
                    >
                      <span>Watch Demonstration</span>
                      <Play className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectClick(project.id, project.title, "github")}
                      className="inline-flex min-h-11 items-center justify-between rounded-[4px] border border-[#d5d0c5] bg-[#f6f3ed] px-4 py-2 font-display text-xs font-medium text-[#121210] transition-colors hover:border-[#121210] hover:text-[#ff3d00]"
                    >
                      <span>Repository on GitHub</span>
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="border-t border-[#d5d0c5] pt-5">
              <Button
                onClick={sendEmail}
                className="w-full"
                startIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
              >
                Ask About This Project
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {nextProject && (
        <div data-reveal className="mt-16 border-t border-[#d5d0c5] pt-8">
          <Link
            to={`/projects/${nextProject.id}`}
            onClick={() => trackProjectClick(nextProject.id, nextProject.title, "card")}
            className="cyber-card group flex items-center justify-between gap-4 p-6 sm:p-8"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#787770]">Next Case Study &rarr;</span>
              <p className="mt-1 font-display text-xl font-bold text-[#121210] transition-colors group-hover:text-[#ff3d00]">
                {nextProject.title}
              </p>
              <p className="text-sm text-[#474741]">{nextProject.subtitle}</p>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-[#474741] transition-transform group-hover:translate-x-1 group-hover:text-[#ff3d00]"
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </div>
  );
}
