import { Download } from "lucide-react";
import type { CSSProperties } from "react";

const contactTheme = { "--ink": "#F4EFE4" } as CSSProperties;

export default function Footer() {
  return (
    <footer
      className="w-full scroll-mt-20 bg-[#111111] text-[#F4EFE4]"
      id="contact"
      style={contactTheme}
    >
      <div className="page-container w-full py-12 md:py-20">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_240px] md:gap-16">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-green">
              // open to opportunities
            </p>

            <h2 className="mt-6 text-[clamp(56px,9vw,156px)] font-extrabold lowercase leading-[0.82] tracking-[-0.05em] text-[#F4EFE4]">
              let&apos;s build something{" "}
              <span className="text-yellow">real.</span>
            </h2>

            <a
              href="mailto:tonycomputers6@gmail.com"
              data-no-lift
              className="mt-10 inline-block max-w-full break-all font-mono text-[clamp(20px,3.4vw,48px)] font-bold lowercase tracking-tight text-[#F4EFE4] underline decoration-[#F4EFE4] decoration-[6px] underline-offset-[12px] transition-colors hover:text-yellow hover:decoration-yellow"
            >
              tonycomputers6@gmail.com
            </a>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/anthony-mwaura-cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-[3px] border-[#F4EFE4] bg-yellow px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#111111]"
              >
                <Download className="size-4" strokeWidth={2.5} />
                Download CV
              </a>
              <a
                href="https://github.com/Anthony11-hub"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-[3px] border-[#F4EFE4] bg-[#111111] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#F4EFE4]"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/anthony-mwaura-b08b69218/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-[3px] border-[#F4EFE4] bg-[#111111] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#F4EFE4]"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-end">
            <div className="relative size-[240px]">
              <svg
                aria-hidden
                viewBox="0 0 240 240"
                className="spin-slow h-full w-full"
              >
                <defs>
                  <path
                    id="contact-badge-path"
                    d="M120,120 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0"
                    fill="none"
                  />
                </defs>
                <circle cx="120" cy="120" r="116" fill="#3DDC97" />
                <text className="fill-[#111111] font-mono text-[15px] font-bold uppercase tracking-[5px]">
                  <textPath href="#contact-badge-path" startOffset="0">
                    OPEN TO WORK ◆ FULL-TIME ◆ REMOTE ◆
                  </textPath>
                </text>
                <path
                  d="M120 78 L130 110 L162 120 L130 130 L120 162 L110 130 L78 120 L110 110 Z"
                  fill="#111111"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t-[3px] border-[#F4EFE4] pt-5">
          <div className="flex flex-col gap-2 font-mono text-[11px] font-bold tracking-wider text-[#F4EFE4] sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; 2026 Anthony Mwaura</p>
            <p>Nairobi, Kenya · built by hand, no templates</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
