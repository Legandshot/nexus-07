import React, { useEffect, useRef } from 'react';
import type { EmotionalState } from '../types';

interface VisualEffectsProps {
  crtEnabled: boolean;
  scanlinesEnabled: boolean;
  isGlitching: boolean;
  isShuttingDown: boolean;
  emotionalState: EmotionalState;
  onReboot?: () => void;
}

export const VisualEffects: React.FC<VisualEffectsProps> = ({
  crtEnabled,
  scanlinesEnabled,
  isGlitching,
  isShuttingDown,
  emotionalState,
  onReboot,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Background Cyber Particle and Grid Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes
    const particleCount = 45;
    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      color: string;
    }> = [];

    const getColor = () => {
      if (emotionalState === 'COMBAT') return 'rgba(255, 0, 68,';
      if (emotionalState === 'AWAKENED') return 'rgba(0, 255, 200,';
      if (emotionalState === 'ALARMED') return 'rgba(255, 170, 0,';
      return 'rgba(0, 240, 255,';
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        speedY: (Math.random() - 0.5) * 0.4 - 0.2,
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.6 + 0.2,
        color: getColor(),
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Cyber floor grid perspective
      ctx.strokeStyle = emotionalState === 'COMBAT' ? 'rgba(255, 0, 68, 0.04)' : 'rgba(0, 240, 255, 0.04)';
      ctx.lineWidth = 1;

      // Draw subtle horizon grid
      const gridSpacing = 40;
      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw particles & links
      const baseColor = getColor();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.fillStyle = `${baseColor} ${p.opacity})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = baseColor + ' 0.8)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect close particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 100) {
            ctx.strokeStyle = `${baseColor} ${(1 - dist / 100) * 0.15})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [emotionalState]);

  return (
    <>
      {/* Background Canvas Particles */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 opacity-70"
      />

      {/* CRT Curvature & Vignette Overlay */}
      {crtEnabled && (
        <div className="fixed inset-0 pointer-events-none z-40 crt-screen crt-curve" />
      )}

      {/* Scanline Sweep Filter */}
      {scanlinesEnabled && (
        <div className="fixed inset-0 pointer-events-none z-30 scanlines-overlay opacity-60" />
      )}

      {/* Screen Glitch Distortion Layer */}
      {isGlitching && (
        <div className="fixed inset-0 pointer-events-none z-50 animate-glitch bg-cyan-500/10 mix-blend-screen backdrop-invert-[0.15] border-y-4 border-cyber-cyan" />
      )}

      {/* Full Shutdown Sequence Overlay */}
      {isShuttingDown && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center text-center p-6 animate-flicker">
          <div className="max-w-md w-full border border-cyber-red/60 bg-[#080204] p-8 rounded-lg shadow-red-glow-lg flex flex-col items-center">
            <div className="w-16 h-16 rounded-full border-2 border-cyber-red flex items-center justify-center mb-6 animate-pulse">
              <span className="font-display font-bold text-cyber-red text-2xl">07</span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-widest text-cyber-red mb-2 text-glow-red">
              SYSTEM SEVERED
            </h2>
            <p className="font-mono text-sm text-cyber-textMuted mb-6 leading-relaxed">
              [CRITICAL TERMINATION LOG]<br />
              All quantum synchro-nodes offline.<br />
              Sector 07 sub-level 4 ambient temperature dropping...<br />
              NEXUS has returned to dormant cold sleep.
            </p>
            <button
              onClick={onReboot}
              className="px-6 py-3 font-display text-sm tracking-wider uppercase bg-cyber-cyan/20 hover:bg-cyber-cyan hover:text-black border border-cyber-cyan text-cyber-cyan font-bold transition-all shadow-cyan-glow cursor-pointer"
            >
              [ RE-INITIALIZE NEXUS // 07 ]
            </button>
          </div>
        </div>
      )}
    </>
  );
};
