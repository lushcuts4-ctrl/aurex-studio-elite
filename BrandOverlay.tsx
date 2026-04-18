import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Cpu, Layers, Monitor, Video, CheckCircle2, Zap } from "lucide-react";

interface BrandOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [complete, setComplete] = useState(false);
  
  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedText(text.slice(0, i));
        i++;
        if (i > text.length) {
          clearInterval(interval);
          setComplete(true);
        }
      }, 10); // Faster typing for longer text
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);

  if (!complete) {
    return (
      <span className="relative">
        {displayedText}
        <motion.span 
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="inline-block w-[2px] h-[1em] bg-accent ml-1 align-middle"
        />
      </span>
    );
  }

  // Once complete, render with highlighted keywords
  const parts = text.split(/(Color Grading|Apple Silicon|Narrative Psychology|Aurex Studio|engineering visual experiences)/g);
  
  return (
    <span>
      {parts.map((part, i) => {
        if (["Color Grading", "Apple Silicon", "Narrative Psychology"].includes(part)) {
          return (
            <span key={i} className="text-blue-400 font-bold drop-shadow-[0_0_8px_rgba(96,165,250,0.6)]">
              {part}
            </span>
          );
        }
        if (part === "Aurex Studio") return <span key={i} className="text-accent font-bold">{part}</span>;
        if (part === "engineering visual experiences") return <span key={i} className="text-white font-medium italic underline decoration-accent/30">{part}</span>;
        return part;
      })}
    </span>
  );
};

export default function BrandOverlay({ isOpen, onClose }: BrandOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
        >
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-[20px]"
          />

          {/* Content Panel */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-full max-w-5xl bg-black border border-white/10 rounded-[40px] overflow-hidden shadow-[0_0_100px_rgba(242,125,38,0.05)] flex flex-col md:flex-row h-[90vh] md:h-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-8 right-8 z-20 p-3 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-accent hover:border-accent/30 transition-all group"
            >
              <X size={20} />
              <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Back to Studio
              </span>
            </button>

            {/* Left Side: Visual/Accent */}
            <div className="hidden md:block w-1/4 bg-gradient-to-br from-zinc-900 to-black p-12 relative overflow-hidden border-r border-white/5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(242,125,38,0.05),transparent_70%)]" />
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-accent mb-8 block">Aurex Studio</span>
                  <h2 className="text-5xl font-serif italic text-white leading-tight">Precision in Every Frame</h2>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-[1px] bg-accent/50" />
                  <p className="text-[10px] uppercase tracking-widest text-white/30 font-medium">Est. 2026 // Cinematic Excellence</p>
                </div>
              </div>
            </div>

            {/* Right Side: Content */}
            <div className="flex-1 p-8 md:p-16 overflow-y-auto">
              <div className="max-w-3xl space-y-16">
                {/* Section 1: Philosophy */}
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-white text-xs uppercase tracking-[0.4em] font-bold mb-6 border-l-2 border-accent pl-4">The Aurex Philosophy</h3>
                  <div className="text-lg md:text-xl font-light leading-relaxed text-white/80">
                    <TypewriterText text="At Aurex Studio, we believe that video editing is not just about cutting clips—it is the digital craft of engineering visual experiences. In an era of short attention spans, we specialize in high-retention storytelling that captures interest within the first three seconds and holds it until the final frame. Our workflow is a fusion of Narrative Psychology and high-stakes cinematic aesthetics, designed specifically to turn casual viewers into dedicated followers and customers." />
                  </div>
                </motion.section>

                {/* Section 2: Color Grading */}
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h3 className="text-white text-xs uppercase tracking-[0.4em] font-bold mb-6 border-l-2 border-accent pl-4">Why Color Grading is the Soul of Our Work</h3>
                  <p className="text-sm md:text-base text-white/60 leading-relaxed">
                    <span className="text-blue-400 font-bold drop-shadow-[0_0_8px_rgba(96,165,250,0.4)]">Color Grading</span> is where a video finds its heartbeat. It is the bridge between a raw recording and a professional masterpiece. We use grading not just for visual appeal, but as a powerful tool for emotional communication. By manipulating light, shadow, and hue, we set the mood—whether it’s the warm, inviting glow of a luxury resort or the sharp, vibrant energy of a high-end commercial. Our expertise ensures visual consistency across all shots, directing the viewer’s eye exactly where it needs to go while providing that "premium film" look that separates elite brands from the rest.
                  </p>
                </motion.section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {/* Section 3: Tech Stack */}
                  <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <h3 className="text-white text-xs uppercase tracking-[0.4em] font-bold mb-6 flex items-center gap-2">
                      <Layers size={14} className="text-accent" /> Professional Tech Stack
                    </h3>
                    <div className="space-y-4">
                      {[
                        { name: 'Adobe Premiere Pro', desc: 'Seamless narrative pacing and precise multi-cam editing.' },
                        { name: 'After Effects', desc: 'Advanced motion graphics, dynamic text overlays, and high-end VFX.' },
                        { name: 'DaVinci Resolve', desc: 'The gold standard for professional color grading and correction.' },
                        { name: 'CapCut (Desktop)', desc: 'Optimized for trending social media formats and fast-paced viral hooks.' }
                      ].map((sw) => (
                        <div key={sw.name} className="group">
                          <div className="flex items-center gap-2 text-[10px] font-bold text-white uppercase tracking-wider mb-1">
                            <CheckCircle2 size={12} className="text-accent" />
                            {sw.name}
                          </div>
                          <p className="text-[10px] text-white/40 leading-tight pl-5">{sw.desc}</p>
                        </div>
                      ))}
                    </div>
                  </motion.section>

                  {/* Section 4: Hardware */}
                  <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <h3 className="text-white text-xs uppercase tracking-[0.4em] font-bold mb-6 flex items-center gap-2">
                      <Cpu size={14} className="text-accent" /> The Power Behind the Edit
                    </h3>
                    <p className="text-xs text-white/60 leading-relaxed">
                      Every project at Aurex Studio is processed on high-performance <span className="text-blue-400 font-bold drop-shadow-[0_0_8px_rgba(96,165,250,0.4)]">Apple Silicon</span> (MacBook Air) hardware. This ensures a lightning-fast 4K workflow, allowing us to handle complex timelines, heavy color nodes, and intricate transitions without compromising on quality or turnaround time.
                    </p>
                    <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-3">
                        <Monitor size={16} className="text-accent" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white">4K Precision Rendering</span>
                      </div>
                    </div>
                  </motion.section>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
