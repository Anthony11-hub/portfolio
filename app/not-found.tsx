import Footer from "@/components/footer";
import Header from "@/components/navbar";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center bg-paper font-sans text-ink">
      <Header />
      <div className="z-50 w-full bg-soft">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center border-b-[3px] border-ink p-6 sm:border-x-[3px] md:p-12">
          <h1 className="mb-4 text-6xl font-extrabold tracking-tight text-ink md:text-8xl">
            404
          </h1>
          <p className="mb-8 border-[3px] border-ink bg-yellow px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-on-accent">
            Page not found
          </p>
          <Link href="/" className={buttonVariants({ variant: "default" })}>
            Go back home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
