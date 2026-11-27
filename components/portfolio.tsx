import Image from "next/image";
import Link from "next/link";
import { MoveRight, MoveUpRight, Play, Plus } from "lucide-react";
import { Patrick_Hand } from "next/font/google";
import { formatStatus, type Project } from "@/lib/projects";

const patrickHand = Patrick_Hand({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Portfolio({
  projects,
  showViewAll = false,
}: {
  projects: Project[];
  showViewAll?: boolean;
}) {
  const isOdd = projects.length % 2 !== 0;
  return (
    <div className="w-full bg-purple-50 dark:bg-background border-b-2 border-black dark:border-accent">
      <div className="max-w-6xl mx-auto flex flex-col justify-center md:border-x-2 border-black dark:border-accent">
        <div className="w-full grid grid-cols-1 xl:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={project.slug}
              className={`p-4 sm:p-6 md:p-12 border-black dark:border-accent group transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900 ${
                // Mobile: border-b on all except last
                index < projects.length - 1 ? "border-b-2 xl:border-b-0" : ""
              } ${
                // Desktop: border-b on all items
                "xl:border-b-2"
              } ${
                // Desktop: border-r on left column
                index % 2 === 0 ? "xl:border-r-2" : ""
              }`}
            >
              {project.imageUrl && (
                <div className="relative w-full aspect-square mb-4 sm:mb-6 overflow-hidden rounded-xl">
                  <Image
                    src={project.imageUrl}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="flex items-center gap-4 pb-4">
                <p
                  className={`${patrickHand.className} font-bold italic text-2xl`}
                >
                  0{index + 1}
                </p>
                <MoveRight className="text-yellow-400" size={32} />
                <p
                  className={`${patrickHand.className} font-bold italic text-2xl`}
                >
                  {project.year}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 pb-2">
                {project.tags.map((tag, tagIndex) => (
                  <p
                    key={tag}
                    className={`text-sm uppercase ${patrickHand.className} ${tagIndex >= 2 ? "" : "border-r-2 pr-2"}`}
                  >
                    {tag}
                  </p>
                ))}
                {project.status && (
                  <span className="rounded-full bg-yellow-400 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-black">
                    {formatStatus(project.status)}
                  </span>
                )}
              </div>
              <h2 className="text-lg sm:text-xl font-bold mb-2 text-black dark:text-zinc-100">
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 mb-3 sm:mb-4 leading-relaxed">
                {project.description}
              </p>
              {project.stack && project.stack.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-black/20 dark:border-accent px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-emerald-950/80 backdrop-blur-sm border-2 border-black dark:border-emerald-600 rounded-full shadow-lg"
                >
                  <span className="text-sm font-semibold text-black dark:text-emerald-100">
                    View Project
                  </span>
                  <MoveRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </Link>
                {project.videoUrl && (
                  <span className="inline-flex items-center gap-2 px-4 py-2 border-2 border-black dark:border-emerald-600 rounded-full text-sm font-semibold text-black dark:text-emerald-100">
                    <Play className="w-4 h-4" />
                    Watch demo
                  </span>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400 underline underline-offset-4"
                  >
                    Live
                    <MoveUpRight className="w-4 h-4" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400 underline underline-offset-4"
                  >
                    Repo
                    <MoveUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
          {isOdd && (
            <div className="hidden xl:flex p-4 sm:p-6 md:p-12 border-b-2 border-black items-center justify-center hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors group">
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-dashed border-zinc-300 dark:border-zinc-700 flex items-center justify-center group-hover:border-zinc-900 dark:group-hover:border-zinc-50 transition-colors">
                  <Plus className="w-10 h-10 sm:w-12 sm:h-12 text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-900 dark:group-hover:border-zinc-50 transition-colors" />
                </div>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-50 transition-colors">
                  More Upcoming
                </p>
              </div>
            </div>
          )}
        </div>
        {showViewAll && (
          <div className="p-4 sm:p-6 md:p-12 flex justify-center border-t-2 xl:border-t-0 border-black dark:border-accent">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-8 py-3 bg-yellow-400 border-2 border-black dark:border-accent rounded-full shadow-lg text-sm font-semibold text-black transition-colors hover:bg-yellow-500"
            >
              View all
              <MoveRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
