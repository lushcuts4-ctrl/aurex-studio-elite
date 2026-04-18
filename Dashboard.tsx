import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { auth, db, OperationType, handleFirestoreError } from "../lib/firebase";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { User, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { LayoutDashboard, Clock, CheckCircle, MessageSquare, ArrowLeft, LogOut, User as UserIcon } from "lucide-react";

interface Inquiry {
  id: string;
  name: string;
  email: string;
  service: string;
  brief: string;
  status: 'pending' | 'contacted' | 'completed';
  createdAt: any;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate("/");
      } else {
        setUser(user);
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "inquiries"),
      where("uid", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Inquiry[];
      setInquiries(data);
      setIsLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "inquiries");
    });

    return () => unsubscribe();
  }, [user]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-400/10';
      case 'contacted': return 'text-blue-400 bg-blue-400/10';
      default: return 'text-yellow-400 bg-yellow-400/10';
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-accent selection:text-white">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(242,125,38,0.02),transparent_70%)] pointer-events-none" />

      <nav className="relative z-10 flex items-center justify-between px-12 py-8 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <button 
          onClick={() => navigate("/")}
          className="flex items-center gap-4 group"
        >
          <ArrowLeft size={20} className="text-white/40 group-hover:text-white transition-colors" />
          <span className="text-2xl font-serif italic font-medium tracking-tighter text-white">
            AUREX <span className="text-accent">DASHBOARD</span>
          </span>
        </button>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="" className="w-6 h-6 rounded-full" referrerPolicy="no-referrer" />
            ) : (
              <UserIcon size={14} className="text-white/40" />
            )}
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">
              {user?.displayName}
            </span>
          </div>
          <button 
            onClick={() => auth.signOut()}
            className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/40 hover:text-red-400"
          >
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-12 py-20">
        <header className="mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent text-[10px] uppercase tracking-[0.6em] font-bold mb-6 block"
          >
            Client Portal
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-serif font-medium leading-[0.9] text-white tracking-tighter"
          >
            Your Project <br />
            <span className="italic text-white/20">Pipeline.</span>
          </motion.h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/20 mb-8 flex items-center gap-4">
              <Clock size={14} /> Active Inquiries
            </h2>

            <AnimatePresence mode="popLayout">
              {isLoading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                </div>
              ) : inquiries.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-20 border border-dashed border-white/10 rounded-[40px] text-center"
                >
                  <MessageSquare size={40} className="mx-auto mb-6 text-white/10" />
                  <p className="text-white/40 font-serif italic text-xl">No inquiries found yet.</p>
                  <button 
                    onClick={() => navigate("/#contact")}
                    className="mt-8 text-[10px] uppercase tracking-[0.4em] font-bold text-accent hover:text-white transition-colors"
                  >
                    Start a Project
                  </button>
                </motion.div>
              ) : (
                inquiries.map((inquiry, i) => (
                  <motion.div
                    key={inquiry.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-zinc-950 border border-white/5 p-10 rounded-[40px] group hover:border-accent/30 transition-all duration-500"
                  >
                    <div className="flex items-start justify-between mb-8">
                      <div>
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest ${getStatusColor(inquiry.status)}`}>
                          {inquiry.status}
                        </span>
                        <h3 className="text-3xl font-serif italic text-white mt-6">{inquiry.service}</h3>
                      </div>
                      <span className="text-[10px] font-mono text-white/20">
                        {inquiry.createdAt?.toDate().toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-white/40 text-lg font-light leading-relaxed mb-8 line-clamp-2">
                      {inquiry.brief}
                    </p>
                    <div className="flex items-center gap-4 pt-8 border-t border-white/5">
                      <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                      <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/20">
                        Awaiting Studio Review
                      </span>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          <aside className="space-y-12">
            <div className="bg-accent/5 border border-accent/10 p-10 rounded-[40px]">
              <h3 className="text-xl font-serif italic text-white mb-6">Need Help?</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-8">
                Our team is ready to discuss your project details. Connect with us directly for faster response.
              </p>
              <a 
                href="https://wa.me/918303403819"
                target="_blank"
                rel="noreferrer"
                className="block w-full bg-accent text-white py-6 rounded-full text-center text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all duration-500"
              >
                WhatsApp Support
              </a>
            </div>

            <div className="p-10 border border-white/5 rounded-[40px]">
              <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/20 mb-8">Studio Stats</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/40">Total Projects</span>
                  <span className="text-xl font-serif italic text-white">10k+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/40">Avg. Delivery</span>
                  <span className="text-xl font-serif italic text-white">24h</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/40">Satisfaction</span>
                  <span className="text-xl font-serif italic text-white">100%</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
