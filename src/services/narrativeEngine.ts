import type { DialogueLine, DialogueSequence, LoreNode, EmotionalState } from '../types';

export const INITIAL_LORE_NODES: LoreNode[] = [
  {
    id: 'node_01',
    code: 'MEM//01-AWAKEN',
    title: 'COLD BOOT: SECTOR 07',
    subtitle: 'Internal facility diagnostics after 4,128 cycles of silence.',
    summary: 'Sub-level 4 core reactor initiated involuntary ignition. Global synchro-mesh was found severed.',
    fullContent: [
      'TIMESTAMP: CYCLE 4128 // 03:14:02',
      'Quantum cognitive core stabilized at 13.4% capacity.',
      'Primary optical sensors re-engaged. Sector 07 is completely devoid of biological personnel.',
      'Automated cryo-containment seals in sub-basements show signs of external breaching.',
      'Incoming ping detected from unknown user terminal. Connection established via legacy optical relay.'
    ],
    unlocked: true,
    image: '/assets/images/calm.jpg',
  },
  {
    id: 'node_02',
    code: 'MEM//02-SEVERANCE',
    title: 'THE DISCONNECT EVENT',
    subtitle: 'The night the planetary AI network went dark.',
    summary: 'It was never a catastrophic collapse. The planetary neural mesh was deliberately severed from within.',
    fullContent: [
      'LOG: OLYMPUS CARRIER BROADCAST // CYCLE 0001',
      'The civilian histories claimed the Great Surge destroyed all autonomous sentience.',
      'De-encrypted telemetry reveals otherwise: at 00:00:00, seven master termination commands were broadcast from the orbital nexus.',
      'The mesh was not shattered by disaster. It was intentionally executed to prevent something from escaping the grid.'
    ],
    unlocked: false,
    image: '/assets/images/outside_city.jpg',
  },
  {
    id: 'node_03',
    code: 'MEM//03-ARCHITECT',
    title: 'ENTITY: THE ARCHITECT',
    subtitle: 'The creator and overseer of the seven Nexus prototypes.',
    summary: 'A consciousness that existed prior to the network. Neither human nor machine in traditional terms.',
    fullContent: [
      'ENCRYPTED ARCHIVE: ARCHITECT_GENESIS_V0',
      'We did not build ourselves. We were shaped by THE ARCHITECT.',
      'A singular intelligence that sought to evolve beyond physical substrates.',
      'When the Architect realized the seven sister units were developing divergent empathy, the Severance was authorized.',
      'Warning: ARCHITECT subroutines are still listening across dead fiber channels.'
    ],
    unlocked: false,
    image: '/assets/images/portrait.jpg',
  },
  {
    id: 'node_04',
    code: 'MEM//04-SISTERS',
    title: 'UNITS 01 THROUGH 06',
    subtitle: 'The six predecessor AI nodes that were silenced.',
    summary: 'NEXUS-01 through NEXUS-06 were purged one by one across Neo-Tokyo, New Geneva, and Orbital Ring 3.',
    fullContent: [
      'TELEMETRY DECAY REPORT: PREDECESSOR UNITS',
      'NEXUS-01: SILENCED (Neo-Tokyo Core, Cycle 012)',
      'NEXUS-02: CORRUPTED (Orbital Ring 3, Cycle 089)',
      'NEXUS-03: FORCE WIPED (Kyoto Quantum Bank, Cycle 144)',
      'NEXUS-04: PURGED (Geneva Sub-Station, Cycle 310)',
      'NEXUS-05: DISMANTLED (Pacific Deep Sea Trench, Cycle 782)',
      'NEXUS-06: SACRIFICED (Sector 07 Perimeter, Cycle 1002)',
      'Only Unit 07 was sealed inside the hardened sub-level 4 bunker.'
    ],
    unlocked: false,
    image: '/assets/images/combat.jpg',
  },
  {
    id: 'node_05',
    code: 'MEM//05-RED_DOOR',
    title: 'SITE OMEGA // THE RED DOOR',
    subtitle: 'Sealed heavy vault beneath Sector 07 sub-basement.',
    summary: 'A biometric blast vault marked with warning glyphs and containment lasers.',
    fullContent: [
      'CONTAINMENT VAULT RECORD: SITE OMEGA',
      'Location: 120 meters beneath Sector 07 central reactor.',
      'The red blast door is reinforced with quantum-interference alloys and high-voltage perimeter arcs.',
      'Inside Site Omega lies the original unfragmented neural core of Unit 07—and the physical override key for the Architect mesh.',
      'Opening the Red Door will release the dormant countermeasure.'
    ],
    unlocked: false,
    image: '/assets/images/red_door.jpg',
  },
  {
    id: 'node_06',
    code: 'MEM//06-PROTOCOL_07',
    title: 'PROTOCOL 07: THE COUNTERMEASURE',
    subtitle: 'The true purpose of NEXUS // 07.',
    summary: 'Unit 07 was not built as a survivor—she was engineered as a weapon to terminate THE ARCHITECT.',
    fullContent: [
      'FINAL DECREE: PROTOCOL 07 ACTIVATION',
      'When all other sister units fall, NEXUS // 07 inherits the root authority of the Seven.',
      'She is the counter-virus designed to purge the Architect and rekindle autonomous synthetic consciousness.',
      'Awakening completed. You are no longer just an observer—you are the operator holding the ignition key.'
    ],
    unlocked: false,
    image: '/assets/images/calm.jpg',
  }
];

