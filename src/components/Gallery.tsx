"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

interface GalleryImage {
  id: number;
  url: string;
  caption: string;
  category: string;
}

const galleryData: GalleryImage[] = [
  {
    id: 1,
    url: "/assets/images/gal1.svg",
    caption: "Scribbling secret drawings on the lab whiteboard.",
    category: "Labs",
  },
  {
    id: 2,
    url: "/assets/images/gal2.svg",
    caption: "Sleepless hours of coding before the major project submission.",
    category: "Exam Prep",
  },
  {
    id: 3,
    url: "/assets/images/gal3.svg",
    caption: "The standard group selfie at our favorite cafeteria table.",
    category: "Hangouts",
  },
  {
    id: 4,
    url: "/assets/images/gal4.svg",
    caption: "Cheering at the top of our lungs during the sports meet.",
    category: "Sports",
  },
  {
    id: 5,
    url: "/assets/images/gal5.svg",
    caption: "Writing messages on white t-shirts on the very last day.",
    category: "Classroom",
  },
  {
    id: 6,
    url: "/assets/images/gal6.svg",
    caption: "Midnight pizza party at the hostel while fixing compilation bugs.",
    category: "Hangouts",
  },
  {
    id: 7,
    url: "/assets/images/gal7.svg",
    caption: "Shouting slogans in the library during group study sessions.",
    category: "Labs",
  },
  {
    id: 8,
    url: "/assets/images/gal8.svg",
    caption: "Silly doodles carved on the back benches of room 302.",
    category: "Classroom",
  },
  {
    id: 9,
    url: "/assets/images/gal9.svg",
    caption: "Watching the rain fall from the college corridors.",
    category: "Hangouts",
  },
];

export default function Gallery() {
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section id="gallery" className="py-20 px-6 md:px-12 bg-primary relative overflow-hidden">
      {/* Background ambient spotlight */}
      <div className="absolute top-0 right-1/4 w-96 h-96 ambient-red-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-widest text-accent font-bold">Behind The Scenes</span>
            <span className="text-xs text-neutral-600">/</span>
            <span className="text-xs text-neutral-400">Captured Moments</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-wide uppercase text-white">
            THE GALLERY GRID <span className="text-neutral-500 font-medium">| Highlights</span>
          </h2>
        </div>

        {/* Masonry Layout Container */}
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {galleryData.map((img) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onClick={() => setActiveImage(img)}
              className="break-inside-avoid relative rounded-xl overflow-hidden border border-neutral-800 hover:border-accent/40 transition-all duration-300 group shadow-lg cursor-pointer bg-neutral-900"
            >
              <img
                src={img.url}
                alt={img.caption}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Hover Cinematic Lighting Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />
              
              {/* Overlay elements */}
              <div className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 backdrop-blur-sm border border-white/5">
                <ZoomIn size={16} />
              </div>

              <div className="absolute bottom-0 inset-x-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350 pointer-events-none">
                <span className="text-[9px] font-mono text-accent uppercase tracking-wider block mb-1">
                  {img.category}
                </span>
                <p className="text-xs font-sans text-white leading-relaxed">
                  {img.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImage(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm cursor-pointer"
            />

            {/* Content Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-3xl w-full bg-secondary rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl flex flex-col z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-4 right-4 z-20 bg-black/60 text-white hover:text-accent p-2 rounded-full backdrop-blur-sm border border-white/5 hover:scale-110 transition-all duration-300"
                aria-label="Close Lightbox"
              >
                <X size={18} />
              </button>

              {/* Lightbox Image */}
              <div className="relative w-full max-h-[70vh] bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={activeImage.url}
                  alt={activeImage.caption}
                  className="w-full h-auto object-contain max-h-[70vh]"
                />
              </div>

              {/* Lightbox Details */}
              <div className="p-6 border-t border-neutral-900 bg-gradient-to-t from-black to-secondary">
                <span className="bg-accent/10 border border-accent/30 text-accent font-display text-[9px] tracking-wider uppercase px-2 py-0.5 rounded font-bold inline-block mb-2">
                  {activeImage.category}
                </span>
                <p className="text-sm md:text-base text-neutral-200 leading-relaxed">
                  {activeImage.caption}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
