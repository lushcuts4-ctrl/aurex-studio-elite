import React from "react";
import { motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import { useAudio } from "../lib/SoundContext";

export default function SoundToggle() {
  const { isMuted, setIsMuted } = useAudio();

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setIsMuted(!isMuted)}
      className="fixed bottom-6 left-6 z-[100] p-3 glass rounded-full border border-white/10 text-white/60 hover:text-accent hover:border-accent/30 transition-all duration-300 shadow-2xl group"
      aria-label={isMuted ? "Unmute sounds" : "Mute sounds"}
    >
      {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      
      {/* Tooltip */}
      <span className="absolute left-full ml-4 px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-md text-[9px] uppercase tracking-widest font-bold text-white opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
        {isMuted ? "Sounds Off" : "Sounds On"}
      </span>
    </motion.button>
  );
}
