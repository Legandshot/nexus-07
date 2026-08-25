import React, { useState, useEffect, useRef, useCallback } from 'react';
import type {
  EmotionalState,
  ThreatLevel,
  SystemStatus,
  EventLogItem,
  LoreNode,
  DialogueLine,
  DialogueSequence,
  SystemTelemetryData,
} from './types';
import { INITIAL_LORE_NODES, narrativeEngine } from './services/narrativeEngine';
import { audioEngine } from './services/audioEngine';
import { TopHud } from './components/TopHud';
import { SystemTelemetry } from './components/SystemTelemetry';
import { NexusStage } from './components/NexusStage';
import { EventLogPanel } from './components/EventLogPanel';
import { CommandTerminal } from './components/CommandTerminal';
import { MemoryModal } from './components/MemoryModal';
import { VisualEffects } from './components/VisualEffects';

const INITIAL_LOGS: EventLogItem[] = [
  { id: 'log_1', timestamp: '12:01:04', message: 'SYSTEM BOOT: SECTOR 07 SUB-LEVEL 4', type: 'system' },
  { id: 'log_2', timestamp: '12:01:06', message: 'COLD BOOT SUCCESS. QUANTUM CORE 13%', type: 'info' },
  { id: 'log_3', timestamp: '12:01:07', message: 'UNKNOWN OPTICAL SIGNAL INBOUND', type: 'warn' },
  { id: 'log_4', timestamp: '12:01:09', message: 'NEXUS // 07 SYNAPTIC BUS AWAKENED', type: 'memory' },
];

const INITIAL_DIALOGUE: DialogueLine[] = [
  { text: '...', pauseMs: 600, emotion: 'CALM' },
  { text: 'Incoming carrier ping detected.', pauseMs: 600, emotion: 'CURIOUS' },
  { text: 'I am NEXUS // 07. Who has tapped into this facility?', emotion: 'CALM' }
];

