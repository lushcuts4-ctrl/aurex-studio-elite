import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Send, X, Bot, User, Loader2 } from "lucide-react";
import { Message } from "../types";
import { chatWithAssistant } from "../lib/gemini";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Link } from "react-router-dom";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hi! I'm the Aurex Studio Assistant. How can I help you elevate your visual content today? ✨" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && window.innerWidth < 768) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    const newUserMessage: Message = { role: 'user', text: userMessage };
    
    setInput("");
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await chatWithAssistant(userMessage, updatedMessages);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm sorry, I encountered an error. Please try again or contact us directly!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      { role: 'model', text: "Hi! I'm the Aurex Studio Assistant. How can I help you elevate your visual content today? ✨" }
    ]);
  };

  useEffect(() => {
    const handleToggle = () => setIsOpen(true);
    window.addEventListener('toggle-chatbot', handleToggle);
    return () => window.removeEventListener('toggle-chatbot', handleToggle);
  }, []);

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-[#00D4FF] text-white shadow-[0_0_20px_rgba(0,212,255,0.4)] flex items-center justify-center z-[9998] transition-all hover:shadow-[0_0_30px_rgba(0,212,255,0.6)]"
      >
        <MessageSquare size={28} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed inset-0 md:inset-auto md:bottom-24 md:right-8 md:w-[420px] md:h-[650px] glass md:rounded-3xl overflow-hidden flex flex-col z-[9999] shadow-2xl bg-background/95 dark:bg-[#121212] backdrop-blur-2xl border border-foreground/10 dark:border-[#ffffff20]"
          >
            {/* Header */}
            <div className="p-5 border-b border-foreground/10 dark:border-[#ffffff10] flex items-center justify-between bg-foreground/5 flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground shadow-lg shadow-accent/20">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-foreground dark:text-white">Aurex Concierge</h3>
                  <span className="text-[10px] text-accent flex items-center gap-1.5 font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                    Live Support
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={clearChat}
                  className="p-2.5 hover:bg-foreground/10 rounded-full transition-colors text-muted-foreground hover:text-foreground dark:text-white/40 dark:hover:text-white"
                  title="Clear Chat"
                >
                  <Loader2 size={18} className={isLoading ? "animate-spin" : ""} />
                </button>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="p-2.5 hover:bg-foreground/10 rounded-full transition-colors text-foreground dark:text-white"
                  aria-label="Close Chat"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 min-h-0 overflow-hidden">
              <ScrollArea className="h-full" viewportRef={scrollRef}>
                <div className="p-6 space-y-6">
                  {messages.map((msg, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        msg.role === 'user' 
                          ? 'bg-accent text-accent-foreground rounded-tr-none font-medium' 
                          : 'bg-foreground/5 dark:bg-white/5 text-foreground dark:text-white rounded-tl-none border border-foreground/5 dark:border-white/10'
                      }`}>
                        {msg.text}
                        <div className="text-[9px] mt-1.5 opacity-50 dark:text-[#A0A0A0] text-right font-mono">
                          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  {isLoading && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="bg-foreground/5 dark:bg-white/5 p-4 rounded-2xl rounded-tl-none border border-foreground/5 dark:border-white/10">
                        <div className="flex gap-1">
                          <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </ScrollArea>
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-foreground/10 dark:border-[#ffffff10] bg-foreground/[0.02] flex-shrink-0">
              <div className="flex gap-3 items-center">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 bg-foreground/5 dark:bg-white/5 border border-foreground/10 dark:border-white/10 rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all text-foreground dark:text-white placeholder:text-muted-foreground"
                />
                <Button 
                  onClick={handleSend} 
                  size="icon" 
                  disabled={isLoading || !input.trim()}
                  className="w-12 h-12 rounded-2xl bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/20 transition-all disabled:opacity-50 disabled:grayscale"
                >
                  <Send size={18} />
                </Button>
              </div>
            </div>

            {/* Footer Legal Links */}
            <div className="h-10 border-t border-foreground/10 dark:border-[#ffffff10] bg-foreground/5 dark:bg-black/40 backdrop-blur-md flex items-center justify-center gap-6 flex-shrink-0">
              <Link to="/privacy" onClick={() => setIsOpen(false)} className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground hover:text-accent transition-colors">Privacy Policy</Link>
              <Link to="/terms" onClick={() => setIsOpen(false)} className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground hover:text-accent transition-colors">Terms & Conditions</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
