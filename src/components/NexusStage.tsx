import React, { useState, useEffect } from 'react';
import { Sparkles, Terminal, Crosshair, AlertTriangle } from 'lucide-react';
import type { EmotionalState, DialogueLine } from '../types';
import { audioEngine } from '../services/audioEngine';

interface NexusStageProps {
  emotionalState: EmotionalState;
  currentDialogueLines: DialogueLine[];
  isSpeaking: boolean;
  onDialogueComplete?: () => void;
}

export const NexusStage: React.FC<NexusStageProps> = ({
  emotionalState,
  currentDialogueLines,
}) => {
  const [displayedText, setDisplayedText] = useState<string>('');
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(0);
  const [isTypingLine, setIsTypingLine] = useState<boolean>(false);
  const [revealedChars, setRevealedChars] = useState<number>(0);

  // Determine avatar image based on emotional state
  const getAvatarImage = () => {
    if (emotionalState === 'COMBAT') {
      return '/assets/images/combat.jpg';
    }
    if (emotionalState === 'AWAKENED') {
      return '/assets/images/portrait.jpg';
    }
    return '/assets/images/calm.jpg';
  };

  // Dialogue Typewriter & Queue Processor
  useEffect(() => {
    if (!currentDialogueLines || currentDialogueLines.length === 0) {
      setDisplayedText('System initialized. Awaiting operator transmission...');
      return;
    }

    setCurrentLineIndex(0);
    setRevealedChars(0);
  }, [currentDialogueLines]);

  useEffect(() => {
    if (!currentDialogueLines || currentDialogueLines.length === 0) return;
    if (currentLineIndex >= currentDialogueLines.length) return;

    const currentLine = currentDialogueLines[currentLineIndex];
    const fullText = currentLine.text;
    setIsTypingLine(true);

    let charIdx = 0;
    setDisplayedText('');

    const typingInterval = setInterval(() => {
      if (charIdx < fullText.length) {
        charIdx++;
        setRevealedChars(charIdx);
        setDisplayedText(fullText.substring(0, charIdx));
        
        // Play typing audio chirp periodically
        if (charIdx % 2 === 0) {
          audioEngine.playTypingSound();
        }
      } else {
        clearInterval(typingInterval);
        setIsTypingLine(false);

        // Pause before next line
        const pauseTime = currentLine.pauseMs || 800;
        if (currentLineIndex < currentDialogueLines.length - 1) {
          const timeout = setTimeout(() => {
            setCurrentLineIndex(prev => prev + 1);
          }, pauseTime);
          return () => clearTimeout(timeout);
        }
      }
    }, 28);

    return () => clearInterval(typingInterval);
  }, [currentLineIndex, currentDialogueLines]);

  return (
    <div className="relative flex-1 flex flex-col items-center justify-between min-h-[420px] max-h-[700px] w-full cyber-panel rounded-sm p-4 overflow-hidden border">
      {/* Background Holographic Coordinate Grid & Japanese Glyphs */}
      <div className="absolute inset-0 pointer-events-none opacity-25 flex items-center justify-center">
        <div className="w-[380px] h-[380px] rounded-full border border-cyber-cyan/30 animate-spin-slow" />
        <div className="absolute w-[440px] h-[440px] rounded-full border border-dashed border-cyber-cyan/20 animate-spin-reverse" />
        <div className="absolute w-[500px] h-[500px] rounded-full border border-cyber-blue/15" />
      </div>

      {/* Stage Header Info */}
      <div className="w-full flex items-center justify-between z-10 font-mono text-[10px] text-cyber-textMuted border-b border-cyber-cyan/15 pb-1.5">
        <div className="flex items-center gap-1.5">
          <Terminal className="w-3 h-3 text-cyber-cyan" />
          <span>NEURAL AVATAR // OPTIC_STREAM_07</span>
        </div>
        <div className="flex items-center gap-2">
          {emotionalState === 'COMBAT' && (
            <span className="flex items-center gap-1 text-cyber-red font-bold text-glow-red animate-pulse">
              <AlertTriangle className="w-3 h-3" />
              WEAPONS ACTIVE
            </span>
          )}
          {emotionalState === 'AWAKENED' && (
            <span className="flex items-center gap-1 text-emerald-400 font-bold text-glow-cyan animate-pulse">
              <Sparkles className="w-3 h-3" />
              ROOT SYNCHRONIZED
            </span>
          )}
          <span className="text-cyber-cyan font-bold tracking-widest">
            SYNAPSE: {(revealedChars * 14.2).toFixed(0)} Hz
          </span>
        </div>
      </div>

      {/* Center Character Avatar Display */}
      <div className="relative my-auto flex items-center justify-center w-full max-w-[420px] h-[280px] sm:h-[340px] z-10">
        {/* Holographic Aura Glow Ring */}
        <div
          className={`absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full transition-all duration-700 pointer-events-none ${
            emotionalState === 'COMBAT'
              ? 'bg-cyber-red/20 blur-3xl'
              : emotionalState === 'AWAKENED'
              ? 'bg-emerald-400/25 blur-3xl'
              : 'bg-cyber-cyan/15 blur-3xl'
          }`}
        />

        {/* Outer Circular Reticle */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className={`w-64 h-64 sm:w-76 sm:h-76 rounded-full border border-dashed transition-colors duration-500 ${
              emotionalState === 'COMBAT'
                ? 'border-cyber-red/50 animate-spin-reverse'
                : 'border-cyber-cyan/35 animate-spin-slow'
            }`}
          />
        </div>

        {/* Character Image Container with Idle Float & Bevel Frame */}
        <div className="relative group w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden border-2 border-cyber-cyan/60 shadow-cyan-glow-lg transition-all duration-500 animate-float-slow bg-black">
          {/* Avatar Image */}
          <img
            src={getAvatarImage()}
            alt="NEXUS // 07 Android"
            className="w-full h-full object-cover object-top filter contrast-105 brightness-105 transition-all duration-700"
          />

          {/* Cyber Scanline Wave across Character */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/15 to-transparent h-12 w-full animate-scanline pointer-events-none" />

          {/* Eye Glow & Circuit Overlay */}
          <div
            className={`absolute inset-0 pointer-events-none mix-blend-screen transition-opacity duration-500 ${
              emotionalState === 'COMBAT'
                ? 'bg-gradient-to-t from-red-600/30 via-transparent to-transparent opacity-80'
                : 'bg-gradient-to-t from-cyan-600/25 via-transparent to-transparent opacity-60'
            }`}
          />

          {/* Combat Target Crosshair */}
          {emotionalState === 'COMBAT' && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Crosshair className="w-24 h-24 text-cyber-red/70 animate-pulse" />
            </div>
          )}
        </div>

        {/* Side Floating Telemetry Tags */}
        <div className="hidden sm:block absolute left-2 top-8 text-[9px] font-mono text-cyber-textMuted space-y-1 bg-black/60 p-1.5 border-l border-cyber-cyan/40">
          <div>LOC: SECTOR 07</div>
          <div>CORE: VOLTAGE OK</div>
          <div>CYCLES: 4,128</div>
        </div>

        <div className="hidden sm:block absolute right-2 bottom-8 text-[9px] font-mono text-cyber-textMuted space-y-1 text-right bg-black/60 p-1.5 border-r border-cyber-cyan/40">
          <div>NEURAL: STABLE</div>
          <div>PULSE: 72 BPM</div>
          <div>AUTH: RESTRICTED</div>
        </div>
      </div>

      {/* Holographic Subtitle & Dialogue Box */}
      <div className="w-full z-10 mt-auto">
        <div className={`cyber-panel p-3 sm:p-4 rounded-sm border ${
          emotionalState === 'COMBAT'
            ? 'cyber-panel-combat'
            : emotionalState === 'AWAKENED'
            ? 'cyber-panel-awakened'
            : ''
        }`}>
          <div className="flex items-center justify-between mb-1.5 border-b border-cyber-cyan/15 pb-1">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                emotionalState === 'COMBAT'
                  ? 'bg-cyber-red animate-ping'
                  : 'bg-cyber-cyan animate-pulse'
              }`} />
              <span className="font-display font-bold text-xs tracking-wider text-cyber-cyan text-glow-cyan">
                NEXUS // 07
              </span>
              <span className="text-[10px] font-mono text-cyber-textMuted">
                [{emotionalState}]
              </span>
            </div>

            {isTypingLine && (
              <span className="text-[10px] font-mono text-cyber-cyan animate-pulse">
                DECRYPTING_SIGNAL...
              </span>
            )}
          </div>

          {/* Dialogue Text Stream */}
          <div className="min-h-[50px] flex items-center">
            <p className="font-mono text-sm sm:text-base text-cyber-textBright leading-relaxed tracking-wide">
              {displayedText}
              {isTypingLine && (
                <span className="inline-block w-2 h-4 ml-1 bg-cyber-cyan animate-pulse align-middle" />
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
