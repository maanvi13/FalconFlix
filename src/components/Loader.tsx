"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 2200; // 2.2 seconds loader
    const intervalTime = 40;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(currentProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setIsDone(true);
          setTimeout(onComplete, 600); // Allow fade out to finish
        }, 300);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary"
        >
          {/* Ambient background glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,9,20,0.12)_0%,transparent_70%)] pointer-events-none" />

          <div className="relative flex flex-col items-center max-w-xs w-full px-6">
            {/* Folded Ribbon F Logo SVG */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: [0.8, 1.05, 1],
                opacity: 1,
              }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative w-36 h-36 mb-8 drop-shadow-[0_0_25px_rgba(229,9,20,0.6)]"
            >
              <svg
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <defs>
                  {/* Glowing Filter */}
                  <filter id="glow-effect" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>

                  {/* Gradients for Ribbon Fold 3D Shading */}
                  <linearGradient id="stem-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff2a35" />
                    <stop offset="50%" stopColor="#e50914" />
                    <stop offset="100%" stopColor="#96050b" />
                  </linearGradient>
                  
                  <linearGradient id="top-bar-gradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ff2a35" />
                    <stop offset="100%" stopColor="#b80710" />
                  </linearGradient>

                  <linearGradient id="mid-bar-gradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#e50914" />
                    <stop offset="100%" stopColor="#7a0307" />
                  </linearGradient>

                  <linearGradient id="shadow-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#300103" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#050505" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Vertical Ribbon Spine (Stem of F) */}
                <path
                  d="M 50 30 L 80 30 L 80 170 L 50 170 Z"
                  fill="url(#stem-gradient)"
                  filter="url(#glow-effect)"
                />

                {/* Top Folded Bar */}
                <path
                  d="M 80 30 L 155 30 L 140 65 L 80 65 Z"
                  fill="url(#top-bar-gradient)"
                />

                {/* Fold Shadow (top arm fold effect) */}
                <path
                  d="M 80 65 L 110 95 L 80 95 Z"
                  fill="url(#shadow-gradient)"
                />

                {/* Middle Folded Bar */}
                <path
                  d="M 80 90 L 135 90 L 123 120 L 80 120 Z"
                  fill="url(#mid-bar-gradient)"
                />
              </svg>
            </motion.div>

            {/* Platform Branding Text */}
            <motion.h1
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "0.4em", opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-3xl font-display font-extrabold text-accent text-center tracking-widest uppercase mb-1"
            >
              FALCONFLIX
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-xs text-text-secondary tracking-widest uppercase font-display mb-8"
            >
              FalconFlix Originals
            </motion.p>

            {/* Cinematic Progress Bar */}
            <div className="w-full h-[3px] bg-neutral-900 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-accent"
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <span className="text-[10px] text-neutral-600 uppercase tracking-widest mt-2">
              Loading Memories {Math.round(progress)}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
