import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Shield, Lock, Eye, Share2, Cookie } from "lucide-react";
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-foreground/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Back to Home</span>
          </Link>
          <span className="text-xl font-bold tracking-tighter font-serif">AUREX STUDIO</span>
          <div className="w-[100px]" /> {/* Spacer for balance */}
        </div>
      </nav>

      <main className="pt-40 pb-32 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block text-glow">Legal</span>
            <h1 className="text-5xl md:text-7xl font-serif font-medium leading-tight mb-12">
              Privacy <span className="italic">Policy</span>
            </h1>

            <div className="space-y-16">
              {/* Introduction */}
              <section className="space-y-4">
                <div className="flex items-center gap-4 text-accent mb-6">
                  <Shield size={24} />
                  <h2 className="text-xs font-bold uppercase tracking-widest">Introduction</h2>
                </div>
                <p className="text-lg text-muted-foreground font-light leading-relaxed">
                  At Aurex Studio, we respect your privacy and are committed to protecting your personal data. This policy outlines how we handle your information with the same precision and care we apply to our cinematic edits.
                </p>
              </section>

              {/* Data Collection */}
              <section className="space-y-4">
                <div className="flex items-center gap-4 text-accent mb-6">
                  <Eye size={24} />
                  <h2 className="text-xs font-bold uppercase tracking-widest">Data Collection</h2>
                </div>
                <p className="text-muted-foreground font-light leading-relaxed">
                  We collect information that you provide directly to us, such as when you fill out a contact form (Name, Email, Project details). This information is essential for us to understand your creative vision and deliver elite results.
                </p>
              </section>

              {/* Usage of Data */}
              <section className="space-y-4">
                <div className="flex items-center gap-4 text-accent mb-6">
                  <Lock size={24} />
                  <h2 className="text-xs font-bold uppercase tracking-widest">Usage of Data</h2>
                </div>
                <p className="text-muted-foreground font-light leading-relaxed">
                  The data collected is used solely to provide and improve our services, communicate with you, and process your requests. We use these insights to tailor our cinematic storytelling to your specific brand identity.
                </p>
              </section>

              {/* Third-Party Sharing */}
              <section className="space-y-4">
                <div className="flex items-center gap-4 text-accent mb-6">
                  <Share2 size={24} />
                  <h2 className="text-xs font-bold uppercase tracking-widest">Third-Party Sharing</h2>
                </div>
                <p className="text-muted-foreground font-light leading-relaxed">
                  We do not sell or share your personal information with third parties, except as necessary to provide our services (e.g., using Google Cloud for hosting). Your trust is our most valuable asset.
                </p>
              </section>

              {/* Cookies */}
              <section className="space-y-4">
                <div className="flex items-center gap-4 text-accent mb-6">
                  <Cookie size={24} />
                  <h2 className="text-xs font-bold uppercase tracking-widest">Cookies</h2>
                </div>
                <p className="text-muted-foreground font-light leading-relaxed">
                  We may use cookies to enhance your experience on our website. These small data files help us understand how you interact with our portfolio, allowing us to continuously refine the Aurex digital experience.
                </p>
              </section>
            </div>

            <div className="mt-24 pt-12 border-t border-foreground/5">
              <Link to="/" className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-accent hover:text-accent-foreground transition-all group">
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </main>

      <footer className="py-12 px-6 border-t border-foreground/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">© 2026 Aurex Studio. All rights reserved.</p>
          <div className="flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <button onClick={() => window.dispatchEvent(new CustomEvent('toggle-chatbot'))} className="hover:text-accent transition-colors">Chat with AI</button>
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
