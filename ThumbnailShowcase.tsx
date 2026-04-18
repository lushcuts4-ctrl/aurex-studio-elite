import React from "react";
import { motion } from "motion/react";
import { TrendingUp, Mail, Trash2, DollarSign, Share2, Linkedin, HelpCircle, Trophy } from "lucide-react";

export default function ThumbnailShowcase() {
  return (
    <section className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(242,125,38,0.03),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-32">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-[10px] uppercase tracking-[0.6em] font-bold mb-12 block"
          >
            Conversion Engineering
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-serif font-medium leading-[0.9] text-white tracking-tighter"
          >
            The Science of <br />
            <span className="italic text-white/20">Attention.</span>
          </motion.h2>
        </div>

        {/* The Grid Container */}
        <div className="relative group max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Cell: TOP-LEFT */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-zinc-900 group/cell"
            >
              <img 
                src="https://picsum.photos/seed/discarded/1200/900" 
                alt="Discarded Content" 
                className="w-full h-full object-cover grayscale group-hover/cell:grayscale-0 transition-all duration-700 group-hover/cell:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute inset-0 p-10 flex flex-col justify-between">
                <div className="flex items-center gap-3 text-white/40">
                  <Trash2 size={20} strokeWidth={1} />
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Discarded</span>
                </div>
                <h3 className="text-3xl font-serif italic text-white">Low Retention.</h3>
              </div>
            </motion.div>

            {/* Cell: TOP-RIGHT */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-zinc-900 group/cell"
            >
              <img 
                src="https://picsum.photos/seed/wealth/1200/900" 
                alt="Success" 
                className="w-full h-full object-cover grayscale group-hover/cell:grayscale-0 transition-all duration-700 group-hover/cell:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute inset-0 p-10 flex flex-col justify-between">
                <div className="flex justify-end">
                  <div className="bg-accent text-white px-4 py-1 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase">
                    Scaling
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-6xl font-serif italic text-white tracking-tighter">$5,797</span>
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">/ Month</span>
                  </div>
                  <div className="flex items-center gap-3 text-accent">
                    <TrendingUp size={20} strokeWidth={1} />
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Optimized</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Central Statement */}
          <div className="mt-32 text-center">
            <motion.h3 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif font-medium text-white leading-tight tracking-tighter"
            >
              The Million Dollar <br />
              <span className="italic text-accent">Thumbnail Test.</span>
            </motion.h3>
          </div>
        </div>

        {/* Supporting Text */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { label: "Elite Quality", text: "We create the absolute best thumbnails in the game." },
            { label: "CTR Optimized", text: "Engineered for maximum click-through rate." },
            { label: "Psychology", text: "Designed using psychology-backed visual hooks." },
            { label: "Pro Choice", text: "The ultimate choice for professional creators." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="group"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent mb-6 block group-hover:text-white transition-colors">
                {item.label}
              </span>
              <p className="text-sm text-white/40 font-light leading-relaxed tracking-wide">
                {item.text}
              </p>
              <div className="mt-8 h-[1px] w-full bg-white/5 group-hover:bg-accent/20 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
