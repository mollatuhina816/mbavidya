import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

/**
 * IntroSplash Component (.jsx)
 * Displays a cinematic intro when the project is first opened:
 * 1. Ball bounce animation: MBA Vidya logo drops and bounces like a ball with squashing physics.
 * 2. Dramatic Zoom In: Logo comes closer to the screen in bigger size.
 * 3. Intense White Shadow Effects: Multi-layer luminous white glow/aura.
 * 4. Seamless Reveal: Smooth fade-out transition into the MBA Vidya homepage.
 */
export default function IntroSplash({ onComplete }) {
  // Animation phases: 'bounce' -> 'zoom' -> 'exit' -> 'done'
  const [phase, setPhase] = useState('bounce');

  useEffect(() => {
    // Phase 1: Ball Bounce (0ms - 1300ms)
    const bounceTimer = setTimeout(() => {
      setPhase('zoom');
    }, 1300);

    // Phase 2: Big Zoom In with Glowing White Shadows (1300ms - 2700ms)
    const zoomTimer = setTimeout(() => {
      setPhase('exit');
    }, 2800);

    // Phase 3: Smooth Fade-out to reveal Homepage (2800ms - 3400ms)
    const exitTimer = setTimeout(() => {
      setPhase('done');
      if (onComplete) onComplete();
    }, 3400);

    return () => {
      clearTimeout(bounceTimer);
      clearTimeout(zoomTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  // If animation is done, don't render anything in DOM
  if (phase === 'done') return null;

  const handleSkip = (e) => {
    e.stopPropagation();
    setPhase('done');
    if (onComplete) onComplete();
  };

  return (
    <div 
      onClick={handleSkip}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden transition-all duration-700 cursor-pointer select-none ${
        phase === 'exit' 
          ? 'opacity-0 scale-105 pointer-events-none' 
          : 'opacity-100 scale-100 bg-[#090A0F]'
      }`}
      style={{
        background: 'radial-gradient(circle at 50% 50%, #151824 0%, #08090D 100%)'
      }}
      aria-label="MBA Vidya Intro Screen - Click anywhere to skip"
    >
      {/* Background Vintage Leaf-Silver Grid & Grain */}
      <div className="absolute inset-0 vintage-grid opacity-20 pointer-events-none"></div>

      {/* Pulsing Ambient White & Subtle Logo Gold Aura behind the Logo */}
      <div 
        className={`absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-white/20 blur-3xl pointer-events-none transition-all duration-1000 ${
          phase === 'zoom' 
            ? 'scale-150 opacity-80' 
            : phase === 'bounce' 
              ? 'scale-75 opacity-20' 
              : 'opacity-0'
        }`}
      ></div>
      <div 
        className={`absolute w-60 h-60 sm:w-80 sm:h-80 rounded-full bg-[#FDCE45]/15 blur-2xl pointer-events-none transition-all duration-1000 ${
          phase === 'zoom' ? 'scale-125 opacity-60' : 'opacity-0'
        }`}
      ></div>

      {/* Skip Intro Button in Top-Right Corner */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={handleSkip}
          className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/25 text-white/80 hover:text-white border border-white/20 text-xs font-mono uppercase tracking-widest backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer shadow-lg"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Main Logo Container */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4">
        
        {/* Ball Bounce Phase */}
        {phase === 'bounce' && (
          <div className="animate-ball-bounce flex flex-col items-center">
            <div className="relative">
              <img 
                src="/assets/mba-vidya-logo.png" 
                alt="MBA Vidya Logo" 
                className="h-28 sm:h-36 md:h-44 w-auto object-contain filter drop-shadow-[0_10px_25px_rgba(255,255,255,0.4)]"
              />
            </div>
            {/* Bounce Shadow on Ground */}
            <div className="w-24 h-3 bg-white/25 rounded-full blur-xs mt-4 animate-pulse"></div>
          </div>
        )}

        {/* Big Zoom In Phase with Intense Multi-Layered White Shadow Effects */}
        {(phase === 'zoom' || phase === 'exit') && (
          <div className="animate-logo-zoom-glow flex flex-col items-center transform-gpu">
            
            {/* The Enlarged Logo with Glowing White Shadows */}
            <div className="relative group">
              {/* Outer Radiant White Halo */}
              <div className="absolute inset-0 rounded-full blur-2xl bg-white/40 animate-white-aura"></div>
              
              <img 
                src="/assets/mba-vidya-logo.png" 
                alt="MBA Vidya Logo - Enlarged" 
                className="h-36 sm:h-48 md:h-56 lg:h-64 w-auto object-contain relative z-10 transition-all duration-700"
                style={{
                  filter: 'drop-shadow(0 0 25px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 60px rgba(255, 255, 255, 0.8)) drop-shadow(0 0 100px rgba(255, 255, 255, 0.5))'
                }}
              />
            </div>

            {/* Glowing Brand Tagline underneath */}
            <div className="mt-8 text-center space-y-2 opacity-95 transition-opacity duration-500">
              <div className="flex items-center justify-center gap-2 text-white font-mono text-[11px] sm:text-xs tracking-[0.3em] uppercase drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]">
                <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] animate-spin" style={{ animationDuration: '4s' }} />
                <span className="font-bold text-white">Knowledge for Leaders</span>
                <Sparkles className="w-3.5 h-3.5 text-[#FDCE45] animate-spin" style={{ animationDuration: '4s' }} />
              </div>

              {/* Shimmering Progress Bar with Gold Highlight */}
              <div className="w-48 sm:w-64 h-0.5 mx-auto bg-white/20 rounded-full overflow-hidden mt-3">
                <div 
                  className="h-full bg-gradient-to-r from-white via-[#FDCE45] to-white rounded-full shadow-[0_0_12px_#FDCE45] transition-all duration-1000 ease-out"
                  style={{ width: phase === 'zoom' ? '100%' : '10%' }}
                ></div>
              </div>

              <p className="text-[10px] font-mono tracking-widest text-white/60 uppercase pt-1">
                Academic Advisory • Est. 2026
              </p>
            </div>

          </div>
        )}

      </div>

      {/* Bottom Hint */}
      <div className="absolute bottom-6 text-[11px] font-mono tracking-widest text-white/40 uppercase">
        Click anywhere to continue
      </div>
    </div>
  );
}
