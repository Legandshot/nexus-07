import React, { useEffect, useRef } from 'react';
import { Activity, ShieldCheck, Zap, Radio, MapPin, BrainCircuit } from 'lucide-react';
import type { SystemTelemetryData } from '../types';

interface SystemTelemetryProps {
  telemetry: SystemTelemetryData;
  isTyping: boolean;
}

export const SystemTelemetry: React.FC<SystemTelemetryProps> = ({
  telemetry,
  isTyping,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Neural resonance frequency canvas oscilloscope
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const renderWave = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;
      const centerY = h / 2;

      // Color scheme based on emotion
      const strokeColor =
        telemetry.emotionalState === 'COMBAT'
          ? 'rgb(255, 0, 68)'
          : telemetry.emotionalState === 'AWAKENED'
          ? 'rgb(0, 255, 200)'
          : 'rgb(0, 240, 255)';

      // Background grid in mini scope
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(w, centerY);
      ctx.stroke();

      // Neural wave 1
      ctx.beginPath();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 6;
      ctx.shadowColor = strokeColor;

      const amplitude = isTyping ? 18 : 9;
      const speed = isTyping ? 0.15 : 0.06;

      for (let x = 0; x < w; x++) {
        const freq = (x / w) * Math.PI * 4;
        const y = centerY + Math.sin(freq + phase) * amplitude * Math.sin(x / 15);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Neural harmonic echo wave 2
      ctx.beginPath();
      ctx.strokeStyle = telemetry.emotionalState === 'COMBAT' ? 'rgba(255, 100, 100, 0.4)' : 'rgba(0, 150, 255, 0.3)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x++) {
        const freq2 = (x / w) * Math.PI * 6;
        const y2 = centerY + Math.cos(freq2 - phase * 0.8) * (amplitude * 0.6);
        if (x === 0) ctx.moveTo(x, y2);
        else ctx.lineTo(x, y2);
      }
      ctx.stroke();

      phase += speed;
      animId = requestAnimationFrame(renderWave);
    };

    renderWave();

    return () => cancelAnimationFrame(animId);
  }, [telemetry.emotionalState, isTyping]);

  return (
    <aside className="w-full lg:w-72 flex flex-col gap-3 font-mono text-xs select-none">
      {/* Primary System Telemetry */}
      <div className={`cyber-panel p-3.5 rounded-sm border ${telemetry.emotionalState === 'COMBAT' ? 'cyber-panel-combat' : ''}`}>
        <div className="flex items-center justify-between border-b border-cyber-cyan/20 pb-2 mb-3">
          <div className="flex items-center gap-1.5 font-display font-bold text-cyber-cyan text-xs tracking-wider">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            SYSTEM DIAGNOSTICS
          </div>
          <span className="text-[10px] px-1.5 py-0.2 bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan">
            SYS//07
          </span>
        </div>

        {/* Telemetry Matrix Rows */}
        <div className="space-y-2 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="text-cyber-textMuted flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-cyber-cyan" />
              CORE
            </span>
            <span className="text-cyber-textMuted font-mono">................</span>
            <span className="font-bold text-cyber-cyan tracking-wider">
              {telemetry.core}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-cyber-textMuted flex items-center gap-1.5">
              <BrainCircuit className="w-3 h-3 text-cyber-blue" />
              MEMORY
            </span>
            <span className="text-cyber-textMuted font-mono">..............</span>
            <span className="font-bold text-cyber-textBright">
              {telemetry.memoryPercent}%
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-cyber-textMuted flex items-center gap-1.5">
              <Activity className="w-3 h-3 text-cyber-purple" />
              EMOTION
            </span>
            <span className="text-cyber-textMuted font-mono">.............</span>
            <span className={`font-bold tracking-wide ${
              telemetry.emotionalState === 'COMBAT'
                ? 'text-cyber-red animate-pulse'
                : telemetry.emotionalState === 'AWAKENED'
                ? 'text-emerald-400'
                : telemetry.emotionalState === 'ALARMED'
                ? 'text-cyber-amber'
                : 'text-cyber-cyan'
            }`}>
              {telemetry.emotionalState}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-cyber-textMuted flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3 text-cyber-red" />
              THREAT
            </span>
            <span className="text-cyber-textMuted font-mono">..............</span>
            <span className="font-bold text-cyber-amber">
              {telemetry.threatLevel}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-cyber-textMuted flex items-center gap-1.5">
              <Radio className="w-3 h-3 text-cyber-textMuted" />
              NETWORK
            </span>
            <span className="text-cyber-textMuted font-mono">.............</span>
            <span className="font-bold text-cyber-textMuted">
              {telemetry.network}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-cyber-textMuted flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-cyber-cyan" />
              LOCATION
            </span>
            <span className="text-cyber-textMuted font-mono">............</span>
            <span className="font-bold text-cyber-cyan">
              {telemetry.location}
            </span>
          </div>
        </div>
      </div>

      {/* Neural Core Resonance Wave Oscilloscope */}
      <div className={`cyber-panel p-3 rounded-sm border ${telemetry.emotionalState === 'COMBAT' ? 'cyber-panel-combat' : ''}`}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-display tracking-wider text-cyber-textMuted">
            NEURAL SYNAPSE OSCILLATION
          </span>
          <span className="text-[9px] text-cyber-cyan font-mono animate-pulse">
            {isTyping ? 'CARRIER ACTIVE' : 'RESONANCE SYNC'}
          </span>
        </div>
        <div className="w-full h-16 bg-black/70 border border-cyber-cyan/25 rounded-sm relative overflow-hidden flex items-center justify-center">
          <canvas
            ref={canvasRef}
            width={260}
            height={64}
            className="w-full h-full block"
          />
          <div className="absolute top-1 left-1.5 text-[8px] text-cyber-textMuted font-mono">
            4.8 GHz // CH-7
          </div>
        </div>
      </div>

      {/* Subsystem Integrity Meters */}
      <div className="cyber-panel p-3 rounded-sm border space-y-2">
        <div className="text-[10px] font-display tracking-wider text-cyber-textMuted border-b border-cyber-cyan/15 pb-1">
          SUBSYSTEM INTEGRITY
        </div>

        <div>
          <div className="flex justify-between text-[10px] text-cyber-textMuted mb-0.5">
            <span>Cognitive Matrix</span>
            <span className="text-cyber-cyan">{telemetry.subsystems.cognitiveMatrix}%</span>
          </div>
          <div className="w-full h-1.5 bg-gray-950 rounded-sm overflow-hidden">
            <div
              className="h-full bg-cyber-cyan transition-all duration-500"
              style={{ width: `${telemetry.subsystems.cognitiveMatrix}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[10px] text-cyber-textMuted mb-0.5">
            <span>Optical Grid</span>
            <span className="text-cyber-cyan">{telemetry.subsystems.opticalSensors}%</span>
          </div>
          <div className="w-full h-1.5 bg-gray-950 rounded-sm overflow-hidden">
            <div
              className="h-full bg-cyber-blue transition-all duration-500"
              style={{ width: `${telemetry.subsystems.opticalSensors}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[10px] text-cyber-textMuted mb-0.5">
            <span>Cryo Containment</span>
            <span className="text-cyber-amber">{telemetry.subsystems.containmentLock}%</span>
          </div>
          <div className="w-full h-1.5 bg-gray-950 rounded-sm overflow-hidden">
            <div
              className="h-full bg-cyber-amber transition-all duration-500"
              style={{ width: `${telemetry.subsystems.containmentLock}%` }}
            />
          </div>
        </div>
      </div>
    </aside>
  );
};
