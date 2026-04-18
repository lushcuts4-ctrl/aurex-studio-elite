import { Project } from "../types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { CheckCircle2, User, FileText, ArrowRight, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl bg-zinc-950 border-white/5 p-0 overflow-hidden rounded-[40px] shadow-[0_0_100px_rgba(242,125,38,0.1)]">
        <div className="grid md:grid-cols-2 h-full max-h-[90vh] overflow-y-auto">
          {/* Image Section */}
          <div className="relative aspect-square md:aspect-auto h-full bg-black overflow-hidden group min-h-[400px]">
            <motion.img
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 pointer-events-none" />
            
            <div className="absolute bottom-10 left-10 right-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Badge variant="outline" className="text-[10px] uppercase tracking-[0.3em] border-accent/30 text-accent bg-accent/5 mb-4 px-4 py-1">
                  {project.category}
                </Badge>
                <h2 className="text-4xl md:text-5xl font-serif font-medium text-white leading-tight">
                  {project.title.split(' ').map((word, i) => (
                    <span key={i} className={i % 2 === 1 ? 'italic' : ''}>{word} </span>
                  ))}
                </h2>
              </motion.div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8 md:p-16 flex flex-col h-full bg-zinc-950 relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] rounded-full -mr-32 -mt-32 pointer-events-none" />
            
            <div className="relative z-10 flex-1 space-y-12">
              <section>
                <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent mb-6 flex items-center gap-2">
                  <div className="w-8 h-[1px] bg-accent/30" /> Overview
                </h4>
                <p className="text-lg md:text-xl font-light leading-relaxed text-white/80">
                  {project.description}
                </p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <section>
                  <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/40 mb-6 flex items-center gap-2">
                    <User size={14} className="text-accent" /> Client
                  </h4>
                  <p className="text-lg font-serif italic text-white/90">{project.client}</p>
                </section>

                <section>
                  <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/40 mb-6 flex items-center gap-2">
                    <FileText size={14} className="text-accent" /> Deliverables
                  </h4>
                  <div className="space-y-3">
                    {project.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-xs text-white/60 uppercase tracking-widest font-medium">
                        <CheckCircle2 size={14} className="text-accent/60" />
                        {item}
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/5 relative z-10">
              <a 
                href="https://wa.me/918303403819" 
                target="_blank" 
                rel="noreferrer"
                className="group w-full bg-white text-black py-6 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 hover:bg-accent hover:text-white transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.05)]"
              >
                Inquire About Similar Project
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
              </a>
              <p className="text-center mt-6 text-[9px] uppercase tracking-[0.3em] text-white/20 font-bold">
                Direct Response within 24 Hours
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
