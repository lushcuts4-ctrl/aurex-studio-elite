import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, FileText, CreditCard, RefreshCw, Copyright, Power } from "lucide-react";
import { Link } from "react-router-dom";

export default function TermsAndConditions() {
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
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block text-glow">Agreement</span>
            <h1 className="text-5xl md:text-7xl font-serif font-medium leading-tight mb-12">
              Terms & <span className="italic">Conditions</span>
            </h1>

            <div className="space-y-16">
              {/* Services */}
              <section className="space-y-4">
                <div className="flex items-center gap-4 text-accent mb-6">
                  <FileText size={24} />
                  <h2 className="text-xs font-bold uppercase tracking-widest">Services</h2>
                </div>
                <p className="text-lg text-muted-foreground font-light leading-relaxed">
                  Aurex Studio provides professional video editing and digital design services. Specific project scopes, deliverables, and timelines will be defined in individual agreements or project proposals.
                </p>
              </section>

              {/* Payments */}
              <section className="space-y-4">
                <div className="flex items-center gap-4 text-accent mb-6">
                  <CreditCard size={24} />
                  <h2 className="text-xs font-bold uppercase tracking-widest">Payments</h2>
                </div>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Clients agree to pay the agreed-upon fees for the services rendered. Projects will commence only after the initial deposit or full payment has been received, as specified in the individual contract or invoice.
                </p>
              </section>

              {/* Revisions */}
              <section className="space-y-4">
                <div className="flex items-center gap-4 text-accent mb-6">
                  <RefreshCw size={24} />
                  <h2 className="text-xs font-bold uppercase tracking-widest">Revisions</h2>
                </div>
                <p className="text-muted-foreground font-light leading-relaxed">
                  We offer a specific number of revisions (typically 2-3) per project to ensure the final output meets your expectations. Any additional changes or major shifts in scope after the revision limit may incur extra costs.
                </p>
              </section>

              {/* Copyright */}
              <section className="space-y-4">
                <div className="flex items-center gap-4 text-accent mb-6">
                  <Copyright size={24} />
                  <h2 className="text-xs font-bold uppercase tracking-widest">Copyright & Ownership</h2>
                </div>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Upon full payment, the client owns the final delivered assets for their intended use. However, Aurex Studio retains the right to showcase the completed work in our professional portfolio, social media, and marketing materials to demonstrate our expertise.
                </p>
              </section>

              {/* Termination */}
              <section className="space-y-4">
                <div className="flex items-center gap-4 text-accent mb-6">
                  <Power size={24} />
                  <h2 className="text-xs font-bold uppercase tracking-widest">Termination</h2>
                </div>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Either party can terminate a project with prior written notice. In the event of termination, any work completed up to that point must be paid for in full, and any non-refundable deposits will be retained by Aurex Studio.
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
            <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
