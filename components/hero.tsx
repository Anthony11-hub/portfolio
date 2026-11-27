"use client";
import { Download, Mail, MoveDown, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const pillClass =
    "inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-background border-2 border-black dark:border-accent rounded-full shadow-lg text-sm font-semibold text-black dark:text-zinc-100 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900";

  return (
    <div className="relative bg-purple-50 dark:bg-background w-full overflow-hidden border-b-2 border-black dark:border-accent">
      <motion.div
        className="relative max-w-6xl mx-auto sm:border-x-2 border-black dark:border-accent"
        initial="hidden"
        animate="show"
        variants={container}
      >
        <div className="px-6 sm:px-8 md:px-12 py-14 flex items-center flex-col justify-center w-full text-center">
          {/* Badge */}
          <motion.div
            variants={item}
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-white dark:bg-emerald-950/80 backdrop-blur-sm border-2 border-black dark:border-emerald-600 rounded-full shadow-lg"
          >
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-sm font-semibold text-black dark:text-emerald-100">
              Open to full-time &amp; remote roles
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight text-black dark:text-white mb-6 sm:mb-8"
          >
            Hi, I&apos;m{" "}
            <span className="bg-linear-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
              Anthony
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={item}
            className="text-xl sm:text-2xl md:text-3xl font-medium text-emerald-900 dark:text-emerald-100 mb-6 sm:mb-8"
          >
            Full-Stack Software Engineer
          </motion.p>

          {/* Description */}
          <motion.p
            variants={item}
            className="text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed text-zinc-700 dark:text-zinc-300 mb-8 sm:mb-10"
          >
            I build payment systems, POS platforms and AI-assisted workflows
            used by real businesses in Kenya. 3+ years shipping production
            software with Next.js, Node.js, TypeScript and PostgreSQL.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-center gap-3 mb-10 sm:mb-12"
          >
            <a
              href="/anthony-mwaura-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-500 border-2 border-black dark:border-accent rounded-full shadow-lg text-sm font-semibold text-white transition-colors hover:bg-purple-600"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <a
              href="mailto:tonycomputers6@gmail.com"
              className={pillClass}
            >
              <Mail className="w-4 h-4" />
              Email
            </a>
            <a
              href="https://github.com/Anthony11-hub"
              target="_blank"
              rel="noopener noreferrer"
              className={pillClass}
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/anthony-mwaura-b08b69218/"
              target="_blank"
              rel="noopener noreferrer"
              className={pillClass}
            >
              LinkedIn
            </a>
          </motion.div>

          <div className="border-2 border-black dark:border-accent p-4 rounded-full bg-white dark:bg-background shadow">
            <MoveDown />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
