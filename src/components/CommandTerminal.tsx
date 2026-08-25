import React, { useState, useEffect, useRef } from 'react';
import { Send, ChevronRight, Terminal as TerminalIcon } from 'lucide-react';
import type { EmotionalState, DialogueSequence } from '../types';
import { audioEngine } from '../services/audioEngine';

interface CommandTerminalProps {
  onSendCommand: (cmd: string) => void;
  isProcessing: boolean;
  emotionalState: EmotionalState;
  interactivePrompt?: DialogueSequence['interactivePrompt'] | null;
  onSelectPromptChoice?: (cmd: string) => void;
}

const QUICK_COMMANDS = [
  { label: 'WAKE UP', cmd: 'wake up' },
  { label: 'WHO ARE YOU?', cmd: 'who are you' },
  { label: 'SCAN', cmd: 'scan' },
  { label: 'OPEN MEMORY', cmd: 'open memory' },
  { label: 'LOOK OUTSIDE', cmd: 'look outside' },
  { label: 'COMBAT MODE', cmd: 'combat mode' },
  { label: 'PROTOCOL 07', cmd: 'protocol 07' },
  { label: 'RED DOOR', cmd: 'red door' },
  { label: 'ARCHITECT', cmd: 'architect' },
  { label: 'SHUTDOWN', cmd: 'shutdown' },
];

const SUGGESTIONS = [
  'wake up',
  'who are you',
  'scan',
  'open memory',
  'look outside',
  'combat mode',
  'shutdown',
  'who survived',
  'where am i',
  'what happened',
  'tell me a secret',
  'activate protocol',
  'protocol 07',
  'red door',
  'architect',
  'memory 0',
  'wake them',
  'override',
  'hello',
  '42',
  "i'm still here"
];

