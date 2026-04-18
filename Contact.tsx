import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Instagram, Mail, MessageCircle, MapPin, ArrowRight, Loader2, CheckCircle2, MessageSquare } from "lucide-react";
import confetti from "canvas-confetti";
import { db, auth, OperationType, handleFirestoreError } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAudio } from "../lib/SoundContext";

export default function Contact() {
  const { playHover, playClick } = useAudio();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Cinematic Reels",
    brief: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.brief.trim()) newErrors.brief = "Project brief is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    playClick();
    setIsSubmitting(true);

    try {
      const path = 'inquiries';
      await addDoc(collection(db, path), {
        ...formData,
        uid: auth.currentUser?.uid || null,
        status: 'pending',
        createdAt: serverTimestamp()
      });

      setIsSuccess(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f27d26', '#ffffff', '#1a1a1a']
      });

      setFormData({ name: "", email: "", service: "Cinematic Reels", brief: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error("Submission Error:", error);
      handleFirestoreError(error, OperationType.CREATE, 'inquiries');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <section id="contact" className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Ambient Light */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[radial-gradient(circle_at_0%_100%,rgba(242,125,38,0.05),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-32">
          <div>
            <span className="text-accent text-[10px] uppercase tracking-[0.6em] font-bold mb-12 block">
              Direct Inquiry
            </span>
            <h2 className="text-6xl md:text-8xl font-serif font-medium leading-[0.9] text-white mb-12 tracking-tighter">
              Ready to <br />
              <span className="italic text-white/20">Elevate?</span>
            </h2>
            
            <div className="space-y-12 mt-20">
              <motion.a 
                href="mailto:official.aurexstudio@gmail.com"
                whileHover={{ x: 10 }}
                className="flex items-center gap-8 group"
              >
                <div className="w-16 h-16 rounded-full border border-white/5 flex items-center justify-center text-white/20 group-hover:text-accent group-hover:border-accent/30 transition-all duration-500">
                  <Mail size={24} strokeWidth={1} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/20 mb-2">Email</h4>
                  <p className="text-xl font-serif italic text-white/80 group-hover:text-white transition-colors">official.aurexstudio@gmail.com</p>
                </div>
              </motion.a>

              <motion.a 
                href="https://wa.me/918303403819"
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 10 }}
                className="flex items-center gap-8 group"
              >
                <div className="w-16 h-16 rounded-full border border-white/5 flex items-center justify-center text-white/20 group-hover:text-accent group-hover:border-accent/30 transition-all duration-500">
                  <MessageCircle size={24} strokeWidth={1} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/20 mb-2">WhatsApp</h4>
                  <p className="text-xl font-serif italic text-white/80 group-hover:text-white transition-colors">+91 8303403819</p>
                </div>
              </motion.a>
            </div>

            <div className="mt-20 pt-20 border-t border-white/5">
              <motion.button 
                whileHover={{ x: 10 }}
                onClick={() => window.dispatchEvent(new CustomEvent('toggle-chatbot'))}
                className="flex items-center gap-8 group"
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all duration-500">
                  <MessageSquare size={24} strokeWidth={1} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent mb-2">AI Concierge</h4>
                  <p className="text-xl font-serif italic text-white/80 group-hover:text-white transition-colors">Start a Conversation</p>
                </div>
              </motion.button>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-br from-accent/20 to-transparent blur-2xl opacity-20" />
            <div className="relative bg-zinc-950 border border-white/5 p-12 md:p-16 rounded-[40px] overflow-hidden">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="h-full flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-24 h-24 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-8">
                      <CheckCircle2 size={40} strokeWidth={1} />
                    </div>
                    <h3 className="text-4xl font-serif italic text-white mb-4">Received.</h3>
                    <p className="text-white/40 font-light tracking-widest uppercase text-xs">We'll reach out within 24 hours.</p>
                    <button 
                      onClick={() => setIsSuccess(false)}
                      className="mt-12 text-[10px] uppercase tracking-[0.4em] font-bold text-accent hover:text-white transition-colors"
                    >
                      Send Another
                    </button>

                    <button 
                      onClick={() => {
                        playClick();
                        window.dispatchEvent(new CustomEvent('toggle-chatbot'));
                      }}
                      className="mt-6 px-8 py-4 bg-gradient-to-r from-accent to-primary text-accent-foreground rounded-full text-[10px] uppercase tracking-[0.3em] font-bold shadow-lg shadow-accent/20 hover:scale-105 transition-all duration-300 flex items-center gap-3"
                    >
                      <MessageSquare size={14} />
                      Chat with AI Concierge
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-10"
                  >
                    <div className="space-y-4">
                      <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/20">Identity</label>
                      <input 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-accent transition-colors text-white text-lg font-serif italic placeholder:text-white/5" 
                        placeholder="Your Name" 
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/20">Electronic Mail</label>
                      <input 
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-accent transition-colors text-white text-lg font-serif italic placeholder:text-white/5" 
                        placeholder="email@example.com" 
                      />
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/20">The Brief</label>
                      <textarea 
                        name="brief"
                        value={formData.brief}
                        onChange={handleChange}
                        rows={3} 
                        className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-accent transition-colors text-white text-lg font-serif italic placeholder:text-white/5 resize-none" 
                        placeholder="Tell us about your vision..." 
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="group w-full bg-white text-black py-8 rounded-full font-bold uppercase tracking-[0.3em] text-[10px] flex items-center justify-center gap-4 hover:bg-accent hover:text-white transition-all duration-500 disabled:opacity-50"
                    >
                      {isSubmitting ? "Processing..." : "Initiate Project"}
                      <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
