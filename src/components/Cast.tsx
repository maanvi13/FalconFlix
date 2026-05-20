"use client";

import { motion } from "framer-motion";

interface Senior {
  id: number;
  name: string;
  role: string;
  quote: string;
  photo: string;
}

const seniorsData: Senior[] = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Main Character Energy",
    quote: "Always late for the lecture, but first in the project reviews.",
    photo: "/assets/images/cast1.svg",
  },
  {
    id: 2,
    name: "Neha Patel",
    role: "Chaos Coordinator",
    quote: "Organized all mass bunks and department trips. Flawlessly.",
    photo: "/assets/images/cast2.svg",
  },
  {
    id: 3,
    name: "Vikram Malhotra",
    role: "Last Bench Legend",
    quote: "Backbencher by birth, debugger by choice. Code compiled on luck.",
    photo: "/assets/images/cast3.svg",
  },
  {
    id: 4,
    name: "Rohan Das",
    role: "Assignment Survivor",
    quote: "Finished 8 semesters of homework at 11:58 PM. Legend.",
    photo: "/assets/images/cast4.svg",
  },
  {
    id: 5,
    name: "Kriti Sen",
    role: "Debugging Specialist",
    quote: "Could spot a missing semicolon from across the classroom.",
    photo: "/assets/images/cast5.svg",
  },
  {
    id: 6,
    name: "Kabir Singh",
    role: "Coffee Powered Coder",
    quote: "Turned caffeine into code and sleep deprivation into degrees.",
    photo: "/assets/images/cast6.svg",
  },
];

export default function Cast() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring" as const, damping: 20, stiffness: 100 }
    },
  };

  return (
    <section id="cast" className="py-20 px-6 md:px-12 bg-primary relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 ambient-red-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="text-[10px] uppercase tracking-widest text-accent font-bold">The Crew</span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold uppercase tracking-wide text-white mt-1 mb-3">
            MEET THE CAST <span className="text-neutral-500 font-medium">| Class of 2026</span>
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl mx-auto leading-relaxed">
            The legends, the survivors, and the main characters who starred in the 4-year long series of Falcon Forum.
          </p>
        </div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {seniorsData.map((senior) => (
            <motion.div
              key={senior.id}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              {/* Senior Card Container */}
              <div className="glass-card rounded-2xl overflow-hidden border border-neutral-800 hover:border-accent/40 transition-all duration-500 shadow-xl relative flex flex-col h-full hover:shadow-[0_15px_30px_rgba(229,9,20,0.1)]">
                
                {/* Profile Portrait */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-900">
                  <img
                    src={senior.photo}
                    alt={senior.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    loading="lazy"
                  />
                  {/* Dark shading gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-60 group-hover:opacity-30 transition-all duration-300" />
                </div>

                {/* Info Text */}
                <div className="p-4 flex flex-col justify-between flex-grow bg-gradient-to-b from-transparent to-black/35">
                  <div className="mb-2">
                    <h3 className="text-base font-display font-extrabold text-white tracking-wide leading-snug group-hover:text-accent transition-colors duration-300">
                      {senior.name}
                    </h3>
                    
                    {/* Role Label */}
                    <span className="text-[10px] font-mono text-accent uppercase tracking-wider block mt-1">
                      {senior.role}
                    </span>
                  </div>

                  {/* Character Quote */}
                  <p className="text-[11px] text-neutral-400 leading-relaxed italic border-l-2 border-neutral-800 pl-2 group-hover:border-accent/30 transition-colors duration-300">
                    &ldquo;{senior.quote}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
