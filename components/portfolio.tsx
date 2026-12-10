"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  formatStatus,
  type Project,
  type ProjectAccent,
} from "@/lib/projects";

const accentStyles: Record<ProjectAccent, { bg: string; text: string }> = {
  yellow: { bg: "bg-yellow", text: "text-yellow" },
  green: { bg: "bg-green", text: "text-green" },
  lilac: { bg: "bg-lilac", text: "text-lilac" },
  orange: { bg: "bg-orange", text: "text-orange" },
  blue: { bg: "bg-blue", text: "text-blue" },
  pink: { bg: "bg-pink", text: "text-pink" },
};

function padNumber(value: number) {
  return String(value).padStart(2, "0");
}

function getVideoEmbedUrl(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname === "youtu.be") {
      return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
    }

    if (parsed.hostname.includes("youtube.com")) {
      const videoId = parsed.searchParams.get("v");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }

    return url;
  } catch {
    return url;
  }
}

function CursorArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 56 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 4L8 52L20 40L28 58L36 54L28 36L44 36L8 4Z"
        fill="#111111"
      />
    </svg>
  );
}

function ProductImage({
  project,
  aspectClass = "aspect-[16/10]",
  borderClass = "border-ink",
  className = "",
}: {
  project: Project;
  aspectClass?: string;
  borderClass?: string;
  className?: string;
}) {
  if (!project.imageUrl) {
    return (
      <div
        className={`relative ${aspectClass} overflow-hidden border-[3px] ${borderClass} bg-white ${className}`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, transparent 0 10px, rgba(17, 17, 17, 0.08) 10px 12px)",
        }}
      >
        <span className="absolute inset-0 grid place-items-center px-4 text-center font-mono text-[11px] font-bold uppercase tracking-widest text-[#111111]">
          [ {project.title} product image ]
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative ${aspectClass} overflow-hidden border-[3px] ${borderClass} bg-white ${className}`}
    >
      <Image
        src={project.imageUrl}
        alt={`${project.title} product preview`}
        fill
        sizes="(max-width: 768px) 100vw, 1200px"
        className="object-cover"
      />
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const accent = accentStyles[project.accent];

  return (
    <button
      type="button"
      data-no-lift
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Open ${project.title} breakdown`}
      className={`project-card group flex h-full w-full flex-col overflow-hidden border-[3px] border-ink text-left shadow-brutal transition-all duration-200 ease-out hover:-translate-x-2 hover:-translate-y-2 hover:rotate-[-0.6deg] hover:shadow-[16px_16px_0_var(--ink)] ${accent.bg}`}
    >
      <div className="flex items-center justify-between gap-3 border-b-[3px] border-ink bg-[#111111] px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-widest">
        <span className={accent.text}>
          {padNumber(index + 1)} / {project.category}
        </span>
        <span className={accent.text}>{formatStatus(project.status)}</span>
      </div>

      <div className="relative h-[230px] shrink-0 px-4 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111]">
          {project.year}
        </span>
        <CursorArrow className="absolute right-3 top-2 h-[88px] w-[88px] transition-transform duration-200 ease-out group-hover:scale-110" />
        <h3 className="absolute bottom-3 left-4 right-4 break-words text-[56px] font-extrabold lowercase leading-[0.82] tracking-[-0.06em] text-[#111111] sm:text-[84px]">
          {project.title.toLowerCase()}
        </h3>
      </div>

      <div className="mx-4 mt-4 shrink-0">
        <ProductImage project={project} />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[18px] leading-[1.45] text-[#111111]">
          {project.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

function ProjectDialog({
  project,
  index,
  total,
  onPrev,
  onNext,
  onClose,
}: {
  project: Project;
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}) {
  const accent = accentStyles[project.accent];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-dialog-title"
      className={`fixed inset-0 z-[60] overflow-y-auto overscroll-contain text-[#111111] ${accent.bg}`}
    >
      <div className="sticky top-0 z-20 border-b-[3px] border-[#111111] bg-[#111111]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p
            className={`font-mono text-[11px] font-bold uppercase tracking-widest ${accent.text}`}
          >
            Project {padNumber(index + 1)} / {padNumber(total)} —{" "}
            {project.category}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-no-lift
              onClick={onPrev}
              className={`border-[3px] border-current px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider ${accent.text}`}
            >
              Prev
            </button>
            <button
              type="button"
              data-no-lift
              onClick={onNext}
              className={`border-[3px] border-current px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider ${accent.text}`}
            >
              Next
            </button>
            <button
              type="button"
              data-no-lift
              onClick={onClose}
              autoFocus
              className={`border-[3px] border-current px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111] ${accent.bg}`}
            >
              Close ✕
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1240px] px-4 pb-20 pt-10 sm:px-6 md:pt-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2
            id="project-dialog-title"
            className="break-words text-[clamp(72px,12vw,200px)] font-extrabold lowercase leading-[0.82] tracking-[-0.06em]"
          >
            {project.title.toLowerCase()}
          </h2>

          <div className="flex flex-wrap gap-3 lg:pb-4">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-[3px] border-[#111111] bg-[#111111] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[4px_4px_0_#111111]"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 max-w-4xl text-[clamp(20px,2.2vw,28px)] font-semibold leading-snug">
          {project.description}
        </p>

        <div className="mt-10">
          <ProductImage
            project={project}
            aspectClass="aspect-[16/9]"
            borderClass="border-[#111111]"
            className="shadow-[10px_10px_0_#111111]"
          />
        </div>

        <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-start">
          <div className="w-full md:w-[280px] md:shrink-0">
            <div className="border-[3px] border-[#111111] bg-white p-5 shadow-[8px_8px_0_#111111]">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111]/60">
                Metadata
              </h3>
              <dl className="mt-4 font-mono text-[11px] font-bold uppercase tracking-wider">
                {[
                  ["Year", project.year],
                  ["Type", project.category],
                  ["Status", formatStatus(project.status)],
                  ["Role", project.role],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-3 border-b-2 border-[#111111]/20 py-2 last:border-b-0"
                  >
                    <dt className="text-[#111111]/55">{label}</dt>
                    <dd className="text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border-2 border-[#111111] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-8">
            {project.videoUrl && (
              <div className="overflow-hidden border-[3px] border-[#111111] bg-black">
                <iframe
                  src={getVideoEmbedUrl(project.videoUrl)}
                  title={`${project.title} demo video`}
                  className="aspect-video w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            )}

            <div className="border-[3px] border-[#111111] bg-white p-6 shadow-[8px_8px_0_#111111]">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111]/60">
                // What it does
              </h3>
              <ul className="mt-5 space-y-4">
                {project.features.map((feature) => (
                  <li
                    key={feature.title}
                    className="flex gap-3 text-base leading-relaxed"
                  >
                    <span aria-hidden className="shrink-0 font-bold">
                      →
                    </span>
                    <p>
                      <span className="font-extrabold">{feature.title}</span>{" "}
                      — {feature.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {project.designNotes && project.designNotes.length > 0 && (
              <div className="border-[3px] border-dashed border-[#111111] p-6">
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111]/60">
                  // Design decisions &amp; benchmarks
                </h3>
                <ul className="mt-5 space-y-4">
                  {project.designNotes.map((note) => (
                    <li
                      key={note.title}
                      className="flex gap-3 text-base leading-relaxed"
                    >
                      <span aria-hidden className="shrink-0 font-bold">
                        →
                      </span>
                      <p>
                        <span className="font-extrabold">{note.title}</span> —{" "}
                        {note.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio({ projects }: { projects: Project[] }) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  useEffect(() => {
    const syncFromUrl = () => {
      const slug = new URLSearchParams(window.location.search).get("project");
      setActiveSlug(slug);
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);

    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const activeIndex = activeSlug
    ? projects.findIndex((project) => project.slug === activeSlug)
    : -1;
  const activeProject = activeIndex >= 0 ? projects[activeIndex] : null;

  const updateProjectUrl = (
    slug: string | null,
    mode: "push" | "replace"
  ) => {
    // Native history updates keep this switch shallow and let browser back
    // close the modal without leaving the page.
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("project", slug);
    else url.searchParams.delete("project");

    const state = slug ? { project: slug } : {};
    if (mode === "push") {
      window.history.pushState(state, "", url.toString());
    } else {
      window.history.replaceState(state, "", url.toString());
    }

    setActiveSlug(slug);
  };

  const openProject = (slug: string) => updateProjectUrl(slug, "push");
  const closeProject = () => updateProjectUrl(null, "replace");
  const showProjectAt = (index: number) => {
    const project = projects[index];
    if (project) updateProjectUrl(project.slug, "replace");
  };

  return (
    <section
      id="work"
      className="w-full scroll-mt-20 bg-paper"
    >
      <div className="page-container py-16">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(48px,7vw,112px)] font-extrabold lowercase leading-[0.85] tracking-[-0.04em] text-ink">
            <span className="block">selected</span>
            <span className="block whitespace-nowrap">
              work{" "}
              <span className="align-top font-mono text-[0.3em] tracking-normal">
                ({padNumber(projects.length)})
              </span>
            </span>
          </h2>
          <p className="max-w-[380px] font-mono text-[15px] leading-[1.6] text-ink/60 lg:text-right">
            Click any project to open the full breakdown.
          </p>
        </div>

        <div
          className="grid gap-x-8 gap-y-10"
          style={{
            gridTemplateColumns:
              "repeat(auto-fill, minmax(min(100%, 380px), 1fr))",
          }}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              onOpen={() => openProject(project.slug)}
            />
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectDialog
          key={activeProject.slug}
          project={activeProject}
          index={activeIndex}
          total={projects.length}
          onPrev={() =>
            showProjectAt((activeIndex - 1 + projects.length) % projects.length)
          }
          onNext={() =>
            showProjectAt((activeIndex + 1) % projects.length)
          }
          onClose={closeProject}
        />
      )}
    </section>
  );
}
