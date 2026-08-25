import React, { useState } from 'react';
import { Terminal, Database, Lock, Unlock, FileText } from 'lucide-react';
import type { EventLogItem, LoreNode, EmotionalState } from '../types';

interface EventLogPanelProps {
  logs: EventLogItem[];
  loreNodes: LoreNode[];
  emotionalState: EmotionalState;
  onSelectLoreNode: (node: LoreNode) => void;
}

export const EventLogPanel: React.FC<EventLogPanelProps> = ({
  logs,
  loreNodes,
  emotionalState,
  onSelectLoreNode,
}) => {
  const [activeTab, setActiveTab] = useState<'logs' | 'lore'>('logs');

  const getLogTypeBadge = (type: EventLogItem['type']) => {
    switch (type) {
      case 'threat':
        return 'text-cyber-red border-cyber-red/40 bg-red-950/30';
      case 'warn':
        return 'text-cyber-amber border-cyber-amber/40 bg-amber-950/30';
      case 'memory':
        return 'text-purple-400 border-purple-400/40 bg-purple-950/30';
      case 'secret':
        return 'text-emerald-400 border-emerald-400/40 bg-emerald-950/30';
      default:
        return 'text-cyber-cyan border-cyber-cyan/40 bg-cyan-950/30';
    }
  };

  return (
    <aside className="w-full lg:w-80 flex flex-col gap-2.5 font-mono text-xs select-none">
      <div className={`cyber-panel p-3 rounded-sm border flex-1 flex flex-col min-h-[380px] max-h-[600px] ${
        emotionalState === 'COMBAT' ? 'cyber-panel-combat' : ''
      }`}>
        {/* Panel Tabs */}
        <div className="flex items-center justify-between border-b border-cyber-cyan/20 pb-2 mb-2.5">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('logs')}
              className={`px-2.5 py-1 rounded text-[11px] font-display font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'logs'
                  ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/50 shadow-cyan-glow'
                  : 'text-cyber-textMuted hover:text-gray-200'
              }`}
            >
              <Terminal className="w-3 h-3" />
              EVENT LOG
            </button>
            <button
              onClick={() => setActiveTab('lore')}
              className={`px-2.5 py-1 rounded text-[11px] font-display font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'lore'
                  ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/50 shadow-cyan-glow'
                  : 'text-cyber-textMuted hover:text-gray-200'
              }`}
            >
              <Database className="w-3 h-3" />
              LORE ARCHIVE ({loreNodes.filter(n => n.unlocked).length}/{loreNodes.length})
            </button>
          </div>
        </div>

        {/* Tab 1: Live Event Logs Stream */}
        {activeTab === 'logs' && (
          <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {logs.length === 0 ? (
              <div className="text-center text-cyber-textMuted py-8">
                No telemetry recorded yet.
              </div>
            ) : (
              logs.map((log) => (
                <div
                  key={log.id}
                  className="p-1.5 rounded bg-black/40 border border-gray-800/80 hover:border-cyber-cyan/30 transition-colors flex items-start gap-2 text-[11px]"
                >
                  <span className="text-cyber-textMuted whitespace-nowrap text-[10px]">
                    [{log.timestamp}]
                  </span>
                  <div className="flex-1">
                    <span className="text-cyber-textBright leading-snug">
                      {log.message}
                    </span>
                  </div>
                  <span className={`px-1 py-0.2 rounded border text-[9px] uppercase font-bold tracking-tight ${getLogTypeBadge(log.type)}`}>
                    {log.type}
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Lore Memory Nodes Archive */}
        {activeTab === 'lore' && (
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {loreNodes.map((node) => (
              <div
                key={node.id}
                onClick={() => node.unlocked && onSelectLoreNode(node)}
                className={`p-2.5 rounded border transition-all ${
                  node.unlocked
                    ? 'border-cyber-cyan/40 bg-cyan-950/20 hover:border-cyber-cyan hover:bg-cyan-950/40 cursor-pointer'
                    : 'border-gray-900 bg-black/50 opacity-60 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] text-cyber-cyan font-bold">
                    {node.code}
                  </span>
                  {node.unlocked ? (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-400">
                      <Unlock className="w-2.5 h-2.5" />
                      UNLOCKED
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] text-gray-500">
                      <Lock className="w-2.5 h-2.5" />
                      ENCRYPTED
                    </span>
                  )}
                </div>

                <div className="font-display text-xs font-bold text-cyber-textBright mb-0.5">
                  {node.unlocked ? node.title : '••••••••••••••••••••'}
                </div>

                <p className="text-[10px] text-cyber-textMuted line-clamp-2">
                  {node.unlocked ? node.summary : 'Encrypted memory node. Recover by querying NEXUS.'}
                </p>

                {node.unlocked && (
                  <div className="mt-1.5 flex items-center gap-1 text-[9px] text-cyber-cyan font-mono hover:underline">
                    <FileText className="w-2.5 h-2.5" />
                    [ CLICK TO INSPECT HOLOGRAM ]
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Footer info in right panel */}
        <div className="mt-2 pt-2 border-t border-cyber-cyan/15 flex items-center justify-between text-[10px] text-cyber-textMuted">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
            <span>ENCRYPTION: QUANTUM-256</span>
          </div>
          <span>NODES: {loreNodes.filter(n => n.unlocked).length} OF 6</span>
        </div>
      </div>
    </aside>
  );
};
