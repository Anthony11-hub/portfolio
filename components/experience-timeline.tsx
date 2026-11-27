import type { Experience } from "@/lib/projects";

export default function ExperienceTimeline({
  experience,
}: {
  experience: Experience[];
}) {
  return (
    <div className="relative">
      {/* Vertical timeline rail */}
      <div
        aria-hidden
        className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-black dark:bg-accent"
      />

      <ol className="flex flex-col">
        {experience.map((item, index) => (
          <li
            key={`${item.company}-${item.role}`}
            className={`relative pl-8 sm:pl-12 ${
              index < experience.length - 1 ? "pb-10 sm:pb-14" : ""
            }`}
          >
            {/* Timeline marker */}
            <span
              aria-hidden
              className="absolute left-[7px] top-2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-black bg-yellow-400 dark:border-accent"
            />

            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-black dark:text-zinc-100">
                  {item.role}
                </h3>
                <p className="text-sm sm:text-base font-medium text-emerald-700 dark:text-emerald-400">
                  {item.company}
                </p>
              </div>
              <p className="shrink-0 text-sm font-semibold text-zinc-600 dark:text-zinc-400">
                {item.period}
              </p>
            </div>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              {item.summary}
            </p>

            <ul className="mt-4 space-y-3">
              {item.highlights.map((highlight) => (
                <li
                  key={highlight.title}
                  className="flex gap-3 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300"
                >
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black dark:bg-accent"
                  />
                  <span>
                    <span className="font-semibold text-black dark:text-zinc-100">
                      {highlight.title}:
                    </span>{" "}
                    {highlight.description}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