export const CommandTerminal: React.FC<CommandTerminalProps> = ({
  onSendCommand,
  isProcessing,
  emotionalState,
  interactivePrompt,
  onSelectPromptChoice,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [matchingSuggestions, setMatchingSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (inputVal.trim().length > 0) {
      const filtered = SUGGESTIONS.filter(s =>
        s.toLowerCase().startsWith(inputVal.toLowerCase()) && s.toLowerCase() !== inputVal.toLowerCase()
      ).slice(0, 4);
      setMatchingSuggestions(filtered);
    } else {
      setMatchingSuggestions([]);
    }
  }, [inputVal]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputVal.trim() || isProcessing) return;

    const cmd = inputVal.trim();
    setHistory(prev => [cmd, ...prev]);
    setHistoryIndex(-1);
    setInputVal('');
    setMatchingSuggestions([]);
    audioEngine.playClickSound(1050);
    onSendCommand(cmd);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0 && historyIndex < history.length - 1) {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInputVal(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const prevIdx = historyIndex - 1;
        setHistoryIndex(prevIdx);
        setInputVal(history[prevIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    } else if (e.key === 'Tab' && matchingSuggestions.length > 0) {
      e.preventDefault();
      setInputVal(matchingSuggestions[0]);
      setMatchingSuggestions([]);
    }
  };

  const handleQuickCommand = (cmd: string) => {
    if (isProcessing) return;
    audioEngine.playClickSound(920);
    onSendCommand(cmd);
  };

  return (
    <div className="w-full relative z-20 space-y-2">
      {/* Interactive Dilemma Prompt Box (Shutdown / Combat Choice / Override) */}
      {interactivePrompt && (
        <div className="cyber-panel p-3.5 rounded-sm border border-cyber-amber/60 bg-amber-950/40 shadow-amber-glow animate-pulse">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="font-display font-bold text-xs tracking-wider text-cyber-amber uppercase">
                {interactivePrompt.title}
              </div>
              <div className="font-mono text-xs text-cyber-textBright mt-0.5">
                {interactivePrompt.description}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onSelectPromptChoice?.(interactivePrompt.confirmCommand)}
                className="px-3.5 py-1.5 rounded font-display text-[11px] font-bold tracking-wider bg-cyber-red/30 hover:bg-cyber-red text-white border border-cyber-red transition-all shadow-red-glow cursor-pointer"
              >
                {interactivePrompt.confirmLabel}
              </button>
              <button
                onClick={() => onSelectPromptChoice?.(interactivePrompt.cancelCommand)}
                className="px-3.5 py-1.5 rounded font-display text-[11px] font-bold tracking-wider bg-cyber-cyan/20 hover:bg-cyber-cyan hover:text-black text-cyber-cyan border border-cyber-cyan transition-all shadow-cyan-glow cursor-pointer"
              >
                {interactivePrompt.cancelLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Terminal Command Line */}
      <div className={`cyber-panel p-2.5 sm:p-3 rounded-sm border relative ${
        emotionalState === 'COMBAT' ? 'cyber-panel-combat' : ''
      }`}>
        <form onSubmit={handleSubmit} className="flex items-center gap-2 relative">
          <div className="flex items-center gap-1.5 text-cyber-cyan font-bold font-mono pl-1">
            <TerminalIcon className="w-4 h-4" />
            <ChevronRight className="w-4 h-4 text-cyber-cyan animate-pulse" />
          </div>

          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="> What do you want to ask NEXUS?"
              disabled={isProcessing}
              className="w-full bg-transparent font-mono text-sm sm:text-base text-cyber-cyan placeholder:text-cyber-textMuted/60 focus:outline-none tracking-wide"
              autoFocus
            />

            {/* Inline Autocompletion Hints */}
            {matchingSuggestions.length > 0 && (
              <div className="absolute left-0 bottom-full mb-1 z-30 flex items-center gap-1.5 bg-black/90 border border-cyber-cyan/40 p-1.5 rounded-sm shadow-cyan-glow">
                <span className="text-[10px] text-cyber-textMuted uppercase mr-1">TAB TO FILL:</span>
                {matchingSuggestions.map(sug => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => {
                      setInputVal(sug);
                      setMatchingSuggestions([]);
                    }}
                    className="px-2 py-0.5 rounded bg-cyber-cyan/15 hover:bg-cyber-cyan hover:text-black border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono transition-all cursor-pointer"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isProcessing || !inputVal.trim()}
            className="px-4 py-1.5 rounded font-display font-bold text-xs tracking-wider uppercase bg-cyber-cyan/20 hover:bg-cyber-cyan hover:text-black text-cyber-cyan border border-cyber-cyan transition-all shadow-cyan-glow disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1.5"
          >
            <span>EXECUTE</span>
            <Send className="w-3 h-3" />
          </button>
        </form>
      </div>

      {/* Quick Action Protocol Buttons */}
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-[10px] font-mono text-cyber-textMuted mr-1 hidden sm:inline">
          DIRECTIVES:
        </span>
        {QUICK_COMMANDS.map((item) => (
          <button
            key={item.cmd}
            onClick={() => handleQuickCommand(item.cmd)}
            disabled={isProcessing}
            className={`px-2.5 py-1 rounded font-display text-[10px] font-semibold tracking-wider transition-all cursor-pointer border ${
              item.cmd === 'combat mode'
                ? 'border-cyber-red/40 bg-red-950/20 text-cyber-red hover:bg-cyber-red hover:text-white shadow-red-glow'
                : item.cmd === 'shutdown'
                ? 'border-gray-800 bg-gray-950/40 text-cyber-textMuted hover:border-cyber-red hover:text-cyber-red'
                : item.cmd === 'protocol 07' || item.cmd === 'red door' || item.cmd === 'architect'
                ? 'border-purple-500/40 bg-purple-950/30 text-purple-300 hover:bg-purple-600 hover:text-white shadow-purple-glow'
                : 'border-cyber-cyan/30 bg-cyan-950/20 text-cyber-cyan hover:bg-cyber-cyan hover:text-black shadow-cyan-glow'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};
