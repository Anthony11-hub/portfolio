import { MoveLeft, MoveRight } from "lucide-react";
import { formatStatus, type Project } from "@/lib/projects";
import { Patrick_Hand } from "next/font/google";

const patrickHand = Patrick_Hand({
  subsets: ["latin"],
  weight: ["400"],
});
import Link from "next/link";
import { Badge } from "./ui/badge";
import Gallery from "./gallery";

function getEmbedUrl(url: string) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : url;
    }

    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      const id =
        parsed.searchParams.get("v") ??
        parsed.pathname.match(/\/(?:embed|shorts|live)\/([^/?]+)/)?.[1];
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : url;
    }

    if (host === "loom.com") {
      const id = parsed.pathname.match(/\/(?:share|embed)\/([^/?]+)/)?.[1];
      return id ? `https://www.loom.com/embed/${id}` : url;
    }
  } catch {
    return url;
  }

  return url;
}

function VideoEmbed({ url }: { url: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border-2 border-black bg-black dark:border-accent">
      <iframe
        src={getEmbedUrl(url)}
        title="Project demo video"
        className="absolute inset-0 h-full w-full"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="w-full bg-purple-50 dark:bg-background">
      <div className="max-w-6xl mx-auto flex flex-col justify-center sm:border-x-2 border-black dark:border-accent">
        {/* Header */}
        <div className="p-4 sm:p-6 md:p-12 border-b-2 border-black dark:border-accent space-y-6">
          {/*first container*/}
          <div className="w-full flex flex-col items-start md:flex-row md:items-end justify-between gap-4">
            <div className="flex w-full flex-col justify-between md:w-auto">
              <Link
                href={"/"}
                className="h-12 w-12 flex items-center justify-center bg-yellow-400 border-2 border-black dark:border-accent rounded-full"
              >
                <MoveLeft className="text-black" />
              </Link>
              <h1 className="text-2xl md:text-3xl max-w-xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50 my-5">
                {project.title}
              </h1>
              {(project.liveUrl || project.repoUrl) && (
                <div className="flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-emerald-950/80 backdrop-blur-sm border-2 border-black dark:border-emerald-600 rounded-full shadow-lg"
                    >
                      <span className="text-sm font-semibold text-black dark:text-emerald-100">
                        View Live App
                      </span>
                      <MoveRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-emerald-950/80 backdrop-blur-sm border-2 border-black dark:border-emerald-600 rounded-full shadow-lg"
                    >
                      <span className="text-sm font-semibold text-black dark:text-emerald-100">
                        View Source
                      </span>
                      <MoveRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    </a>
                  )}
                </div>
              )}
            </div>
            {/*second container*/}
            <div className="flex w-full flex-col items-start justify-end md:w-auto md:items-end">
              <div className="flex items-center gap-4 pb-4">
                <p
                  className={`${patrickHand.className} font-bold italic text-2xl`}
                >
                  01
                </p>
                <MoveRight className="text-yellow-400" size={32} />
                <p
                  className={`${patrickHand.className} font-bold italic text-2xl`}
                >
                  {project.year}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 pb-2">
                {project.tags.map((tag, index) => (
                  <p
                    key={tag}
                    className={`text-sm uppercase ${patrickHand.className} ${index >= 2 ? "" : "border-r-2 pr-2"}`}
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
            </div>
          </div>
          {/*gallery*/}
          {project.gallery && project.gallery.length > 0 && (
            <div
              className={`w-full grid grid-cols-1 gap-4 ${
                project.gallery.length > 1 ? "md:grid-cols-2" : ""
              }`}
            >
              {project.gallery.slice(0, 2).map((image, index) => (
                <Gallery image={image} key={index} />
              ))}
            </div>
          )}
        </div>

        {/*project summary - project description & role*/}
        <div className="border-b-2 border-black dark:border-accent">
          <div className="w-full grid md:grid-cols-2 xl:grid-cols-3 gap-0">
            {/*description*/}
            <div className="xl:col-span-2 p-4 sm:p-6 md:p-12 flex flex-col border-b-2 sm:border-b-0 sm:border-r-2 border-black dark:border-accent space-y-4">
              {project.videoUrl && <VideoEmbed url={project.videoUrl} />}
              <p className={`${patrickHand.className} text-sm uppercase`}>
                Description
              </p>
              <p className="text-base sm:text-lg md:text-xl leading-7 md:leading-8 text-zinc-800 dark:text-zinc-400">
                {project.description}
              </p>
            </div>
            {/*role*/}
            <div className="p-4 sm:p-6 md:p-12 flex flex-col justify-center space-y-2">
              <h1 className="text-xl md:text-2xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                Role
              </h1>
              <p className="text-sm sm:text-base leading-6 sm:leading-7 md:leading-8 text-zinc-800 dark:text-zinc-400">
                Full Stack Developer
              </p>
              {project.status && (
                <>
                  <h1 className="text-xl md:text-2xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                    Status
                  </h1>
                  <p className="text-sm sm:text-base leading-6 sm:leading-7 md:leading-8 text-zinc-800 dark:text-zinc-400">
                    {formatStatus(project.status)}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
        {/*Tech stack*/}
        {project.stack && project.stack.length > 0 && (
          <div className="p-4 sm:p-6 md:p-12 border-b-2 border-black dark:border-accent space-y-4 sm:space-y-6">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold leading-tight sm:leading-10 tracking-tight text-black dark:text-zinc-50">
              Tech Stack
            </h1>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {project.stack.map((tech) => (
                <Badge
                  key={tech}
                  className="px-4 py-2 bg-background border-2 border-black dark:border-accent text-gray-900 dark:text-gray-300 shadow-xl dark:shadow"
                >
                  <span className="text-xs md:text-sm">{tech}</span>
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
