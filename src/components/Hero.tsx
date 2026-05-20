"use client";

import { motion } from "framer-motion";
import { Play, Info } from "lucide-react";

interface HeroProps {
  onWatchTrailer: () => void;
}

export default function Hero({ onWatchTrailer }: HeroProps) {
  const handleBrowseClick = () => {
    const episodesSection = document.getElementById("episodes");
    if (episodesSection) {
      episodesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="home" className="relative w-full h-[95vh] md:h-screen flex items-center justify-start overflow-hidden bg-black">
      {/* Background Teaser Video / Fallback Image */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/assets/images/hero-bg.svg"
          className="w-full h-full object-cover scale-105"
        >
          <source src="/assets/videos/teaser.mp4" type="video/mp4" />
          {/* Fallback link if browser doesn't support video */}
        </video>
        {/* Cinematic Vignette Overlays */}
        {/* Bottom Fade to Black */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-black/50" />
        {/* Left Fade to Black (Netflix style) */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/40 to-transparent" />
        {/* Noise overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(transparent_50%,rgba(0,0,0,0.8))] pointer-events-none" />
      </div>

      {/* Hero content container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="max-w-2xl flex flex-col items-start"
        >
          {/* Tagline Badge */}
          <div className="flex items-center gap-2 mb-4 bg-black/40 border border-accent/20 px-3 py-1 rounded-full backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-[10px] md:text-xs font-display font-bold text-accent uppercase tracking-widest">
              FalconFlix Originals
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-8xl font-display font-extrabold tracking-tight text-white uppercase leading-none mb-4">
            THE FINAL <span className="text-accent drop-shadow-[0_0_20px_rgba(229,9,20,0.5)]">SEASON</span>
          </h1>

          {/* Subheading */}
          <p className="text-base md:text-xl text-neutral-300 font-sans tracking-wide leading-relaxed mb-8 max-w-lg">
            &ldquo;Every ending holds a thousand memories.&rdquo; Relive the journey of our Computer Science class of 2026.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onWatchTrailer}
              className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-display font-bold text-sm md:text-base px-6 py-3 rounded-md shadow-lg shadow-accent/20 hover:scale-105 transition-all duration-300 uppercase tracking-wider cursor-pointer"
            >
              <Play size={18} fill="currentColor" />
              Watch Trailer
            </button>
            <button
              onClick={handleBrowseClick}
              className="flex items-center justify-center gap-2 bg-neutral-900/60 hover:bg-neutral-800/80 border border-neutral-700 text-white font-display font-bold text-sm md:text-base px-6 py-3 rounded-md backdrop-blur-md hover:scale-105 transition-all duration-300 uppercase tracking-wider cursor-pointer"
            >
              <Info size={18} />
              Browse Episodes
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-neutral-500 hover:text-white transition-colors duration-300 cursor-pointer" onClick={handleBrowseClick}>
        <span className="text-[10px] uppercase tracking-widest">Scroll Down</span>
        <div className="w-[1.5px] h-10 bg-neutral-800 relative rounded-full overflow-hidden">
          <motion.div
            className="w-full h-1/2 bg-accent absolute top-0 left-0"
            animate={{
              y: ["0%", "100%", "0%"],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>
    </div>
  );
}
