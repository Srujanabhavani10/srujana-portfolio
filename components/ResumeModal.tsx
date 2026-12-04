"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACT } from "@/lib/data";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function ResumeModal({ open, onClose }: Props) {
  const [zoom, setZoom] = useState(100);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) setZoom(100);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <button
            type="button"
            aria-label="Close resume"
            className="absolute inset-0 bg-dusk"
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Resume"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[min(88vh,900px)] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/[0.08] shadow-2xl shadow-black/50 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="font-display text-lg text-petal">Resume</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-petal/45">
                  Srujana Bhavani
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="mr-1 hidden items-center gap-1 sm:flex">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(70, z - 10))}
                    className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] text-petal/70 transition hover:bg-white/10 hover:text-petal"
                    aria-label="Zoom out"
                  >
                    −
                  </button>
                  <span className="min-w-[3rem] text-center font-mono text-[10px] text-petal/50">
                    {zoom}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(160, z + 10))}
                    className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] text-petal/70 transition hover:bg-white/10 hover:text-petal"
                    aria-label="Zoom in"
                  >
                    +
                  </button>
                </div>

                <a
                  href={CONTACT.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-petal/75 transition hover:bg-white/10 hover:text-petal"
                >
                  Open in new tab
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-petal/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-dusk transition hover:bg-white"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-auto bg-white/95">
              <div
                className="origin-top transition-transform duration-300"
                style={{
                  transform: `scale(${zoom / 100})`,
                  width: `${(100 / zoom) * 100}%`,
                  minHeight: "100%",
                }}
              >
                <iframe
                  title="Srujana Bhavani Resume"
                  src={`${CONTACT.resume}#toolbar=0&navpanes=0`}
                  className="h-[min(78vh,820px)] w-full border-0"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
