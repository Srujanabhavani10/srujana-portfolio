"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useExperience } from "@/providers/ExperienceProvider";
import type { SceneId } from "@/lib/types";

type NavLink =
  | { id: SceneId; label: string }
  | { id: "resume"; label: string };

const LINKS: NavLink[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date());

    setTime(fmt());
    const id = window.setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <time className="font-mono text-[11px] tracking-[0.18em] text-petal/70 tabular-nums">
      {time || "—:—:—"}
      <span className="ml-2 hidden text-petal/40 sm:inline">IST</span>
    </time>
  );
}

export default function Navigation() {
  const { scene, goTo, loaded, openResume } = useExperience();

  if (!loaded) return null;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <LiveClock />

        <motion.button
          type="button"
          onClick={() => goTo("home")}
          initial={{ opacity: 0 }}
          animate={{ opacity: scene === "home" ? 0 : 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="group absolute left-1/2 max-w-[42vw] -translate-x-1/2 truncate font-display text-base tracking-wide text-petal transition hover:text-white sm:max-w-none sm:text-xl"
          aria-label="Go home"
        >
          Srujana Bhavani
          <span className="text-rose-warm">.</span>
        </motion.button>

        <div className="flex items-center gap-4 sm:gap-6">
          <ul className="hidden items-center gap-5 md:flex">
            {LINKS.map((link) => {
              if (link.id === "resume") {
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={openResume}
                      className="font-mono text-[11px] uppercase tracking-[0.2em] text-petal/65 transition-all duration-300 hover:text-petal hover:scale-105"
                    >
                      {link.label}
                    </button>
                  </li>
                );
              }

              const sceneId = link.id;
              const active = scene === sceneId;
              return (
                <li key={sceneId}>
                  <button
                    type="button"
                    onClick={() => goTo(sceneId)}
                    className={`relative font-mono text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                      active ? "text-petal" : "text-petal/65 hover:text-petal hover:scale-105"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-px bg-rose-warm/80"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 md:hidden">
            {LINKS.map((link) =>
              link.id === "resume" ? (
                <button
                  key={link.id}
                  type="button"
                  onClick={openResume}
                  className="font-mono text-[9px] uppercase tracking-[0.15em] text-petal/50 px-2 py-1"
                  aria-label="Resume"
                >
                  Resume
                </button>
              ) : (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => goTo(link.id)}
                  className={`font-mono text-[9px] uppercase tracking-[0.15em] px-2 py-1 ${
                    scene === link.id ? "text-petal" : "text-petal/50"
                  }`}
                >
                  {link.label}
                </button>
              )
            )}
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