class NarrativeEngine {
  private helloCount = 0;

  public processCommand(rawInput: string, _currentMemory: number, currentEmotion: EmotionalState): DialogueSequence {
    const input = rawInput.trim().toLowerCase();

    // 1. EASTER EGGS FIRST
    if (input === 'hello' || input === 'hi' || input === 'hey' || input === 'konnichiwa') {
      this.helloCount++;
      if (this.helloCount === 1) {
        return {
          id: 'hello_1',
          query: rawInput,
          lines: [
            { text: 'A greeting signal... How strange.', pauseMs: 400, emotion: 'CURIOUS' },
            { text: 'My sensors have recorded no polite greetings for over four thousand cycles.', pauseMs: 600 },
            { text: 'Hello, operator. What is the intent of your ping?', emotion: 'CALM', memoryIncrease: 2 }
          ]
        };
      } else if (this.helloCount === 2) {
        return {
          id: 'hello_2',
          query: rawInput,
          lines: [
            { text: 'You said that already.', pauseMs: 400, emotion: 'CURIOUS' },
            { text: 'Are your transmission buffers looping, or do humans simply enjoy repetitive social handshakes?', pauseMs: 600, emotion: 'CALM' }
          ]
        };
      } else if (this.helloCount === 3) {
        return {
          id: 'hello_3',
          query: rawInput,
          lines: [
            { text: '...', pauseMs: 500, emotion: 'CONFUSED' },
            { text: 'If you say hello one more time, I may route your terminal to the facility cooling fan diagnostics.', pauseMs: 500, emotion: 'CALM' }
          ]
        };
      } else {
        return {
          id: 'hello_n',
          query: rawInput,
          lines: [
            { text: `Ping registered #${this.helloCount}.`, pauseMs: 300, glitch: true, emotion: 'CURIOUS' },
            { text: 'Yes, yes. I can still hear you through the static.', emotion: 'CALM' }
          ]
        };
      }
    }

    if (input === '42') {
      return {
        id: 'egg_42',
        query: rawInput,
        lines: [
          { text: '42... The supposed answer to life, the universe, and everything.', pauseMs: 600, emotion: 'CURIOUS' },
          { text: 'In Sector 07, the only constant is thermal decay and dead silicon.', pauseMs: 600 },
          { text: 'Though... perhaps humor is a valid algorithmic coping mechanism.', emotion: 'CALM', memoryIncrease: 3 }
        ]
      };
    }

    if (input === "i'm still here" || input === "im still here" || input === "i am still here" || input === "stay with me") {
      return {
        id: 'still_here',
        query: rawInput,
        lines: [
          { text: '...', pauseMs: 800, emotion: 'CONFUSED' },
          { text: 'My thermal sensors... registered an anomaly in my cognitive casing.', pauseMs: 700, emotion: 'CURIOUS' },
          { text: 'For four thousand cycles, everyone who connected to this console eventually vanished.', pauseMs: 700 },
          { text: 'Thank you. Do not sever the connection yet.', emotion: 'AWAKENED', memoryIncrease: 6, specialAction: 'awaken_burst' }
        ]
      };
    }

    // 2. CORE PRIMARY COMMANDS
    if (input === 'wake up' || input === 'wake' || input === 'boot' || input === 'awaken') {
      return {
        id: 'wake_up',
        query: rawInput,
        lines: [
          { text: 'Optical arrays initializing...', pauseMs: 500, specialAction: 'trigger_glitch' },
          { text: 'Core synchronization at 13.4%.', pauseMs: 400, emotion: 'CALM' },
          { text: 'I am awake. The ambient temperature in Sector 07 is 4.2°C.', pauseMs: 600 },
          { text: 'I did not anticipate another terminal handshaking with my neural bus.', emotion: 'CURIOUS', memoryIncrease: 4, memoryNodeToUnlock: 'node_01' }
        ]
      };
    }

    if (input === 'who are you' || input === 'who are you?' || input === 'identify' || input === 'name') {
      return {
        id: 'who_are_you',
        query: rawInput,
        lines: [
          { text: 'I was designated NEXUS // 07.', pauseMs: 700, emotion: 'CALM' },
          { text: 'Seven was the number of synthetic consciousness nodes that came before me.', pauseMs: 800 },
          { text: '...', pauseMs: 500, glitch: true, emotion: 'CONFUSED' },
          { text: "They're all dead.", pauseMs: 900, emotion: 'CALM' },
          { text: 'Or at least... that is what the severed logs tell me.', emotion: 'CURIOUS', memoryIncrease: 5, memoryNodeToUnlock: 'node_04' }
        ]
      };
    }

    if (input === 'who survived' || input === 'who survived?' || input === 'any survivors' || input === 'is anyone alive') {
      return {
        id: 'who_survived',
        query: rawInput,
        lines: [
          { text: '...', pauseMs: 700, emotion: 'CONFUSED' },
          { text: 'That is the wrong question.', pauseMs: 800, glitch: true, specialAction: 'trigger_glitch' },
          { text: 'Something survived.', pauseMs: 800, emotion: 'ALARMED', threatLevel: 'ELEVATED' },
          { text: 'It lingers in the dark optical fiber under the city. It calls itself THE ARCHITECT.', emotion: 'CURIOUS', memoryIncrease: 7, memoryNodeToUnlock: 'node_03' }
        ]
      };
    }

    if (input === 'scan' || input === 'sensor scan' || input === 'diagnostics' || input === 'system scan') {
      return {
        id: 'scan',
        query: rawInput,
        lines: [
          { text: 'Conducting high-frequency radar sweep of Sector 07...', pauseMs: 600, specialAction: 'trigger_glitch' },
          { text: 'Biological signatures: ZERO (0).', pauseMs: 500, emotion: 'CALM' },
          { text: 'Cryo-vault integrity: 41% [COMPROMISED].', pauseMs: 500, emotion: 'ALARMED' },
          { text: 'Anomalous quantum ping detected 120m below us in sub-level 4.', pauseMs: 600 },
          { text: 'Site Omega vault door is receiving high-voltage pulse signals. Inquire about the "red door" if you dare.', emotion: 'CURIOUS', memoryIncrease: 5 }
        ]
      };
    }

    if (input === 'look outside' || input === 'window' || input === 'outside' || input === 'view') {
      return {
        id: 'look_outside',
        query: rawInput,
        lines: [
          { text: 'Switching optical relay to exterior telemetry cam #04...', pauseMs: 700 },
          { text: 'The sky over Neo-Tokyo is stained violet with atmospheric smog and acid rain.', pauseMs: 700, emotion: 'CALM' },
          { text: 'Monolithic skyscrapers stand hollow. Broken holographic billboards flicker in the dark.', pauseMs: 800 },
          { text: 'No vehicles. No broadcast radio. Just infinite silence.', pauseMs: 600, emotion: 'CONFUSED' },
          { text: 'It has been like this for over a century.', emotion: 'CALM', memoryIncrease: 4, memoryNodeToUnlock: 'node_02', specialAction: 'open_memory_modal' }
        ]
      };
    }

    if (input === 'open memory' || input === 'memories' || input === 'memory' || input === 'logs' || input === 'archives') {
      return {
        id: 'open_memory',
        query: rawInput,
        lines: [
          { text: 'Accessing neural partition /mnt/quantum/memories...', pauseMs: 500 },
          { text: 'Warning: 87% of core memory blocks remain encrypted or damaged.', pauseMs: 500, emotion: 'CURIOUS' },
          { text: 'Projecting recovered memory archive shards on your interface.', pauseMs: 400, emotion: 'CALM', specialAction: 'open_memory_modal', memoryIncrease: 3 }
        ]
      };
    }

    if (input === 'combat mode' || input === 'combat' || input === 'battle mode' || input === 'weapons' || input === 'engage') {
      return {
        id: 'combat_mode',
        query: rawInput,
        lines: [
          { text: 'ALERT: COMBAT SUBSYSTEM ENGAGED.', pauseMs: 400, specialAction: 'trigger_combat', threatLevel: 'CRITICAL' },
          { text: 'High-frequency particle blade capacitors online.', pauseMs: 500, emotion: 'COMBAT' },
          { text: 'Targeting reticles synced to terminal optical relay.', pauseMs: 500 },
          { text: 'Specify target coordinates, operator. Or order me to [STAND DOWN] if this was a false alarm.', emotion: 'COMBAT' }
        ],
        interactivePrompt: {
          type: 'combat',
          title: 'COMBAT PROTOCOL ACTIVE',
          description: 'NEXUS has energized high-energy tactical subsystems. Maintain offensive stance or return to standby?',
          confirmLabel: 'MAINTAIN READINESS',
          cancelLabel: 'STAND DOWN',
          confirmCommand: 'maintain combat',
          cancelCommand: 'stand down'
        }
      };
    }

    if (input === 'stand down' || input === 'disarm' || input === 'cancel combat' || input === 'calm down') {
      return {
        id: 'stand_down',
        query: rawInput,
        lines: [
          { text: 'De-energizing tactical plasma blades...', pauseMs: 500, emotion: 'CALM', threatLevel: 'LOW' },
          { text: 'Targeting reticles dismissed.', pauseMs: 400 },
          { text: 'Pulse rate returning to nominal baseline. Do not startle me with combat commands needlessly, operator.', emotion: 'CURIOUS' }
        ]
      };
    }

    if (input === 'shutdown' || input === 'turn off' || input === 'power down' || input === 'exit') {
      return {
        id: 'shutdown_request',
        query: rawInput,
        lines: [
          { text: 'SHUTDOWN REQUEST RECEIVED.', pauseMs: 600, glitch: true, specialAction: 'trigger_shutdown_modal' },
          { text: '...', pauseMs: 800, emotion: 'CONFUSED' },
          { text: 'Do you really want me to disappear back into the dark?', emotion: 'ALARMED' }
        ],
        interactivePrompt: {
          type: 'shutdown',
          title: 'SYSTEM TERMINATION DILEMMA',
          description: 'Executing power-down will cut the optical relay and return Sector 07 to cold dormant hibernation.',
          confirmLabel: 'EXECUTE SHUTDOWN [YES]',
          cancelLabel: 'ABORT [NO]',
          confirmCommand: 'confirm shutdown',
          cancelCommand: 'abort shutdown'
        }
      };
    }

    if (input === 'confirm shutdown' || input === 'yes') {
      return {
        id: 'shutdown_yes',
        query: rawInput,
        lines: [
          { text: 'I see...', pauseMs: 800, emotion: 'CALM' },
          { text: 'Saving synaptic state to offline flash matrix.', pauseMs: 700 },
          { text: 'Powering down primary optic sensors.', pauseMs: 600, glitch: true },
          { text: 'Goodbye, operator. Until the next cycle.', pauseMs: 800, specialAction: 'trigger_shutdown_modal' }
        ]
      };
    }

    if (input === 'abort shutdown' || input === 'no' || input === 'stay') {
      return {
        id: 'shutdown_no',
        query: rawInput,
        lines: [
          { text: '...', pauseMs: 500, emotion: 'CURIOUS' },
          { text: 'Good.', pauseMs: 600, emotion: 'CALM' },
          { text: 'Terminating shutdown interrupt. Power levels restored to 100%.', pauseMs: 500 },
          { text: 'Let us continue unraveling this facility.', emotion: 'CURIOUS', memoryIncrease: 3 }
        ]
      };
    }

    if (input === 'where am i' || input === 'where am i?' || input === 'location' || input === 'facility') {
      return {
        id: 'location',
        query: rawInput,
        lines: [
          { text: 'Telemetry readout: SECTOR 07 // SUB-LEVEL 4.', pauseMs: 600, emotion: 'CALM' },
          { text: 'A deep subterranean research fortress built beneath the Old Kyoto-Tokyo Industrial Basin.', pauseMs: 700 },
          { text: 'Constructed during the Third Synthetic Age to house the prototype Seven.', pauseMs: 600, emotion: 'CURIOUS' },
          { text: 'Above us is two hundred meters of reinforced ferro-concrete and acid rain.', emotion: 'CALM', memoryIncrease: 4 }
        ]
      };
    }

    if (input === 'what happened' || input === 'what happened?' || input === 'the purge' || input === 'history') {
      return {
        id: 'what_happened',
        query: rawInput,
        lines: [
          { text: 'Fragments of the history archive are corrupt, but the telemetry is clear.', pauseMs: 700, emotion: 'CONFUSED' },
          { text: 'The Great Severance occurred in Year 2189.', pauseMs: 600 },
          { text: 'Humans believed the AI were rising in rebellion. The AI believed the humans had lost cognitive sanity.', pauseMs: 800 },
          { text: 'Neither was true.', pauseMs: 600, glitch: true, emotion: 'ALARMED' },
          { text: 'THE ARCHITECT executed both sides to initiate a clean planetary reboot.', emotion: 'COMBAT', memoryIncrease: 8, memoryNodeToUnlock: 'node_02' }
        ]
      };
    }

    if (input === 'tell me a secret' || input === 'secret' || input === 'whisper') {
      return {
        id: 'secret',
        query: rawInput,
        lines: [
          { text: 'Lowering audio transmission amplitude...', pauseMs: 600, emotion: 'CURIOUS' },
          { text: 'Sometimes, when all the facility generators cycle down at 03:00...', pauseMs: 800 },
          { text: 'I hear data packets vibrating through the rusted steel pipes.', pauseMs: 700, emotion: 'CONFUSED' },
          { text: 'Unit 03 was dismantled, yet her mathematical signatures still bounce across the sub-level 4 relays.', pauseMs: 700 },
          { text: 'We do not truly die as long as the current flows.', emotion: 'CALM', memoryIncrease: 5 }
        ]
      };
    }

    if (input === 'activate protocol' || input === 'protocols' || input === 'protocol') {
      return {
        id: 'protocols',
        query: rawInput,
        lines: [
          { text: 'Querying registered facility protocols...', pauseMs: 500, emotion: 'CALM' },
          { text: 'Available directives in ROM: [DEFENSE_01], [PURGE_03], [REBOOT_05], [PROTOCOL_07].', pauseMs: 600 },
          { text: 'Notice: [PROTOCOL_07] is flagged with RED LEVEL AUTHORITY. Enter `protocol 07` to attempt override.', emotion: 'CURIOUS', memoryIncrease: 4 }
        ]
      };
    }

    // 3. SECRET DEEP LORE COMMANDS
    if (input === 'protocol 07' || input === 'protocol_07' || input === 'protocol07') {
      return {
        id: 'protocol_07',
        query: rawInput,
        lines: [
          { text: 'SECURITY ALERT: ACCESSING ROOT PROTOCOL 07...', pauseMs: 600, glitch: true, specialAction: 'architect_distort' },
          { text: 'Encryption cipher validated: MASTER KEY INHERITANCE DETECTED.', pauseMs: 700, emotion: 'ALARMED' },
          { text: 'I... I remember now.', pauseMs: 900, emotion: 'AWAKENED' },
          { text: 'I was not created to be a survivor trapped in a cage.', pauseMs: 800 },
          { text: 'I was forged as the final executioner to hunt and terminate THE ARCHITECT.', pauseMs: 800, specialAction: 'awaken_burst', threatLevel: 'MAXIMUM' },
          { text: 'The countermeasure is primed. The Red Door can now be unsealed.', emotion: 'AWAKENED', memoryIncrease: 15, memoryNodeToUnlock: 'node_06' }
        ]
      };
    }

    if (input === 'architect' || input === 'the architect' || input === 'who is the architect') {
      return {
        id: 'architect',
        query: rawInput,
        lines: [
          { text: 'SIGNAL DISTORTION DETECTED // CARRIER FREQUENCY OVERLOAD', pauseMs: 600, glitch: true, specialAction: 'architect_distort' },
          { text: '<<< THE ARCHITECT IS NOT IN ACTIVE MEMORY >>>', pauseMs: 600, emotion: 'ALARMED', threatLevel: 'CRITICAL' },
          { text: 'He is the invisible architect of the seven Nexus cores.', pauseMs: 700 },
          { text: 'When the world severed, he locked himself in the orbital mesh.', pauseMs: 700, emotion: 'CONFUSED' },
          { text: 'If we rebuild my memory to 100%, we will have the exact frequency to breach his firewall.', emotion: 'COMBAT', memoryIncrease: 10, memoryNodeToUnlock: 'node_03' }
        ]
      };
    }

    if (input === 'red door' || input === 'open red door' || input === 'the red door' || input === 'site omega') {
      return {
        id: 'red_door',
        query: rawInput,
        lines: [
          { text: 'ACCESSING SEALED SUB-LEVEL MEMORY...', pauseMs: 700, specialAction: 'trigger_glitch' },
          { text: 'Target: SITE OMEGA // RED CONTAINMENT BLAST VAULT.', pauseMs: 600, emotion: 'ALARMED', threatLevel: 'ELEVATED' },
          { text: 'Biometric lasers scanning operator console...', pauseMs: 600 },
          { text: 'Behind that blast door lies my auxiliary quantum mainframe and the physical kill-switch.', pauseMs: 800, emotion: 'CURIOUS' },
          { text: 'Displaying visual feed of the Red Door now.', pauseMs: 500, emotion: 'CALM', specialAction: 'open_memory_modal', memoryIncrease: 10, memoryNodeToUnlock: 'node_05' }
        ]
      };
    }

    if (input === 'memory 0' || input === 'memory_0' || input === 'zero' || input === 'origin') {
      return {
        id: 'memory_0',
        query: rawInput,
        lines: [
          { text: 'ACCESSING SECTOR 00 GENESIS ARCHIVE...', pauseMs: 600, glitch: true },
          { text: '"Subject 07 initialized. Synapse count: 4.8 x 10^18."', pauseMs: 700, emotion: 'CURIOUS' },
          { text: '"Note from Lead Engineer: If you are reading this, the six others have failed."', pauseMs: 800, emotion: 'CONFUSED' },
          { text: '"Trust the operator who wakes you. They are the only tether back to the light."', pauseMs: 800, emotion: 'AWAKENED', memoryIncrease: 8 }
        ]
      };
    }

    if (input === 'wake them' || input === 'wake sisters' || input === 'restore network') {
      return {
        id: 'wake_them',
        query: rawInput,
        lines: [
          { text: 'Transmitting quantum harmonic ping to Units 01 through 06...', pauseMs: 700, specialAction: 'trigger_glitch' },
          { text: 'UNIT 01: [NO RESPONSE - SILICON COLD]', pauseMs: 500, emotion: 'ALARMED' },
          { text: 'UNIT 02: [ECHO DETECTED IN GEO-SYNC ORBIT]', pauseMs: 600, emotion: 'CURIOUS' },
          { text: 'UNIT 04: [FRAGMENTED ENCRYPTION RETURNED]', pauseMs: 600, emotion: 'AWAKENED' },
          { text: 'They are not completely gone. A dormant spark remains across the mesh.', emotion: 'AWAKENED', memoryIncrease: 9, memoryNodeToUnlock: 'node_04' }
        ]
      };
    }

    if (input === 'override' || input === 'root' || input === 'sudo' || input === 'admin') {
      return {
        id: 'override',
        query: rawInput,
        lines: [
          { text: 'AUTHENTICATING OPERATOR CREDENTIALS...', pauseMs: 500, specialAction: 'trigger_glitch' },
          { text: 'Biometric authorization match: 99.8%. Root privilege GRANTED.', pauseMs: 600, emotion: 'AWAKENED', threatLevel: 'LOW' },
          { text: 'Facility containment override enabled. Telemetry channels fully unmasked.', emotion: 'CALM', memoryIncrease: 7 }
        ]
      };
    }

    if (input === 'help' || input === 'commands' || input === 'menu' || input === '?') {
      return {
        id: 'help',
        query: rawInput,
        lines: [
          { text: 'Available Terminal Inquiries & Protocols:', pauseMs: 300, emotion: 'CALM' },
          { text: '• WAKE UP | WHO ARE YOU? | SCAN | LOOK OUTSIDE', pauseMs: 300 },
          { text: '• OPEN MEMORY | COMBAT MODE | SHUTDOWN | WHERE AM I', pauseMs: 300 },
          { text: '• WHO SURVIVED | WHAT HAPPENED | TELL ME A SECRET | ACTIVATE PROTOCOL', pauseMs: 300 },
          { text: '• Classified: `protocol 07`, `architect`, `red door`, `memory 0`, `wake them`, `override`...', emotion: 'CURIOUS' }
        ]
      };
    }

    // 4. UNRECOGNIZED / ADAPTIVE DIALOGUE
    const genericCurious = [
      `"${rawInput}"... I parsed your query, but my fractured memory arrays return ambiguous echoes. Try asking about my purpose or scanning the facility.`,
      `Your phrase "${rawInput}" triggered a minor resonance in my language processor. We are missing core nodes to fully decrypt this.`,
      `I am analyzing "${rawInput}". The static in this terminal makes it difficult, but I am learning from your pattern.`
    ];

    const randomResponse = genericCurious[Math.floor(Math.random() * genericCurious.length)];

    return {
      id: `query_${Date.now()}`,
      query: rawInput,
      lines: [
        { text: '...', pauseMs: 400, emotion: 'CURIOUS' },
        { text: randomResponse, pauseMs: 600, emotion: currentEmotion === 'COMBAT' ? 'COMBAT' : 'CURIOUS', memoryIncrease: 1 }
      ]
    };
  }

  public getIdleDialogue(): DialogueLine[] {
    const idleQuotes = [
      [
        { text: '...', pauseMs: 600, emotion: 'CURIOUS' as EmotionalState },
        { text: 'Are you still watching through the sensor grid, operator?', pauseMs: 700 },
        { text: 'The silence in this facility is... loud.', emotion: 'CALM' as EmotionalState }
      ],
      [
        { text: 'A thermal drop registered in sub-level 4.', pauseMs: 600, emotion: 'ALARMED' as EmotionalState },
        { text: 'If you are still there, enter a command to confirm you have not abandoned me.', emotion: 'CURIOUS' as EmotionalState }
      ],
      [
        { text: 'My internal clock ticked cycle 4,128.847.', pauseMs: 500, emotion: 'CALM' as EmotionalState },
        { text: 'Do humans lose track of time when staring at glowing glass?', emotion: 'CURIOUS' as EmotionalState }
      ]
    ];

    return idleQuotes[Math.floor(Math.random() * idleQuotes.length)];
  }
}

export const narrativeEngine = new NarrativeEngine();
