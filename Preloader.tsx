import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const duration = 2000;
    const interval = 20;
    const step = 100 / (duration / interval);
    let completeTimer: NodeJS.Timeout;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          completeTimer = setTimeout(() => setIsComplete(true), 800);
          return 100;
        }
        return Math.min(prev + step, 100);
      });
    }, interval);

    return () => {
      clearInterval(timer);
      if (completeTimer) clearTimeout(completeTimer);
    };
  }, []);

  useEffect(() => {
    if (!isComplete) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div 
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[99999] bg-black flex items-center justify-center overflow-hidden"
        >
          {/* Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(242,125,38,0.05),transparent_70%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-12"
            >
              <h1 className="text-4xl md:text-6xl font-serif italic text-white tracking-tighter">
                Aurex <span className="text-accent">Studio</span>
              </h1>
            </motion.div>

            <div className="flex flex-col items-center gap-4">
              <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-white/20 tabular-nums">
                {Math.floor(progress)}%
              </span>
              <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden">
                <motion.div 
                  className="absolute inset-y-0 left-0 bg-accent"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-12 left-12">
            <span className="text-[8px] uppercase tracking-[0.4em] text-white/10 font-bold">
              Visual Engineering // 2026
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
