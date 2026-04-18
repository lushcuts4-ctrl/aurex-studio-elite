import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import About from "../components/About";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import FloatingTestimonials from "../components/FloatingTestimonials";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import ThumbnailShowcase from "../components/ThumbnailShowcase";
import ParallaxShowcase from "../components/ParallaxShowcase";
import ServiceTicker from "../components/ServiceTicker";
import Contact from "../components/Contact";
import { PROJECTS } from "../constants";
import { Project } from "../types";
import { Link } from "react-router-dom";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <Navbar />
      
      <main className="relative z-10 min-h-screen">
        <Hero />
        
        <ServiceTicker />
        
        <Stats />
        
        <About />
        
        {/* Work Section */}
        <section id="work" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
              <div className="max-w-xl">
                <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block text-glow">Our Portfolio</span>
                <h2 className="text-5xl md:text-7xl font-serif font-medium leading-tight">
                  Selected <span className="italic">Works</span>
                </h2>
              </div>
              <p className="text-muted-foreground max-w-sm font-light leading-relaxed">
                A collection of our best cinematic experiences, crafted with precision and creativity for global brands and creators.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROJECTS.map((project, index) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  index={index} 
                  onClick={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        <FloatingTestimonials />
        
        <BeforeAfterSlider />
        
        <ThumbnailShowcase />
        
        <ParallaxShowcase />
        
        <Contact />
      </main>

      <footer className="py-12 px-6 border-t border-foreground/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-xl font-bold tracking-tighter font-serif">AUREX STUDIO</span>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">© 2026 Aurex Studio. All rights reserved.</p>
          </div>
          
          <div className="flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <button onClick={() => window.dispatchEvent(new CustomEvent('toggle-chatbot'))} className="hover:text-accent transition-colors">Chat with AI</button>
            <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <a href="https://instagram.com/official.aurexstudio" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">Instagram</a>
          </div>
        </div>
      </footer>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </>
  );
}
