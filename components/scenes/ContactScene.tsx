"use client";

import { motion } from "framer-motion";
import { CONTACT } from "@/lib/data";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { useExperience } from "@/providers/ExperienceProvider";

export default function ContactScene() {
  const { openResume } = useExperience();

  const cards = [
    {
      label: "Email",
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      external: false,
    },
    {
      label: "LinkedIn",
      value: "srujanabhavani10",
      href: CONTACT.linkedin,
      external: true,
      icon: "linkedin" as const,
    },
    {
      label: "GitHub",
      value: "Srujanabhavani10",
      href: CONTACT.github,
      external: true,
      icon: "github" as const,
    },
  ];

  return (
    <section className="relative flex h-full w-full items-center justify-center px-4 py-20 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-3xl text-center"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rose-warm">
          Contact
        </p>
        <h2 className="mt-4 font-display text-4xl font-medium tracking-tight text-petal sm:text-6xl">
          Let&apos;s build something
          <br className="hidden sm:block" /> worth shipping.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-petal/60">
          Open to full-stack software engineering roles and internships.
          Based in {CONTACT.location}. Let&apos;s connect.
        </p>

        <div className="mx-auto mt-10 grid max-w-xl gap-3 sm:grid-cols-2">
          {cards.map((card, i) => (
            <motion.a
              key={card.label}
              href={card.href}
              target={card.external ? "_blank" : undefined}
              rel={card.external ? "noreferrer" : undefined}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}
              className="group glass-panel flex items-center justify-between rounded-2xl px-5 py-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/12 hover:shadow-lg hover:shadow-black/20 hover:scale-105"
            >
              <span className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-petal/45 transition group-hover:text-rose-warm">
                {card.icon === "github" && (
                  <GitHubIcon className="h-3.5 w-3.5 transition duration-300 group-hover:scale-110" />
                )}
                {card.icon === "linkedin" && (
                  <LinkedInIcon className="h-3.5 w-3.5 transition duration-300 group-hover:scale-110" />
                )}
                {card.label}
              </span>
              <span className="text-sm text-petal transition group-hover:text-white">
                {card.value}
              </span>
            </motion.a>
          ))}

          <motion.button
            type="button"
            onClick={openResume}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.33, duration: 0.5 }}
            className="group glass-panel flex items-center justify-between rounded-2xl px-5 py-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/12 hover:shadow-lg hover:shadow-black/20 hover:scale-105"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-petal/45 transition group-hover:text-rose-warm">
              Resume
            </span>
            <span className="text-sm text-petal transition group-hover:text-white">
              View PDF
            </span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
