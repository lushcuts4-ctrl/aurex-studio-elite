import { motion } from "motion/react";
import { Project } from "../types";
import { ArrowUpRight } from "lucide-react";
import { useAudio } from "../lib/SoundContext";

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: (project: Project) => void;
  key?: string;
}

export default function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  const { playHover, playClick } = useAudio();

  const handleClick = () => {
    playClick();
    onClick(project);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleClick}
      onMouseEnter={playHover}
      className="group relative aspect-[4/5] overflow-hidden rounded-[32px] cursor-pointer bg-zinc-900"
    >
      <motion.img
        src={project.imageUrl}
        alt={project.title}
        className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <div className="overflow-hidden">
          <motion.span 
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-3 block"
          >
            {project.category}
          </motion.span>
        </div>
        
        <div className="flex items-end justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-2xl md:text-3xl font-serif font-medium text-white leading-tight group-hover:text-accent transition-colors duration-500">
              {project.title}
            </h3>
          </div>
          
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
      
      {/* Border Overlay */}
      <div className="absolute inset-0 border border-white/5 group-hover:border-accent/30 transition-colors duration-500 rounded-[32px] pointer-events-none" />
    </motion.div>
  );
}
