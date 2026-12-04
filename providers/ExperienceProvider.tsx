"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { SceneId, TransitionDirection } from "@/lib/types";

type ExperienceContextValue = {
  loaded: boolean;
  setLoaded: (v: boolean) => void;
  scene: SceneId;
  previousScene: SceneId | null;
  direction: TransitionDirection;
  goTo: (next: SceneId) => void;
  resumeOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
};

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

const SCENE_ORDER: SceneId[] = ["home", "about", "projects", "contact"];

function getDirection(from: SceneId, to: SceneId): TransitionDirection {
  const a = SCENE_ORDER.indexOf(from);
  const b = SCENE_ORDER.indexOf(to);
  return b >= a ? "left" : "right";
}

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [scene, setScene] = useState<SceneId>("home");
  const [previousScene, setPreviousScene] = useState<SceneId | null>(null);
  const [direction, setDirection] = useState<TransitionDirection>("left");
  const [resumeOpen, setResumeOpen] = useState(false);
  const sceneRef = useRef<SceneId>(scene);
  sceneRef.current = scene;

  const goTo = useCallback((next: SceneId) => {
    const current = sceneRef.current;
    if (current === next) return;
    setPreviousScene(current);
    setDirection(getDirection(current, next));
    setScene(next);
  }, []);

  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  useEffect(() => {
    const sceneKeys: Record<string, SceneId> = {
      "1": "home",
      "2": "about",
      "3": "projects",
      "4": "contact",
    };

    const onKey = (e: KeyboardEvent) => {
      if (resumeOpen) return;
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }

      const next = sceneKeys[e.key];
      if (next) {
        e.preventDefault();
        goTo(next);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, resumeOpen]);

  const value = useMemo(
    () => ({
      loaded,
      setLoaded,
      scene,
      previousScene,
      direction,
      goTo,
      resumeOpen,
      openResume,
      closeResume,
    }),
    [
      loaded,
      scene,
      previousScene,
      direction,
      goTo,
      resumeOpen,
      openResume,
      closeResume,
    ]
  );

  return (
    <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
  );
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error("useExperience must be used within ExperienceProvider");
  return ctx;
}
