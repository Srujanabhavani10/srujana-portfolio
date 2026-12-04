"use client";

import { useEffect, useRef } from "react";

/**
 * Soft spotlight follow — driven by CSS variables to avoid React re-renders.
 * Also drives subtle background parallax via --px / --py.
 */
export default function SpotlightCursor() {
  const spotRef = useRef<HTMLDivElement>(null);
  const raf = useRef<number>(0);
  const target = useRef({ x: 0.5, y: 0.5 });
  const current = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) {
      document.documentElement.style.setProperty("--spot-opacity", "0");
      return;
    }

    document.documentElement.style.setProperty("--spot-opacity", "1");

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX / window.innerWidth;
      target.current.y = e.clientY / window.innerHeight;
    };

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.12;
      current.current.y += (target.current.y - current.current.y) * 0.12;

      const x = current.current.x;
      const y = current.current.y;
      const root = document.documentElement;
      root.style.setProperty("--spot-x", `${(x * 100).toFixed(2)}%`);
      root.style.setProperty("--spot-y", `${(y * 100).toFixed(2)}%`);
      // Subtle parallax (±12px)
      root.style.setProperty("--px", `${((x - 0.5) * 24).toFixed(2)}px`);
      root.style.setProperty("--py", `${((y - 0.5) * 16).toFixed(2)}px`);

      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={spotRef}
      className="pointer-events-none fixed inset-0 z-[40] mix-blend-soft-light"
      aria-hidden="true"
      style={{
        opacity: "var(--spot-opacity, 1)",
        background: `radial-gradient(
          640px circle at var(--spot-x, 50%) var(--spot-y, 50%),
          rgba(255, 236, 230, 0.55) 0%,
          rgba(232, 160, 168, 0.12) 28%,
          transparent 58%
        )`,
      }}
    />
  );
}
