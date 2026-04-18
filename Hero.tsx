import { motion, useScroll, useTransform } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useAudio } from "../lib/SoundContext";
import SplineBackground from "./SplineBackground";
import { useRef } from "react";

export default function Hero() {
  const { playHover } = useAudio();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-black">
      {/* Cinematic 3D Background */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <SplineBackground />
      </motion.div>
      
      {/* Ambient Light Effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none" />

      <motion.div
        style={{ opacity }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-6xl relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ delay: 0.2, duration: 1 }}
          className="inline-block mb-12 text-[10px] uppercase font-bold text-accent/80"
        >
          The Aurex Standard // Est. 2026
        </motion.div>
        
        <h1 className="text-6xl md:text-[10rem] font-serif italic font-medium leading-[0.9] mb-12 tracking-tighter text-white">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="block"
          >
            Engineering
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="block text-accent"
          >
            Visual
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="block text-white/20"
          >
            Experiences.
          </motion.span>
        </h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-white/40 text-sm md:text-lg max-w-xl mx-auto mb-16 font-light leading-relaxed tracking-widest uppercase"
        >
          Premium video engineering for those who demand the absolute best. 
          Crafting visual masterpieces that define your legacy.
        </motion.p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <motion.a
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={playHover}
            href="#contact"
            className="group relative px-12 py-6 bg-white text-black rounded-full font-bold uppercase tracking-[0.3em] text-[10px] overflow-hidden transition-all duration-500"
          >
            <span className="relative z-10">Get a Quote</span>
            <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </motion.a>
          
          <motion.a
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={playHover}
            href="#work"
            className="px-12 py-6 border border-white/10 rounded-full font-bold uppercase tracking-[0.3em] text-[10px] text-white hover:bg-white/5 transition-all duration-500"
          >
            View Portfolio
          </motion.a>
        </div>
      </motion.div>

      {/* Pulsating Scroll Down Arrow */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: [0.2, 0.6, 0.2],
          y: [0, 10, 0]
        }}
        transition={{ 
          delay: 2,
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 cursor-pointer z-20"
        onClick={() => (window as any).lenis?.scrollTo('#work')}
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
        <span className="text-[8px] uppercase tracking-[0.6em] text-white/30 font-bold">Scroll</span>
      </motion.div>
    </section>
  );
}
