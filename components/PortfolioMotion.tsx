"use client";

import { useEffect } from "react";
import Image from "next/image";

function smoothProgress(value: number) {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
}

export default function PortfolioMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const hero = document.querySelector<HTMLElement>(".hero-scene");
    const flowerSlot = hero?.querySelector<HTMLElement>(".hero-image");
    const flower = document.querySelector<HTMLElement>(".floating-lilies");
    const work = document.getElementById("work");
    const projects = Array.from(document.querySelectorAll<HTMLElement>(".work-sequence .project"));
    const followingSections = [...projects.slice(1), document.getElementById("experience")];
    const header = document.querySelector<HTMLElement>(".site-header");
    const contact = document.getElementById("contact");
    const landing = contact?.querySelector<HTMLElement>(".lily-landing");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".header-inner nav a"));
    const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let activeSection = -1;

    const updateScroll = () => {
      frame = 0;
      const scroll = window.scrollY;
      const distance = root.scrollHeight - root.clientHeight;
      root.style.setProperty("--read-progress", String(distance > 0 ? scroll / distance : 0));

      if (hero && !reduced.matches && scroll < hero.offsetHeight + 100) {
        hero.style.setProperty("--hero-scroll", `${Math.min(scroll * 0.16, 100)}px`);
      }

      if (!reduced.matches) {
        const height = window.innerHeight;
        const travel = Math.max(1, height - (header?.offsetHeight ?? 0));
        const scales = followingSections.map((next) => {
          const top = next?.getBoundingClientRect().top ?? height;
          return 1 - 0.16 * smoothProgress((height - top) / travel);
        });
        projects.forEach((project, index) => {
          project.style.setProperty("--exit-scale", scales[index].toFixed(4));
        });
        if (flowerSlot && flower && work) {
          const slot = flowerSlot.getBoundingClientRect();
          const viewport = window.innerHeight;
          const workBounds = work.getBoundingClientRect();
          const workTop = workBounds.top;
          const start = Math.max(0, slot.top + scroll - viewport * 0.32);
          const end = Math.max(start + 1, workTop + scroll - viewport * 0.18);
          const t = Math.min(1, Math.max(0, (scroll - start) / (end - start)));
          const ease = t * t * (3 - 2 * t);
          const galleryScale = Math.min(0.34, root.clientWidth * 0.18 / Math.max(1, slot.width));
          let scale = 1 - (1 - galleryScale) * ease;
          const width = slot.width * scale;
          const rightEdge = root.clientWidth - width * 0.68;
          let x = slot.left * (1 - ease) + rightEdge * ease;
          let y = slot.top * (1 - ease) + viewport * 0.22 * ease;
          let rotation = ease * 6;
          let bloom = 0;
          if (landing && contact) {
            const target = landing.getBoundingClientRect();
            const entry = contact.getBoundingClientRect().top + scroll - viewport * 0.88;
            const finish = Math.min(distance, entry + viewport * 0.7);
            bloom = smoothProgress((scroll - entry) / Math.max(1, finish - entry));
            const finalScale = Math.min(target.width / slot.width, target.height / slot.height);
            scale += (finalScale - scale) * bloom;
            x += (target.left + (target.width - slot.width * scale) / 2 - x) * bloom;
            y += (target.top + (target.height - slot.height * scale) / 2 - y) * bloom;
            rotation *= 1 - bloom;
          }
          flower.style.width = slot.width + "px";
          flower.style.height = slot.height + "px";
          flower.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotation}deg)`;
          flower.style.opacity = String(1 - ease * 0.25 * (1 - bloom));
          flower.style.setProperty("--bloom", String(bloom));
          flower.style.setProperty("--petal-width", String(1 - ease * 0.2 * (1 - bloom)));
          root.setAttribute("data-moving-lilies", "");
        }
        const stops = [hero, ...sections].filter((el): el is HTMLElement => el !== null);
        const anchor = window.innerHeight * 0.55;
        let scene = 0;
        for (let i = 1; i < stops.length; i++) {
          const top = stops[i].getBoundingClientRect().top;
          const blend = Math.min(1, Math.max(0, (anchor - top) / (window.innerHeight * 0.85) + 0.5));
          scene += blend;
        }
        root.style.setProperty("--scene", scene.toFixed(4));
        root.style.setProperty("--drift-x", Math.sin(scene * 1.8 + scroll * 0.00035) * 24 + "vw");
        root.style.setProperty("--drift-y", Math.cos(scroll * 0.0011) * 17 + "vh");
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
      if (!frame) frame = requestAnimationFrame(updateScroll);
    };

    const moveLight = (event: PointerEvent) => {
      if (!hero || !finePointer.matches || reduced.matches) return;
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      hero.style.setProperty("--light-x", `${x * 80}px`);
      hero.style.setProperty("--light-y", `${y * 65}px`);
      hero.style.setProperty("--art-x", `${x * 14}px`);
      hero.style.setProperty("--art-y", `${y * 14}px`);
    };

    const resetLight = () => {
      for (const property of ["--light-x", "--light-y", "--art-x", "--art-y"]) {
        hero?.style.removeProperty(property);
      }
    };

    const reveal = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.removeAttribute("data-awaiting-reveal");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -6% 0px" });

    if (!reduced.matches) {
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        if (element.getBoundingClientRect().top >= window.innerHeight) {
          element.setAttribute("data-awaiting-reveal", "");
          reveal.observe(element);
        }
      });
    }

    const size = new ResizeObserver(schedule);
    size.observe(document.body);
    hero?.addEventListener("pointermove", moveLight, { passive: true });
    hero?.addEventListener("pointerleave", resetLight);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      hero?.removeEventListener("pointermove", moveLight);
      hero?.removeEventListener("pointerleave", resetLight);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      reveal.disconnect();
      size.disconnect();
      document.querySelectorAll("[data-awaiting-reveal]").forEach((element) => element.removeAttribute("data-awaiting-reveal"));
      links[activeSection]?.removeAttribute("aria-current");
      resetLight();
      root.removeAttribute("data-moving-lilies");
    };
  }, []);

  return <>
    <div className="scroll-landscape" aria-hidden="true"><i /><i /></div>
    <div className="floating-lilies" aria-hidden="true">
      <Image src="/pink-lilies.png" alt="" fill priority sizes="(max-width: 840px) 90vw, (max-width: 1280px) 40vw, 470px" />
    </div>
    <div className="reading-progress" aria-hidden="true" />
  </>;
}
