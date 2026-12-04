"use client";

import { motion } from "framer-motion";
import { PROJECTS, type Project } from "@/lib/data";

const featured = PROJECTS.filter((project) => project.featured);
const rest = PROJECTS.filter((project) => !project.featured);

export default function ProjectsScene() {
  return (
    <section className="h-full w-full overflow-y-auto overscroll-contain px-4 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-6xl pb-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rose-warm">Projects</p>
        <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-petal sm:text-5xl">
          Selected work
        </h2>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} prominent />
          ))}
        </div>

        <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.3em] text-petal/45">
          More projects
        </p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {rest.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index + featured.length} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  prominent = false,
}: {
  project: Project;
  index: number;
  prominent?: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: Math.min(index, 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-dusk/50 shadow-2xl shadow-black/30 transition duration-500 hover:-translate-y-1 hover:border-white/20 hover:shadow-black/50"
    >
      <div
        className={`relative overflow-hidden border-b border-white/10 ${prominent ? "aspect-[16/8]" : "aspect-[16/7]"}`}
        style={
          project.image
            ? undefined
            : {
                background: `linear-gradient(145deg, ${project.accent}33 0%, rgba(18,12,14,0.85) 58%, rgba(18,12,14,0.95) 100%)`,
              }
        }
      >
        {project.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={project.image}
            alt={`${project.name} preview`}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            draggable={false}
            decoding="async"
          />
        ) : (
          <div className="flex h-full flex-col justify-end p-5">
            <p className="font-display text-3xl tracking-tight" style={{ color: project.accent }}>
              {project.name.split(" ")[0]}
            </p>
            <p className="mt-1 max-w-sm text-sm text-petal/55">{project.tagline}</p>
          </div>
        )}
        {project.featured ? (
          <span className="absolute left-4 top-4 rounded-full border border-rose-warm/40 bg-dusk/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-rose-warm">
            Featured
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-[11px] tracking-[0.2em] text-petal/40">{project.year}</p>
        <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-petal sm:text-[1.7rem]">
          {project.name}
        </h3>
        <p className="mt-2 text-sm text-petal/55">{project.tagline}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-petal/70">{project.description}</p>

        <ul className="mt-4 space-y-1.5 text-sm text-petal/65">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ background: project.accent }} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-petal/75"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-petal/25 bg-white/5 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-petal transition duration-300 hover:scale-105 hover:border-petal/50 hover:bg-white/10"
          >
            GitHub
          </a>
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-petal px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-dusk transition duration-300 hover:scale-105 hover:bg-white hover:shadow-lg hover:shadow-rose-warm/20"
            >
              Live Demo
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
