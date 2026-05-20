"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Play } from "lucide-react";

export default function FinalMessage() {
  const [showCredits, setShowCredits] = useState(false);

  const creditsList = [
    { section: "DIRECTORS OF CHAOS", names: ["Aarav Sharma", "Neha Patel"] },
    { section: "LEAD PROGRAMMERS", names: ["Vikram Malhotra", "Kriti Sen"] },
    { section: "ASSIGNMENT SURVIVORS", names: ["Rohan Das", "Kabir Singh", "Simran Kaur", "Dev Dixit"] },
    { section: "LAST BENCH MAJESTIES", names: ["Rahul Verma", "Sneha Roy", "Ishaan Ali", "Tina Dsouza"] },
    { section: "SPECIAL THANKS", names: ["Falcon Forum", "The Computer Science Faculty", "Late Night Coffee Machines", "StackOverflow Contributor Community"] },
    { section: "PRODUCER", names: ["Class of 2026", "Falcon Forum"] },
  ];

  return (
    <section id="final-message" className="py-24 px-6 md:px-12 bg-gradient-to-b from-secondary to-primary relative overflow-hidden flex flex-col items-center">
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          {/* Heart Icon Badge */}
          <motion.div
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-accent mb-6"
          >
            <Heart size={44} fill="currentColor" className="drop-shadow-[0_0_15px_rgba(229,9,20,0.6)]" />
          </motion.div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-wide uppercase text-white mb-6">
            BEFORE THE <span className="text-accent drop-shadow-[0_0_15px_rgba(229,9,20,0.4)]">CREDITS ROLL...</span>
          </h2>

          {/* Final Emotional Tagline */}
          <p className="text-lg md:text-2xl text-neutral-200 font-sans tracking-wide leading-relaxed max-w-3xl mb-12 drop-shadow-sm">
            &ldquo;Thank you for being the most unforgettable chapter of our college life. Though this season ends here, your memories will continue streaming forever.&rdquo;
          </p>

          {/* Credits Toggle Button */}
          <button
            onClick={() => setShowCredits(!showCredits)}
            className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-800 px-6 py-3 rounded-full hover:scale-105 transition-all duration-300 font-display font-bold uppercase tracking-wider text-xs cursor-pointer shadow-lg"
          >
            <Play size={12} fill="currentColor" className="rotate-90" />
            {showCredits ? "Hide Credits" : "Roll Farewell Credits"}
          </button>
        </motion.div>
      </div>

      {/* Cinematic Rolling Credits Overlay / Container */}
      <AnimatePresence>
        {showCredits && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="w-full max-w-2xl mt-12 bg-black/60 rounded-2xl border border-neutral-900 overflow-hidden relative"
          >
            {/* Ambient mask */}
            <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-secondary to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-secondary to-transparent z-10 pointer-events-none" />

            <div className="p-8 md:p-12 relative flex flex-col items-center">
              {/* Credit scroller container */}
              <div className="w-full text-center space-y-8 animate-[scroll-vertical_20s_linear_infinite] py-16">
                
                <div className="mb-4">
                  <span className="text-[10px] text-accent uppercase tracking-widest block font-bold">In Loving Memory Of</span>
                  <span className="text-2xl font-display font-black text-white tracking-widest uppercase">THE FINAL SEASON</span>
                </div>

                {creditsList.map((credit, idx) => (
                  <div key={idx} className="space-y-2">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest block font-mono">
                      {credit.section}
                    </span>
                    <div className="space-y-1">
                      {credit.names.map((name, nameIdx) => (
                        <span
                          key={nameIdx}
                          className="text-sm md:text-base font-display font-bold text-neutral-200 block tracking-wide"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="pt-12 border-t border-neutral-900 w-full text-center">
                  <span className="text-[10px] text-neutral-600 uppercase tracking-widest block mb-2">Signed off by</span>
                  <span className="text-base font-display font-extrabold text-accent tracking-widest uppercase">
                    FALCON FORUM CLASS OF 2026
                  </span>
                  <span className="text-[10px] text-neutral-500 block mt-2">
                    &copy; 2026. All memories registered.
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