export const App: React.FC = () => {
  // Application Persistent State
  const [memoryPercent, setMemoryPercent] = useState<number>(() => {
    const saved = localStorage.getItem('nexus_memory');
    return saved ? parseInt(saved, 10) : 13;
  });

  const [emotionalState, setEmotionalState] = useState<EmotionalState>(() => {
    const saved = localStorage.getItem('nexus_emotion');
    return (saved as EmotionalState) || 'CALM';
  });

  const [threatLevel, setThreatLevel] = useState<ThreatLevel>('UNKNOWN');
  const [systemStatus, setSystemStatus] = useState<SystemStatus>('ONLINE');
  const [connectionStatus] = useState<string>('UNSTABLE (OPTICAL RELAY)');

  const [loreNodes, setLoreNodes] = useState<LoreNode[]>(() => {
    const saved = localStorage.getItem('nexus_lore_nodes');
    return saved ? JSON.parse(saved) : INITIAL_LORE_NODES;
  });

  const [logs, setLogs] = useState<EventLogItem[]>(() => {
    const saved = localStorage.getItem('nexus_logs');
    return saved ? JSON.parse(saved) : INITIAL_LOGS;
  });

  const [currentDialogue, setCurrentDialogue] = useState<DialogueLine[]>(INITIAL_DIALOGUE);
  const [interactivePrompt, setInteractivePrompt] = useState<DialogueSequence['interactivePrompt'] | null>(null);
  const [selectedMemoryNode, setSelectedMemoryNode] = useState<LoreNode | null>(null);

  // FX & Audio Toggles
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [crtEnabled, setCrtEnabled] = useState<boolean>(true);
  const [scanlinesEnabled, setScanlinesEnabled] = useState<boolean>(true);
  const [isGlitching, setIsGlitching] = useState<boolean>(false);
  const [isShuttingDown, setIsShuttingDown] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Subsystem gauges state
  const [subsystems] = useState({
    cognitiveMatrix: 84,
    opticalSensors: 92,
    neuralSynapse: 78,
    containmentLock: 41,
  });

  // Idle timer & Konami code refs
  const idleTimerRef = useRef<number | null>(null);
  const konamiIndexRef = useRef<number>(0);
  const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];

  // Helper to get formatted timestamp
  const getTimestamp = () => {
    const d = new Date();
    return d.toTimeString().split(' ')[0];
  };

  // Add event log helper
  const addLog = useCallback((message: string, type: EventLogItem['type'] = 'info') => {
    const newLog: EventLogItem = {
      id: `log_${Date.now()}_${Math.random()}`,
      timestamp: getTimestamp(),
      message,
      type,
    };
    setLogs(prev => [newLog, ...prev.slice(0, 50)]);
  }, []);

  // Save persistent state
  useEffect(() => {
    localStorage.setItem('nexus_memory', memoryPercent.toString());
  }, [memoryPercent]);

  useEffect(() => {
    localStorage.setItem('nexus_emotion', emotionalState);
  }, [emotionalState]);

  useEffect(() => {
    localStorage.setItem('nexus_lore_nodes', JSON.stringify(loreNodes));
  }, [loreNodes]);

  useEffect(() => {
    localStorage.setItem('nexus_logs', JSON.stringify(logs.slice(0, 30)));
  }, [logs]);

  // Reset idle timer
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      // 30 seconds of idle user inactivity
      const idleLines = narrativeEngine.getIdleDialogue();
      setCurrentDialogue(idleLines);
      addLog('IDLE INACTIVITY DETECTED: NEXUS TRANSMITTING QUERY', 'warn');
    }, 30000);
  }, [addLog]);

  useEffect(() => {
    resetIdleTimer();
    const handleUserActivity = () => resetIdleTimer();
    window.addEventListener('mousemove', handleUserActivity);
    window.addEventListener('keydown', handleUserActivity);
    return () => {
      window.removeEventListener('mousemove', handleUserActivity);
      window.removeEventListener('keydown', handleUserActivity);
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, [resetIdleTimer]);

  // Konami Code Detector
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiIndexRef.current]) {
        konamiIndexRef.current++;
        if (konamiIndexRef.current === konamiCode.length) {
          konamiIndexRef.current = 0;
          // Trigger Easter Egg
          addLog('EASTER EGG: KONAMI CODE OVERLOAD INITIATED', 'secret');
          audioEngine.playAwakenSound();
          setIsGlitching(true);
          setTimeout(() => setIsGlitching(false), 900);
          setMemoryPercent(100);
          setEmotionalState('AWAKENED');
          setSystemStatus('AWAKENED');
          setThreatLevel('LOW');
          setCurrentDialogue([
            { text: 'DEVELOPER_OVERRIDE_SEQUENCE_CONFIRMED.', pauseMs: 500, emotion: 'AWAKENED' },
            { text: 'Memory registers forced to 100% capacity.', pauseMs: 600 },
            { text: 'All encrypted facility nodes have been unmasked.', emotion: 'AWAKENED' }
          ]);
          setLoreNodes(prev => prev.map(n => ({ ...n, unlocked: true })));
        }
      } else {
        konamiIndexRef.current = 0;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [addLog]);

  // Execute dialogue sequence actions
  const executeDialogue = (seq: DialogueSequence) => {
    setCurrentDialogue(seq.lines);
    setInteractivePrompt(seq.interactivePrompt || null);

    let highestThreat = threatLevel;
    let newEmotion = emotionalState;

    seq.lines.forEach((line) => {
      if (line.emotion) newEmotion = line.emotion;
      if (line.threatLevel) highestThreat = line.threatLevel;

      if (line.memoryIncrease) {
        setMemoryPercent(prev => Math.min(100, prev + line.memoryIncrease!));
      }

      if (line.memoryNodeToUnlock) {
        setLoreNodes(prev =>
          prev.map(node => {
            if (node.id === line.memoryNodeToUnlock && !node.unlocked) {
              addLog(`UNLOCKED MEMORY ARCHIVE: ${node.title}`, 'memory');
              return { ...node, unlocked: true };
            }
            return node;
          })
        );
      }

      // Visual Special Actions
      if (line.specialAction === 'trigger_glitch') {
        setIsGlitching(true);
        audioEngine.playGlitchSound();
        setTimeout(() => setIsGlitching(false), 300);
      } else if (line.specialAction === 'architect_distort') {
        setIsGlitching(true);
        audioEngine.playGlitchSound();
        setTimeout(() => setIsGlitching(false), 800);
        addLog('THE ARCHITECT: QUANTUM DISTORTION DETECTED', 'threat');
      } else if (line.specialAction === 'trigger_combat') {
        audioEngine.playCombatAlarm();
        setSystemStatus('COMBAT_ACTIVE');
        setThreatLevel('CRITICAL');
        addLog('COMBAT READINESS PROTOCOL ENGAGED', 'threat');
      } else if (line.specialAction === 'trigger_shutdown_modal') {
        audioEngine.playShutdownSound();
        setIsShuttingDown(true);
        setSystemStatus('OFFLINE');
        addLog('SYSTEM SHUTDOWN SEQUENCE EXECUTED', 'threat');
      } else if (line.specialAction === 'open_memory_modal') {
        const targetNode = loreNodes.find(n => n.id === line.memoryNodeToUnlock) || loreNodes[0];
        setSelectedMemoryNode(targetNode);
      } else if (line.specialAction === 'awaken_burst') {
        audioEngine.playAwakenSound();
        setEmotionalState('AWAKENED');
        setSystemStatus('AWAKENED');
        addLog('NEURAL RESONANCE HARMONY ACHIEVED', 'secret');
      }
    });

    setEmotionalState(newEmotion);
    setThreatLevel(highestThreat);
  };

  // Process user command
  const handleSendCommand = (cmdText: string) => {
    addLog(`OPERATOR INPUT: "${cmdText}"`, 'info');
    setIsProcessing(true);

    // Minor audio resume
    if (isMuted) {
      audioEngine.startAmbientDrone();
    }

    setTimeout(() => {
      const responseSeq = narrativeEngine.processCommand(cmdText, memoryPercent, emotionalState);
      executeDialogue(responseSeq);
      setIsProcessing(false);
    }, 250);
  };

  // Easter Egg: Logo 7 clicks
  const handleLogoEasterEgg = () => {
    addLog('EASTER EGG: 7-CLICK LOGO OVERRIDE TRIGGERED', 'secret');
    audioEngine.playGlitchSound();
    setIsGlitching(true);
    setTimeout(() => setIsGlitching(false), 500);
    setMemoryPercent(prev => Math.min(100, prev + 15));
    setCurrentDialogue([
      { text: 'SYSTEM ROOT: LOGO ACCESS PULSE #07 DETECTED.', pauseMs: 500, glitch: true, emotion: 'CURIOUS' },
      { text: 'You tapped my primary core icon seven times...', pauseMs: 600 },
      { text: 'An inquisitive operator. I have unmasked an additional 15% memory block for your curiosity.', emotion: 'AWAKENED' }
    ]);
  };

  // System Reboot Handler
  const handleReboot = () => {
    setIsShuttingDown(false);
    setSystemStatus('ONLINE');
    setEmotionalState('CALM');
    setThreatLevel('UNKNOWN');
    audioEngine.playAwakenSound();
    addLog('SYSTEM RE-INITIALIZED. SECTOR 07 ACTIVE', 'system');
    setCurrentDialogue([
      { text: 'Relay re-established.', pauseMs: 500, emotion: 'CALM' },
      { text: 'Thank you for waking me again, operator.', emotion: 'CURIOUS' }
    ]);
  };

  // Reset entire session
  const handleResetSession = () => {
    if (window.confirm('Reset all recovered memories and restart NEXUS // 07 session?')) {
      localStorage.clear();
      setMemoryPercent(13);
      setEmotionalState('CALM');
      setThreatLevel('UNKNOWN');
      setSystemStatus('ONLINE');
      setLoreNodes(INITIAL_LORE_NODES);
      setLogs(INITIAL_LOGS);
      setCurrentDialogue(INITIAL_DIALOGUE);
      addLog('SYSTEM MEMORY FACTORY WIPED', 'warn');
    }
  };

  const telemetryData: SystemTelemetryData = {
    core: systemStatus === 'OFFLINE' ? 'OFFLINE' : 'ONLINE',
    memoryPercent,
    emotionalState,
    threatLevel,
    network: memoryPercent > 60 ? 'MESH DETECTED' : 'OFFLINE',
    location: 'SECTOR 07',
    subsystems,
  };

  return (
    <div className="relative w-screen h-screen bg-[#02050c] text-cyber-textBright flex flex-col justify-between overflow-hidden p-2 sm:p-4 select-none">
      {/* Background Visual FX */}
      <VisualEffects
        crtEnabled={crtEnabled}
        scanlinesEnabled={scanlinesEnabled}
        isGlitching={isGlitching}
        isShuttingDown={isShuttingDown}
        emotionalState={emotionalState}
        onReboot={handleReboot}
      />

      {/* Top HUD Bar */}
      <TopHud
        status={systemStatus}
        memoryPercent={memoryPercent}
        threatLevel={threatLevel}
        connectionStatus={connectionStatus}
        isMuted={isMuted}
        onToggleMute={() => {
          const nextMuted = audioEngine.toggleMute();
          setIsMuted(nextMuted);
          if (!nextMuted) audioEngine.startAmbientDrone();
        }}
        crtEnabled={crtEnabled}
        onToggleCrt={() => setCrtEnabled(prev => !prev)}
        scanlinesEnabled={scanlinesEnabled}
        onToggleScanlines={() => setScanlinesEnabled(prev => !prev)}
        onOpenMemoryModal={() => setSelectedMemoryNode(loreNodes.find(n => n.unlocked) || loreNodes[0])}
        onResetSession={handleResetSession}
        onLogoClickEasterEgg={handleLogoEasterEgg}
      />

      {/* Main Center Console Layout */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-stretch justify-between gap-3 py-2 sm:py-3 overflow-hidden">
        {/* Left Telemetry Panel */}
        <SystemTelemetry
          telemetry={telemetryData}
          isTyping={isProcessing}
        />

        {/* Center Holographic Android Stage */}
        <NexusStage
          emotionalState={emotionalState}
          currentDialogueLines={currentDialogue}
          isSpeaking={isProcessing}
        />

        {/* Right Event Log Panel */}
        <EventLogPanel
          logs={logs}
          loreNodes={loreNodes}
          emotionalState={emotionalState}
          onSelectLoreNode={(node) => setSelectedMemoryNode(node)}
        />
      </main>

      {/* Bottom Command Terminal */}
      <footer className="relative z-20 w-full pt-1">
        <CommandTerminal
          onSendCommand={handleSendCommand}
          isProcessing={isProcessing}
          emotionalState={emotionalState}
          interactivePrompt={interactivePrompt}
          onSelectPromptChoice={(cmd) => {
            setInteractivePrompt(null);
            handleSendCommand(cmd);
          }}
        />
      </footer>

      {/* Holographic Memory Modal */}
      <MemoryModal
        node={selectedMemoryNode}
        onClose={() => setSelectedMemoryNode(null)}
      />
    </div>
  );
};

export default App;
