import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";

export default function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    if (!isNaN(percent)) {
      setSliderPos(percent);
    }
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (isDragging) handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientX);
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging) handleMove(e.touches[0].clientX);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("touchmove", handleTouchMove);
    }
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section className="py-32 px-6 bg-black overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block"
          >
            The Transformation
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-medium text-white"
          >
            Raw to <span className="italic">Masterpiece</span>
          </motion.h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Professional Monitor Frame */}
          <div className="relative bg-[#1a1a1a] p-4 md:p-8 rounded-[40px] shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5">
            {/* Top Bezel Detail */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2 items-center opacity-20">
              <div className="w-1 h-1 rounded-full bg-white" />
              <div className="w-8 h-1 rounded-full bg-white/20" />
              <div className="w-1 h-1 rounded-full bg-white" />
            </div>

            <div 
              ref={containerRef}
              className="relative aspect-video rounded-[20px] overflow-hidden cursor-ew-resize select-none shadow-inner touch-none"
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
            >
              {/* Final Masterpiece (Background) */}
              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1920" 
                  alt="Final Masterpiece"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-8 right-8 z-20">
                  <div className="glass px-6 py-3 rounded-full border border-accent/30 shadow-[0_0_20px_rgba(242,125,38,0.2)]">
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent">Aurex Graded</span>
                  </div>
                </div>
              </div>

              {/* Raw Footage (Foreground with Clip) */}
              <div 
                className="absolute inset-0 z-10"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1920" 
                  alt="Raw Footage"
                  className="w-full h-full object-cover grayscale brightness-110 contrast-75 saturate-50"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-8 left-8 z-20">
                  <div className="glass px-6 py-3 rounded-full border border-white/10">
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/40">Raw Footage</span>
                  </div>
                </div>
              </div>

              {/* Draggable Handle */}
              <div 
                className="absolute top-0 bottom-0 z-30 w-[2px] bg-accent/50 backdrop-blur-sm cursor-ew-resize"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-black/80 backdrop-blur-md border border-accent/50 rounded-full shadow-[0_0_30px_rgba(242,125,38,0.3)] flex items-center justify-center group">
                  <div className="flex gap-1.5">
                    <motion.div 
                      animate={{ height: isDragging ? [16, 24, 16] : 16 }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="w-[2px] bg-accent rounded-full" 
                    />
                    <motion.div 
                      animate={{ height: isDragging ? [24, 16, 24] : 24 }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="w-[2px] bg-accent rounded-full" 
                    />
                    <motion.div 
                      animate={{ height: isDragging ? [16, 24, 16] : 16 }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="w-[2px] bg-accent rounded-full" 
                    />
                  </div>
                  
                  {/* Arrows */}
                  <div className="absolute -left-8 text-accent/40 group-hover:text-accent transition-colors">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                  </div>
                  <div className="absolute -right-8 text-accent/40 group-hover:text-accent transition-colors">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Monitor Stand Shadow */}
          <div className="w-1/2 h-4 bg-black/40 blur-xl mx-auto mt-[-20px] rounded-full" />
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 text-white/40 text-sm font-light tracking-wide max-w-lg mx-auto"
        >
          Drag the slider to witness the Aurex Standard of color science and visual enhancement.
        </motion.p>
      </div>
    </section>
  );
}
