"use client";

import { useState } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Episodes, { Episode } from "@/components/Episodes";
import FeaturedTrailer from "@/components/FeaturedTrailer";
import Cast from "@/components/Cast";
import Memories from "@/components/Memories";
import Gallery from "@/components/Gallery";
import FinalMessage from "@/components/FinalMessage";
import Footer from "@/components/Footer";
import VideoModal from "@/components/VideoModal";
import BackgroundParticles from "@/components/BackgroundParticles";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalVideoUrl, setModalVideoUrl] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalDescription, setModalDescription] = useState("");

  const openVideoModal = (videoUrl: string, title: string, description: string) => {
    setModalVideoUrl(videoUrl);
    setModalTitle(title);
    setModalDescription(description);
    setModalOpen(true);
  };

  const handlePlayEpisode = (episode: Episode) => {
    openVideoModal(
      episode.videoUrl,
      `Episode ${episode.id}: ${episode.title}`,
      episode.description
    );
  };

  const handlePlayTrailer = () => {
    openVideoModal(
      "/assets/videos/trailer.mp4",
      "FALCONFLIX: The Final Season | Official Trailer",
      "Streaming the memories of our super seniors. A nostalgic compilation of late-night labs, mass bunks, caffeine rushes, and lifelong friendships."
    );
  };

  return (
    <>
      {/* Intro Loader Reveal */}
      {isLoading ? (
        <Loader onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="relative min-h-screen bg-primary text-white overflow-hidden">
          {/* Floating red dust particles */}
          <BackgroundParticles />

          {/* Fixed Glassmorphic Navigation */}
          <Navbar />

          {/* Main Cinematic Sections */}
          <main className="relative z-10 w-full">
            <Hero onWatchTrailer={handlePlayTrailer} />
            <Episodes onPlayEpisode={handlePlayEpisode} />
            <FeaturedTrailer onPlayTrailer={handlePlayTrailer} />
            <Cast />
            <Memories />
            <Gallery />
            <FinalMessage />
          </main>

          {/* Footer Details */}
          <Footer />

          {/* Shared Fullscreen Cinematic Video Modal */}
          <VideoModal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            videoUrl={modalVideoUrl}
            title={modalTitle}
            description={modalDescription}
          />
        </div>
      )}
    </>
  );
}
