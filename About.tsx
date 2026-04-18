import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, Play } from "lucide-react";

const WHY_US = [
  {
    title: "Video Engineering",
    description: "We don't just cut clips; we architect visual experiences using advanced color science and psychological pacing."
  },
  {
    title: "The 24H Standard",
    description: "Our commitment to speed never compromises quality. We deliver world-class edits within 24 hours for regular clients."
  },
  {
    title: "Creative Visionaries",
    description: "A team of elite editors and colorists dedicated to pushing the boundaries of what's possible in post-production."
  }
];

const PROCESS = [
  {
    step: "01",
    title: "Ingestion & Analysis",
    description: "We dissect your raw footage, identifying the emotional core and key hooks that will drive engagement."
  },
  {
    step: "02",
    title: "Visual Engineering",
    description: "Our engineers apply precision cuts and cinematic color grading to transform the mundane into the extraordinary."
  },
  {
    step: "03",
    title: "Mastering & Delivery",
    description: "Final sound design and motion graphics are layered in, creating a polished masterpiece ready for the world."
  }
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(242,125,38,0.05),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start mb-48">
          
          {/* Side 1: Typography */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-accent text-[10px] uppercase tracking-[0.6em] font-bold mb-12 block">
              The Aurex Narrative
            </span>
            <h2 className="text-6xl md:text-8xl font-serif font-medium leading-[0.9] text-white mb-12 tracking-tighter">
              We Don't Just Edit. <br />
              <span className="italic text-white/20">We Engineer.</span>
            </h2>
            <p className="text-white/50 text-xl md:text-2xl font-light leading-relaxed max-w-xl mb-12 tracking-wide">
              Based in Bahraich, Aurex Studio is a high-end creative agency specializing in cinematic video engineering. We bridge the gap between raw footage and professional masterpieces.
            </p>
            <p className="text-white/30 text-base md:text-lg font-light leading-relaxed max-w-xl mb-16 tracking-wide">
              Our unique approach combines the precision of engineering with the soul of cinema. We believe every frame is an opportunity to capture attention and build a legacy. Our team is a collective of technical masters and creative dreamers, united by a single goal: your absolute satisfaction.
            </p>
            
            <div className="flex items-center gap-6">
              <div className="h-[1px] w-16 bg-accent/50" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/20">
                Est. 2026 / Bahraich / Global Reach
              </span>
            </div>
          </motion.div>

          {/* Side 2: Minimalist List */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-20 lg:pt-24"
          >
            {WHY_US.map((point, index) => (
              <div key={index} className="group relative">
                <span className="absolute -left-12 top-0 text-[10px] font-mono text-accent/40 group-hover:text-accent transition-colors">
                  0{index + 1}
                </span>
                <h3 className="text-2xl md:text-3xl font-serif italic text-white mb-4 group-hover:translate-x-2 transition-transform duration-500">
                  {point.title}
                </h3>
                <p className="text-white/40 text-sm md:text-base font-light leading-relaxed max-w-md">
                  {point.description}
                </p>
                <div className="mt-8 h-[1px] w-full bg-white/5 group-hover:bg-accent/20 transition-colors duration-500" />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Creative Process Section */}
        <div className="pt-32 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <span className="text-accent text-[10px] uppercase tracking-[0.6em] font-bold mb-6 block">
              The Creative Blueprint
            </span>
            <h2 className="text-5xl md:text-7xl font-serif font-medium text-white tracking-tighter">
              How We <span className="italic">Craft</span> Excellence
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
            {PROCESS.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative group"
              >
                <div className="text-8xl font-serif italic text-white/[0.03] absolute -top-12 -left-4 group-hover:text-accent/[0.05] transition-colors duration-700">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest text-white mb-6 relative z-10">
                  {item.title}
                </h3>
                <p className="text-white/40 font-light leading-relaxed tracking-wide relative z-10">
                  {item.description}
                </p>
                <div className="mt-12 h-1 w-0 bg-accent/20 group-hover:w-full transition-all duration-700" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Commitment Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-48 p-12 md:p-24 glass rounded-[40px] border border-white/5 text-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <h3 className="text-3xl md:text-5xl font-serif italic text-white mb-8 relative z-10">
            Our Commitment to Your <span className="text-accent">Legacy.</span>
          </h3>
          <p className="text-white/50 text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto mb-12 relative z-10">
            We don't measure success by the number of projects, but by the value we bring to your brand. From the first frame to the final export, our team is obsessed with your growth, your vision, and your absolute satisfaction.
          </p>
          <div className="flex flex-wrap justify-center gap-12 relative z-10">
            <div className="flex flex-col items-center">
              <span className="text-accent text-3xl font-serif mb-2">100%</span>
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Satisfaction Rate</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-accent text-3xl font-serif mb-2">24/7</span>
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Priority Support</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-accent text-3xl font-serif mb-2">∞</span>
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Creative Iterations</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
