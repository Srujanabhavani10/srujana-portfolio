"use client";

import { useEffect } from "react";

export default function PortfolioMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const runway = document.querySelector<HTMLElement>(".hero-runway");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".header-inner nav a"));
    const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let activeSection = -1;
    let lastDrive = -1;

    const update = () => {
      frame = 0;
      const scroll = window.scrollY;
      const pageDistance = root.scrollHeight - root.clientHeight;
      root.style.setProperty("--read-progress", String(pageDistance > 0 ? scroll / pageDistance : 0));

      if (runway && !reduced.matches) {
        const bounds = runway.getBoundingClientRect();
        const scene = runway.firstElementChild?.getBoundingClientRect();
        const distance = Math.max(1, bounds.height - (scene?.height ?? window.innerHeight));
        const progress = Math.min(1, Math.max(0, ((scene?.top ?? 0) - bounds.top) / distance));
        if (progress !== lastDrive) {
          const camera = progress * progress * (3 - 2 * progress);
          runway.style.setProperty("--drive", progress.toFixed(4));
          runway.style.setProperty("--camera", camera.toFixed(4));
          runway.style.setProperty("--road-curve", Math.sin(progress * Math.PI).toFixed(4));
          lastDrive = progress;
        }
      }

      const readingLine = Math.min(window.innerHeight * 0.38, 260);
      const current = sections.reduce((selected, section, index) =>
        section && section.getBoundingClientRect().top <= readingLine ? index : selected, -1);

      if (current !== activeSection) {
        links[activeSection]?.removeAttribute("aria-current");
        links[current]?.setAttribute("aria-current", "location");
        activeSection = current;
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const waiting = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reveal = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.removeAttribute("data-awaiting-reveal");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -3% 0px" });

    if (!reduced.matches) {
      for (const element of waiting) {
        if (element.getBoundingClientRect().top < window.innerHeight) continue;
        element.setAttribute("data-awaiting-reveal", "");
        reveal.observe(element);
      }
    }

    const size = new ResizeObserver(schedule);
    size.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    schedule();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
      reveal.disconnect();
      size.disconnect();
      for (const element of waiting) element.removeAttribute("data-awaiting-reveal");
      links[activeSection]?.removeAttribute("aria-current");
      root.style.removeProperty("--read-progress");
      runway?.style.removeProperty("--drive");
      runway?.style.removeProperty("--camera");
      runway?.style.removeProperty("--road-curve");
    };
  }, []);

  return <div className="reading-progress" aria-hidden="true" />;
}
