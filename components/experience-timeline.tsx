import type { Education, Experience } from "@/lib/projects";

const jobAccents = ["bg-yellow", "bg-lilac"];

export default function ExperienceTimeline({
  experience,
  education,
}: {
  experience: Experience[];
  education: Education[];
}) {
  return (
    <div className="flex flex-col gap-8">
      {experience.map((item, index) => {
        const accent = jobAccents[index % jobAccents.length];

        return (
          <article
            key={`${item.company}-${item.role}`}
            className="grid grid-cols-1 overflow-hidden border-[3px] border-ink bg-paper shadow-[8px_8px_0_var(--ink)] md:grid-cols-[minmax(0,320px)_1fr]"
          >
            <div
              className={`${accent} border-b-[3px] border-ink p-6 sm:p-8 md:border-b-0 md:border-r-[3px]`}
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-on-accent/70">
                {item.period}
              </p>
              <h3 className="mt-6 text-[34px] font-extrabold leading-[0.95] tracking-tight text-on-accent">
                {item.role}
              </h3>
              <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider text-on-accent/75">
                {item.company}
              </p>
            </div>

            <div className="p-6 sm:p-8 md:p-10">
              <p className="text-[19px] leading-relaxed text-ink">
                {item.summary}
              </p>

              <ul className="mt-6 space-y-4">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight.title}
                    className="flex gap-3 text-base leading-relaxed text-ink/75"
                  >
                    <span aria-hidden className="shrink-0 font-bold text-ink">
                      ◆
                    </span>
                    <p>
                      <span className="font-bold text-ink">
                        {highlight.title}
                      </span>{" "}
                      — {highlight.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}

      {education.length > 0 && (
        <div className="flex flex-col gap-3 border-[3px] border-ink bg-paper px-5 py-4 font-mono text-[11px] font-bold tracking-wider text-ink sm:flex-row sm:items-center sm:px-6">
          <span className="w-fit border-[3px] border-ink bg-yellow px-2 py-0.5 text-on-accent">
            Education
          </span>
          <p>
            <span aria-hidden className="mr-1 text-ink/50">
              ·
            </span>
            {education[0].degree} — {education[0].institution} ·{" "}
            {education[0].period}
          </p>
        </div>
      )}
    </div>
  );
}
