"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Episodes", href: "#episodes" },
  { label: "Memories", href: "#memories" },
  { label: "Cast", href: "#cast" },
  { label: "Gallery", href: "#gallery" },
  { label: "Final Message", href: "#final-message" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track scroll position to adjust transparency
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Simple active section highlights
      const scrollPosition = window.scrollY + 100;
      for (const item of navItems) {
        const el = document.querySelector(item.href);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.href.substring(1));
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "bg-primary/80 backdrop-blur-md border-b border-white/5 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
            : "bg-gradient-to-b from-black/80 to-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-3 group"
          >
            {/* SVG Logo F */}
            <div className="w-10 h-10 drop-shadow-[0_0_8px_rgba(229,9,20,0.5)] group-hover:scale-105 transition-transform duration-300">
              <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <defs>
                  <linearGradient id="nav-stem" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff2a35" />
                    <stop offset="100%" stopColor="#96050b" />
                  </linearGradient>
                  <linearGradient id="nav-top" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ff2a35" />
                    <stop offset="100%" stopColor="#b80710" />
                  </linearGradient>
                  <linearGradient id="nav-mid" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#e50914" />
                    <stop offset="100%" stopColor="#7a0307" />
                  </linearGradient>
                </defs>
                <path d="M 50 30 L 80 30 L 80 170 L 50 170 Z" fill="url(#nav-stem)" />
                <path d="M 80 30 L 155 30 L 140 65 L 80 65 Z" fill="url(#nav-top)" />
                <path d="M 80 65 L 110 95 L 80 95 Z" fill="rgba(48,1,3,0.6)" />
                <path d="M 80 90 L 135 90 L 123 120 L 80 120 Z" fill="url(#nav-mid)" />
              </svg>
            </div>
            
            <div className="flex flex-col leading-none">
              <span className="text-xl md:text-2xl font-display font-extrabold text-accent tracking-wider uppercase group-hover:text-red-400 transition-colors duration-300">
                FALCONFLIX
              </span>
              <span className="text-[9px] text-neutral-400 tracking-widest uppercase mt-0.5">
                The Final Season
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-8 font-display font-semibold text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative py-1 transition-colors duration-300 hover:text-white uppercase tracking-wider text-[12px] ${
                      activeSection === item.href.substring(1)
                        ? "text-white"
                        : "text-neutral-400"
                    }`}
                  >
                    {item.label}
                    {activeSection === item.href.substring(1) && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white hover:text-accent transition-colors duration-300"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Slide-Out Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-0 z-35 pt-24 pb-8 px-6 bg-primary/95 backdrop-blur-lg border-b border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.9)] lg:hidden flex flex-col items-center gap-6"
          >
            <ul className="flex flex-col items-center gap-6 font-display font-bold text-lg w-full text-center">
              {navItems.map((item) => (
                <li key={item.href} className="w-full">
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`block py-2 text-sm uppercase tracking-widest transition-colors duration-300 hover:text-accent ${
                      activeSection === item.href.substring(1)
                        ? "text-accent border-b border-accent/20 pb-2"
                        : "text-neutral-300"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
