import React from "react";
import { motion } from "motion/react";

const SERVICES = [
  "Color Grading",
  "VFX",
  "Motion Graphics",
  "4K Editing",
  "Sound Design",
  "Cinematic Reels",
  "Brand Storytelling",
  "Wedding Cinematic",
  "YouTube Content",
  "Advertisements"
];

export default function ServiceTicker() {
  const tickerItems = [...SERVICES, ...SERVICES];

  return (
    <section className="py-16 bg-black relative overflow-hidden border-y border-white/5">
      {/* Cinematic Film Strip Frame */}
      <div className="absolute top-0 left-0 right-0 h-4 flex justify-between px-4 opacity-10">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="w-2 h-2 bg-white rounded-sm" />
        ))}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-4 flex justify-between px-4 opacity-10">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="w-2 h-2 bg-white rounded-sm" />
        ))}
      </div>

      {/* Blurred Edge Effect (Gradient Mask) */}
      <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      <div className="relative flex overflow-hidden py-4">
        <div className="flex whitespace-nowrap gap-16 items-center animate-marquee">
          {tickerItems.map((service, index) => (
            <div key={index} className="flex items-center gap-16">
              <span className="text-white/40 text-xs md:text-sm font-bold uppercase tracking-[0.5em] hover:text-accent transition-colors cursor-default">
                {service}
              </span>
              <div className="w-2 h-2 rounded-full bg-accent/20" />
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}} />
    </section>
  );
}
