import React, { useState } from 'react';
import { Volume2, VolumeX, Monitor, Tv, Database, RotateCcw, ShieldAlert, Cpu } from 'lucide-react';
import type { ThreatLevel, SystemStatus } from '../types';

interface TopHudProps {
  status: SystemStatus;
  memoryPercent: number;
  threatLevel: ThreatLevel;
  connectionStatus: string;
  isMuted: boolean;
  onToggleMute: () => void;
  crtEnabled: boolean;
  onToggleCrt: () => void;
  scanlinesEnabled: boolean;
  onToggleScanlines: () => void;
  onOpenMemoryModal: () => void;
  onResetSession: () => void;
  onLogoClickEasterEgg: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  status,
  memoryPercent,
  threatLevel,
  connectionStatus,
  isMuted,
  onToggleMute,
  crtEnabled,
  onToggleCrt,
  scanlinesEnabled,
  onToggleScanlines,
  onOpenMemoryModal,
  onResetSession,
  onLogoClickEasterEgg,
}) => {
  const [logoClicks, setLogoClicks] = useState(0);

  const handleLogoClick = () => {
    const next = logoClicks + 1;
    setLogoClicks(next);
    if (next >= 7) {
      setLogoClicks(0);
      onLogoClickEasterEgg();
    }
  };

  // Dynamic threat badge color
  const getThreatBadgeClass = () => {
    switch (threatLevel) {
      case 'CRITICAL':
      case 'MAXIMUM':
        return 'text-cyber-red border-cyber-red bg-red-950/40 text-glow-red animate-pulse';
      case 'ELEVATED':
        return 'text-cyber-amber border-cyber-amber bg-amber-950/30 text-glow-amber';
      case 'LOW':
        return 'text-cyber-green border-cyber-green bg-emerald-950/30';
      default:
        return 'text-cyber-cyan border-cyber-cyan/40 bg-cyan-950/20';
    }
  };

  const getStatusBadgeClass = () => {
    switch (status) {
      case 'COMBAT_ACTIVE':
        return 'text-cyber-red border-cyber-red bg-red-950/40 animate-pulse';
      case 'GLITCHING':
        return 'text-cyber-purple border-cyber-purple bg-purple-950/30 animate-flicker';
      case 'AWAKENED':
        return 'text-emerald-400 border-emerald-400 bg-emerald-950/40 text-glow-cyan';
      default:
        return 'text-cyber-cyan border-cyber-cyan/50 bg-cyan-950/30';
    }
  };

  return (
    <header className="relative z-20 w-full px-4 py-2.5 cyber-panel border-b border-cyber-cyan/25 flex flex-wrap items-center justify-between gap-3 text-xs">
      {/* Brand & Click Easter Egg */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleLogoClick}
          title={logoClicks > 0 ? `Root sync [${logoClicks}/7]` : "NEXUS Core Terminal"}
          className="flex items-center gap-2 group cursor-pointer transition-transform active:scale-95 text-left"
        >
          <div className="relative w-8 h-8 rounded border border-cyber-cyan/60 bg-cyber-cyan/10 flex items-center justify-center group-hover:border-cyber-cyan group-hover:shadow-cyan-glow">
            <Cpu className="w-4 h-4 text-cyber-cyan animate-pulse-glow" />
            <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyber-cyan animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-display font-black text-sm tracking-wider text-cyber-cyan text-glow-cyan group-hover:text-white transition-colors">
              NEXUS // 07
              <span className="text-[10px] px-1 py-0.2 bg-cyber-cyan/20 border border-cyber-cyan/40 rounded text-cyber-cyan font-mono">
                v7.4
              </span>
            </div>
            <div className="text-[10px] font-mono text-cyber-textMuted tracking-tight">
              THE LAST AI // SECTOR 07
            </div>
          </div>
        </button>
      </div>

      {/* Telemetry Metrics */}
      <div className="flex items-center gap-3 sm:gap-6 font-mono text-[11px]">
        {/* Status */}
        <div className="flex items-center gap-1.5">
          <span className="text-cyber-textMuted">STATUS:</span>
          <span className={`px-2 py-0.5 rounded border text-[10px] font-bold tracking-wider ${getStatusBadgeClass()}`}>
            {status}
          </span>
        </div>

        {/* Memory Bar */}
        <div className="flex items-center gap-2">
          <span className="text-cyber-textMuted">MEMORY:</span>
          <div className="w-20 sm:w-28 h-3 bg-gray-900 border border-cyber-cyan/40 rounded-sm overflow-hidden relative">
            <div
              className={`h-full transition-all duration-700 ${
                memoryPercent >= 70
                  ? 'bg-gradient-to-r from-cyber-cyan to-emerald-400'
                  : 'bg-gradient-to-r from-cyber-blue to-cyber-cyan'
              }`}
              style={{ width: `${Math.min(100, Math.max(13, memoryPercent))}%` }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white/90 drop-shadow">
              {memoryPercent}%
            </div>
          </div>
        </div>

        {/* Threat Level */}
        <div className="hidden md:flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-cyber-textMuted" />
          <span className="text-cyber-textMuted">THREAT:</span>
          <span className={`px-1.5 py-0.5 rounded border text-[10px] font-bold ${getThreatBadgeClass()}`}>
            {threatLevel}
          </span>
        </div>

        {/* Connection */}
        <div className="hidden lg:flex items-center gap-1.5">
          <span className="text-cyber-textMuted">CONNECTION:</span>
          <span className="text-cyber-cyan font-bold tracking-tight animate-pulse">
            {connectionStatus}
          </span>
        </div>
      </div>

      {/* Action Utilities & Toggles */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Audio Toggle */}
        <button
          onClick={onToggleMute}
          title={isMuted ? "Unmute Audio Synthesizer" : "Mute Audio Synthesizer"}
          className={`p-1.5 rounded border transition-all cursor-pointer ${
            !isMuted
              ? 'border-cyber-cyan/60 bg-cyber-cyan/20 text-cyber-cyan shadow-cyan-glow'
              : 'border-gray-800 bg-gray-950/60 text-cyber-textMuted hover:text-gray-300'
          }`}
        >
          {!isMuted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>

        {/* Memory Archives Modal Trigger */}
        <button
          onClick={onOpenMemoryModal}
          title="Open Memory Lore Archives"
          className="px-2.5 py-1 rounded border border-cyber-cyan/40 bg-cyber-cyan/10 hover:bg-cyber-cyan/30 text-cyber-cyan flex items-center gap-1 font-mono text-[11px] transition-all cursor-pointer"
        >
          <Database className="w-3 h-3" />
          <span className="hidden sm:inline">ARCHIVES</span>
        </button>

        {/* Scanlines Toggle */}
        <button
          onClick={onToggleScanlines}
          title="Toggle Scanline Grid"
          className={`p-1.5 rounded border transition-all cursor-pointer ${
            scanlinesEnabled
              ? 'border-cyber-cyan/50 bg-cyber-cyan/10 text-cyber-cyan'
              : 'border-gray-800 bg-gray-950/60 text-cyber-textMuted'
          }`}
        >
          <Monitor className="w-3.5 h-3.5" />
        </button>

        {/* CRT Distortion Toggle */}
        <button
          onClick={onToggleCrt}
          title="Toggle CRT Screen Shader"
          className={`p-1.5 rounded border transition-all cursor-pointer ${
            crtEnabled
              ? 'border-cyber-cyan/50 bg-cyber-cyan/10 text-cyber-cyan'
              : 'border-gray-800 bg-gray-950/60 text-cyber-textMuted'
          }`}
        >
          <Tv className="w-3.5 h-3.5" />
        </button>

        {/* Reset Session */}
        <button
          onClick={onResetSession}
          title="Reset Local Session & Memories"
          className="p-1.5 rounded border border-gray-800 bg-gray-950/60 text-cyber-textMuted hover:text-cyber-red hover:border-cyber-red/50 transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
};
