"use client";

import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/data";

const transition = { duration: 0.62, ease: [0.22, 1, 0.36, 1] as const };

export default function ProjectStage({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const cards = projects.map(({ id }) => document.getElementById(`work-${id}`));
    const desktop = window.matchMedia("(min-width: 841px)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!desktop.matches) return;

      const readingLine = Math.min(window.innerHeight * 0.51, 360);
      const current = cards.reduce((selected, card, index) =>
        card && card.getBoundingClientRect().top <= readingLine ? index : selected, 0);
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const layout = new ResizeObserver(schedule);
    cards.forEach((card) => { if (card) layout.observe(card); });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      layout.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [projects]);

  const goTo = (index: number) => {
    const project = projects[index];
    if (!project) return;
    if (!window.matchMedia("(min-width: 841px)").matches) {
      setActive(index);
      return;
    }
    document.getElementById(`work-${project.id}`)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const project = projects[active];

  return (
    <aside className="project-stage" aria-label="Project gallery" data-reveal>
      <div
        className="stage-media"
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start || event.touches.length) return;
          const touch = event.changedTouches[0];
          const x = touch.clientX - start.x;
          const y = touch.clientY - start.y;
          if (Math.abs(x) > 42 && Math.abs(x) > Math.abs(y) * 1.3) {
            goTo(active + (x < 0 ? 1 : -1));
          }
        }}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        <LazyMotion features={domAnimation}>
          <AnimatePresence initial={false}>
            <m.div
              key={project.id}
              className="stage-frame"
              style={{ backgroundColor: project.accent }}
              initial={reduceMotion ? false : { opacity: 0, clipPath: "inset(0 0 0 100%)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)" }}
              exit={{ opacity: 0 }}
              transition={reduceMotion ? { duration: 0 } : transition}
            >
              {project.image && (
                <m.div
                  className="stage-window"
                  initial={reduceMotion ? false : { x: 42, scale: 1.09 }}
                  animate={{ x: 0, scale: 1 }}
                  transition={reduceMotion ? { duration: 0 } : transition}
                >
                  <Image src={project.image} alt={`${project.name} interface`} fill sizes="(max-width: 840px) 90vw, (max-width: 1280px) 47vw, 570px" />
                </m.div>
              )}
            </m.div>
          </AnimatePresence>
        </LazyMotion>
      </div>
      <div className="stage-caption">
        <p className="stage-index eyebrow"><span>Project</span> {project.id} / {String(projects.length).padStart(2, "0")}</p>
        <div className="stage-controls" role="group" aria-label="Choose a project"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              goTo(active + (event.key === "ArrowLeft" ? -1 : 1));
            }
          }}
        >
          {projects.map((item, index) => (
            <button
              type="button"
              key={item.id}
              aria-label={item.name}
              aria-pressed={active === index}
              aria-controls={`work-${item.id}`}
              onClick={() => goTo(index)}
            ><span /></button>
          ))}
        </div>
      </div>
      <a className="stage-details text-link" href={`#work-${project.id}`}>
        {project.name} <span className="arrow" aria-hidden="true">↓</span>
      </a>
    </aside>
  );
}
