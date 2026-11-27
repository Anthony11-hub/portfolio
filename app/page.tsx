import CustomMarquee from "@/components/custom-marquee";
import ExperienceTimeline from "@/components/experience-timeline";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Header from "@/components/navbar";
import Portfolio from "@/components/portfolio";
import {
  education,
  experience,
  skills,
  visibleProjects,
} from "@/lib/projects";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-100 font-sans dark:bg-black">
      <Header />
      <Hero />
      <div
        id="experience"
        className="w-full bg-purple-50 dark:bg-background border-b-2 border-black dark:border-accent"
      >
        <div className="max-w-6xl mx-auto flex flex-col justify-center md:border-x-2 border-black dark:border-accent">
          <div className="p-4 sm:p-6 md:p-12 border-b-2 border-black dark:border-accent">
            <h1 className="text-xl md:text-2xl sm:text-3xl font-semibold leading-tight sm:leading-10 tracking-tight text-black dark:text-zinc-50">
              Experience
            </h1>
          </div>
          <div className="p-4 sm:p-6 md:p-12">
            <ExperienceTimeline experience={experience} />
          </div>
        </div>
      </div>
      <CustomMarquee />
      <Portfolio projects={visibleProjects.slice(0, 4)} showViewAll />
      <div
        id="skills"
        className="w-full bg-purple-50 dark:bg-background border-b-2 border-black dark:border-accent"
      >
        <div className="max-w-6xl mx-auto flex flex-col justify-center md:border-x-2 border-black dark:border-accent">
          <div className="p-4 sm:p-6 md:p-12 border-b-2 border-black dark:border-accent">
            <h1 className="text-xl md:text-2xl sm:text-3xl font-semibold leading-tight sm:leading-10 tracking-tight text-black dark:text-zinc-50">
              Skills
            </h1>
          </div>
          <div className="p-4 sm:p-6 md:p-12 flex flex-col gap-6">
            {skills.map((group) => (
              <div
                key={group.category}
                className="flex flex-col gap-3 sm:flex-row sm:gap-6"
              >
                <h2 className="shrink-0 pt-1 text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-400 sm:w-52">
                  {group.category}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border-2 border-black bg-white px-3 py-1 text-sm font-medium text-black shadow-sm dark:border-accent dark:bg-zinc-900 dark:text-zinc-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div
        id="education"
        className="w-full bg-purple-50 dark:bg-background border-b-2 border-black dark:border-accent"
      >
        <div className="max-w-6xl mx-auto flex flex-col justify-center md:border-x-2 border-black dark:border-accent">
          <div className="p-4 sm:p-6 md:p-12 border-b-2 border-black dark:border-accent">
            <h1 className="text-xl md:text-2xl sm:text-3xl font-semibold leading-tight sm:leading-10 tracking-tight text-black dark:text-zinc-50">
              Education
            </h1>
          </div>
          <div className="p-4 sm:p-6 md:p-12">
            <ul className="flex flex-col">
              {education.map((entry, index) => (
                <li
                  key={entry.degree}
                  className={`flex flex-col gap-1 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 ${
                    index < education.length - 1
                      ? "border-b-2 border-black dark:border-accent"
                      : ""
                  }`}
                >
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-black dark:text-zinc-100">
                      {entry.degree}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-emerald-700 dark:text-emerald-400">
                      {entry.institution}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-zinc-600 dark:text-zinc-400">
                    {entry.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
