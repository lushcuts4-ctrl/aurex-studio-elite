import React from "react";
import { motion } from "motion/react";
import { REVIEWS } from "../constants";
import { Star, Quote } from "lucide-react";

export default function FloatingTestimonials() {
  // We'll use the first 5 reviews for the floating effect
  const reviews = REVIEWS.slice(0, 5);

  return (
    <section id="reviews" className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Soft Radial Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(76,29,149,0.15),rgba(30,58,138,0.1),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block"
          >
            Client Feedback
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-medium text-white"
          >
            The <span className="italic">Aurex</span> Experience
          </motion.h2>
        </div>

        <div className="relative h-[600px] md:h-[800px] w-full">
          {reviews.map((review, index) => {
            // Define different positions and animation speeds for each card
            const positions = [
              { top: "10%", left: "5%", size: "max-w-xs", delay: "0s", duration: "6s" },
              { top: "15%", right: "10%", size: "max-w-sm", delay: "-2s", duration: "8s" },
              { top: "45%", left: "15%", size: "max-w-md", delay: "-4s", duration: "7s" },
              { top: "55%", right: "5%", size: "max-w-xs", delay: "-1s", duration: "9s" },
              { top: "30%", left: "50%", size: "max-w-sm", delay: "-3s", duration: "10s", transform: "translateX(-50%)" },
            ];

            const pos = positions[index % positions.length];

            return (
              <div
                key={review.id}
                className="absolute transition-all duration-500 hover:z-50"
                style={{
                  top: pos.top,
                  left: pos.left,
                  right: pos.right,
                  transform: pos.transform,
                  animation: `float ${pos.duration} ease-in-out infinite ${pos.delay}`,
                }}
              >
                <div className={`glass p-8 rounded-[32px] border border-white/5 shadow-2xl group hover:border-accent/30 hover:shadow-[0_0_30px_rgba(242,125,38,0.15)] transition-all duration-500 ${pos.size} cursor-default`}>
                  <Quote className="absolute -top-4 -right-4 text-accent/10 w-16 h-16 -z-10 group-hover:text-accent/20 transition-colors" />
                  
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill={i < review.rating ? "currentColor" : "none"} className="text-accent" />
                    ))}
                  </div>
                  
                  <p className="text-sm md:text-base font-light leading-relaxed mb-6 text-white/80 italic">
                    "{review.content}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-[10px] font-bold text-accent">
                      {review.author[0]}
                    </div>
                    <div>
                      <h4 className="text-white font-bold uppercase tracking-widest text-[10px]">{review.author}</h4>
                      <span className="text-[8px] text-white/30 uppercase tracking-wider">{review.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0) ${reviews[0]?.id ? 'translateX(0)' : ''}; }
          50% { transform: translateY(-20px) ${reviews[0]?.id ? 'translateX(5px)' : ''}; }
        }
        #reviews .absolute:hover {
          animation-play-state: paused !important;
        }
      `}} />
    </section>
  );
}
