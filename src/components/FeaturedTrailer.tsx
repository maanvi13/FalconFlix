"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

interface FeaturedTrailerProps {
  onPlayTrailer: () => void;
}

export default function FeaturedTrailer({ onPlayTrailer }: FeaturedTrailerProps) {
  return (
    <section className="py-16 px-6 md:px-12 bg-gradient-to-b from-primary to-secondary relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 ambient-red-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[21/9] min-h-[300px] rounded-2xl overflow-hidden border border-neutral-800 shadow-[0_20px_50px_rgba(0,0,0,0.6)] group hover:border-accent/30 transition-colors duration-500"
        >
          {/* Background Poster Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/assets/images/trailer-bg.svg"
              alt="FalconFlix Official Trailer Banner"
              className="w-full h-full object-cover filter brightness-75 group-hover:scale-[1.02] transition-transform duration-700"
            />
            {/* Dark Cinematic Vignette */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
          </div>

          {/* Details Overlay */}
          <div className="absolute inset-y-0 left-0 z-10 flex flex-col justify-center p-8 md:p-16 max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-accent text-[10px] md:text-xs font-display font-extrabold uppercase tracking-widest bg-accent/10 px-2 py-0.5 border border-accent/20 rounded">
                Special Event
              </span>
              <span className="text-emerald-500 text-[10px] md:text-xs font-mono font-bold">
                98% Match
              </span>
              <span className="text-neutral-400 text-xs">•</span>
              <span className="text-neutral-300 text-xs font-semibold">Trending #1</span>
            </div>

            {/* Title Reveal */}
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl md:text-5xl font-display font-extrabold tracking-wide uppercase text-white mb-2 leading-tight"
            >
              THE OFFICIAL <br />
              <span className="text-accent drop-shadow-[0_0_12px_rgba(229,9,20,0.4)]">TRAILER</span>
            </motion.h2>

            {/* Description Tagline */}
            <p className="text-xs md:text-base text-neutral-300 font-sans leading-relaxed mb-6">
              &ldquo;Streaming the memories of our super seniors.&rdquo; A sneak peek into the laughter, assignments, chaos, and tears of the graduating class.
            </p>

            {/* Play Trigger */}
            <div className="flex">
              <button
                onClick={onPlayTrailer}
                className="flex items-center gap-3 bg-white hover:bg-accent hover:text-white text-black font-display font-extrabold text-xs md:text-sm px-6 py-3 rounded shadow-lg transition-all duration-300 uppercase tracking-widest hover:scale-105 cursor-pointer"
              >
                <Play size={16} fill="currentColor" />
                Play Trailer
              </button>
            </div>
          </div>

          {/* Pulse Action overlay for the center on mobile */}
          <div className="absolute inset-0 flex lg:hidden items-center justify-center pointer-events-none">
            <div className="bg-accent/80 text-white p-4 rounded-full animate-ping scale-75 opacity-20" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
