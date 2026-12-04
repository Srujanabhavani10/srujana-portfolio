"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import Navigation from "@/components/Navigation";
import ParallaxBackground from "@/components/ParallaxBackground";
import ResumeModal from "@/components/ResumeModal";
import SiteFooter from "@/components/SiteFooter";
import SpotlightCursor from "@/components/SpotlightCursor";
import HomeScene from "@/components/scenes/HomeScene";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { useExperience } from "@/providers/ExperienceProvider";
import type { SceneId } from "@/lib/types";

const AboutScene = dynamic(() => import("@/components/scenes/AboutScene"), {
  ssr: false,
});
const ProjectsScene = dynamic(() => import("@/components/scenes/ProjectsScene"), {
  ssr: false,
});
const ContactScene = dynamic(() => import("@/components/scenes/ContactScene"), {
  ssr: false,
});

const slideVariants = {
  enter: (dir: "left" | "right" | "up" | "down") => {
    const map = {
      left: { x: "100%", y: 0 },
      right: { x: "-100%", y: 0 },
      up: { x: 0, y: "100%" },
      down: { x: 0, y: "-100%" },
    };
    return { ...map[dir], opacity: 0 };
  },
  center: { x: 0, y: 0, opacity: 1 },
  exit: (dir: "left" | "right" | "up" | "down") => {
    const map = {
      left: { x: "-45%", y: 0 },
      right: { x: "45%", y: 0 },
      up: { x: 0, y: "-45%" },
      down: { x: 0, y: "45%" },
    };
    return { ...map[dir], opacity: 0 };
  },
};

function SceneContent({ scene }: { scene: SceneId }) {
  switch (scene) {
    case "home":
      return <HomeScene />;
    case "about":
      return <AboutScene />;
    case "projects":
      return <ProjectsScene />;
    case "contact":
      return <ContactScene />;
  }
}

export default function Experience() {
  const { loaded, setLoaded, scene, direction, resumeOpen, closeResume } =
    useExperience();

  return (
    <ErrorBoundary>
      <div className="relative h-[100dvh] w-screen overflow-hidden bg-dusk text-petal">
        <div className="grain-overlay" aria-hidden="true" />
        <ParallaxBackground dimmed={scene !== "home"} loaded={loaded} />
        <SpotlightCursor />
        <Navigation />

        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

        {loaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-full"
          >
            <main className="h-full w-full pb-8 pt-16">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={scene}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full overflow-hidden"
                >
                  <SceneContent scene={scene} />
                </motion.div>
              </AnimatePresence>
            </main>
            <SiteFooter />
          </motion.div>
        )}
        <ResumeModal open={resumeOpen} onClose={closeResume} />
      </div>
    </ErrorBoundary>
  );
}
