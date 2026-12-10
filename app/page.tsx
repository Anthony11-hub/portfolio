import type { Metadata } from "next";
import CustomMarquee from "@/components/custom-marquee";
import ExperienceTimeline from "@/components/experience-timeline";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Header from "@/components/navbar";
import Portfolio from "@/components/portfolio";
import { education, experience, projects, skills } from "@/lib/projects";

const stackAccents = [
  "bg-yellow",
  "bg-green",
  "bg-lilac",
  "bg-blue",
  "bg-orange",
  "bg-pink",
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anthony Mwaura",
  jobTitle: "Full-Stack Software Engineer",
  url: "https://anthony-mk.vercel.app",
  image: "https://anthony-mk.vercel.app/android-chrome-512x512.png",
  email: "mailto:tonycomputers6@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "Kenya",
  },
  sameAs: [
    "https://github.com/Anthony11-hub",
    "https://www.linkedin.com/in/anthony-mwaura-b08b69218/",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Chuka University",
  },
  knowsAbout: [
    "Next.js",
    "Node.js",
    "TypeScript",
    "Go",
    "PostgreSQL",
    "MySQL",
    "RabbitMQ",
    "M-Pesa Daraja API",
  ],
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const slug = typeof params.project === "string" ? params.project : undefined;
  const project = projects.find((item) => item.slug === slug);

  if (!project) return {};

  const image = project.imageUrl ?? "/banner.jpeg";

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/?project=${project.slug}`,
    },
    openGraph: {
      type: "website",
      url: `/?project=${project.slug}`,
      siteName: "Anthony Mwaura",
      locale: "en_KE",
      title: project.title,
      description: project.description,
      images: [{ url: image, alt: `${project.title} product preview` }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [image],
    },
  };
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-paper font-sans text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Header />
      <main className="w-full">
        <Hero />
        <CustomMarquee />
        <Portfolio projects={projects} />

        <section
          id="about"
          className="w-full scroll-mt-20 border-t-[3px] border-ink bg-soft"
        >
          <div className="page-container py-12 md:py-16">
            <h2 className="text-[clamp(40px,6vw,88px)] font-extrabold lowercase leading-[0.9] tracking-[-0.04em] text-ink">
              where i&apos;ve been building
            </h2>
            <div className="mt-10">
              <ExperienceTimeline
                experience={experience}
                education={education}
              />
            </div>
          </div>
        </section>

        <section
          id="stack"
          className="w-full scroll-mt-20 border-t-[3px] border-ink bg-paper"
        >
          <div className="page-container py-12 md:py-16">
            <h2 className="text-[clamp(40px,6vw,88px)] font-extrabold lowercase leading-[0.9] tracking-[-0.04em] text-ink">
              the toolbox
            </h2>
            <div className="mt-10">
              <div
                className="grid grid-cols-1 border-l-[3px] border-t-[3px] border-ink sm:grid-cols-2 lg:grid-cols-3"
              >
                {skills.map((group, index) => (
                  <div
                    key={group.category}
                    className="border-b-[3px] border-r-[3px] border-ink bg-paper p-6 sm:p-8"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden
                        className={`h-4 w-4 shrink-0 ${
                          stackAccents[index % stackAccents.length]
                        }`}
                      />
                      <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
                        {group.category}
                      </h3>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="border-[3px] border-ink bg-soft px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink"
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
        </section>
      </main>
      <Footer />
    </div>
  );
}
