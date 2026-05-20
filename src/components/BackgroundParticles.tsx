"use client";

import { useEffect, useRef } from "react";

export default function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      fadeSpeed: number;
      color: string;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const maxParticles = 40; // Maintain performance on mobile

    const createParticle = (initialY = false) => {
      const size = Math.random() * 3 + 1;
      return {
        x: Math.random() * canvas.width,
        y: initialY ? Math.random() * canvas.height : canvas.height + 10,
        size,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: -(Math.random() * 0.5 + 0.2), // Move upwards
        opacity: Math.random() * 0.5 + 0.1,
        fadeSpeed: Math.random() * 0.002 + 0.001,
        color: `rgba(229, 9, 20, ${Math.random() * 0.4 + 0.1})`, // Darker/Lighter crimson glow
      };
    };

    // Populate initial particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        
        // Add shadow/glow effect to particles
        ctx.shadowBlur = 12;
        ctx.shadowColor = "rgba(229, 9, 20, 0.8)";
        
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow blur for clean clear

        // Update positions
        p.x += p.speedX;
        p.y += p.speedY;

        // Warp horizontal positions if they go off screen
        if (p.x < 0) p.x = canvas.width;
        else if (p.x > canvas.width) p.x = 0;

        // Respawn if off-screen (top)
        if (p.y < -10) {
          particles[i] = createParticle(false);
        }
      }

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
