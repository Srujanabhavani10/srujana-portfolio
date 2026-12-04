"use client";

import { motion } from "framer-motion";
import { CONTACT } from "@/lib/data";
import { GitHubIcon } from "@/components/SocialIcons";
import { useExperience } from "@/providers/ExperienceProvider";

const fade = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const highlights = [
  "Backend Intern @ Nosh",
  "AWS · DynamoDB · API Gateway",
  "SIH — College Winner",
];

export default function HomeScene() {
  const { goTo, openResume } = useExperience();

  return (
    <section className="h-full w-full overflow-y-auto overscroll-contain">
      <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col items-center justify-center px-6 py-24 text-center sm:py-28">
        <motion.p
          {...fade}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          className="font-mono text-[10px] uppercase tracking-[0.4em] text-petal/45"
        >
          Portfolio · 2026
        </motion.p>

        <motion.h1
          {...fade}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-medium leading-[0.95] tracking-tight text-petal"
        >
          Srujana Bhavani
        </motion.h1>

        <motion.p
          {...fade}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
          className="mt-5 font-mono text-[11px] uppercase tracking-[0.35em] text-rose-warm"
        >
          Software Engineer
        </motion.p>

        <motion.p
          {...fade}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-petal/70 sm:text-lg"
        >
          Backend intern on AWS for a live AI support product — plus full-stack work in civic
          tech, real-time dashboards, and accessible web apps.
        </motion.p>

        <motion.div
          {...fade}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.38 }}
          className="mx-auto mt-5 flex max-w-lg flex-wrap items-center justify-center gap-2"
        >
          {highlights.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-black/20 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-petal/55 backdrop-blur-sm"
            >
              {item}
            </span>
          ))}
        </motion.div>

        <motion.div
          {...fade}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <motion.button
            type="button"
            onClick={() => goTo("projects")}
            className="rounded-full bg-petal px-7 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-dusk transition-all duration-300 hover:bg-white hover:scale-105 hover:shadow-lg hover:shadow-rose-warm/20"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            View Projects
          </motion.button>
          <motion.button
            type="button"
            onClick={openResume}
            className="rounded-full border border-petal/25 bg-white/5 px-7 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-petal backdrop-blur-sm transition-all duration-300 hover:border-petal/50 hover:bg-white/10 hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Resume
          </motion.button>
          <motion.a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-petal/25 bg-white/5 px-7 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-petal backdrop-blur-sm transition-all duration-300 hover:border-petal/50 hover:bg-white/10 hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <GitHubIcon className="h-3.5 w-3.5 transition duration-300 group-hover:scale-110" />
            GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}