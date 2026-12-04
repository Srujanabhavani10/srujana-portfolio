"use client";

import { motion } from "framer-motion";
import { ABOUT, INTERNSHIP } from "@/lib/data";

export default function AboutScene() {
  return (
    <section className="relative flex h-full w-full items-center justify-center px-4 py-20 sm:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: -12 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel max-h-[min(820px,calc(100vh-6rem))] w-full max-w-5xl overflow-y-auto overflow-x-hidden rounded-3xl px-6 py-7 sm:px-10 sm:py-9"
      >
        <div className="grid h-full gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          {/* Left: About + internship + leadership */}
          <div className="flex flex-col gap-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-rose-warm">
                About Me
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-petal sm:text-4xl">
                Engineering with intention.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-petal/70 sm:text-[15px]">
                {ABOUT.intro}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-petal/55 sm:text-[15px]">
                {ABOUT.focus}
              </p>
            </div>

            <div className="rounded-2xl border border-rose-warm/25 bg-white/[0.04] p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-rose-warm">
                  Internship
                </p>
                <p className="font-mono text-[10px] tracking-[0.12em] text-petal/45">
                  {INTERNSHIP.period}
                </p>
              </div>
              <p className="mt-2 font-display text-xl text-petal sm:text-2xl">
                {INTERNSHIP.role}
              </p>
              <p className="mt-0.5 text-sm text-petal/60">{INTERNSHIP.company}</p>
              <p className="mt-3 text-sm leading-relaxed text-petal/65">
                {INTERNSHIP.summary}
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-petal/40">
                What I worked on
              </p>
              <ul className="mt-2 space-y-2">
                {INTERNSHIP.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-xs leading-relaxed text-petal/70 sm:text-[13px]"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-rose-warm/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {INTERNSHIP.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-petal/75"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-petal/40">
                  Education
                </p>
                <p className="mt-2 font-display text-lg text-petal">
                  {ABOUT.education.degree}
                </p>
                <p className="mt-1 text-sm text-petal/60">{ABOUT.education.school}</p>
                <p className="mt-1 font-mono text-[11px] text-petal/45">
                  {ABOUT.education.years} · GPA {ABOUT.education.gpa}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-petal/40">
                  Leadership & activities
                </p>
                <ul className="mt-2 space-y-2.5">
                  {ABOUT.experience.map((item) => (
                    <li key={item.role}>
                      <p className="text-sm text-petal">
                        {item.role}
                        <span className="text-petal/45"> · {item.org}</span>
                      </p>
                      <p className="text-xs text-petal/50">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Skills + learning */}
          <div className="flex flex-col justify-between gap-5 border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-petal/40">
                Skills
              </p>
              <div className="mt-4 space-y-3.5">
                {Object.entries(ABOUT.skills).map(([group, items]) => (
                  <div key={group}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rose-warm/80">
                      {group}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-petal/75 transition-all duration-300 hover:border-rose-warm/30 hover:bg-white/10"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-petal/40">
                Currently Learning
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ABOUT.learning.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-petal/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}