import React, { useEffect } from 'react';
import { X, Database, CheckCircle } from 'lucide-react';
import type { LoreNode } from '../types';
import { audioEngine } from '../services/audioEngine';

interface MemoryModalProps {
  node: LoreNode | null;
  onClose: () => void;
}

export const MemoryModal: React.FC<MemoryModalProps> = ({ node, onClose }) => {
  useEffect(() => {
    if (node) {
      audioEngine.playDecryptSound();
    }
  }, [node]);

  if (!node) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-flicker">
      <div className="relative w-full max-w-2xl cyber-panel p-5 sm:p-6 rounded-sm border border-cyber-cyan shadow-cyan-glow-lg flex flex-col max-h-[85vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-cyber-cyan/30 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded border border-cyber-cyan/60 bg-cyber-cyan/15 flex items-center justify-center">
              <Database className="w-4 h-4 text-cyber-cyan" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-cyber-cyan tracking-widest uppercase">
                DE-ENCRYPTED SECTOR RECORD // {node.code}
              </div>
              <h3 className="font-display text-base sm:text-lg font-bold text-cyber-textBright text-glow-cyan">
                {node.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded border border-cyber-cyan/40 bg-black/60 text-cyber-cyan hover:bg-cyber-cyan hover:text-black transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {/* Hologram Image Viewer */}
          {node.image && (
            <div className="relative rounded overflow-hidden border border-cyber-cyan/40 bg-black/80 max-h-56">
              <img
                src={node.image}
                alt={node.title}
                className="w-full h-full object-cover filter contrast-110 brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/70 border border-cyber-cyan/50 text-[10px] font-mono text-cyber-cyan flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
                OPTICAL_CAPTURE // SECTOR_07
              </div>
              <div className="absolute bottom-2 left-2 right-2 text-[11px] font-mono text-cyber-textBright drop-shadow">
                {node.subtitle}
              </div>
            </div>
          )}

          {/* Lore Content Blocks */}
          <div className="space-y-2.5 font-mono text-xs sm:text-sm text-cyber-textBright leading-relaxed bg-black/50 p-4 rounded border border-gray-800">
            {node.fullContent.map((paragraph, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-cyber-cyan font-bold select-none">&gt;</span>
                <p className="flex-1 text-slate-200">{paragraph}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-cyber-textMuted bg-cyan-950/20 p-2.5 rounded border border-cyber-cyan/20">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>SYNAPSE VERIFIED BY NEXUS // 07</span>
            </div>
            <span>HASH: 0x7F9B...07E4</span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="mt-4 pt-3 border-t border-cyber-cyan/20 flex items-center justify-between">
          <div className="text-[10px] font-mono text-cyber-textMuted">
            Press ESC or close button to return to terminal.
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded font-display font-bold text-xs uppercase bg-cyber-cyan/20 hover:bg-cyber-cyan hover:text-black text-cyber-cyan border border-cyber-cyan transition-all shadow-cyan-glow cursor-pointer"
          >
            DISMISS ARCHIVE
          </button>
        </div>
      </div>
    </div>
  );
};
