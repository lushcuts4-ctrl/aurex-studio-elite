import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Instagram } from "lucide-react";
import { useAudio } from "../lib/SoundContext";

const PROJECTS = [
  {
    id: "eight-asian",
    title: "Eight Asian Restobar",
    image: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=1080",
    link: "https://www.instagram.com/reels/C5_x_x_x_x_x/"
  },
  {
    id: "vaseline",
    title: "Vaseline Cloud Soft",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1080",
    link: "https://www.instagram.com/reels/C5_y_y_y_y_y/"
  },
  {
    id: "a-frame",
    title: "A-frame Resort",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1080",
    link: "https://www.instagram.com/reels/C5_z_z_z_z_z/"
  }
];

interface ParallaxCardProps {
  project: typeof PROJECTS[0];
  index: number;
  key?: React.Key;
}

function ParallaxCard({ project, index }: ParallaxCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { playHover, playClick } = useAudio();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax effect: image moves slower than the container
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      onMouseEnter={playHover}
      className="relative group"
    >
      {/* 3D Glow Effect behind card */}
      <div className="absolute -inset-4 bg-accent/20 rounded-[60px] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />

      {/* Phone Mockup Container */}
      <a
        href={project.link}
        target="_blank"
        rel="noreferrer"
        onClick={playClick}
        className="relative block aspect-[9/16] rounded-[48px] overflow-hidden border-[8px] border-zinc-900 bg-black shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
      >
        {/* Parallax Background Image */}
        <motion.div 
          style={{ y }}
          className="absolute inset-0 w-full h-[130%] -top-[15%]"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
        </motion.div>

        {/* Bezel/Inner Border */}
        <div className="absolute inset-0 rounded-[40px] border border-white/10 pointer-events-none z-20" />

        {/* Instagram Logo (Bottom Right) */}
        <div className="absolute bottom-8 right-8 z-30">
          <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/60 group-hover:text-white group-hover:scale-110 transition-all duration-500">
            <Instagram size={20} strokeWidth={1.5} />
          </div>
        </div>

        {/* Glassmorphism Hover Overlay */}
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 backdrop-blur-[1px] transition-opacity duration-500 z-10" />
      </a>

      {/* Project Label (Optional, but adds to premium feel) */}
      <div className="mt-8 text-center">
        <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {project.title}
        </span>
      </div>
    </motion.div>
  );
}

export default function ParallaxShowcase() {
  return (
    <section className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Atmospheric Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block"
          >
            Cinematic Motion
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-medium text-white"
          >
            The <span className="italic">Parallax</span> Series
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {PROJECTS.map((project, index) => (
            <ParallaxCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
