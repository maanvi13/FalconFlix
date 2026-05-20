"use client";

import { Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollTop = () => {
    const target = document.getElementById("home");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-primary border-t border-neutral-900 py-12 px-6 md:px-12 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Brand details */}
        <div className="flex flex-col items-center md:items-start leading-none text-center md:text-left">
          <span className="text-lg md:text-xl font-display font-extrabold text-accent tracking-wider uppercase">
            FALCONFLIX
          </span>
          <span className="text-[10px] text-neutral-500 tracking-widest uppercase mt-1">
            The Final Season &copy; 2026
          </span>
        </div>

        {/* Creator signature */}
        <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-sans tracking-wide">
          <span>Made with</span>
          <Heart size={14} className="text-accent animate-pulse fill-accent" />
          <span>by</span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-neutral-200 hover:text-accent transition-colors duration-300 underline underline-offset-4"
          >
            Maanvi
          </a>
        </div>

        {/* Social Icons & Back to Top */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-accent hover:scale-110 transition-all duration-300"
              aria-label="Instagram Link"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-accent hover:scale-110 transition-all duration-300"
              aria-label="Github Link"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-accent hover:scale-110 transition-all duration-300"
              aria-label="Linkedin Link"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
          </div>

          <span className="w-[1px] h-4 bg-neutral-800 hidden md:block" />

          {/* Scroll Top Button */}
          <button
            onClick={handleScrollTop}
            className="bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-800 p-2.5 rounded-full hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg"
            aria-label="Back to Top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
