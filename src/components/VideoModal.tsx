"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  title: string;
  description: string;
}

export default function VideoModal({
  isOpen,
  onClose,
  videoUrl,
  title,
  description,
}: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Lock scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Escape key closes modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="relative w-full max-w-4xl bg-secondary rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(229,9,20,0.25)] border border-neutral-800 z-10 flex flex-col"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 bg-black/60 text-white hover:text-accent p-2 rounded-full backdrop-blur-md border border-white/10 hover:scale-110 transition-all duration-300"
              aria-label="Close Player"
            >
              <X size={20} />
            </button>

            {/* Video Player Section */}
            <div className="relative aspect-video w-full bg-black">
              <video
                ref={videoRef}
                src={videoUrl}
                autoPlay
                controls
                playsInline
                className="w-full h-full object-contain"
              />
            </div>

            {/* Info Section */}
            <div className="p-6 md:p-8 bg-gradient-to-t from-black to-secondary border-t border-neutral-900">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="bg-accent/10 border border-accent/30 text-accent font-display text-[10px] tracking-wider uppercase px-2 py-0.5 rounded font-bold">
                  FalconFlix Original
                </span>
                <span className="text-xs text-neutral-400">CS Farewell Special</span>
                <span className="text-xs text-neutral-400">•</span>
                <span className="text-xs text-neutral-400">Class of 2026</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-wide mb-3 text-white">
                {title}
              </h2>
              <p className="text-sm md:text-base text-neutral-300 leading-relaxed max-w-2xl">
                {description}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
