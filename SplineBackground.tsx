import React, { useState, useEffect, useRef } from 'react';
import { Application } from '@splinetool/runtime';

export default function SplineBackground() {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [useVideoFallback, setUseVideoFallback] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const splineApp = useRef<Application | null>(null);

  useEffect(() => {
    if (!canvasRef.current || splineApp.current) return;

    const app = new Application(canvasRef.current);
    splineApp.current = app;

    const loadScene = (retryCount = 0) => {
      // Cache-busting to prevent corrupted buffer issues
      const sceneUrl = `https://prod.spline.design/6Wq1Q7YGyWfS8WpE/scene.splinecode?v=${retryCount + 1.2}`;

      app.load(sceneUrl)
        .then(() => {
          setIsLoaded(true);
        })
        .catch((err) => {
          console.warn(`Spline load attempt ${retryCount + 1} failed:`, err);
          
          if (retryCount < 1) {
            // One quick retry with different cache-bust
            setTimeout(() => loadScene(retryCount + 1), 500);
          } else {
            // If retries fail, switch to high-quality video fallback
            setUseVideoFallback(true);
            setHasError(true);
          }
        });
    };

    loadScene();

    return () => {
      splineApp.current = null;
    };
  }, []);

  // High-quality cinematic video fallback if 3D fails
  if (useVideoFallback) {
    return (
      <div className="absolute inset-0 -z-10 w-full h-full overflow-hidden pointer-events-none">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-40"
        >
          <source 
            src="https://player.vimeo.com/external/370331493.sd.mp4?s=7588851d28353191d56d23692f973a5c39793c91&profile_id=139&oauth2_token_id=57447761" 
            type="video/mp4" 
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 -z-10 w-full h-full overflow-hidden pointer-events-none">
      <canvas 
        ref={canvasRef}
        className={`w-full h-full transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      />
      
      {/* Overlay to ensure text readability and theme blending */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" />
    </div>
  );
}
