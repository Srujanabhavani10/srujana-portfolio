"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  onComplete: () => void;
};

export default function LoadingScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0);
  const completed = useRef(false);

  useEffect(() => {
    const duration = 2800; // 2.8 seconds total
    const interval = 16; // ~60fps
    const increment = 100 / (duration / interval);
    
    let currentProgress = 0;
    const timer = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(timer);
        
        if (!completed.current) {
          completed.current = true;
          setTimeout(onComplete, 300); // Short delay before fade out
        }
      }
      setProgress(currentProgress);
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-dusk"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex flex-col items-center gap-8">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl tracking-tight text-petal/90 sm:text-3xl"
        >
          Srujana Bhavani
        </motion.p>
        <div className="relative h-px w-48 overflow-hidden bg-white/10">
          <motion.div
            className="absolute left-0 top-0 h-full bg-rose-warm"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        
        {/* Subtle text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-mono text-[10px] uppercase tracking-[0.3em] text-petal"
        >
          Loading
        </motion.p>
      </div>
    </motion.div>
  );
}
