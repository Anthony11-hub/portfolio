import { ArrowDown, Download, MoveUpRight } from "lucide-react";

const STAR_POINTS = Array.from({ length: 28 }, (_, index) => {
  const radius = index % 2 === 0 ? 48 : 34;
  const angle = -Math.PI / 2 + (index * Math.PI) / 14;
  return `${(50 + Math.cos(angle) * radius).toFixed(2)},${(
    50 +
    Math.sin(angle) * radius
  ).toFixed(2)}`;
}).join(" ");

const statusRows = [
  { label: "base", value: "Nairobi, Kenya (EAT)" },
  { label: "shipping", value: "ZenPOS, Zanipay" },
  { label: "building", value: "silo, vortex (Go)" },
  { label: "open to", value: "full-time · remote" },
];

export default function Hero() {
  return (
    <section className="w-full bg-paper">
      <div className="page-container pb-20 pt-[72px]">
        <div className="flex flex-wrap items-end gap-12">
          {/* left column */}
          <div className="min-w-0 flex-[999_1_640px]">
            <div className="-rotate-2 inline-flex w-fit items-center gap-2 border-[3px] border-ink bg-green px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-on-accent">
              <span aria-hidden className="h-2 w-2 bg-ink" />
              Open to full-time &amp; remote roles
            </div>

            <h1 className="mt-8 break-words text-[clamp(56px,8.4vw,136px)] font-extrabold lowercase leading-[0.9] tracking-[-0.045em] text-ink">
              i build software
              <br />
              businesses
              <br />
              <span className="inline bg-hero px-2 py-1 text-on-accent [box-decoration-break:clone]">
                actually run on.
              </span>
            </h1>
          </div>

          {/* right column */}
          <div className="flex w-full max-w-[380px] flex-[1_1_300px] flex-col items-center gap-5 max-md:mx-auto">
            <div className="relative flex size-[200px] shrink-0 items-center justify-center">
              <svg
                aria-hidden
                viewBox="0 0 100 100"
                className="spin-slow absolute inset-0 h-full w-full"
              >
                <polygon
                  points={STAR_POINTS}
                  fill="#FFD23F"
                  strokeWidth={3}
                  strokeLinejoin="miter"
                  vectorEffect="non-scaling-stroke"
                  className="stroke-ink"
                />
              </svg>
              <div className="relative text-center font-mono text-on-accent">
                <span className="block text-2xl font-bold uppercase tracking-wider">
                  3+ yrs
                </span>
                <span className="block text-[11px] font-bold uppercase tracking-widest">
                  shipping
                </span>
              </div>
            </div>

            <div className="w-full border-[3px] border-ink bg-paper shadow-brutal">
              <div className="border-b-[3px] border-ink bg-soft px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-widest text-ink">
                status.log
              </div>
              <dl className="font-mono text-[11px] sm:text-xs">
                {statusRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[88px_1fr] items-baseline gap-2 border-b-[3px] border-ink px-4 py-2.5 last:border-b-0"
                  >
                    <dt className="uppercase text-ink/55">
                      {row.label}{" "}
                      <span aria-hidden className="text-hero">
                        →
                      </span>
                    </dt>
                    <dd className="font-bold text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <p className="mt-10 max-w-2xl text-[22px] leading-[1.45] text-ink/80">
          I build payment systems, POS platforms and AI-assisted workflows used
          by businesses. 3+ years shipping production software
          with Next.js, Node.js, TypeScript and PostgreSQL.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 border-[3px] border-ink bg-ink px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-paper"
          >
            See the work
            <ArrowDown className="size-4" strokeWidth={2.5} />
          </a>
          <a
            href="/anthony-mwaura-cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-[3px] border-ink bg-paper px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink"
          >
            <Download className="size-4" strokeWidth={2.5} />
            Download CV
          </a>
          <a
            href="https://github.com/Anthony11-hub"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-[3px] border-ink bg-paper px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink"
          >
            <MoveUpRight className="size-4" strokeWidth={2.5} />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/anthony-mwaura-b08b69218/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-[3px] border-ink bg-paper px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink"
          >
            <MoveUpRight className="size-4" strokeWidth={2.5} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
