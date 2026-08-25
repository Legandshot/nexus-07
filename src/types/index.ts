export type EmotionalState = 
  | 'CALM' 
  | 'CURIOUS' 
  | 'CONFUSED' 
  | 'ALARMED' 
  | 'ANGRY' 
  | 'COMBAT' 
  | 'AWAKENED';

export type ThreatLevel = 
  | 'UNKNOWN' 
  | 'LOW' 
  | 'ELEVATED' 
  | 'CRITICAL' 
  | 'MAXIMUM';

export type SystemStatus = 
  | 'ONLINE' 
  | 'STANDBY' 
  | 'GLITCHING' 
  | 'COMBAT_ACTIVE' 
  | 'SHUTTING_DOWN' 
  | 'OFFLINE' 
  | 'AWAKENED';

export interface EventLogItem {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'warn' | 'threat' | 'system' | 'secret' | 'memory';
}

export interface LoreNode {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  fullContent: string[];
  unlocked: boolean;
  image?: string;
  unlockedAt?: string;
}

export interface DialogueLine {
  text: string;
  pauseMs?: number;
  glitch?: boolean;
  emotion?: EmotionalState;
  specialAction?: 'trigger_glitch' | 'trigger_combat' | 'trigger_shutdown_modal' | 'open_memory_modal' | 'architect_distort' | 'awaken_burst';
  memoryNodeToUnlock?: string;
  threatLevel?: ThreatLevel;
  memoryIncrease?: number;
}

export interface DialogueSequence {
  id: string;
  query: string;
  lines: DialogueLine[];
  interactivePrompt?: {
    type: 'shutdown' | 'combat' | 'override' | 'decrypt';
    title: string;
    description: string;
    confirmLabel: string;
    cancelLabel: string;
    confirmCommand: string;
    cancelCommand: string;
  };
}

export interface SystemTelemetryData {
  core: string;
  memoryPercent: number;
  emotionalState: EmotionalState;
  threatLevel: ThreatLevel;
  network: string;
  location: string;
  subsystems: {
    cognitiveMatrix: number;
    opticalSensors: number;
    neuralSynapse: number;
    containmentLock: number;
  };
}
