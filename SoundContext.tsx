import React, { createContext, useContext, useState, useEffect } from "react";
import useSound from "use-sound";

interface SoundContextType {
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  playHover: () => void;
  playClick: () => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMuted, setIsMuted] = useState(() => {
    const saved = localStorage.getItem("aurex-muted");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("aurex-muted", JSON.stringify(isMuted));
  }, [isMuted]);

  // Sound URLs
  const hoverSfx = "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3"; // Mechanical click
  const clickSfx = "https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3"; // Cinematic whoosh

  const [playHoverSfx] = useSound(hoverSfx, { volume: 0.25, soundEnabled: !isMuted });
  const [playClickSfx] = useSound(clickSfx, { volume: 0.4, soundEnabled: !isMuted });

  const playHover = () => playHoverSfx();
  const playClick = () => playClickSfx();

  return (
    <SoundContext.Provider value={{ isMuted, setIsMuted, playHover, playClick }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(SoundContext);
  if (!context) throw new Error("useAudio must be used within a SoundProvider");
  return context;
};
