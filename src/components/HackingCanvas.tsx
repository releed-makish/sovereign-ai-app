import React, { useRef, useEffect, useState } from 'react';
import raidenImg from '../assets/Raiden.jpg';

interface HackingCanvasProps {
  onComplete: () => void;
}

export function HackingCanvas({ onComplete }: HackingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const progressTextRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = canvas.width = Math.floor(canvas.clientWidth);
    let h = canvas.height = Math.floor(canvas.clientHeight);

    let frame = 0;
    let currentProgress = 0;
    
    // Resize handler
    const onResize = () => {
      w = canvas.width = Math.floor(canvas.clientWidth);
      h = canvas.height = Math.floor(canvas.clientHeight);
      const newCols = Math.floor(w / 14);
      if (newCols > drops.length) {
        drops.push(...Array(newCols - drops.length).fill(0).map(() => Math.floor(Math.random() * (h / 2 / 14))));
      }
    };
    window.addEventListener('resize', onResize);

    // Matrix rain / Hack visual effect
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*()_+'.split('');
    const cols = Math.floor(w / 14);
    const drops: number[] = Array(cols).fill(0).map(() => Math.floor(Math.random() * (h / 2 / 14)));

    let lastTime = 0;
    const fps = 30;
    const interval = 1000 / fps;

    const render = (time: number) => {
      if (currentProgress >= 100) {
        setLoading(false);
        onComplete();
        return;
      }

      frame = requestAnimationFrame(render);
      
      const deltaTime = time - lastTime;
      if (deltaTime < interval) return;
      lastTime = time - (deltaTime % interval);

      // Slightly transparent black to create motion blur effect
      ctx.fillStyle = 'rgba(5, 5, 5, 0.1)'; // slightly darker to compensate for 30fps
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#FFD700'; // Red hack lines (Gold actually)
      ctx.font = '14px "Share Tech Mono"';
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * 14, drops[i] * 14);
        
        if (drops[i] * 14 > h / 2 && Math.random() > 0.95) { // increased reset chance slightly
          drops[i] = 0;
        }
        drops[i]++;
      }

      // Add glitch lines occasionally
      if (Math.random() > 0.9) {
        ctx.fillStyle = 'rgba(255, 215, 0, 0.5)';
        ctx.fillRect(0, Math.random() * h, w, 2 + Math.random() * 5);
      }

      currentProgress += 0.4 + Math.random() * 0.8; // Load speed doubled to compensate for 30fps
      if (currentProgress > 100) currentProgress = 100;
      
      if (progressTextRef.current && progressBarRef.current) {
        progressTextRef.current.innerText = `DESPERADO ENFORCEMENT.LLC DECRYPTION... ${Math.floor(currentProgress)}%`;
        progressBarRef.current.style.width = `${currentProgress}%`;
      }
    };

    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frame);
    };
  }, [onComplete]);

  if (!loading) {
    return (
      <div className="w-full h-full relative crt glitch-container animate-fade-in border border-[#400010] overflow-hidden bg-black flex flex-col justify-end items-center">
        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[80%] object-contain object-bottom filter contrast-125 z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none z-10"></div>
        <div className="absolute bottom-4 left-4 right-4 bg-[#110000] border border-[#FFD700] p-4 z-20">
          <h2 className="text-[#FFD700] font-bold tracking-widest uppercase glitch" data-text="ACCESS GRANTED: RAIDEN">ACCESS GRANTED: RAIDEN</h2>
          <p className="text-[#FFD700] text-xs mt-2 font-mono">
            "We're a PMC. We don't need a reason to fight. We just need a paycheck." - Desperado Enforcement.LLC
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative crt shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-black overflow-hidden flex flex-col justify-center items-center">
      
      {/* Background Image filling the whole container, but NOT enlarged */}
      <img 
        src={raidenImg} 
        alt="Raiden in Suit" 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[80%] object-contain object-bottom filter contrast-125 z-0"
      />

      {/* Matrix Canvas filling the whole container */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full cursor-crosshair z-0 mix-blend-screen opacity-90"
        style={{ imageRendering: 'pixelated' }}
      />

      {/* Loading Text */}
      <div className="relative z-10 flex flex-col items-center justify-center w-[90%] sm:w-[80%] max-w-2xl pointer-events-none p-3 drop-shadow-2xl">
        <div ref={progressTextRef} className="text-[#FFD700] font-mono text-[10px] sm:text-xs md:text-sm mb-2 text-center w-full break-words font-bold drop-shadow-md">
          DESPERADO ENFORCEMENT.LLC DECRYPTION... 0%
        </div>
        <div className="w-full h-3 bg-black p-0.5">
          <div ref={progressBarRef} className="h-full bg-[#FFD700] transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(255,215,0,0.8)]" style={{ width: '0%' }}></div>
        </div>
      </div>

    </div>
  );
}
