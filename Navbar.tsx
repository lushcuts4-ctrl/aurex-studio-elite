import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Instagram, Mail, MessageCircle, Sun, Moon, Info, User as UserIcon, LogOut } from "lucide-react";
import { useTheme } from "../lib/ThemeContext";
import { Link } from "react-router-dom";
import { useAudio } from "../lib/SoundContext";
import BrandOverlay from "./BrandOverlay";
import { auth, signInWithGoogle, logout } from "../lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { playHover, playClick } = useAudio();
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  const handleBrandClick = (e: React.MouseEvent) => {
    e.preventDefault();
    playClick();
    setIsOverlayOpen(true);
  };

  const handleLogin = async () => {
    playClick();
    try {
      await signInWithGoogle();
    } catch (error: any) {
      if (error.code === 'auth/cancelled-popup-request' || error.code === 'auth/popup-closed-by-user') {
        return; // Ignore user cancellations
      }
      console.error("Login Error:", error);
    }
  };

  const handleLogout = async () => {
    playClick();
    await logout();
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-8 pointer-events-none"
      >
        <div className="flex items-center gap-8 pointer-events-auto">
          <button 
            onClick={handleBrandClick}
            className="flex items-center gap-4 group relative" 
            onMouseEnter={playHover}
          >
            <div className="flex items-center gap-0.5">
              {"AUREX".split("").map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="text-2xl font-serif italic font-medium tracking-tighter text-foreground relative text-glow inline-block"
                >
                  {letter}
                </motion.span>
              ))}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all duration-500 group-hover:w-full shadow-[0_0_8px_var(--color-accent)]" />
            </div>
            <motion.div 
              animate={{ 
                opacity: [0.2, 0.6, 0.2],
                scale: [0.9, 1.1, 0.9],
                boxShadow: [
                  "0 0 10px rgba(242,125,38,0.2)",
                  "0 0 20px rgba(242,125,38,0.5)",
                  "0 0 10px rgba(242,125,38,0.2)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-2 h-2 rounded-full bg-accent"
            />
          </button>
          
          <div className="hidden lg:flex items-center gap-3 px-4 py-2 rounded-full border border-foreground/5 bg-foreground/[0.02] backdrop-blur-md group/active">
            <div className="relative flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-3 h-3 rounded-full bg-green-500/50"
              />
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
            </div>
            <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-foreground/40 group-hover/active:text-foreground/60 transition-colors">
              Studio Active
            </span>
          </div>
        </div>
      
        <div className="hidden md:flex items-center gap-12 text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/40 pointer-events-auto">
          <a href="#work" className="hover:text-foreground transition-colors" onMouseEnter={playHover}>Work</a>
          <a href="#about" className="hover:text-foreground transition-colors" onMouseEnter={playHover}>About</a>
          <a href="#contact" className="hover:text-foreground transition-colors" onMouseEnter={playHover}>Contact</a>
        </div>

        <div className="flex items-center gap-6 pointer-events-auto">
          <button 
            onClick={toggleTheme}
            onMouseEnter={playHover}
            className="w-10 h-10 flex items-center justify-center text-foreground/40 hover:text-foreground transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={18} strokeWidth={1.5} /> : <Sun size={18} strokeWidth={1.5} />}
          </button>

          {user ? (
            <div className="flex items-center gap-4">
              <Link 
                to="/dashboard"
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-foreground/10 bg-foreground/5 hover:border-accent/50 transition-colors"
                onMouseEnter={playHover}
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ""} className="w-5 h-5 rounded-full" referrerPolicy="no-referrer" />
                ) : (
                  <UserIcon size={14} className="text-foreground/40" />
                )}
                <span className="text-[9px] font-bold uppercase tracking-widest text-foreground/60 truncate max-w-[80px]">
                  {user.displayName?.split(' ')[0]}
                </span>
              </Link>
              <button 
                onClick={handleLogout}
                className="text-foreground/40 hover:text-red-400 transition-colors"
                onMouseEnter={playHover}
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button 
              onClick={handleLogin}
              className="text-[9px] font-bold uppercase tracking-[0.3em] text-foreground/40 hover:text-foreground transition-colors"
              onMouseEnter={playHover}
            >
              Client Login
            </button>
          )}

          <a href="https://wa.me/918303403819" target="_blank" rel="noreferrer" className="px-8 py-3 bg-foreground text-background rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-accent hover:text-accent-foreground transition-all duration-500 shadow-lg shadow-foreground/5" onMouseEnter={playHover}>
            Connect
          </a>
        </div>
      </motion.nav>

      <BrandOverlay isOpen={isOverlayOpen} onClose={() => setIsOverlayOpen(false)} />
    </>
  );
}
