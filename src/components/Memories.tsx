"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Memory {
  id: number;
  title: string;
  caption: string;
  image: string;
}

const memoriesData: Memory[] = [
  {
    id: 1,
    title: "Late Night Code Marathons",
    caption: "Tons of red bull, endless bugs, and the joy of seeing 'Build Succeeded' at 4:00 AM.",
    image: "/assets/images/mem1.svg",
  },
  {
    id: 2,
    title: "The Tea Stall Debates",
    caption: "Solving life's greatest mysteries over a hot cup of cutting chai right outside the college gates.",
    image: "/assets/images/mem2.svg",
  },
  {
    id: 3,
    title: "Mass Bunks & Bribes",
    caption: "Convincing the entire class to leave the lecture hall, only to realize the professor saw us leave.",
    image: "/assets/images/mem3.svg",
  },
  {
    id: 4,
    title: "The College Fest Triumph",
    caption: "Winning the department trophy after weeks of sleepless planning and teamwork.",
    image: "/assets/images/mem4.svg",
  },
  {
    id: 5,
    title: "The Last Exam Bell",
    caption: "Tossing our exam boards in the air, realizing a chapter of our life has officially concluded.",
    image: "/assets/images/mem5.svg",
  },
];

export default function Memories() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % memoriesData.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + memoriesData.length) % memoriesData.length);
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      transition: { duration: 0.6, ease: "easeIn" as const },
    }),
  };

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000); // Auto-scroll every 6 seconds

    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <section id="memories" className="py-20 px-6 md:px-12 bg-secondary relative overflow-hidden">
      {/* Glow Effect in the background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="text-[10px] uppercase tracking-widest text-accent font-bold">Nostalgia</span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold uppercase tracking-wide text-white mt-1 mb-3">
            MEMORIES IN SLIDES <span className="text-neutral-500 font-medium">| The Photo Album</span>
          </h2>
          <p className="text-sm text-neutral-400 max-w-md mx-auto leading-relaxed">
            Relive the best snapshots from our years inside and outside the classroom.
          </p>
        </div>

        {/* Carousel Slide Container */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-2xl border border-neutral-800 bg-black flex items-center justify-center">
          {/* Slides */}
          <div className="absolute inset-0 z-0">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 w-full h-full"
              >
                {/* Background Image */}
                <img
                  src={memoriesData[currentIndex].image}
                  alt={memoriesData[currentIndex].title}
                  className="w-full h-full object-cover filter brightness-[0.4]"
                  loading="lazy"
                />

                {/* Left/Right Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-4 z-20 bg-black/60 hover:bg-accent border border-neutral-800 text-white p-3 rounded-full hover:scale-110 transition-all duration-300 shadow-xl cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-4 z-20 bg-black/60 hover:bg-accent border border-neutral-800 text-white p-3 rounded-full hover:scale-110 transition-all duration-300 shadow-xl cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight size={20} />
          </button>

          {/* Caption Overlay */}
          <div className="absolute bottom-10 left-10 right-10 z-10 max-w-xl text-left pointer-events-none">
            <motion.div
              key={`caption-${currentIndex}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-accent mb-2">
                <Quote size={28} className="opacity-40" />
              </div>
              <h3 className="text-xl md:text-3xl font-display font-extrabold text-white uppercase tracking-wide mb-2 drop-shadow-md">
                {memoriesData[currentIndex].title}
              </h3>
              <p className="text-xs md:text-base text-neutral-300 leading-relaxed font-sans drop-shadow-md">
                {memoriesData[currentIndex].caption}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Page Dots Indicators */}
        <div className="flex justify-center gap-3 mt-6">
          {memoriesData.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                index === currentIndex ? "w-8 bg-accent" : "w-2 bg-neutral-800 hover:bg-neutral-600"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
