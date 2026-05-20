"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { motion } from "framer-motion";

export interface Episode {
  id: number;
  title: string;
  description: string;
  duration: string;
  poster: string;
  videoUrl: string;
  tag: string;
}

interface EpisodesProps {
  onPlayEpisode: (episode: Episode) => void;
}

const episodesData: Episode[] = [
  {
    id: 1,
    title: "The Beginning",
    description: "Stepping into the CS department for the very first time. Confused faces, heavy bags, and the start of a lifetime bond.",
    duration: "8m 42s",
    poster: "/assets/images/ep1.svg",
    videoUrl: "/assets/videos/ep1.mp4",
    tag: "Trending",
  },
  {
    id: 2,
    title: "Classroom Chaos",
    description: "Mass bunks, proxy attendances, submissions at 11:59 PM, and the legends who survived the toughest labs.",
    duration: "10m 15s",
    poster: "/assets/images/ep2.svg",
    videoUrl: "/assets/videos/ep2.mp4",
    tag: "Fan Favorite",
  },
  {
    id: 3,
    title: "The Promo Shoot",
    description: "Lights, camera, action! Behind the lens as the department prepares their epic farewell trailers.",
    duration: "6m 50s",
    poster: "/assets/images/ep3.svg",
    videoUrl: "/assets/videos/ep3.mp4",
    tag: "New Release",
  },
  {
    id: 4,
    title: "Unforgettable Memories",
    description: "From college fests to late-night tea stalls, capturing the spontaneous trips and laughter that defined our years.",
    duration: "12m 30s",
    poster: "/assets/images/ep4.svg",
    videoUrl: "/assets/videos/ep4.mp4",
    tag: "Most Emotional",
  },
  {
    id: 5,
    title: "Behind The Scenes",
    description: "Outtakes, bloopers, secret recordings, and what actually went down during project reviews and lab tests.",
    duration: "9m 10s",
    poster: "/assets/images/ep5.svg",
    videoUrl: "/assets/videos/ep5.mp4",
    tag: "Bloopers",
  },
  {
    id: 6,
    title: "The Final Goodbye",
    description: "Emotional final messages from professors, teary hugs, class photos, and signing off from Falcon Forum.",
    duration: "15m 00s",
    poster: "/assets/images/ep6.svg",
    videoUrl: "/assets/videos/ep6.mp4",
    tag: "Final Episode",
  },
];

export default function Episodes({ onPlayEpisode }: EpisodesProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="episodes" className="relative py-20 px-6 md:px-12 bg-primary select-none overflow-hidden">
      {/* Red ambient spotlight */}
      <div className="absolute top-0 left-1/4 w-96 h-96 ambient-red-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Category Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-widest text-accent font-bold">Watch Next</span>
            <span className="text-xs text-neutral-600">/</span>
            <span className="text-xs text-neutral-400">Class of 2026 Specials</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-wide uppercase text-white">
            FalconFlix Originals <span className="text-neutral-500 font-medium">| The Journey</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          {/* Scroll Left Button */}
          {showLeftArrow && (
            <button
              onClick={() => handleScroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 bg-black/80 hover:bg-accent border border-neutral-800 text-white p-3 rounded-full hover:scale-110 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl cursor-pointer"
              aria-label="Scroll Left"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          {/* Scroll Right Button */}
          {showRightArrow && (
            <button
              onClick={() => handleScroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 bg-black/80 hover:bg-accent border border-neutral-800 text-white p-3 rounded-full hover:scale-110 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl cursor-pointer"
              aria-label="Scroll Right"
            >
              <ChevronRight size={20} />
            </button>
          )}

          {/* Horizontal Scroller */}
          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-6 overflow-x-auto py-4 px-2 scroll-smooth hide-scrollbar snap-x snap-mandatory"
          >
            {episodesData.map((episode, idx) => (
              <motion.div
                key={episode.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex-none w-[280px] md:w-[350px] snap-start"
              >
                <div className="glass-card rounded-xl overflow-hidden border border-neutral-800 group/card hover:border-accent/40 transition-all duration-500 shadow-lg relative flex flex-col h-full hover:shadow-[0_10px_30px_rgba(229,9,20,0.15)]">
                  {/* Poster Thumbnail */}
                  <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
                    <img
                      src={episode.poster}
                      alt={episode.title}
                      className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-100 group-hover/card:via-black/40 transition-all duration-300" />

                    {/* Tag Badge */}
                    <span className="absolute top-3 left-3 bg-accent text-[9px] font-display font-extrabold uppercase px-2 py-0.5 rounded tracking-widest text-white">
                      {episode.tag}
                    </span>

                    {/* Play Button Overlay */}
                    <button
                      onClick={() => onPlayEpisode(episode)}
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all duration-300 bg-black/40 cursor-pointer"
                      aria-label={`Play ${episode.title}`}
                    >
                      <div className="bg-accent hover:bg-accent-hover text-white p-4 rounded-full scale-75 group-hover/card:scale-100 transition-all duration-500 shadow-lg shadow-accent/40">
                        <Play size={24} fill="currentColor" className="translate-x-0.5" />
                      </div>
                    </button>

                    {/* Duration Label */}
                    <span className="absolute bottom-3 right-3 bg-black/70 text-[10px] text-neutral-300 px-1.5 py-0.5 rounded font-mono border border-white/5">
                      {episode.duration}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="p-5 flex flex-col flex-grow justify-between bg-gradient-to-b from-transparent to-black/20">
                    <div>
                      <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-1">
                        Episode {episode.id}
                      </span>
                      <h3 className="text-lg font-display font-extrabold tracking-wide text-white mb-2 group-hover/card:text-accent transition-colors duration-300">
                        {episode.title}
                      </h3>
                      <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3">
                        {episode.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-neutral-900 flex items-center justify-between">
                      <span className="text-[10px] text-neutral-500 uppercase tracking-wider">
                        FalconFlix Original
                      </span>
                      <button
                        onClick={() => onPlayEpisode(episode)}
                        className="text-[10px] text-white hover:text-accent font-display font-bold uppercase tracking-wider transition-colors duration-300 cursor-pointer"
                      >
                        Play Now &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
