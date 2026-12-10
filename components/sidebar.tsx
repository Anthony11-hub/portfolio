import { MoveUpRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "Experience" },
  { href: "/#stack", label: "Stack" },
  { href: "/#contact", label: "Contact" },
  { href: "https://medium.com/@anthonykm", label: "Blog", external: true },
  { href: "mailto:tonycomputers6@gmail.com", label: "Email Me", external: true },
];

export default function Sidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 transition-opacity"
          onClick={onClose}
        />
      )}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-full transform border-l-[3px] border-ink bg-paper shadow-brutal-lg transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="grid h-full w-full grid-cols-1 md:grid-cols-2">
          <div className="relative hidden h-full w-full overflow-hidden border-r-[3px] border-ink md:block">
            <Image
              src={"/male-programmer-working-developing-new-html-script.jpg"}
              alt=""
              width={500}
              height={100}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex h-full flex-col">
            {/* Header */}
            <div className="flex items-center justify-end gap-4 border-b-[3px] border-ink bg-soft p-4">
              <div className="hidden h-full items-center gap-2 border-[3px] border-ink bg-yellow px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-on-accent md:flex">
                <a href="mailto:tonycomputers6@gmail.com">Email Me</a>
                <MoveUpRight className="size-4" strokeWidth={2.5} />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="border-[3px] border-ink bg-paper p-2 text-ink hover:bg-hero hover:text-on-accent"
              >
                <X className="h-5 w-5" strokeWidth={2.5} />
              </button>
            </div>

            {/* Navigation */}
            <div className="flex flex-1 flex-col overflow-y-auto bg-paper">
              <div className="p-6">
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) =>
                    link.external ? (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        target={
                          link.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          link.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="block px-3 py-2 font-mono text-xl font-bold uppercase tracking-wide text-ink hover:bg-yellow hover:text-on-accent"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        className="block px-3 py-2 font-mono text-xl font-bold uppercase tracking-wide text-ink hover:bg-yellow hover:text-on-accent"
                      >
                        {link.label}
                      </Link>
                    )
                  )}
                </nav>
              </div>
              <div className="mt-auto border-t-[3px] border-ink bg-soft p-6">
                <h3 className="mb-4">
                  <span className="inline-block border-[3px] border-ink bg-hero px-2 py-1 font-mono text-xs font-bold uppercase tracking-widest text-on-accent">
                    Connect on Socials
                  </span>
                </h3>
                <div className="flex flex-wrap gap-4 font-mono text-xs font-bold uppercase tracking-wider">
                  <a
                    href="mailto:tonycomputers6@gmail.com"
                    className="text-ink underline decoration-hero decoration-[3px] underline-offset-4"
                  >
                    email
                  </a>
                  <a
                    href="https://www.linkedin.com/in/anthony-mwaura-b08b69218/"
                    className="text-ink underline decoration-hero decoration-[3px] underline-offset-4"
                  >
                    linkedin
                  </a>
                  <a
                    href="https://github.com/Anthony11-hub"
                    className="text-ink underline decoration-hero decoration-[3px] underline-offset-4"
                  >
                    github
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
