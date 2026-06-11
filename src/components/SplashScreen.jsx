import { useState, useEffect } from 'react';
import '../styles/splash.css';

export default function SplashScreen({ onComplete }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Prevent scrolling while splash is active
    document.body.style.overflow = 'hidden';

    // Play classic boot sound (like Gameboy "ba-ding")
    const playBootSound = () => {
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5
        osc.frequency.setValueAtTime(1760, audioCtx.currentTime + 0.1); // A6
        
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.4);
      } catch(e) {}
    };

    // Play sound shortly after component mounts
    const soundTimer = setTimeout(playBootSound, 400);

    // Boot sequence timing (total ~3.5 seconds)
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
      document.body.style.overflow = ''; // Restore scroll
    }, 3200);

    const unmountTimer = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => {
      clearTimeout(soundTimer);
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <div className={`splash-container ${fadeOut ? 'fade-out' : ''}`}>
      <div className="splash-logo">
        IHY<span>.</span>SYS
      </div>
      
      <div className="splash-loading">
        <div className="splash-loading-text">LOADING...</div>
        <div className="splash-loading-bar">
          <div className="splash-loading-fill" />
        </div>
      </div>
    </div>
  );
}
