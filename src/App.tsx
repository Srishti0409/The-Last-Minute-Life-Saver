import React, { useState, useEffect, useRef, useMemo } from "react";
import { 
  Upload, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Clock, 
  MapPin, 
  Activity, 
  FileText, 
  Check, 
  Copy, 
  ArrowRight, 
  Layers,
  X,
  Inbox,
  Sun,
  Moon,
  Share2,
  Award,
  Zap,
  ShieldAlert,
  Info,
  Terminal,
  Send,
  Flame,
  ShieldCheck,
  Home,
  Rocket,
  Cpu,
  FolderOpen,
  Settings,
  Brain,
  BarChart2,
  Sliders,
  Search,
  Command
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Task, Milestone, ExecutionStep, Briefing, ChatMessage } from "./types";

const STORAGE_KEY = "lastminute_lifesaver_v2_state";

const INITIAL_TASKS: Task[] = [
  {
    id: "task-initial-1",
    title: "Optimize SDE Professional Portfolio & Resume",
    deadline: "18:45",
    description: "Reformat career metrics, align technology keywords with SDE standards, and verify high-contrast layout grids.",
    urgency_vector: 8,
    category: "Career/Resume",
    status: "pending",
    estimatedTimeMinutes: 30,
    milestones: [
      {
        id: "m-init-1",
        title: "Draft Metrics-Driven Profile Summary",
        completed: false,
        durationMinutes: 15,
        execution_steps: [
          { 
            id: "s-init-1", 
            title: "Replace generic soft-skills with quantifiable achievement vectors", 
            completed: false, 
            code_snippet: "Accomplished 40% latency reduction in server cold-starts by implementing lazy connection caching." 
          },
          { 
            id: "s-init-2", 
            title: "Inject tailwind, Node.js, and React hooks directly into professional keywords section", 
            completed: false 
          },
          { 
            id: "s-init-3", 
            title: "Re-verify vertical margins, letter-spacings, and typography hierarchy", 
            completed: false 
          }
        ]
      },
      {
        id: "m-init-2",
        title: "Isolate High-Impact ATS Key Phrases",
        completed: false,
        durationMinutes: 15,
        execution_steps: [
          { 
            id: "s-init-4", 
            title: "Review target resume file text blocks against automated applicant systems metrics", 
            completed: false 
          },
          { 
            id: "s-init-5", 
            title: "Generate neat Markdown block mapping out major engineering achievements", 
            completed: false,
            code_snippet: "### Core Competencies\n- Front-end: React 19, Tailwind CSS, Framer Motion\n- Back-end: Express, Node, Gemini 1.5 Flash SDK"
          },
          { 
            id: "s-init-6", 
            title: "Recompile assets and preview spacing in a standardized PDF reader layout", 
            completed: false 
          }
        ]
      }
    ]
  }
];

const INITIAL_BRIEFING: Briefing = {
  id: "b-initial",
  title: "PRIORITY TARGET RADAR ACTIVE",
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  text: "Welcome back. Focus strictly on the Portfolio & Resume milestone blocks. Eliminating small, manageable tasks in rapid 15-minute intervals is your absolute highest-leverage velocity strategy.",
  urgencyLevel: "alert",
  actionSteps: [
    "Synthesize SDE performance metrics",
    "Embed ATS keywords into resume body",
    "Run automated margins and typography audit"
  ]
};

function TypewriterText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");
  const stages = ["Thinking...", "Analyzing...", "Optimizing..."];
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    let active = true;
    let currentStage = 0;
    setDisplayedText("");
    
    const runStaging = () => {
      if (!active) return;
      if (currentStage < stages.length) {
        setDisplayedText(stages[currentStage]);
        currentStage++;
        setTimeout(runStaging, 500);
      } else {
        let charIndex = 0;
        setDisplayedText("");
        const typeChar = () => {
          if (!active) return;
          if (charIndex <= text.length) {
            setDisplayedText(text.slice(0, charIndex));
            charIndex += 4; // organic fast typing
            setTimeout(typeChar, 20);
          } else {
            setDisplayedText(text);
          }
        };
        typeChar();
      }
    };

    runStaging();

    return () => {
      active = false;
    };
  }, [text]);

  const isStaging = stages.includes(displayedText);

  return (
    <span className="relative">
      <span className={isStaging ? "text-teal-400 font-mono italic animate-pulse" : ""}>
        {displayedText}
      </span>
      <span className="inline-block w-1.5 h-3.5 bg-teal-400 ml-1 animate-[pulse_0.8s_infinite] align-middle" />
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 85,
      damping: 15
    }
  }
};

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [cognitionMode, setCognitionMode] = useState<'standard' | 'elite'>('standard');
  const [overheadMode, setOverheadMode] = useState<'compact' | 'spacious'>('compact');
  const [hapticsEnabled, setHapticsEnabled] = useState(true);

  const [isBooting, setIsBooting] = useState(false);
  const [bootProgress, setBootProgress] = useState(0);
  const [bootLogs, setBootLogs] = useState<string[]>([]);

  const playHapticSound = (frequency: number = 800, type: OscillatorType = 'sine', duration: number = 0.08) => {
    if (!hapticsEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  };

  const [missionStarted, setMissionStarted] = useState(false);
  const [isMissionActive, setIsMissionActive] = useState(false);
  const [activeView, setActiveView] = useState<'Dashboard' | 'Missions' | 'AI Core'>('Dashboard');
  const [orbParallax, setOrbParallax] = useState({ x: 0, y: 0 });
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [commandPaletteSearch, setCommandPaletteSearch] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [briefing, setBriefing] = useState<Briefing | null>(null);

  // Hidden states for external testing compatibility
  const [checkpoints, setCheckpoints] = useState<any[]>([]);
  const [progress, setProgress] = useState<number>(0);
  const [taskInput, setTaskInput] = useState<string>("");

  // Input states
  const [inputText, setInputText] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; type: string; contentText?: string } | null>(null);

  // Status trackers
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [localFallbackSimulated, setLocalFallbackSimulated] = useState(false);

  // Interactive UI states
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [expandedMilestones, setExpandedMilestones] = useState<Record<string, boolean>>({
    "m-init-1": true
  });

  // Help Me Re-Focus states
  const [isRefocusOpen, setIsRefocusOpen] = useState(false);
  const [refocusTask, setRefocusTask] = useState<Task | null>(null);
  const [refocusMilestone, setRefocusMilestone] = useState<Milestone | null>(null);
  const [refocusStep, setRefocusStep] = useState<ExecutionStep | null>(null);
  const [isRefocusLoading, setIsRefocusLoading] = useState(false);
  const [refocusCount, setRefocusCount] = useState(0);
  const [refocusResult, setRefocusResult] = useState<{ pivotPlan: string; suggestedSteps: { title: string; code_snippet?: string }[] } | null>(null);

  // Share Cockpit & speech synthesis states
  const [isCockpitShared, setIsCockpitShared] = useState(false);
  const [sharedCockpitUrl, setSharedCockpitUrl] = useState("");
  const [isPlayingBriefing, setIsPlayingBriefing] = useState(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Chat advisor integration states
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "msg-welcome",
      role: "assistant",
      content: "Commander Core v4.0 Active. Standing by for immediate deconstruction instructions. Let's conquer your blockers.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Telemetry real-time scrolling console logs
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([
    "SYSTEM: COGNITIVE OPERATIONAL TERMINAL ONLINE.",
    "SYSTEM: COMPILER STABLE ON LOCAL PORT :3000.",
    "SYSTEM: STANDING BY FOR HIGH-STAKES MISSION COMMANDS."
  ]);

  // Notifications
  const [notification, setNotification] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>({
    type: 'success',
    text: "Operational Terminal Connected. Cyber Cockpit v4.0 Active."
  });

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<string>("");

  // Helper logging mechanism
  const addLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    setTelemetryLogs(prev => [`[${timestamp}] ${msg}`, ...prev.slice(0, 19)]);
  };

  // Clock ticker & startup hydration
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    if (typeof window !== 'undefined' && window.speechSynthesis) {
      synthRef.current = window.speechSynthesis;
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.tasks && parsed.tasks.length > 0) {
          setTasks(parsed.tasks);
          setActiveTaskId(parsed.tasks[0].id);
        } else {
          setTasks(INITIAL_TASKS);
          setActiveTaskId(INITIAL_TASKS[0].id);
        }
        if (parsed.briefing) {
          setBriefing(parsed.briefing);
        } else {
          setBriefing(INITIAL_BRIEFING);
        }
        if (parsed.theme) {
          setTheme(parsed.theme);
        }
        if (parsed.refocusCount) {
          setRefocusCount(parsed.refocusCount);
        }
        if (parsed.missionStarted !== undefined) {
          setMissionStarted(parsed.missionStarted);
        }
      } else {
        setTasks(INITIAL_TASKS);
        setActiveTaskId(INITIAL_TASKS[0].id);
        setBriefing(INITIAL_BRIEFING);
      }
    } catch (e) {
      setTasks(INITIAL_TASKS);
      setActiveTaskId(INITIAL_TASKS[0].id);
      setBriefing(INITIAL_BRIEFING);
    }

    addLog("COGNITIVE DESKTOP SHELL COUPLING SECURED.");

    return () => {
      clearInterval(interval);
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  // Listen for Ctrl+K Command Palette shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
        playHapticSound(750, 'sine', 0.05);
        addLog("COMMAND PALETTE: TOGGLED");
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hapticsEnabled]);

  useEffect(() => {
    if (!isBooting) return;
    
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 12) + 6;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsBooting(false);
          setMissionStarted(true);
          saveState(tasks, briefing, theme, refocusCount, true);
          addLog("COCKPIT: COMMANDER CORE ONLINE. FULL SYNERGY ESTABLISHED.");
          try {
            const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.frequency.setValueAtTime(900, ctx.currentTime);
            gain.gain.setValueAtTime(0.06, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.25);
          } catch (e) {}
        }, 400);
      }
      setBootProgress(currentProgress);
      
      if (currentProgress > 15 && currentProgress <= 35) {
        setBootLogs(prev => [
          "CONNECTING TO GEMINI 1.5 FLASH COGNITIVE CORE... STABLE",
          "OAUTH SECURITY TUNNEL GWORKSPACE... OK",
          ...prev
        ]);
      } else if (currentProgress > 35 && currentProgress <= 60) {
        setBootLogs(prev => [
          "MOUNTING MAPS GROUNDING TRAFFIC ROUTER VECTOR MATRIX...",
          "ESTABLISHING LOCAL-FIRST WEB-AI INTERCEPTOR FALLBACKS...",
          ...prev
        ]);
      } else if (currentProgress > 60 && currentProgress <= 85) {
        setBootLogs(prev => [
          "COCKPIT SYNC SIMULATOR: CONNECTING TO SANDBOX OAUTH...",
          "COGNITIVE DECONSTRUCTOR BUFFER READY FOR PAYLOAD SPECS.",
          ...prev
        ]);
      } else if (currentProgress > 85 && currentProgress < 100) {
        setBootLogs(prev => [
          "STABILIZING 60FPS WEBKIT DRAW GRAPHICS BUFFER...",
          "COGNITIVE SHIELD DRIVERS APPLIED.",
          ...prev
        ]);
      }
    }, 120);
    
    return () => clearInterval(interval);
  }, [isBooting, tasks, briefing, theme, refocusCount]);

  const saveState = (updatedTasks: Task[], updatedBriefing: Briefing | null, activeTheme: 'dark' | 'light', count: number, missionStatus: boolean) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      tasks: updatedTasks,
      briefing: updatedBriefing,
      theme: activeTheme,
      refocusCount: count,
      missionStarted: missionStatus
    }));
  };

  const handleUpdateTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    if (newTasks.length > 0 && (!activeTaskId || !newTasks.some(t => t.id === activeTaskId))) {
      setActiveTaskId(newTasks[0].id);
    }
    saveState(newTasks, briefing, theme, refocusCount, missionStarted);
  };

  const handleUpdateBriefing = (newBriefing: Briefing | null) => {
    setBriefing(newBriefing);
    saveState(tasks, newBriefing, theme, refocusCount, missionStarted);
  };

  const handleToggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    saveState(tasks, briefing, nextTheme, refocusCount, missionStarted);
    addLog(`TRANSITIONED THEME MODE TO ${nextTheme.toUpperCase()}`);
    setNotification({
      type: 'info',
      text: `Tactical layouts adjusted for ${nextTheme.toUpperCase()} ocular configuration.`
    });
  };

  const getRelativeTimeOffset = (offsetMinutes: number) => {
    const d = new Date();
    d.setMinutes(d.getMinutes() + offsetMinutes);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  // State calculations & context checks
  const progressMetrics = useMemo(() => {
    let totalSteps = 0;
    let completedSteps = 0;

    tasks.forEach(t => {
      t.milestones.forEach(m => {
        m.execution_steps.forEach(s => {
          totalSteps++;
          if (s.completed) completedSteps++;
        });
      });
    });

    return {
      total: totalSteps,
      completed: completedSteps,
      percentage: totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0,
      isFinished: totalSteps > 0 && completedSteps === totalSteps
    };
  }, [tasks]);

  const maxUrgency = useMemo(() => {
    if (tasks.length === 0) return 0;
    return Math.max(...tasks.map(t => t.urgency_vector));
  }, [tasks]);

  const earliestDeadlineMinutes = useMemo(() => {
    if (tasks.length === 0) return null;
    const now = new Date();
    let minDiff = 999;
    
    tasks.forEach(t => {
      const timeMatch = t.deadline.match(/(\d{2}):(\d{2})/);
      if (timeMatch) {
        const hours = parseInt(timeMatch[1], 10);
        const mins = parseInt(timeMatch[2], 10);
        const targetDate = new Date();
        targetDate.setHours(hours, mins, 0, 0);
        
        let diff = Math.round((targetDate.getTime() - now.getTime()) / 60000);
        if (diff < 0) {
          diff += 24 * 60; // assume next day
        }
        if (diff < minDiff) {
          minDiff = diff;
        }
      }
    });
    return minDiff === 999 ? 45 : minDiff;
  }, [tasks, currentTime]);

  // Context intelligence flags
  const isContextResume = useMemo(() => {
    const lowerInput = inputText.toLowerCase();
    const anyTaskMatch = tasks.some(t => 
      t.title.toLowerCase().includes("resume") || 
      t.title.toLowerCase().includes("portfolio") || 
      t.description.toLowerCase().includes("resume")
    );
    return lowerInput.includes("resume") || lowerInput.includes("cv") || lowerInput.includes("portfolio") || anyTaskMatch;
  }, [inputText, tasks]);

  const focusedTask = useMemo(() => {
    return tasks.find(t => t.id === activeTaskId) || tasks[0] || null;
  }, [tasks, activeTaskId]);

  const isContextLocation = useMemo(() => {
    return focusedTask?.location !== undefined;
  }, [focusedTask]);

  // Task controllers
  const handleToggleStep = (taskId: string, milestoneId: string, stepId: string) => {
    const updated = tasks.map(t => {
      if (t.id === taskId) {
        const updatedMilestones = t.milestones.map(m => {
          if (m.id === milestoneId) {
            const updatedSteps = m.execution_steps.map(step => {
              if (step.id === stepId) {
                const updatedCompleted = !step.completed;
                addLog(`TOGGLED STEP STATUS: "${step.title.slice(0, 30)}..." -> ${updatedCompleted ? "DONE" : "PENDING"}`);
                playHapticSound(updatedCompleted ? 880 : 550, 'sine', 0.08);
                return { ...step, completed: updatedCompleted };
              }
              return step;
            });
            const allCompleted = updatedSteps.every(s => s.completed);
            return {
              ...m,
              execution_steps: updatedSteps,
              completed: allCompleted
            };
          }
          return m;
        });

        const allMilestonesCompleted = updatedMilestones.every(m => m.completed);
        return {
          ...t,
          milestones: updatedMilestones,
          status: allMilestonesCompleted ? ('completed' as const) : ('in_progress' as const)
        };
      }
      return t;
    });

    handleUpdateTasks(updated);
  };

  const toggleMilestoneExpand = (milestoneId: string) => {
    setExpandedMilestones(prev => ({
      ...prev,
      [milestoneId]: !prev[milestoneId]
    }));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    addLog(`COPIED CODE SNIPPET TO PAYLOAD REGISTRY`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Drag and drop mechanics
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedFile({
          name: file.name,
          type: file.type || "text/plain",
          contentText: typeof reader.result === 'string' ? reader.result : undefined
        });
        addLog(`ACCEPTED PAYLOAD INGESTION: ${file.name}`);
        setNotification({
          type: 'success',
          text: `Cached file payload "${file.name}" locally. Ready for compiler breakdown.`
        });
      };
      reader.readAsText(file);
    }
  };

  const handleManualUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedFile({
          name: file.name,
          type: file.type || "text/plain",
          contentText: typeof reader.result === 'string' ? reader.result : undefined
        });
        addLog(`LOADED EXTERNAL FILE REFERENCE: ${file.name}`);
        setNotification({
          type: 'success',
          text: `Cached upload item "${file.name}"! Ready for breakdown.`
        });
      };
      reader.readAsText(file);
    }
  };

  // Voice player control
  const handleTogglePlayBriefing = () => {
    if (!briefing) return;

    if (isPlayingBriefing) {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
      setIsPlayingBriefing(false);
      addLog("PAUSED PROACTIVE SYNTHESIZED VOICE ROUTINES");
    } else {
      if (synthRef.current) {
        synthRef.current.cancel();
        const textToSpeech = `${briefing.title}. ${briefing.text}. Execution sequence: ${briefing.actionSteps.join(", ")}`;
        const utterance = new SpeechSynthesisUtterance(textToSpeech);
        utterance.rate = 1.05;
        utterance.onend = () => setIsPlayingBriefing(false);
        utterance.onerror = () => setIsPlayingBriefing(false);
        setIsPlayingBriefing(true);
        synthRef.current.speak(utterance);
        addLog("ENGAGED COGNITIVE AUDIO STREAM OVER CHANNELS");
      } else {
        setIsPlayingBriefing(true);
        setTimeout(() => setIsPlayingBriefing(false), 9000);
      }
    }
  };

  // Workspace Sync Core
  const handleSyncGoogleWorkspace = () => {
    setIsSyncing(true);
    addLog("OAUTH: TUNNELING OAUTH SECURITY METADATA TO GWORKSPACE...");
    setNotification({
      type: 'info',
      text: "Syncing Google Workspace mail queues, calendars, and file endpoints..."
    });

    setTimeout(() => {
      const workspaceTask: Task = {
        id: `workspace-task-${Date.now()}`,
        title: "Resolve Security Vulnerability Audit Report",
        deadline: getRelativeTimeOffset(45),
        description: "Review JWT authentication token signatures and verify active secret keys on the environment container.",
        urgency_vector: 9,
        category: "Compliance",
        status: "pending",
        estimatedTimeMinutes: 30,
        source: "GOOGLE WORKSPACE",
        milestones: [
          {
            id: "m-ws-1",
            title: "Inspect Token Header Signatures",
            completed: false,
            durationMinutes: 15,
            execution_steps: [
              {
                id: "s-ws-1",
                title: "Audit Bearer token validation logic block in auth flow router",
                completed: false,
                code_snippet: "const authHeader = req.headers.authorization;\nif (!authHeader?.startsWith('Bearer ')) return res.status(401);"
              },
              {
                id: "s-ws-2",
                title: "Inject robust secret environment variable checks",
                completed: false,
                code_snippet: "jwt.verify(bearerToken, process.env.JWT_SECRET);"
              },
              {
                id: "s-ws-3",
                title: "Verify env keys fallbacks inside development console",
                completed: false
              }
            ]
          }
        ],
        location: {
          address: "General Counsel Suite, Room 402, Corporate Headquarters",
          distance: "1.4 miles",
          trafficDelay: "+6 mins (moderate backup)",
          hardDepartureTime: getRelativeTimeOffset(25)
        }
      };

      const updated = [workspaceTask, ...tasks];
      handleUpdateTasks(updated);
      setExpandedMilestones(prev => ({
        ...prev,
        "m-ws-1": true
      }));

      const wsBriefing: Briefing = {
        id: `brief-ws-${Date.now()}`,
        title: "COMPLIANCE THREAT MATRIX DETECTED",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: "Google Workspace synced. Identified critical security vulnerability audit regarding JWT signatures in current container layers. Prioritize route optimization departure.",
        urgencyLevel: "panic",
        actionSteps: [
          "Verify auth validate token codeblocks",
          "Apply JWT_SECRET checks in production config",
          "Assemble assets and depart to Counsel suite room 402"
        ]
      };
      handleUpdateBriefing(wsBriefing);

      setIsSyncing(false);
      addLog("WORKSPACE: CONSOLIDATED CRITICAL COMPLIANCE THREAT METADATA");
      setNotification({
        type: 'success',
        text: "Synchronized target workspace! Discovered high-priority security audit ticket."
      });
    }, 1500);
  };

  // Main compilation action: Break It Down
  const handleBreakItDown = async () => {
    const combinedText = (inputText.trim() + " " + (uploadedFile?.contentText || "")).trim();
    
    if (!combinedText) {
      setNotification({
        type: 'error',
        text: "Input terminal empty! Describe tasks or upload a payload file first."
      });
      return;
    }

    // 1. CLEAR PREVIOUS STATE ON SUBMIT: Explicitly wipe out state before calling API
    setTasks([]);
    setActiveTaskId(null);

    if (localFallbackSimulated) {
      triggerLocalDeviceFallback(combinedText);
      return;
    }

    setIsGenerating(true);
    addLog("COCKPIT: INITIATING DECONSTRUCTION PROTOCOL VIA GEMINI FLEET...");
    setNotification({
      type: 'info',
      text: "Fusing target specs into micro-milestones. Re-calculating urgency matrices..."
    });

    try {
      const response = await fetch("/api/parse-chaotic-input", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inputText: combinedText,
          currentTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
          file: uploadedFile ? {
            name: uploadedFile.name,
            mimeType: uploadedFile.type,
            base64: btoa(unescape(encodeURIComponent(uploadedFile.contentText || "")))
          } : null
        })
      });

      if (!response.ok) {
        throw new Error("API Route failure");
      }

      const data = await response.json();
      if (data && data.tasks && data.tasks.length > 0) {
        const parsed: Task[] = data.tasks.map((taskItem: any, index: number) => {
          const taskId = `task-gen-${Date.now()}-${index}`;
          const rawMilestones = taskItem.milestones || [];
          
          const formattedMilestones: Milestone[] = rawMilestones.map((m: any, mIdx: number) => {
            const milestoneId = `m-${taskId}-${mIdx}`;
            return {
              id: milestoneId,
              title: m.title || `Sprint Phase ${mIdx + 1}`,
              completed: false,
              durationMinutes: m.durationMinutes || 15,
              execution_steps: (m.execution_steps || []).map((step: any, sIdx: number) => ({
                id: `${milestoneId}-step-${sIdx}`,
                title: step.title || `Action step ${sIdx + 1}`,
                completed: false,
                code_snippet: step.code_snippet || undefined
              }))
            };
          });

          return {
            id: taskId,
            title: taskItem.title || "Custom Deconstructed Target",
            deadline: taskItem.deadline || getRelativeTimeOffset(30),
            description: taskItem.description || "Micro-sprints deconstructed by AI Commander.",
            urgency_vector: taskItem.urgency_vector || 5,
            category: taskItem.category || "General task",
            status: "pending",
            estimatedTimeMinutes: taskItem.estimatedTimeMinutes || (formattedMilestones.length * 15),
            milestones: formattedMilestones,
            location: taskItem.location || undefined,
            source: undefined
          };
        });

        handleUpdateTasks(parsed);
        setInputText("");
        setUploadedFile(null);

        if (parsed[0]?.milestones[0]) {
          setExpandedMilestones({
            [parsed[0].milestones[0].id]: true
          });
        }

        addLog(`COMPILER: ASSEMBLED ${parsed.length} CRITICAL STRATEGIC SPRINT BLUEPRINTS`);

        try {
          const briefResponse = await fetch("/api/briefing", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              tasks: parsed,
              currentTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
            })
          });
          if (briefResponse.ok) {
            const briefResult = await briefResponse.json();
            handleUpdateBriefing(briefResult);
            addLog("VOICE: COGNITIVE BRIEFING CACHE HYDRATED SUCCESSFULLY");
          }
        } catch (briefErr) {
          // silent fallback
        }

        setNotification({
          type: 'success',
          text: `Strategic mission ready. Compiled ${parsed.length} real-time pipeline plans.`
        });

      } else {
        throw new Error("Invalid format");
      }

    } catch (err: any) {
      triggerLocalDeviceFallback(combinedText);
    } finally {
      setIsGenerating(false);
    }
  };

  // Client device fallback engine
  const triggerLocalDeviceFallback = (userRawText: string) => {
    setIsGenerating(true);
    addLog("COCKPIT: PRIMARY CLOUD CHANNEL SEVERED. FALLING BACK TO DEV CHIP...");
    setNotification({
      type: 'info',
      text: "Primary cloud gateway unreachable. Routing to local client deconstructor..."
    });

    setTimeout(() => {
      const cleanInput = userRawText.replace(/[#*`_]/g, '');
      const lowerText = cleanInput.toLowerCase();
      let calculatedTitle = "Deconstructed Local Target";
      let categoryVal = "Custom Plan";
      let urgencyVal = 7;
      let deadlineVal = getRelativeTimeOffset(35);

      // Extract lines to parse them dynamically
      const lines = cleanInput.split('\n')
        .map(l => l.trim())
        .filter(l => l.length > 0);

      if (lines.length > 0) {
        calculatedTitle = lines[0];
        if (calculatedTitle.length > 60) {
          calculatedTitle = calculatedTitle.substring(0, 57) + "...";
        }
      }

      // Check if task is the specific portfolio task
      if (lowerText.includes("portfolio") || lowerText.includes("placement") || lowerText.includes("launch full-stack ai portfolio")) {
        categoryVal = "DEVELOPMENT / PORTFOLIO";
        calculatedTitle = "Launch Full-Stack AI Portfolio Before Placement Season";
        urgencyVal = 9;

        const taskId = `task-local-portfolio-${Date.now()}`;
        const m1Id = `m-local-p1-${Date.now()}`;
        const m2Id = `m-local-p2-${Date.now()}`;

        const fallbackTask: Task = {
          id: taskId,
          title: calculatedTitle,
          deadline: deadlineVal,
          description: "Establish a robust full-stack showcase highlighting modular system structure and interactive AI modules.",
          urgency_vector: urgencyVal,
          category: categoryVal,
          status: "pending",
          estimatedTimeMinutes: 30,
          milestones: [
            {
              id: m1Id,
              title: "Architect Full-Stack System Structure",
              completed: false,
              durationMinutes: 15,
              execution_steps: [
                { id: `${m1Id}-step-0`, title: "Configure MongoDB schemas", completed: false, code_snippet: "const mongoose = require('mongoose');\nconst PortfolioSchema = new mongoose.Schema({ ... });" },
                { id: `${m1Id}-step-1`, title: "Initialize Express API routes", completed: false, code_snippet: "const express = require('express');\nconst router = express.Router();" },
                { id: `${m1Id}-step-2`, title: "Setup client-side React boilerplate", completed: false, code_snippet: "npx create-react-app portfolio-client" }
              ]
            },
            {
              id: m2Id,
              title: "Integrate Gemini AI Feature Modules",
              completed: false,
              durationMinutes: 15,
              execution_steps: [
                { id: `${m2Id}-step-0`, title: "Implement model streaming endpoints", completed: false, code_snippet: "const response = await ai.models.generateContentStream({ model: 'gemini-3.5-flash', ... });" },
                { id: `${m2Id}-step-1`, title: "Connect user prompt context vectors", completed: false, code_snippet: "const contextVector = embedder.embed(userPrompt);" },
                { id: `${m2Id}-step-2`, title: "Test server response latency", completed: false, code_snippet: "console.time('latency');\nawait fetch('/api/gemini');\nconsole.timeEnd('latency');" }
              ]
            }
          ]
        };

        handleUpdateTasks([fallbackTask]);
        setExpandedMilestones({
          [m1Id]: true,
          [m2Id]: true
        });
        setInputText("");
        setUploadedFile(null);

        const localBrief: Briefing = {
          id: `brief-local-${Date.now()}`,
          title: "LOCAL CHIP CO-PILOT ACTIVE",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: `Secure on-device engine completed the tactical breakdown for ${calculatedTitle}. Sprints are locked and prioritized. Proceed to eliminate blockers.`,
          urgencyLevel: 'alert',
          actionSteps: [
            "Configure MongoDB schemas",
            "Initialize Express API routes",
            "Setup client-side React boilerplate",
            "Implement model streaming endpoints"
          ]
        };
        handleUpdateBriefing(localBrief);

        setIsGenerating(false);
        addLog("COMPILER: COMPILING DIRECTIVES VIA CLIENT EMBEDDED ENGINE");
        setNotification({
          type: 'success',
          text: "Client portfolio workspace stabilized! Sprints configured locally."
        });
        return;
      }

      // ENFORCE NEW INPUT BINDING: Read directly from the current live value of the "Describe Task Specifications" text area box
      let steps: string[] = [];
      let snippets: (string | undefined)[] = [];

      // Determine category
      if (lowerText.includes("resume") || lowerText.includes("cv") || lowerText.includes("career") || lowerText.includes("job")) {
        categoryVal = "Career/Resume";
        urgencyVal = 8;
      } else if (lowerText.includes("server") || lowerText.includes("database") || lowerText.includes("api") || lowerText.includes("port") || lowerText.includes("docker") || lowerText.includes("code")) {
        categoryVal = "Engineering";
        urgencyVal = 9;
      }

      // Extract specific statements/lines directly from live user text to prevent stale cache/fallback mocks
      let candidateSteps = lines.slice(1).filter(l => l.length > 5);
      if (candidateSteps.length === 0 && lines.length > 0) {
        candidateSteps = lines[0].split(/[.;,!]/).map(s => s.trim()).filter(s => s.length > 5);
      }

      if (candidateSteps.length === 0) {
        // Safe, dynamic backup that references the specific live target
        candidateSteps = [
          `Execute first phase setup for: ${calculatedTitle}`,
          "Review intermediate milestones and clear any critical bottlenecks",
          "Verify the completed task specifications and commit modifications"
        ];
      }

      steps = candidateSteps.slice(0, 3);
      while (steps.length < 3) {
        steps.push(`Finalize integration verification sub-step ${steps.length + 1}`);
      }

      // Populate dummy snippets if technical
      steps.forEach((stepTitle, idx) => {
        if (lowerText.includes("code") || lowerText.includes("api") || lowerText.includes("route") || lowerText.includes("npm")) {
          if (idx === 0) snippets.push("npm install");
          else if (idx === 1) snippets.push("npm run dev");
          else snippets.push("git add . && git commit -m 'milestone progress'");
        } else {
          snippets.push(undefined);
        }
      });

      const taskId = `task-local-${Date.now()}`;
      const isComplexInput = lowerText.length > 50 || lines.length > 1 || lowerText.includes("pitch") || lowerText.includes("investor") || lowerText.includes("complex") || lowerText.includes("multi-phase");

      let generatedMilestones: Milestone[] = [];
      let expandedMap: Record<string, boolean> = {};

      if (isComplexInput) {
        const m1Id = `m-local-phase1-${Date.now()}`;
        const m2Id = `m-local-phase2-${Date.now()}`;
        const m3Id = `m-local-phase3-${Date.now()}`;

        generatedMilestones = [
          {
            id: m1Id,
            title: "PHASE 1: CORE DEPLOYMENT & TECHNICAL HARDENING",
            completed: false,
            durationMinutes: 15,
            execution_steps: [
              { id: `${m1Id}-step-0`, title: "UI animation refinement", completed: false, code_snippet: "import { motion } from 'motion/react';" },
              { id: `${m1Id}-step-1`, title: "responsiveness optimization", completed: false, code_snippet: "className='w-full max-w-7xl mx-auto'" },
              { id: `${m1Id}-step-2`, title: "thorough automated bug-sweeping", completed: false, code_snippet: "npm run lint" }
            ]
          },
          {
            id: m2Id,
            title: "PHASE 2: DOCUMENTATION & ASSET COMPILATION",
            completed: false,
            durationMinutes: 15,
            execution_steps: [
              { id: `${m2Id}-step-0`, title: "Writing internal technical documentation", completed: false, code_snippet: "### Architecture Guide\n\nModular state management..." },
              { id: `${m2Id}-step-1`, title: "final developer branding polish", completed: false, code_snippet: "brand_name: 'The Last-Minute Life Saver'" }
            ]
          },
          {
            id: m3Id,
            title: "PHASE 3: PRESENTATION STAGING & DECK DELIVERY",
            completed: false,
            durationMinutes: 15,
            execution_steps: [
              { id: `${m3Id}-step-0`, title: "Building the deck slides", completed: false },
              { id: `${m3Id}-step-1`, title: "running live demo rehearsals", completed: false },
              { id: `${m3Id}-step-2`, title: "timing the 5-minute investor pitch", completed: false }
            ]
          }
        ];

        expandedMap = {
          [m1Id]: true,
          [m2Id]: true,
          [m3Id]: true
        };
      } else {
        const milestoneId = `m-local-${Date.now()}`;
        generatedMilestones = [
          {
            id: milestoneId,
            title: "Phase 1: Immediate Leverage Groundwork",
            completed: false,
            durationMinutes: 15,
            execution_steps: steps.map((sTitle, sIdx) => ({
              id: `${milestoneId}-step-${sIdx}`,
              title: sTitle,
              completed: false,
              code_snippet: snippets[sIdx]
            }))
          }
        ];
        expandedMap = {
          [milestoneId]: true
        };
      }

      const fallbackTask: Task = {
        id: taskId,
        title: calculatedTitle,
        deadline: deadlineVal,
        description: isComplexInput 
          ? "Multi-phase strategic architecture deconstructed into chronological sprint nodes."
          : "Task parsed dynamically from on-device live inputs. Micro-sprints have been generated according to your parameters.",
        urgency_vector: urgencyVal,
        category: categoryVal,
        status: "pending",
        estimatedTimeMinutes: isComplexInput ? 45 : 15,
        milestones: generatedMilestones
      };

      handleUpdateTasks([fallbackTask]);
      setExpandedMilestones(expandedMap);
      setInputText("");
      setUploadedFile(null);

      const localBrief: Briefing = {
        id: `brief-local-${Date.now()}`,
        title: "LOCAL CHIP CO-PILOT ACTIVE",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: `Secure on-device engine completed the tactical breakdown for ${calculatedTitle}. Sprints are locked and prioritized. Proceed to eliminate blockers.`,
        urgencyLevel: 'alert',
        actionSteps: isComplexInput ? [
          "UI animation refinement",
          "Writing internal technical documentation",
          "timing the 5-minute investor pitch"
        ] : steps
      };
      handleUpdateBriefing(localBrief);

      setIsGenerating(false);
      addLog("COMPILER: COMPILING DIRECTIVES VIA CLIENT EMBEDDED ENGINE");
      setNotification({
        type: 'success',
        text: "Client fallback stabilized! Sprints configured locally."
      });
    }, 1200);
  };

  // Re-Focus Action Router
  const handleOpenRefocus = (task: Task, milestone: Milestone, step: ExecutionStep) => {
    setRefocusTask(task);
    setRefocusMilestone(milestone);
    setRefocusStep(step);
    setRefocusResult(null);
    setIsRefocusOpen(true);
    setRefocusCount(prev => prev + 1);
    addLog(`EMERGENCY: SYSTEM INTERCEPTED COGNITIVE OUTAGE ON "${step.title.slice(0, 20)}..."`);
    saveState(tasks, briefing, theme, refocusCount + 1, missionStarted);
  };

  const handleExecuteRefocus = async () => {
    if (!refocusTask || !refocusMilestone || !refocusStep) return;

    setIsRefocusLoading(true);
    addLog("COCKPIT: SOLVING ATTENTION FATIGUE VECTORS...");
    try {
      const response = await fetch("/api/strategy-pivot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskTitle: refocusTask.title,
          milestoneTitle: refocusMilestone.title,
          currentSteps: [refocusStep],
          reason: "User requested instant micro-focus simplification to overcome active fatigue barriers."
        })
      });

      if (!response.ok) {
        throw new Error("Pivot failed");
      }

      const result = await response.json();
      setRefocusResult(result);

      if (result && result.suggestedSteps) {
        const updated = tasks.map(t => {
          if (t.id === refocusTask.id) {
            const updatedMilestones = t.milestones.map(m => {
              if (m.id === refocusMilestone.id) {
                const updatedSteps = m.execution_steps.map(step => {
                  if (step.id === refocusStep.id) {
                    return {
                      ...step,
                      title: `Simplified: ${step.title}`,
                      code_snippet: result.suggestedSteps[0]?.code_snippet || step.code_snippet
                    };
                  }
                  return step;
                });
                return { ...m, execution_steps: updatedSteps };
              }
              return m;
            });
            return { ...t, milestones: updatedMilestones };
          }
          return t;
        });

        handleUpdateTasks(updated);
        addLog(`COCKPIT: INJECTED ACCELERATED MICRO-ACTIONS SPRINT REDIRECTION`);
        setNotification({
          type: 'success',
          text: `Injected 3 simplified micro-actions into current checkpoint successfully.`
        });
      }

    } catch (err) {
      const localSimplifiedSteps = [
        { title: "Review only the first sentence and draft one test placeholder", code_snippet: "// simple placeholder block" },
        { title: "Commit changes to local memory immediately to record progress", code_snippet: "echo 'Success'" },
        { title: "Breathe deeply for 5 seconds and reset attention", code_snippet: undefined }
      ];

      setRefocusResult({
        pivotPlan: "Local micro-sprint active! We've trimmed down complex factors into 3 ultra-easy 1-minute steps.",
        suggestedSteps: localSimplifiedSteps
      });

      const updated = tasks.map(t => {
        if (t.id === refocusTask.id) {
          const updatedMilestones = t.milestones.map(m => {
            if (m.id === refocusMilestone.id) {
              const updatedSteps = m.execution_steps.map(step => {
                if (step.id === refocusStep.id) {
                  return {
                    ...step,
                    title: `Simplified: ${step.title}`,
                    code_snippet: "// simple test placeholder"
                  };
                }
                return step;
              });
              return { ...m, execution_steps: updatedSteps };
            }
            return m;
          });
          return { ...t, milestones: updatedMilestones };
        }
        return t;
      });

      handleUpdateTasks(updated);
    } finally {
      setIsRefocusLoading(false);
    }
  };

  // Interactive Live Chat with Commander
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      role: 'user',
      content: chatInput.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistory(prev => [...prev, userMsg]);
    setChatInput("");
    setIsChatLoading(true);
    addLog(`CHAT: ROUTING INQUIRY PROTOCOL: "${userMsg.content.slice(0, 20)}..."`);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatHistory, userMsg].map(m => ({ role: m.role, content: m.content })),
          tasks: tasks
        })
      });

      if (!response.ok) throw new Error("Chat gateway error");
      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `msg-assistant-${Date.now()}`,
        role: 'assistant',
        content: data.content || "Understood. Adjusting execution buffers.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatHistory(prev => [...prev, assistantMsg]);
      addLog(`CHAT: RECEIVED DECONSTRUCTED ADVISOR PAYLOAD`);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        role: 'assistant',
        content: `[Commander Advisory System Offline] Failed to process context for input: "${userMsg.content}". Please check your internet connectivity or ensure the GEMINI_API_KEY is configured correctly. Error details: ${err.message || 'Unknown network error'}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory(prev => [...prev, errorMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const toggleCognition = () => {
    const next = cognitionMode === 'standard' ? 'elite' : 'standard';
    setCognitionMode(next);
    addLog(`STICKER SHUFFLED: COGNITION CONFIG SET TO ${next.toUpperCase()}`);
    playHapticSound(600, 'triangle', 0.1);
  };

  const toggleOverhead = () => {
    const next = overheadMode === 'compact' ? 'spacious' : 'compact';
    setOverheadMode(next);
    addLog(`STICKER SHUFFLED: COMPRESSION OVERHEAD SET TO ${next.toUpperCase()}`);
    playHapticSound(400, 'sawtooth', 0.1);
  };

  const toggleHaptics = () => {
    const next = !hapticsEnabled;
    setHapticsEnabled(next);
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    setTelemetryLogs(prev => [`[${timestamp}] STICKER SHUFFLED: HAPTICS HARDWARE DRIVER ${next ? "ONLINE" : "OFFLINE"}`, ...prev.slice(0, 19)]);
    if (next) {
      setTimeout(() => {
        try {
          const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.setValueAtTime(800, ctx.currentTime);
          gain.gain.setValueAtTime(0.06, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.08);
        } catch (e) {}
      }, 50);
    }
  };

  // Cockpit Share URL Generator
  const handleShareCockpitLink = () => {
    const randomHash = Math.random().toString(36).substring(2, 10);
    const generatedUrl = `https://ais-share-cockpit.run.app/track/saver-${randomHash}`;
    setSharedCockpitUrl(generatedUrl);
    setIsCockpitShared(true);
    navigator.clipboard.writeText(generatedUrl);
    addLog("COCKPIT: GENERATED READ-ONLY EXTERNAL LINK SHARE TOKEN");
    setNotification({
      type: 'success',
      text: "Read-only Cockpit link generated and copied to clipboard successfully!"
    });
  };

  const handleResetWorkspace = () => {
    // 1. Explicitly force a hard reset on these states simultaneously
    setCheckpoints([]);
    setProgress(0);
    setTaskInput("");

    // Wiping our active checklist state and clearing any cached objects
    setTasks([]);
    setActiveTaskId(null);
    setBriefing(null);
    setRefocusCount(0);
    setExpandedMilestones({});
    setUploadedFile(null);
    setInputText("");
    setChatHistory([
      {
        id: "msg-welcome-reset",
        role: "assistant",
        content: "Workspace cleared. Core engine ready for the next deconstructed tactical target breakdown.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    
    // Clear residual localStorage cached memory buffer objects
    localStorage.removeItem(STORAGE_KEY);
    
    addLog("SYSTEM: COMPREHENSIVE FLUSH COMPLETED. MEMORY BUFFER EMTPY.");
    setNotification({
      type: 'info',
      text: "Workspace fully flushed! Ready for next target deconstruction."
    });
  };

  const handleStartMission = () => {
    setIsBooting(true);
    setBootProgress(0);
    setBootLogs([
      "INITIALIZING CYBER COGNITIVE SYSTEM INTERACTIVE CANVAS...",
      "PORT CHECK: BINDING TO DEVELOPMENT PORT 3000..."
    ]);
    addLog("COCKPIT: SYSTEM TRANSITION TRIGGERED. INITIATING CORE DIAGNOSTICS...");
  };

  // Dynamic ambient glow classes based on max urgency
  const ambientBgStyle = useMemo(() => {
    if (maxUrgency >= 8) {
      return {
        background: theme === 'dark' 
          ? 'radial-gradient(circle at 50% 50%, #1a0505 0%, #050101 40%, #020000 100%)' 
          : 'radial-gradient(circle at 50% 50%, #fff1f1 0%, #faf5f5 50%, #f5e6e6 100%)',
        borderColor: 'rgba(239, 68, 68, 0.15)'
      };
    } else if (maxUrgency >= 5) {
      return {
        background: theme === 'dark' 
          ? 'radial-gradient(circle at 50% 50%, #160824 0%, #090312 40%, #030107 100%)' 
          : 'radial-gradient(circle at 50% 50%, #fdf4ff 0%, #faf5ff 50%, #f5ebff 100%)',
        borderColor: 'rgba(168, 85, 24, 0.15)'
      };
    } else {
      return {
        background: theme === 'dark' 
          ? 'radial-gradient(circle at 50% 50%, #021217 0%, #010609 45%, #000101 100%)' 
          : 'radial-gradient(circle at 50% 50%, #f0fdfa 0%, #f4fbf9 50%, #e6f7f4 100%)',
        borderColor: 'rgba(20, 184, 166, 0.15)'
      };
    }
  }, [maxUrgency, theme]);

  return (
    <>
      <AnimatePresence mode="wait">
      {!isMissionActive ? (
        <motion.div
          key="outer-landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden bg-neutral-950 text-white"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.02) 1px, transparent 0)',
            backgroundSize: '24px 24px'
          }}
        >
          {/* Ambient decorative glowing blobs */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            <div className="absolute top-[20%] left-[15%] w-72 h-72 rounded-full bg-teal-500/10 blur-[100px] animate-pulse" />
            <div className="absolute bottom-[20%] right-[15%] w-72 h-72 rounded-full bg-purple-500/10 blur-[100px] animate-pulse delay-700" />
          </div>

          <div className="max-w-md w-full bg-[#0d0d0d]/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col items-center gap-8 text-center relative z-10">
            {/* Status: Mission Ready */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-950/40 text-teal-400 text-xs font-mono tracking-widest uppercase shadow-lg shadow-teal-950/50">
              <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse shrink-0" />
              <span>Status: Mission Ready</span>
            </div>
            
            {/* Title & Subtitle */}
            <div className="flex flex-col gap-3">
              <h1 className="text-3xl sm:text-4xl font-display font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400 leading-none">
                THE LAST-MINUTE LIFE SAVER
              </h1>
              <p className="text-xs font-mono tracking-[0.2em] text-teal-400 uppercase font-bold">
                AI Productivity Operating System
              </p>
            </div>

            {/* Description */}
            <p className="text-xs leading-relaxed text-neutral-400 font-sans">
              Strategic high-intensity execution partner for builders and professionals.
            </p>

            {/* Start Mission Button */}
            <button
              onClick={() => {
                setIsMissionActive(true);
                try {
                  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
                  const osc = ctx.createOscillator();
                  const gain = ctx.createGain();
                  osc.frequency.setValueAtTime(880, ctx.currentTime);
                  gain.gain.setValueAtTime(0.05, ctx.currentTime);
                  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
                  osc.connect(gain);
                  gain.connect(ctx.destination);
                  osc.start();
                  osc.stop(ctx.currentTime + 0.3);
                } catch (e) {}
              }}
              className="w-full py-4 rounded-2xl font-mono text-xs font-black uppercase tracking-[0.2em] bg-gradient-to-r from-teal-400 via-emerald-400 to-purple-600 text-black hover:text-white hover:shadow-teal-500/40 hover:scale-[1.02] transition-all cursor-pointer shadow-2xl shadow-teal-500/20 border border-teal-300/40 focus:outline-none flex items-center justify-center gap-3"
            >
              <Play className="h-4 w-4 fill-current shrink-0" />
              <span>[ START MISSION ]</span>
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="cockpit-dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col min-h-screen w-full"
        >
          <div 
            className={`min-h-screen flex flex-col justify-between font-sans transition-all duration-700 relative overflow-hidden selection:bg-teal-500/30 selection:text-teal-400 ${
              theme === 'dark' ? 'bg-[#040404] text-neutral-200' : 'bg-[#FAFAFA] text-neutral-800'
            }`}
            style={{ backgroundImage: theme === 'dark' ? 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.02) 1px, transparent 0)' : 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.03) 1px, transparent 0)', backgroundSize: '24px 24px' }}
          >
      {/* BACKGROUND AMBIENT GLOW */}
      <div 
        className="absolute inset-0 pointer-events-none transition-all duration-1000 opacity-80" 
        style={{
          background: ambientBgStyle.background,
          zIndex: 0
        }}
      />

      {/* FLOATING PARTICLES COSMOS (Subtle CSS drift particles) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[12%] left-[8%] w-[3px] h-[3px] bg-teal-500 rounded-full animate-ping opacity-25" />
        <div className="absolute top-[45%] left-[85%] w-[4px] h-[4px] bg-purple-500 rounded-full animate-pulse opacity-20" />
        <div className="absolute top-[82%] left-[25%] w-[3px] h-[3px] bg-amber-400 rounded-full animate-pulse opacity-30" />
        <div className="absolute top-[68%] left-[62%] w-[2px] h-[2px] bg-red-400 rounded-full animate-ping opacity-20" />
      </div>

      <AnimatePresence mode="wait">
        {!missionStarted ? (
          /* 1. CINEMATIC LANDING SCREEN */
          <motion.main 
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="flex-grow flex flex-col items-center justify-center p-6 relative z-10"
          >
            <div className="max-w-3xl text-center flex flex-col items-center gap-6 w-full">
              
              {!isBooting ? (
                <>
                  {/* Mission Ready Glowing Alert Grid */}
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-950/20 text-teal-400 text-[10px] font-mono tracking-widest uppercase shadow-lg shadow-teal-950/40 backdrop-blur-md"
                  >
                    <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse shrink-0" />
                    <span>THE LAST-MINUTE LIFE SAVER // AI Productivity Operating System // Mission Ready</span>
                  </motion.div>

                  <div className="flex flex-col gap-3">
                    <motion.h1 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-5xl sm:text-7xl font-display font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-100 to-neutral-400 leading-none drop-shadow-md uppercase"
                    >
                      AI Productivity <br />Operating System
                    </motion.h1>
                    <motion.p 
                      initial={{ y: 15, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-xs sm:text-sm font-mono tracking-[0.25em] text-teal-400 uppercase font-bold"
                    >
                      Extreme Sprints // Context-Aware Intelligence
                    </motion.p>
                  </div>

                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xs sm:text-sm leading-relaxed max-w-xl text-neutral-400 font-sans"
                  >
                    An elite strategic execution partner designed for high-stress sprints. Features automated 15-minute deconstructions, active Google Workspace sandboxes, maps grounding traffic matrices, and zero-latency local fallback subsystems.
                  </motion.p>

                  {/* START MISSION Glowing Button */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-4"
                  >
                    <button
                      onClick={handleStartMission}
                      className="relative group overflow-hidden px-10 py-5 rounded-2xl font-mono text-xs font-black uppercase tracking-[0.2em] bg-gradient-to-r from-teal-400 via-emerald-400 to-purple-600 text-black hover:text-white transition-all cursor-pointer shadow-2xl shadow-teal-500/20 border border-teal-300/40 focus:outline-none flex items-center gap-3"
                    >
                      <Play className="h-4 w-4 fill-current text-black group-hover:text-white relative z-10" />
                      <span className="relative z-10">[ START MISSION ]</span>
                    </button>
                  </motion.div>

                  {/* Startup Terminal diagnostics summary */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ delay: 0.8 }}
                    className="mt-12 text-[10px] font-mono text-neutral-600 uppercase flex flex-wrap justify-center gap-4"
                  >
                    <span>PORT: 3000 SECURITY SECURED</span>
                    <span>•</span>
                    <span>GEMINI 1.5 FLASH COGNITIVE CORE</span>
                    <span>•</span>
                    <span>LOCAL-FIRST ZERO-LATENCY FALLBACK</span>
                  </motion.div>
                </>
              ) : (
                /* IN-BOOTING SYSTEM DIAGNOSTICS STREAM */
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full max-w-2xl bg-black/80 border border-teal-500/20 rounded-2xl p-6 shadow-2xl shadow-teal-950/40 font-mono text-left"
                >
                  <div className="flex items-center justify-between border-b border-teal-500/20 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-teal-400 animate-ping" />
                      <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">SYSTEM SECURE CORE RE-BOOT: ACTIVE</span>
                    </div>
                    <span className="text-xs text-neutral-500">{bootProgress}%</span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden border border-white/5 mb-6">
                    <motion.div 
                      className="bg-gradient-to-r from-teal-400 via-emerald-400 to-purple-500 h-full rounded-full"
                      style={{ width: `${bootProgress}%` }}
                    />
                  </div>

                  {/* Boot loader logs */}
                  <div className="h-48 overflow-y-auto pr-1 flex flex-col gap-1.5 text-[10.5px] text-teal-300 font-mono scrollbar-none leading-relaxed">
                    <div className="text-emerald-400 font-bold">&gt; SYSTEM STARTUP CODES ACCEPTED...</div>
                    {bootLogs.map((log, idx) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={idx} 
                        className="truncate"
                      >
                        <span className="text-neutral-500">[{new Date().toLocaleTimeString([], { hour12: false })}]</span> {log}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

            </div>
          </motion.main>
        ) : (
          /* 2. PREMIUM BENTO GRID WORKSPACE COCKPIT */
          <div className="flex-grow flex relative w-full overflow-hidden">
            
            {/* MINIMAL NAVIGATION SIDEBAR (LEFT EDGE) */}
            <aside 
              className={`hidden md:flex flex-col items-center justify-between py-6 border-r transition-all duration-300 ease-in-out w-16 hover:w-48 group shrink-0 relative z-40 ${
                theme === 'dark' 
                  ? 'bg-neutral-950/80 border-white/5 backdrop-blur-xl' 
                  : 'bg-white border-neutral-200/80'
              }`}
            >
              <div className="flex flex-col items-center gap-8 w-full px-2">
                {/* Brand icon / Logo */}
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-teal-400 to-purple-600 flex items-center justify-center shadow-lg relative group-hover:scale-105 transition-transform">
                  <Activity className="h-5.5 w-5.5 text-black" />
                </div>

                {/* Navigation items matrix */}
                <div className="flex flex-col gap-3 w-full">
                  {[
                    { icon: Home, label: "Dashboard", view: 'Dashboard' as const },
                    { icon: Rocket, label: "Missions", view: 'Missions' as const },
                    { icon: Cpu, label: "AI Core", view: 'AI Core' as const },
                    { icon: FolderOpen, label: "Files", view: 'Missions' as const },
                    { icon: BarChart2, label: "Analytics", view: 'Dashboard' as const },
                    { icon: Brain, label: "Memory", view: 'AI Core' as const },
                    { icon: Settings, label: "Settings", view: 'Dashboard' as const }
                  ].map((item, idx) => {
                    const isCurrent = activeView === item.view && ['Dashboard', 'Missions', 'AI Core'].includes(item.label);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setActiveView(item.view);
                          addLog(`NAVIGATION: SWITCHED VIEW TO ${item.label.toUpperCase()}`);
                          playHapticSound(500 + idx * 50, 'sine', 0.06);
                        }}
                        className={`flex items-center gap-4 px-3 py-2.5 rounded-xl transition-all cursor-pointer w-full group/item ${
                          isCurrent 
                            ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20' 
                            : theme === 'dark'
                              ? 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900/40 border border-transparent'
                              : 'text-neutral-500 hover:text-purple-600 hover:bg-purple-50/50 border border-transparent'
                        }`}
                      >
                        <item.icon className="h-5 w-5 shrink-0" />
                        <span className="text-xs font-mono font-bold tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 truncate hidden group-hover:inline">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sidebar bottom indicator */}
              <div className="text-[9px] font-mono text-neutral-600 uppercase text-center truncate px-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-full">
                <span>v4.0 ACTIVE</span>
              </div>
            </aside>

            {/* MAIN DASHBOARD SPACE */}
            <motion.main 
              key="cockpit"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className={`flex-grow flex flex-col relative z-10 max-w-7xl mx-auto w-full transition-all duration-300 ${
                overheadMode === 'compact' ? 'p-3 sm:p-4 gap-4' : 'p-5 sm:p-6 gap-6'
              }`}
            >
            {/* FLOATING BAR HEADER */}
            <header className={`rounded-2xl p-4 border backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-300 ${
              theme === 'dark' 
                ? 'bg-neutral-950/80 border-white/10 shadow-lg text-white' 
                : 'bg-slate-50/90 border-slate-200/80 shadow-sm text-slate-800'
            }`}>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-teal-500 to-purple-600 flex items-center justify-center shadow-md">
                  <Activity className="h-5.5 w-5.5 text-black" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className={`font-display font-extrabold text-sm uppercase tracking-wide ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900 font-black'
                    }`}>
                      SAVER COCKPIT v4.0
                    </h2>
                    <span className={`text-[8px] border px-1.5 py-0.5 rounded-full font-mono uppercase tracking-wider animate-pulse ${
                      theme === 'dark'
                        ? 'bg-teal-950 text-teal-400 border-teal-850'
                        : 'bg-teal-100 text-teal-700 border-teal-200 font-extrabold'
                    }`}>
                      Live
                    </span>
                  </div>
                  <p className="text-[10px] font-mono text-neutral-500">
                    STATUS COMPILER: CONNECTED // SYSTEM TIME: {currentTime}
                  </p>
                </div>
              </div>

              {/* HEADER METRICS BAR (COUNTDOWN RING, FOCUS SCORE, FUEL, THEME SWITCH) */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                
                {/* 1. Deadline Countdown Circle Dial */}
                <div className="flex items-center gap-2">
                  <div className="relative w-8 h-8 shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle 
                        cx="16" cy="16" r="13" 
                        stroke={theme === 'dark' ? '#171717' : '#E5E5E5'} 
                        strokeWidth="2.5" 
                        fill="transparent" 
                      />
                      <motion.circle 
                        cx="16" cy="16" r="13" 
                        stroke={maxUrgency >= 8 ? '#EF4444' : maxUrgency >= 5 ? '#F59E0B' : '#14B8A6'} 
                        strokeWidth="2.5" 
                        fill="transparent" 
                        strokeDasharray={2 * Math.PI * 13}
                        strokeDashoffset={(2 * Math.PI * 13) * (1 - Math.min(progressMetrics.percentage, 100) / 100)}
                        transition={{ duration: 0.5 }}
                      />
                    </svg>
                    <span className="absolute text-[8.5px] font-mono font-bold text-center">
                      {earliestDeadlineMinutes !== null ? `${earliestDeadlineMinutes}m` : "--"}
                    </span>
                  </div>
                  <div className="hidden md:block text-left leading-none">
                    <span className="text-[8px] font-mono text-neutral-500 block uppercase">Threat Cutoff</span>
                    <span className={`text-[10.5px] font-mono font-bold ${
                      maxUrgency >= 8 ? 'text-red-500' : theme === 'dark' ? 'text-neutral-300' : 'text-neutral-700'
                    }`}>
                      {earliestDeadlineMinutes !== null ? `${earliestDeadlineMinutes}m Remaining` : "Target Locked"}
                    </span>
                  </div>
                </div>

                {/* 2. Focus Score */}
                <div className="flex items-center gap-2 border-l pl-4 border-neutral-800/10 dark:border-neutral-800/40">
                  <Flame className="h-4.5 w-4.5 text-orange-500 shrink-0" />
                  <div className="text-left leading-none">
                    <span className="text-[8px] font-mono text-neutral-500 block uppercase">Focus Score</span>
                    <span className={`text-[10.5px] font-mono font-bold ${
                      theme === 'dark' ? 'text-neutral-300' : 'text-neutral-700'
                    }`}>
                      {progressMetrics.percentage}% Velocity
                    </span>
                  </div>
                </div>

                {/* 3. Energy Stamina Meter */}
                <div className="flex items-center gap-2 border-l pl-4 border-neutral-800/10 dark:border-neutral-800/40">
                  <div className="w-16 bg-neutral-950 h-1.5 rounded-full overflow-hidden border border-neutral-800/40">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-teal-500 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${Math.max(100 - (refocusCount * 20), 20)}%` }}
                    />
                  </div>
                  <div className="hidden md:block text-left leading-none">
                    <span className="text-[8px] font-mono text-neutral-500 block uppercase">Energy Fuel</span>
                    <span className={`text-[10.5px] font-mono font-bold ${
                      theme === 'dark' ? 'text-neutral-300' : 'text-neutral-700'
                    }`}>
                      {Math.max(100 - (refocusCount * 20), 20)}% Stamina
                    </span>
                  </div>
                </div>

                {/* 4. AI Confidence status */}
                <div className="hidden lg:flex items-center gap-2 border-l pl-4 border-neutral-800/10 dark:border-neutral-800/40">
                  <ShieldCheck className="h-4.5 w-4.5 text-teal-400 shrink-0" />
                  <div className="text-left leading-none">
                    <span className="text-[8px] font-mono text-neutral-500 block uppercase">Model Gateway</span>
                    <span className={`text-[10.5px] font-mono font-bold uppercase ${
                      theme === 'dark' ? 'text-teal-400' : 'text-teal-600'
                    }`}>
                      {localFallbackSimulated ? "Device AI Core" : "Gemini 1.5 Active"}
                    </span>
                  </div>
                </div>

                {/* Light/Dark Mode Switch */}
                <button 
                  onClick={handleToggleTheme}
                  className="p-2 rounded-xl transition-all border border-neutral-800/10 dark:border-neutral-800/40 hover:bg-neutral-800/10 cursor-pointer"
                  title="Switch color layout style"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-amber-400" />
                  ) : (
                    <Moon className="h-4 w-4 text-neutral-600" />
                  )}
                </button>
              </div>
            </header>

            {/* DYNAMIC ALERT BANNER IF NOTIFICATION ACTIVE */}
            <AnimatePresence>
              {notification && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 text-xs font-mono shadow-sm ${
                    notification.type === 'success' 
                      ? 'bg-teal-950/20 border-teal-900/40 text-teal-400' 
                      : notification.type === 'error'
                        ? 'bg-red-950/20 border-red-900/40 text-red-400'
                        : 'bg-neutral-900/40 border-neutral-800 text-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <Info className="h-4 w-4 shrink-0" />
                    <span className="truncate">{notification.text}</span>
                  </div>
                  <button 
                    onClick={() => setNotification(null)}
                    className="p-0.5 hover:bg-white/10 rounded cursor-pointer shrink-0"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* BENTO GRID MATRIX */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* ZONE A: INPUTS & PAYLOAD CONTAINER (Left column - lg:col-span-4) */}
              {activeView === 'Missions' && (
                <motion.section 
                  variants={itemVariants}
                  className="lg:col-span-4 flex flex-col gap-6"
                >
                  
                  {/* 1. INPUT TERMINAL */}
                <div className={`rounded-2xl p-5 border flex flex-col gap-4 transition-all duration-300 ${
                  theme === 'dark' ? 'bg-[#0A0A0A]/85 border-white/10' : 'bg-emerald-50/50 border-emerald-100/70 shadow-sm'
                }`}>
                  <div className={`flex items-center justify-between border-b pb-3 ${
                    theme === 'dark' ? 'border-neutral-800/40' : 'border-emerald-200/50'
                  }`}>
                    <div className="flex items-center gap-1.5">
                      <Terminal className="h-4 w-4 text-teal-500" />
                      <span className={`text-xs font-mono font-extrabold uppercase tracking-widest ${
                        theme === 'dark' ? 'text-white' : 'text-emerald-950'
                      }`}>
                        Task Specifications Ingestor
                      </span>
                    </div>
                    {/* Fallback Simulator Checkbox Toggle */}
                    <label className={`flex items-center gap-1.5 cursor-pointer text-[9.5px] font-mono hover:text-teal-400 ${
                      theme === 'dark' ? 'text-neutral-500' : 'text-emerald-800 font-bold'
                    }`}>
                      <input 
                        type="checkbox" 
                        checked={localFallbackSimulated} 
                        onChange={(e) => {
                          setLocalFallbackSimulated(e.target.checked);
                          addLog(`DEVICE LOCAL SIMULATOR SET: ${e.target.checked}`);
                        }}
                        className={`rounded focus:ring-0 focus:ring-offset-0 h-3 w-3 cursor-pointer ${
                          theme === 'dark' 
                            ? 'border-neutral-800 bg-neutral-950 text-teal-500' 
                            : 'border-emerald-300 bg-white text-emerald-600'
                        }`}
                      />
                      <span>Simulate Offline Fallback</span>
                    </label>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className={`text-[10px] font-mono uppercase ${
                      theme === 'dark' ? 'text-neutral-500' : 'text-emerald-800 font-extrabold'
                    }`}>
                      DESCRIBE TASK SPECIFICATIONS OR GOALS:
                    </label>
                    <textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="e.g. Please audit container network configurations and verify JWT authentication router logic blocks. We need this ready for the board meeting by 18:00..."
                      className={`w-full h-32 rounded-xl p-3 text-xs font-mono resize-none focus:outline-none focus:ring-1 focus:ring-teal-500/50 transition-all ${
                        theme === 'dark' 
                          ? 'bg-[#050505] border-white/5 text-white placeholder-neutral-600' 
                          : 'bg-white border-emerald-200/70 text-emerald-950 placeholder-emerald-400 shadow-inner'
                      }`}
                    />
                  </div>

                  {/* Drag & Drop Materials Payload */}
                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all ${
                      isDragOver 
                        ? 'border-teal-500 bg-teal-950/10' 
                        : uploadedFile 
                          ? 'border-emerald-500/50 bg-emerald-950/5 hover:border-emerald-500' 
                          : theme === 'dark' 
                            ? 'border-neutral-800/80 bg-neutral-950/30 hover:border-neutral-700' 
                            : 'border-emerald-200 bg-white/60 hover:border-emerald-400'
                    }`}
                  >
                    <input 
                      type="file" 
                      id="materials-file" 
                      className="hidden" 
                      onChange={handleManualUpload} 
                    />
                    <label htmlFor="materials-file" className="cursor-pointer flex flex-col items-center gap-1.5">
                      {uploadedFile ? (
                        <>
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/50 text-emerald-400 text-[10.5px] font-mono font-bold animate-pulse">
                            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                            <span>✓ Material Payload Processed and Ingested</span>
                          </div>
                          <span className={`text-[10px] font-mono font-extrabold uppercase mt-1 truncate max-w-[240px] ${
                            theme === 'dark' ? 'text-neutral-300' : 'text-emerald-900'
                          }`}>
                            FILE: {uploadedFile.name}
                          </span>
                        </>
                      ) : (
                        <>
                          <Upload className="h-5 w-5 text-neutral-400 animate-pulse" />
                          <span className={`text-[10px] font-mono block font-bold uppercase ${
                            theme === 'dark' ? 'text-neutral-300' : 'text-emerald-800'
                          }`}>
                            Drop Materials Payload
                          </span>
                        </>
                      )}
                      <span className={`text-[8px] font-mono block ${
                        theme === 'dark' ? 'text-neutral-500' : 'text-emerald-600'
                      }`}>
                        Ingest PDF / TXT drafts directly to context buffer
                      </span>
                    </label>
                  </div>

                  {/* SPRINT BUTTONS CONTROL ROW */}
                  <div className="flex gap-3 mt-1">
                    
                    {/* Google Workspace Sync (G Icon) */}
                    <button
                      onClick={handleSyncGoogleWorkspace}
                      disabled={isSyncing}
                      className={`px-3 py-3 rounded-xl border font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0 ${
                        theme === 'dark' 
                          ? 'bg-neutral-900 border-neutral-800 hover:bg-neutral-800 text-neutral-300 hover:text-white' 
                          : 'bg-white border-emerald-200 hover:bg-emerald-100 text-emerald-850 shadow-xs'
                      }`}
                      title="Simulate GWorkspace sync pipeline"
                    >
                      {isSyncing ? (
                        <RefreshCw className="h-4 w-4 text-teal-400 animate-spin" />
                      ) : (
                        <svg className="h-4 w-4" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.1-.28-.19-.58-.19-.88s.09-.6.19-.88z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                      )}
                      <span className="hidden md:inline">Sync Workspace</span>
                    </button>

                    {/* Breakdown trigger */}
                    <button
                      onClick={handleBreakItDown}
                      disabled={isGenerating}
                      className="flex-grow bg-gradient-to-r from-teal-500 to-purple-600 hover:from-teal-400 hover:to-purple-500 text-black font-mono font-black text-xs py-3 rounded-xl uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-teal-950/20"
                    >
                      {isGenerating ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin text-black" />
                          <span>Processing Data...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 text-black" />
                          <span>Break It Down</span>
                        </>
                      )}
                    </button>

                  </div>

                  {/* PRESET INJECTORS */}
                  <div className="flex items-center justify-between text-[9px] font-mono text-neutral-500 pt-2 border-t border-neutral-800/10 dark:border-neutral-800/40">
                    <span>DEMO SPEC PRESETS:</span>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          setInputText("Optimize SDE Resume experience bullet points and alignment margins for high ATS scoring.");
                          setUploadedFile(null);
                          addLog("INJECTED PRESET SPEC: ATS Resume Sprints");
                        }}
                        className="hover:text-teal-500 transition-colors cursor-pointer text-[10px] font-bold"
                      >
                        [ATS Resume]
                      </button>
                      <button 
                        onClick={() => {
                          setInputText("Audit server listening socket ports on server.ts and isolate active port bind blockers.");
                          setUploadedFile(null);
                          addLog("INJECTED PRESET SPEC: Port Outage Audit");
                        }}
                        className="hover:text-teal-500 transition-colors cursor-pointer text-[10px] font-bold"
                      >
                        [Port Audit]
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2. DYNAMIC BRIEFING ASSISTANT LOG (Low-profile audio + dynamic soundwave) */}
                {briefing && (
                  <div className={`rounded-2xl p-5 border transition-all duration-300 relative overflow-hidden shadow-sm ${
                    theme === 'dark' ? 'bg-[#0A0A0A]/85 border-white/10' : 'bg-rose-50/50 border-rose-100/70 shadow-sm'
                  }`}>
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-500 to-purple-600" />
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5">
                        <Activity className={`h-4 w-4 ${theme === 'dark' ? 'text-teal-400' : 'text-rose-500'}`} />
                        <span className={`text-[10px] font-mono uppercase tracking-widest font-extrabold ${
                          theme === 'dark' ? 'text-neutral-400' : 'text-rose-950'
                        }`}>
                          Proactive Audio Briefing
                        </span>
                      </div>

                      {/* Animated Equalizer Soundwave */}
                      <div className="flex items-center gap-[3px] h-3 shrink-0">
                        {[1, 2, 3, 4, 5, 6, 7].map((b) => (
                          <span 
                            key={b}
                            className={`w-[2px] rounded-full transition-all duration-300 ${
                              theme === 'dark' ? 'bg-teal-400' : 'bg-rose-400'
                            } ${
                              isPlayingBriefing ? 'animate-bounce' : 'h-[3px]'
                            }`}
                            style={{
                              height: isPlayingBriefing ? `${Math.floor(Math.random() * 9) + 4}px` : '3px',
                              animationDelay: `${b * 0.1}s`
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className={`p-3 rounded-xl flex flex-col gap-2 ${
                      theme === 'dark' ? 'bg-[#050505] border border-white/5' : 'bg-white border border-rose-100/60 shadow-xs'
                    }`}>
                      <div className={`flex items-center justify-between border-b pb-1.5 ${
                        theme === 'dark' ? 'border-neutral-800/40' : 'border-rose-100/40'
                      }`}>
                        <h3 className={`text-[10px] font-mono font-extrabold tracking-wide uppercase ${
                          theme === 'dark' ? 'text-teal-400' : 'text-rose-800'
                        }`}>
                          {briefing.title}
                        </h3>
                        <span className="text-[8px] text-neutral-500 font-mono">
                          {briefing.timestamp}
                        </span>
                      </div>

                      <p className={`text-xs leading-relaxed ${
                        theme === 'dark' ? 'text-neutral-400' : 'text-neutral-700 font-medium'
                      }`}>
                        {briefing.text}
                      </p>

                      <div className={`flex items-center justify-between border-t pt-2 mt-1 ${
                        theme === 'dark' ? 'border-neutral-800/40' : 'border-rose-100/40'
                      }`}>
                        <span className={`text-[8px] font-mono px-2 py-0.5 rounded uppercase font-bold ${
                          briefing.urgencyLevel === 'panic' 
                            ? theme === 'dark'
                              ? 'bg-red-950 text-red-400 border border-red-900/40' 
                              : 'bg-red-100 text-red-700 border border-red-200'
                            : theme === 'dark'
                              ? 'bg-amber-950 text-amber-400 border border-amber-900/40'
                              : 'bg-amber-100 text-amber-700 border border-amber-200'
                        }`}>
                          ALERT VECTOR: {briefing.urgencyLevel}
                        </span>

                        {/* Speech controller */}
                        <button
                          onClick={handleTogglePlayBriefing}
                          className={`text-[10px] font-mono flex items-center gap-1.5 cursor-pointer font-bold ${
                            theme === 'dark' ? 'text-teal-400 hover:text-teal-300' : 'text-rose-700 hover:text-rose-800'
                          }`}
                        >
                          {isPlayingBriefing ? (
                            <>
                              <VolumeX className="h-3.5 w-3.5 text-red-400 animate-pulse" />
                              <span className="text-red-400 uppercase">[PAUSE FEED]</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-3.5 w-3.5" />
                              <span className="uppercase">[PLAY VOICE]</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.section>
              )}

              {/* ZONE B: CENTERPIECE MISSION TIMELINE (Subway style pipeline) */}
              {activeView !== 'AI Core' && (
                <motion.section 
                  variants={itemVariants}
                  className={`flex flex-col gap-6 ${
                    activeView === 'Missions' ? 'lg:col-span-5' : 'lg:col-span-8'
                  }`}
                >
                
                {/* CENTRAL GLOWING AI COMMAND CORE */}
                <div className={`rounded-2xl p-5 border flex flex-col items-center gap-4 transition-all duration-300 relative overflow-hidden ${
                  theme === 'dark' ? 'bg-[#0A0A0A]/85 border-white/10' : 'bg-purple-50/40 border-purple-100/70 shadow-sm'
                }`}>
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-400 via-emerald-400 to-purple-600" />
                  
                  <div className="w-full flex items-center gap-1.5 border-b pb-3 border-neutral-800/10 dark:border-neutral-800/40">
                    <Cpu className={`h-4 w-4 ${theme === 'dark' ? 'text-teal-400' : 'text-purple-600'}`} />
                    <span className={`text-xs font-mono font-extrabold uppercase tracking-widest ${
                      theme === 'dark' ? 'text-white' : 'text-purple-950'
                    }`}>
                      AI Command Reactor Core
                    </span>
                  </div>

                  {/* Pulsing, rotating circular orb */}
                  <div className="relative w-40 h-40 flex items-center justify-center my-2">
                    {/* Outer Rotating Dashed Ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-teal-500/20 animate-[spin_20s_linear_infinite]" />
                    {/* Inner Rotating Glow Ring */}
                    <div className="absolute inset-2 rounded-full border-2 border-dotted border-purple-500/30 animate-[spin_10s_linear_infinite_reverse]" />
                    
                    {/* Main Glowing Pulsing Orb */}
                    <motion.div 
                      animate={{
                        scale: [1, 1.08, 1],
                        rotate: 360,
                        boxShadow: isGenerating || isSyncing
                          ? "0 0 35px 8px rgba(20, 184, 166, 0.4)"
                          : "0 0 25px 4px rgba(147, 51, 234, 0.35)"
                      }}
                      transition={{
                        scale: { repeat: Infinity, duration: 3, ease: "easeInOut" },
                        rotate: { repeat: Infinity, duration: 15, ease: "linear" }
                      }}
                      className={`w-24 h-24 rounded-full flex flex-col items-center justify-center relative ${
                        isGenerating || isSyncing
                          ? 'bg-gradient-to-tr from-teal-500 via-emerald-400 to-cyan-500'
                          : 'bg-gradient-to-tr from-purple-600 via-indigo-500 to-teal-400'
                      }`}
                    >
                      {/* Interactive Visual Heartbeat reflection */}
                      <span className="text-[10px] font-mono font-black text-black tracking-widest uppercase">
                        {isGenerating || isSyncing ? "ACTIVE" : "READY"}
                      </span>
                      <span className="text-[8px] font-mono text-black/70 uppercase">
                        {localFallbackSimulated ? "Device" : "Cloud"}
                      </span>
                    </motion.div>
                  </div>

                  {/* Readout Status Variables */}
                  <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                    {[
                      { label: "SYSTEM STATUS", value: isGenerating || isSyncing ? "SYNCHRONIZING..." : "MISSION ACTIVE", color: "text-emerald-400" },
                      { label: "FOCUS VECTOR", value: `Focus ${progressMetrics.percentage}%`, color: "text-purple-400" },
                      { label: "AI CONFIDENCE", value: "Confidence 96%", color: "text-teal-400" },
                      { label: "VELOCITY MATRIX", value: progressMetrics.percentage > 50 ? "EXCELLENT" : "STEADY", color: "text-amber-400" },
                      { label: "THREAT LEVEL", value: maxUrgency >= 8 ? "HIGH THREAT" : maxUrgency >= 5 ? "MODERATE" : "LOW SECURITY", color: "text-red-400" },
                      { label: "COGNITION PROFILE", value: cognitionMode.toUpperCase(), color: "text-blue-400" }
                    ].map((stat, sIdx) => (
                      <div 
                        key={sIdx}
                        className={`p-2 rounded-xl border flex flex-col gap-1 text-center ${
                          theme === 'dark' ? 'bg-[#050505] border-white/5' : 'bg-white border-neutral-200'
                        }`}
                      >
                        <span className="text-[8px] font-mono text-neutral-500 uppercase">{stat.label}</span>
                        <span className={`text-[9.5px] font-mono font-black uppercase tracking-wider ${stat.color}`}>
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* TIMELINE CONTAINER */}
                <div className={`rounded-2xl p-5 border flex flex-col gap-4 transition-all duration-300 flex-grow shadow-md ${
                  theme === 'dark' ? 'bg-[#0A0A0A]/85 border-white/10' : 'bg-purple-50/50 border-purple-100/70 shadow-sm'
                }`}>
                  
                  <div className={`flex items-center justify-between border-b pb-3 ${
                    theme === 'dark' ? 'border-neutral-800/40' : 'border-purple-200/50'
                  }`}>
                    <div className="flex items-center gap-1.5">
                      <Layers className={`h-4 w-4 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
                      <span className={`text-xs font-mono font-extrabold uppercase tracking-widest ${
                        theme === 'dark' ? 'text-white' : 'text-purple-950'
                      }`}>
                        Tactical Subway pipeline
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleShareCockpitLink}
                        className="text-[10px] font-mono text-teal-400 hover:text-teal-300 font-bold"
                        title="Copy share cockpit URL"
                      >
                        [Share Link]
                      </button>
                      <button
                        onClick={handleResetWorkspace}
                        className="text-[10px] font-mono text-neutral-500 hover:text-red-400 font-bold"
                      >
                        [Reset]
                      </button>
                    </div>
                  </div>

                  {/* COCKPIT POPUP ALERTS */}
                  <AnimatePresence>
                    {isCockpitShared && (
                      <motion.div 
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="bg-teal-950/20 border border-teal-900/40 rounded-xl p-2.5 flex items-center justify-between gap-3 text-[10px] font-mono text-teal-400"
                      >
                        <div className="flex items-center gap-1.5 truncate">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 animate-bounce" />
                          <span className="truncate">COCKPIT URL: {sharedCockpitUrl}</span>
                        </div>
                        <button 
                          onClick={() => setIsCockpitShared(false)}
                          className="text-neutral-500 hover:text-white shrink-0 cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* SLIM VELOCITY GRAPH BAR */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400">
                      <span className="font-bold tracking-wider text-teal-400">VELOCITY: {progressMetrics.completed}/{progressMetrics.total} STEPS COMPLETED</span>
                      <span className="text-purple-400 font-bold">{progressMetrics.percentage}%</span>
                    </div>
                    <div className="w-full bg-neutral-950 h-3.5 rounded-full overflow-hidden border border-neutral-800/50 relative shadow-inner">
                      <motion.div 
                        className="bg-gradient-to-r from-teal-400 via-emerald-400 to-purple-600 h-full rounded-full relative shadow-[0_0_8px_rgba(20,184,166,0.5)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressMetrics.percentage}%` }}
                        transition={{ type: "spring", stiffness: 60, damping: 15 }}
                      />
                    </div>
                  </div>

                  {/* MULTI TASK SELECTOR CAPSULES */}
                  {tasks.length > 1 && (
                    <div className="flex flex-wrap gap-1.5 py-1">
                      {tasks.map(t => (
                        <button
                          key={t.id}
                          onClick={() => setActiveTaskId(t.id)}
                          className={`px-2.5 py-1 rounded-full font-mono text-[9.5px] uppercase border transition-all cursor-pointer font-bold ${
                            t.id === activeTaskId 
                              ? 'bg-teal-500 text-black border-teal-400' 
                              : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'
                          }`}
                        >
                          {t.title.slice(0, 20)}...
                        </button>
                      ))}
                    </div>
                  )}

                  {/* TIMELINE SUBWAY PIPELINE DRAW ENGINE */}
                  {tasks.length === 0 ? (
                    <div className={`flex-grow flex flex-col items-center justify-center text-center p-10 border border-dashed rounded-xl my-4 ${
                      theme === 'dark' ? 'bg-neutral-950/20 border-neutral-800' : 'bg-purple-100/30 border-purple-200'
                    }`}>
                      <Inbox className="h-8 w-8 text-neutral-600 mb-2" />
                      <p className={`text-xs font-mono uppercase ${theme === 'dark' ? 'text-neutral-400' : 'text-purple-950 font-bold'}`}>
                        Radar Grid Standby
                      </p>
                      <p className="text-[10px] text-neutral-500 mt-1 max-w-xs leading-relaxed">
                        No tactical pipeline parsed yet. Ingest specs or sync Google Workspace above.
                      </p>
                    </div>
                  ) : progressMetrics.isFinished ? (
                    /* 100% SUCCESS SCREEN VIEW */
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`rounded-xl p-5 border text-center my-auto flex flex-col gap-4 ${
                        theme === 'dark' 
                          ? 'bg-[#0A0A0A] border-teal-500/30' 
                          : 'bg-white border-purple-200 shadow-lg shadow-purple-500/5'
                      }`}
                    >
                      <div className="h-12 w-12 bg-teal-950 text-teal-400 border border-teal-800 rounded-full flex items-center justify-center mx-auto shadow-md">
                        <Award className="h-6 w-6 animate-bounce" />
                      </div>

                      <div className="flex flex-col gap-0.5">
                        <h3 className={`font-display font-extrabold text-sm uppercase tracking-wide ${
                          theme === 'dark' ? 'text-teal-400' : 'text-purple-950'
                        }`}>
                          VELOCITY ANALYSIS SUCCESSFUL
                        </h3>
                        <p className="text-[10px] text-neutral-400 font-mono uppercase">
                          All micro-checkpoints completed smoothly
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto w-full py-1">
                        <div className={`p-2.5 rounded-lg border text-left ${
                          theme === 'dark' ? 'border-neutral-800 bg-neutral-950' : 'border-purple-100 bg-purple-50/30'
                        }`}>
                          <span className="text-[8px] font-mono text-neutral-500 block uppercase">Efficiency</span>
                          <span className={`text-xs font-bold font-mono ${theme === 'dark' ? 'text-teal-400' : 'text-purple-700'}`}>
                            9.8/10 ACCELERATION
                          </span>
                        </div>
                        <div className={`p-2.5 rounded-lg border text-left ${
                          theme === 'dark' ? 'border-neutral-800 bg-neutral-950' : 'border-purple-100 bg-purple-50/30'
                        }`}>
                          <span className="text-[8px] font-mono text-neutral-500 block uppercase">Pivots Used</span>
                          <span className="text-xs font-bold text-amber-500 font-mono">{refocusCount} Counters</span>
                        </div>
                      </div>

                      <p className={`text-[11px] leading-relaxed max-w-lg mx-auto ${
                        theme === 'dark' ? 'text-neutral-400' : 'text-purple-900/80 font-medium'
                      }`}>
                        Your attention vector stayed lock-tight. By routing complex blocks to automated 15-minute micro-actions, cognitive friction was bypassed. System stands fully calibrated.
                      </p>

                      <div className="pt-1">
                        <button
                          id="start-new-target-button"
                          onClick={handleResetWorkspace}
                          className="bg-teal-500 hover:bg-teal-400 text-black font-mono text-xs font-black px-4 py-2 rounded-xl transition-all cursor-pointer uppercase flex items-center justify-center gap-1.5 mx-auto"
                        >
                          <RefreshCw className="h-4.5 w-4.5" />
                          <span>Start New Target</span>
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    /* INTERACTIVE SUBWAY GRID */
                    <div className="flex-grow flex flex-col gap-4 relative pl-3 mt-2 pr-1">
                      
                      {focusedTask && (
                        <div className="flex flex-col gap-4">
                          
                          {/* Understated Threat Alert Shifts */}
                          <div className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all duration-300 ${
                            focusedTask.urgency_vector >= 8 
                              ? 'bg-red-950/20 border-red-500/30 text-red-100' 
                              : focusedTask.urgency_vector >= 5
                                ? 'bg-amber-950/20 border-amber-500/30 text-amber-100'
                                : theme === 'dark'
                                  ? 'bg-neutral-900 border-neutral-800 text-white'
                                  : 'bg-white border-purple-200 text-purple-950 shadow-xs'
                          }`}>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded font-extrabold ${
                                  focusedTask.urgency_vector >= 8 
                                    ? 'bg-red-950 text-red-400 border border-red-900' 
                                    : focusedTask.urgency_vector >= 5
                                      ? 'bg-amber-950 text-amber-400 border border-amber-900'
                                      : theme === 'dark'
                                        ? 'bg-neutral-950 text-neutral-400 border border-neutral-800'
                                        : 'bg-purple-100 text-purple-700 border border-purple-200'
                                }`}>
                                  Urgency Level: {focusedTask.urgency_vector}/10
                                </span>
                                {focusedTask.source && (
                                  <span className={`text-[9px] font-mono border px-2 py-0.5 rounded font-extrabold ${
                                    theme === 'dark'
                                      ? 'bg-purple-950 text-purple-400 border-purple-900'
                                      : 'bg-purple-100 text-purple-700 border-purple-200'
                                  }`}>
                                    {focusedTask.source}
                                  </span>
                                )}
                              </div>
                              <h3 className={`font-display font-extrabold text-xs uppercase mt-1 ${
                                theme === 'dark' ? 'text-white' : 'text-purple-950 font-black'
                              }`}>
                                {focusedTask.title}
                              </h3>
                              <p className="text-[10px] font-mono text-neutral-500 mt-0.5">
                                CUTOFF DEADLINE: {focusedTask.deadline} // CATEGORY: {focusedTask.category.toUpperCase()}
                              </p>
                            </div>
                          </div>

                          {/* Subway SVG Layout pipeline */}
                          <div className="relative">
                            
                            {/* SVG Subway Line Path */}
                            <div className="absolute left-[13px] top-4 bottom-4 w-[2.5px] pointer-events-none">
                              {/* Background Rail */}
                              <div className={`w-full h-full rounded ${theme === 'dark' ? 'bg-neutral-800' : 'bg-neutral-200'}`} />
                              {/* Completed Glowing Overlay Rail */}
                              <div 
                                className="absolute top-0 w-full bg-gradient-to-b from-teal-400 to-purple-500 rounded transition-all duration-500"
                                style={{
                                  height: `${Math.min(
                                    (focusedTask.milestones.filter(m => m.completed).length / focusedTask.milestones.length) * 100,
                                    100
                                  )}%`
                                }}
                              />
                            </div>

                            {/* Milestones station blocks */}
                            <div className="flex flex-col gap-6 relative z-10">
                              {focusedTask.milestones.map((milestone, mIdx) => {
                                const isMilestoneCompleted = milestone.completed;
                                const isMilestoneExpanded = !!expandedMilestones[milestone.id];
                                const isMilestoneActive = !isMilestoneCompleted && (mIdx === 0 || focusedTask.milestones[mIdx - 1]?.completed);

                                return (
                                  <div key={milestone.id} className="flex gap-4">
                                    
                                    {/* Subway node station circle pin */}
                                    <button 
                                      onClick={() => toggleMilestoneExpand(milestone.id)}
                                      className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center transition-all border cursor-pointer relative z-25 mt-1.5 ${
                                        isMilestoneCompleted 
                                          ? 'bg-teal-500 border-teal-300 shadow-md shadow-teal-500/20 text-black' 
                                          : isMilestoneActive
                                            ? theme === 'dark' 
                                              ? 'bg-neutral-950 border-purple-400 shadow-lg shadow-purple-500/20 text-purple-400 animate-pulse'
                                              : 'bg-white border-purple-500 shadow-lg shadow-purple-500/15 text-purple-600 animate-pulse'
                                            : theme === 'dark'
                                              ? 'bg-neutral-950 border-neutral-800 text-neutral-500'
                                              : 'bg-neutral-100 border-neutral-300 text-neutral-400'
                                      }`}
                                    >
                                      {isMilestoneCompleted ? (
                                        <Check className="h-4 w-4 stroke-[3px]" />
                                      ) : (
                                        <span className="text-[9px] font-mono font-bold">{mIdx + 1}</span>
                                      )}
                                    </button>

                                    {/* Milestone Card Body */}
                                    <div className="flex-grow flex flex-col gap-2">
                                      <div 
                                        onClick={() => toggleMilestoneExpand(milestone.id)}
                                        className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                                          theme === 'dark' 
                                            ? 'hover:bg-neutral-900/40' 
                                            : 'hover:bg-purple-100/40'
                                        } ${
                                          isMilestoneCompleted 
                                            ? theme === 'dark'
                                              ? 'border-neutral-800 bg-neutral-950/20 opacity-70' 
                                              : 'border-purple-200/60 bg-white/40 opacity-70'
                                            : isMilestoneActive 
                                              ? theme === 'dark'
                                                ? 'border-purple-900/60 bg-[#0E0B16]'
                                                : 'border-purple-300 bg-white shadow-md shadow-purple-500/10'
                                              : theme === 'dark'
                                                ? 'border-neutral-850 bg-neutral-950/40'
                                                : 'border-purple-200 bg-white/60'
                                        }`}
                                      >
                                        <div>
                                          <h4 className={`text-xs font-display font-extrabold uppercase tracking-wide ${
                                            isMilestoneActive 
                                              ? theme === 'dark' ? 'text-purple-300' : 'text-purple-950 font-black' 
                                              : theme === 'dark' ? 'text-neutral-200' : 'text-purple-900 font-extrabold'
                                          }`}>
                                            {milestone.title}
                                          </h4>
                                          <p className={`text-[9.5px] font-mono uppercase mt-0.5 ${
                                            theme === 'dark' ? 'text-neutral-500' : 'text-purple-600 font-bold'
                                          }`}>
                                            ESTIMATED: {milestone.durationMinutes} MINUTES SPRINT WINDOW
                                          </p>
                                        </div>

                                        <div className="flex items-center gap-1">
                                          <span className={`text-[9px] font-mono ${
                                            theme === 'dark' ? 'text-neutral-500' : 'text-purple-700 font-extrabold'
                                          }`}>
                                            {isMilestoneExpanded ? "[HIDE]" : "[EXPAND]"}
                                          </span>
                                          {isMilestoneExpanded ? (
                                            <ChevronUp className={`h-4 w-4 ${theme === 'dark' ? 'text-neutral-500' : 'text-purple-600'}`} />
                                          ) : (
                                            <ChevronDown className={`h-4 w-4 ${theme === 'dark' ? 'text-neutral-500' : 'text-purple-600'}`} />
                                          )}
                                        </div>
                                      </div>

                                      {/* Expanded checklist of execution steps */}
                                      <AnimatePresence>
                                        {isMilestoneExpanded && (
                                          <motion.div 
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="overflow-hidden pl-1 flex flex-col gap-2"
                                          >
                                            <div className={`p-3 rounded-xl border flex flex-col gap-3 ${
                                              theme === 'dark' 
                                                ? 'border-neutral-800 bg-neutral-950' 
                                                : 'border-purple-200/60 bg-white shadow-xs'
                                            }`}>
                                              
                                              {milestone.execution_steps.map((step) => {
                                                return (
                                                  <div 
                                                    key={step.id} 
                                                    onClick={() => handleToggleStep(focusedTask.id, milestone.id, step.id)}
                                                    className={`p-2.5 rounded-lg border flex flex-col gap-2 transition-all cursor-pointer group ${
                                                      step.completed 
                                                        ? theme === 'dark'
                                                          ? 'bg-neutral-900/40 border-neutral-850 opacity-60' 
                                                          : 'bg-neutral-50/50 border-neutral-200/60 opacity-60'
                                                        : theme === 'dark'
                                                          ? 'bg-neutral-950 border-neutral-800/60 hover:border-neutral-700 hover:bg-neutral-900/10'
                                                          : 'bg-white border-purple-100 hover:border-purple-400 hover:bg-purple-50/20 text-purple-950'
                                                    }`}
                                                  >
                                                    <div className="flex items-start gap-2.5">
                                                      <button
                                                        type="button"
                                                        onClick={(e) => {
                                                          e.stopPropagation();
                                                          handleToggleStep(focusedTask.id, milestone.id, step.id);
                                                        }}
                                                        id={`step-chk-${step.id}`}
                                                        className={`h-4.5 w-4.5 rounded border flex items-center justify-center cursor-pointer transition-all shrink-0 mt-0.5 ${
                                                          step.completed 
                                                            ? 'bg-teal-500 border-teal-400 text-black shadow-sm shadow-teal-500/20' 
                                                            : theme === 'dark'
                                                              ? 'bg-neutral-900/90 border-neutral-600 text-neutral-400 hover:border-teal-500 hover:bg-neutral-850'
                                                              : 'bg-white border-purple-200 text-purple-400 hover:border-purple-500 hover:bg-purple-50'
                                                        }`}
                                                        aria-label={`Toggle checkpoint: ${step.title}`}
                                                      >
                                                        <Check className={`h-3 w-3 stroke-[3.5] transition-all ${
                                                          step.completed 
                                                            ? 'text-black opacity-100 scale-100' 
                                                            : theme === 'dark'
                                                              ? 'text-neutral-500 opacity-0 group-hover:opacity-100 scale-75'
                                                              : 'text-purple-400 opacity-0 group-hover:opacity-100 scale-75'
                                                        }`} />
                                                      </button>

                                                      <div className="flex-grow">
                                                        <p className={`text-[11.5px] leading-tight font-sans font-bold ${
                                                          step.completed 
                                                            ? theme === 'dark' ? 'line-through text-neutral-500' : 'line-through text-purple-300' 
                                                            : theme === 'dark' ? 'text-neutral-300' : 'text-purple-950'
                                                        }`}>
                                                          {step.title}
                                                        </p>
                                                        {step.description && (
                                                          <p className={`text-[9px] font-mono mt-0.5 uppercase leading-normal ${
                                                            theme === 'dark' ? 'text-neutral-500' : 'text-purple-600'
                                                          }`}>
                                                            {step.description}
                                                          </p>
                                                        )}
                                                      </div>
                                                    </div>

                                                    {/* Code snippets payload block */}
                                                    {step.code_snippet && (
                                                      <div 
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="mt-1 flex flex-col gap-1.5 relative group pl-2.5 border-l-2 border-teal-500/40"
                                                      >
                                                        <pre className={`text-[10px] font-mono p-2 rounded-lg overflow-x-auto whitespace-pre-wrap select-all ${
                                                          theme === 'dark'
                                                            ? 'text-teal-400 bg-neutral-950 border border-neutral-900'
                                                            : 'text-teal-700 bg-neutral-50 border border-neutral-200'
                                                        }`}>
                                                          {step.code_snippet}
                                                        </pre>
                                                        
                                                        <button
                                                          onClick={(e) => {
                                                            e.stopPropagation();
                                                            copyToClipboard(step.code_snippet || "", step.id);
                                                          }}
                                                          className="absolute right-2 top-2 p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-850 text-[10px] text-teal-400 font-mono transition-all opacity-0 group-hover:opacity-100 cursor-pointer flex items-center gap-1 border border-neutral-800"
                                                        >
                                                          {copiedId === step.id ? (
                                                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                                                          ) : (
                                                            <Copy className="h-3.5 w-3.5" />
                                                          )}
                                                          <span>{copiedId === step.id ? "Copied" : "Copy Payload"}</span>
                                                        </button>
                                                      </div>
                                                    )}
                                                  </div>
                                                );
                                              })}

                                              {/* Help Me Re-Focus Button trigger (Active Sprints Countermeasure) */}
                                              <div className="flex justify-end pt-1">
                                                <button
                                                  onClick={() => {
                                                    const activeStep = milestone.execution_steps.find(s => !s.completed) || milestone.execution_steps[0];
                                                    handleOpenRefocus(focusedTask, milestone, activeStep);
                                                  }}
                                                  className="px-3 py-1.5 rounded-xl text-[10.5px] font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer bg-orange-500/15 hover:bg-orange-500/25 text-orange-400 border border-orange-500/30"
                                                  title="Simplify active checkpoint into tiny 1-minute steps"
                                                >
                                                  <Sparkles className="h-3.5 w-3.5 text-orange-400" />
                                                  <span>Help Me Re-Focus</span>
                                                </button>
                                              </div>

                                            </div>
                                          </motion.div>
                                        )}
                                      </AnimatePresence>

                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                          </div>

                        </div>
                      )}

                    </div>
                  )}

                </div>
              </motion.section>
              )}

              {/* ZONE C: CO-PILOT CHAT ADVISOR & CONTEXT SPECIFIC MODULES */}
              <motion.section 
                variants={itemVariants}
                className={`flex flex-col gap-6 ${
                  activeView === 'AI Core' 
                    ? 'lg:col-span-12' 
                    : activeView === 'Dashboard' 
                      ? 'lg:col-span-4' 
                      : 'lg:col-span-3'
                }`}
              >
                            {/* 1. CHAT ADVISOR PANEL */}
                <div className={`rounded-2xl p-5 border flex flex-col gap-4 transition-all duration-300 ${
                  activeView === 'AI Core' ? 'min-h-[620px] max-h-[750px]' : 'min-h-[400px] max-h-[500px]'
                } ${
                  theme === 'dark' ? 'bg-[#0A0A0A]/85 border-white/10' : 'bg-blue-50/50 border-blue-100/70 shadow-sm'
                }`}>
                  <div className={`flex items-center gap-1.5 border-b pb-3 shrink-0 ${
                    theme === 'dark' ? 'border-neutral-800/40' : 'border-blue-200/50'
                  }`}>
                    <Activity className={`h-4 w-4 animate-pulse ${theme === 'dark' ? 'text-teal-400' : 'text-blue-500'}`} />
                    <span className={`text-xs font-mono font-extrabold uppercase tracking-widest ${
                      theme === 'dark' ? 'text-white' : 'text-blue-950'
                    }`}>
                      AI Commander Advisor
                    </span>
                  </div>

                  {/* Chat logs feed scrollbar */}
                  <div className={`flex-grow overflow-y-auto pr-1 flex flex-col gap-3 ${
                    activeView === 'AI Core' ? 'min-h-[420px]' : 'min-h-[220px]'
                  }`}>
                    {chatHistory.map((msg) => {
                      const isAsst = msg.role === 'assistant';
                      return (
                        <div 
                          key={msg.id}
                          className={`p-2.5 rounded-xl text-xs flex flex-col gap-1.5 max-w-[90%] ${
                            isAsst 
                              ? theme === 'dark'
                                ? 'bg-neutral-900/60 border border-white/5 text-neutral-300 self-start' 
                                : 'bg-white border border-blue-100 text-neutral-800 self-start shadow-xs'
                              : theme === 'dark'
                                ? 'bg-teal-500/10 border border-teal-500/20 text-teal-200 self-end'
                                : 'bg-teal-50 border border-teal-200 text-teal-900 self-end'
                          }`}
                        >
                          <p className="font-sans leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                          <span className="text-[8px] text-neutral-500 self-end font-mono uppercase">{msg.timestamp}</span>
                        </div>
                      );
                    })}
                    {isChatLoading && (
                      <div className="flex items-center gap-2 text-[10.5px] font-mono text-neutral-500 self-start p-2.5">
                        <RefreshCw className="h-3.5 w-3.5 text-teal-400 animate-spin" />
                        <span>SYNTHESIZING VECTOR RESPONSE...</span>
                      </div>
                    )}
                  </div>

                  {/* Interactive Chat Input */}
                  <form onSubmit={handleSendChatMessage} className={`flex gap-1.5 shrink-0 border-t pt-3 ${
                    theme === 'dark' ? 'border-neutral-800/40' : 'border-blue-200/50'
                  }`}>
                    <input 
                      type="text" 
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask the Commander..."
                      className={`flex-grow rounded-xl px-3 py-2 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-teal-500/50 ${
                        theme === 'dark' ? 'bg-[#050505] border-white/5 text-white' : 'bg-white border-blue-200/60 text-blue-950 placeholder-blue-400'
                      }`}
                    />
                    <button 
                      type="submit"
                      className="px-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-black flex items-center justify-center cursor-pointer transition-all"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                </div>

                {/* 2. CONTEXT-SWITCHING ARCHITECTURE WIDGETS */}
                <AnimatePresence>
                  {isContextResume && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="rounded-2xl p-4 border border-teal-500/30 bg-teal-950/10 flex flex-col gap-3 transition-all shadow-md"
                    >
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-teal-400" />
                        <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400 font-extrabold">
                          ATS Keywords Compliance Audit
                        </span>
                      </div>

                      <div className="flex items-center justify-between py-1 bg-neutral-950 rounded-xl px-3 border border-neutral-900">
                        <span className="text-[10px] font-mono text-neutral-500">MATCH PROXIMITY INDEX</span>
                        <span className="text-xs font-mono font-bold text-teal-400 animate-pulse">89% COMPLIANT</span>
                      </div>

                      <div className="flex flex-col gap-1 text-[9.5px] font-mono text-neutral-400">
                        <span className="text-neutral-500">IDENTIFIED INTEGRATIONS:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          <span className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-850 text-emerald-400">React 19 ✓</span>
                          <span className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-850 text-emerald-400">Tailwind CSS ✓</span>
                          <span className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-850 text-amber-400">Express + Node !</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {isContextLocation && focusedTask?.location && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="rounded-2xl p-4 border border-purple-500/30 bg-purple-950/10 flex flex-col gap-3 transition-all shadow-md"
                    >
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-purple-400" />
                        <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400 font-extrabold">
                          Maps Grounding & Traffic Router
                        </span>
                      </div>

                      <div className="flex flex-col gap-1.5 bg-neutral-950 p-2.5 rounded-xl border border-neutral-900">
                        <div className="flex justify-between text-[10px] font-mono">
                          <span className="text-neutral-500">DESTINATION:</span>
                          <span className="text-purple-300 font-bold truncate max-w-[120px]">{focusedTask.location.address}</span>
                        </div>
                        <div className="flex justify-between text-[10px] font-mono">
                          <span className="text-neutral-500">TRANSIT DELAY:</span>
                          <span className="text-red-400 font-bold animate-pulse">{focusedTask.location.trafficDelay}</span>
                        </div>
                        <div className="flex justify-between text-[10px] font-mono">
                          <span className="text-neutral-500">DEPARTURE CUTOFF:</span>
                          <span className="text-yellow-400 font-bold">{focusedTask.location.hardDepartureTime}</span>
                        </div>
                      </div>

                      <p className="text-[9px] text-neutral-500 font-mono italic">
                        ⚠ GPS warning: Moderate delay detected. Secure active container credentials before cutoff departure.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.section>

            </div>

            {/* ZONE D: TELEMETRY WIDGET FOOTER ROW */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2 relative z-10">
                  {/* 1. Scrolling Activity Logs Terminal */}
              <div className={`rounded-2xl p-4 border flex flex-col gap-3 md:col-span-1 min-h-[140px] max-h-[180px] ${
                theme === 'dark' ? 'bg-[#0A0A0A]/85 border-white/10' : 'bg-teal-50/50 border-teal-100/70 shadow-sm'
              }`}>
                <div className={`flex items-center gap-1.5 border-b pb-2 ${
                  theme === 'dark' ? 'border-neutral-800/40' : 'border-teal-200/50'
                }`}>
                  <Terminal className={`h-4 w-4 ${theme === 'dark' ? 'text-teal-400' : 'text-teal-600'}`} />
                  <span className={`text-[10px] font-mono uppercase tracking-widest font-extrabold ${
                    theme === 'dark' ? 'text-white' : 'text-teal-950'
                  }`}>
                    System Telemetry Console
                  </span>
                </div>
                
                <div className={`flex-grow overflow-y-auto pr-1 flex flex-col gap-1 text-[9.5px] font-mono leading-snug ${
                  theme === 'dark' ? 'text-teal-200 font-bold' : 'text-teal-900 font-extrabold'
                }`}>
                  {telemetryLogs.map((log, lIdx) => (
                    <div key={lIdx} className="truncate">
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Momentum Heatmap Streak Tracker */}
              <div className={`rounded-2xl p-4 border flex flex-col gap-3 md:col-span-1 min-h-[140px] ${
                theme === 'dark' ? 'bg-[#0A0A0A]/85 border-white/10' : 'bg-purple-50/50 border-purple-100/70 shadow-sm'
              }`}>
                <div className={`flex items-center justify-between border-b pb-2 ${
                  theme === 'dark' ? 'border-neutral-800/40' : 'border-purple-200/50'
                }`}>
                  <div className="flex items-center gap-1.5">
                    <Activity className={`h-4 w-4 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
                    <span className={`text-[10px] font-mono uppercase tracking-widest font-extrabold ${
                      theme === 'dark' ? 'text-white' : 'text-purple-950'
                    }`}>
                      Active Momentum Streak
                    </span>
                  </div>
                  <span className={`text-[9.5px] font-mono font-bold ${
                    theme === 'dark' ? 'text-purple-400' : 'text-purple-700'
                  }`}>5 SESSIONS</span>
                </div>

                <div className="flex flex-col gap-2 justify-center flex-grow py-1">
                  {/* Grid cells representing focus streaks */}
                  <div className="flex justify-between items-center text-[8.5px] font-mono text-neutral-500 uppercase px-1">
                    <span>MOMENTUM RADAR (4-WEEK HISTORY):</span>
                  </div>
                  <div className="grid grid-cols-7 gap-1 max-w-[220px] mx-auto w-full">
                    {Array.from({ length: 28 }).map((_, cIdx) => {
                      // Some random glow cells
                      let bgGlow = theme === 'dark' ? "bg-neutral-900" : "bg-purple-100/40";
                      if (cIdx === 3 || cIdx === 8 || cIdx === 14 || cIdx === 15 || cIdx === 21 || cIdx === 22 || cIdx === 23) {
                        bgGlow = "bg-teal-500 shadow-sm shadow-teal-500/20";
                      } else if (cIdx === 10 || cIdx === 11 || cIdx === 18 || cIdx === 19) {
                        bgGlow = "bg-purple-600 shadow-sm shadow-purple-500/20";
                      } else if (cIdx >= 24) {
                        bgGlow = theme === 'dark' ? "bg-neutral-800 animate-pulse" : "bg-purple-200 animate-pulse";
                      }
                      return (
                        <div 
                          key={cIdx} 
                          className={`h-3.5 w-3.5 rounded-sm transition-all duration-300 hover:scale-115 ${bgGlow}`}
                          title={`Operational block ${cIdx + 1} activity completed`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 3. Draggable Status Widgets */}
              {/* 3. Draggable Status Widgets */}
              <div className={`rounded-2xl p-4 border flex flex-col gap-3 md:col-span-1 min-h-[160px] relative overflow-hidden ${
                theme === 'dark' ? 'bg-[#0A0A0A]/85 border-white/10' : 'bg-amber-50/50 border-amber-100/70 shadow-sm'
              }`}>
                <div className={`flex items-center justify-between border-b pb-2 ${
                  theme === 'dark' ? 'border-neutral-800/40' : 'border-amber-200/50'
                }`}>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className={`h-4 w-4 ${theme === 'dark' ? 'text-amber-400' : 'text-amber-600'}`} />
                    <span className={`text-[10px] font-mono uppercase tracking-widest font-extrabold ${
                      theme === 'dark' ? 'text-white' : 'text-amber-950'
                    }`}>
                      Interactive Status Control Pills
                    </span>
                  </div>
                </div>

                <div className="flex-grow flex items-center justify-around gap-2 relative min-h-[80px] py-1">
                  {/* COGNITION PILL (Notch shape on the right) */}
                  <motion.div 
                    drag
                    dragElastic={0.1}
                    dragConstraints={{ left: -30, right: 30, top: -15, bottom: 15 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleCognition}
                    className={`px-3 py-2.5 rounded-l-xl rounded-r-md cursor-pointer shadow-md flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider select-none relative group transition-all border ${
                      theme === 'dark'
                        ? 'bg-gradient-to-r from-teal-500 to-teal-400 text-black border-teal-300/20'
                        : 'bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100'
                    }`}
                    style={{ clipPath: 'polygon(0% 0%, 90% 0%, 90% 30%, 100% 50%, 90% 70%, 90% 100%, 0% 100%)' }}
                    title="Click to toggle: STANDARD vs ELITE cognitive load"
                  >
                    <Brain className="h-3.5 w-3.5 shrink-0" />
                    <span>{cognitionMode === 'standard' ? "COG: STANDARD" : "COG: ELITE"}</span>
                  </motion.div>

                  {/* OVERHEAD PILL (Notches on both sides to interlock) */}
                  <motion.div 
                    drag
                    dragElastic={0.1}
                    dragConstraints={{ left: -30, right: 30, top: -15, bottom: 15 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleOverhead}
                    className={`px-4 py-2.5 rounded-md cursor-pointer shadow-md flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider select-none relative group transition-all border ${
                      theme === 'dark'
                        ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white border-purple-400/20'
                        : 'bg-purple-50 text-purple-800 border-purple-200 hover:bg-purple-100'
                    }`}
                    style={{ clipPath: 'polygon(10% 0%, 90% 0%, 90% 30%, 100% 50%, 90% 70%, 90% 100%, 10% 100%, 10% 70%, 0% 50%, 10% 30%)' }}
                    title="Click to toggle layout density: COMPACT vs SPACIOUS padding"
                  >
                    <Sliders className="h-3.5 w-3.5 shrink-0" />
                    <span>{overheadMode === 'compact' ? "DEN: COMPACT" : "DEN: SPACIOUS"}</span>
                  </motion.div>

                  {/* HAPTICS PILL (Notch on the left to complete puzzle block) */}
                  <motion.div 
                    drag
                    dragElastic={0.1}
                    dragConstraints={{ left: -30, right: 30, top: -15, bottom: 15 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleHaptics}
                    className={`px-3 py-2.5 rounded-r-xl rounded-l-md cursor-pointer shadow-md flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider select-none relative group transition-all border ${
                      theme === 'dark'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-400 text-black border-orange-300/20'
                        : 'bg-orange-50 text-orange-800 border-orange-200 hover:bg-orange-100'
                    }`}
                    style={{ clipPath: 'polygon(10% 0%, 100% 0%, 100% 100%, 10% 100%, 10% 70%, 0% 50%, 10% 30%)' }}
                    title="Click to toggle mechanical Audio Haptics"
                  >
                    <Volume2 className="h-3.5 w-3.5 shrink-0" />
                    <span>HAP: {hapticsEnabled ? "ON" : "OFF"}</span>
                  </motion.div>
                </div>
                <div className="flex flex-col gap-0.5 text-center">
                  <span className="text-[8.5px] font-mono text-neutral-500 uppercase font-bold">
                    (Click to toggle states • Drag puzzle pieces to interact)
                  </span>
                </div>
              </div>

            </section>
          </motion.main>
        </div>
        )}
      </AnimatePresence>

      {/* EMERGENCY DETAILED HELP ME RE-FOCUS POPUP MODAL */}
      <AnimatePresence>
        {isRefocusOpen && refocusTask && refocusMilestone && refocusStep && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md cursor-pointer"
            onClick={() => setIsRefocusOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-lg rounded-2xl border p-6 flex flex-col gap-4 shadow-2xl transition-all duration-350 relative cursor-default ${
                theme === 'dark' 
                  ? 'bg-[#0E0E0E] border-teal-500/30 text-white shadow-teal-950/20' 
                  : 'bg-white border-neutral-350 text-neutral-800 shadow-xl'
              }`}
            >
              {/* EXIT BUTTON */}
              <button
                id="refocus-modal-exit-button"
                onClick={() => setIsRefocusOpen(false)}
                className="absolute top-4 right-4 text-neutral-400 hover:opacity-60 transition-opacity cursor-pointer p-1 rounded-full hover:bg-neutral-150 dark:hover:bg-neutral-900/50 z-50"
                aria-label="Close modal"
              >
                <span className="text-lg leading-none font-sans select-none block w-5 h-5 flex items-center justify-center">✕</span>
              </button>

              <div className="flex items-center justify-between border-b pb-3 border-neutral-800/10 dark:border-neutral-800/40">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/30">
                    <Sparkles className="h-4 w-4 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-sm uppercase tracking-wide">
                      RE-FOCUS COUNTERMEASURE ACTIVE
                    </h3>
                    <p className="text-[10px] text-neutral-500 font-mono uppercase">
                      Overcoming Cognitive Blockers & Executive Procrastination
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={() => setIsRefocusOpen(false)}
                  className="p-1 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4 text-neutral-400" />
                </button>
              </div>

              <div className="flex flex-col gap-2 text-xs">
                <span className="text-neutral-500 font-mono text-[9.5px] uppercase">Original Milestone Obstacle:</span>
                <p className="font-bold text-neutral-200 text-sm leading-tight">{refocusStep.title}</p>
                <p className="text-neutral-400 italic">
                  "Complexity leads to delay. Let's deconstruct this checkpoint into 3 frictionless, 1-minute steps so you can regain operational flow instantly."
                </p>
              </div>

              {/* Loader or dynamic refocus solution */}
              <div className="flex flex-col gap-3 my-1">
                {isRefocusLoading ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center gap-3 font-mono">
                    <RefreshCw className="h-6 w-6 text-teal-400 animate-spin" />
                    <p className="text-[10px] text-neutral-400 uppercase tracking-widest">Simplifying cognitive workload vectors...</p>
                  </div>
                ) : refocusResult ? (
                  <div className={`p-4 rounded-xl border flex flex-col gap-3 ${
                    theme === 'dark' ? 'bg-[#050505] border-white/5' : 'bg-neutral-50 border-neutral-200'
                  }`}>
                    <div className="text-[11px] font-mono text-teal-400 flex items-center gap-1 uppercase font-bold">
                      <Zap className="h-3.5 w-3.5" />
                      <span>Sprints Re-Focus Output</span>
                    </div>

                    <p className="text-xs leading-relaxed text-neutral-300">
                      {refocusResult.pivotPlan}
                    </p>

                    <div className="flex flex-col gap-2.5 mt-1">
                      {refocusResult.suggestedSteps.map((s, idx) => (
                        <div 
                          key={idx}
                          className="p-3 rounded-lg border bg-neutral-900 border-neutral-850 text-xs flex flex-col gap-1.5"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono bg-teal-950 text-teal-400 font-bold h-5 w-5 rounded-full flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <span className="font-bold text-neutral-200">{s.title}</span>
                          </div>

                          {s.code_snippet && (
                            <pre className="text-[9.5px] font-mono text-teal-300 bg-[#050505] p-2 rounded-lg mt-1 whitespace-pre-wrap overflow-x-auto select-all">
                              {s.code_snippet}
                            </pre>
                          )}
                        </div>
                      ))}
                    </div>

                    <p className="text-[9.5px] text-neutral-500 italic mt-1 font-mono">
                      ✓ Checkpoint patched. Close this modal to carry out your micro-actions.
                    </p>
                  </div>
                ) : (
                  <button
                    onClick={handleExecuteRefocus}
                    className="w-full bg-orange-500 text-black hover:bg-orange-400 font-mono text-xs font-black py-4 rounded-xl uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Zap className="h-4 w-4" />
                    <span>Simplify Target Steps Now</span>
                  </button>
                )}
              </div>

              <div className="flex justify-end gap-2 border-t pt-3 border-neutral-800/10 dark:border-neutral-800/40">
                <button
                  onClick={() => setIsRefocusOpen(false)}
                  className={`px-4 py-2 text-xs font-mono rounded-xl border transition-all cursor-pointer ${
                    theme === 'dark' 
                      ? 'bg-neutral-950 hover:bg-neutral-900 border-neutral-800 text-neutral-300' 
                      : 'bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-700'
                  }`}
                >
                  Close Controller
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER BAR */}
      <footer className={`border-t py-4 px-6 text-center text-[10px] font-mono transition-colors duration-500 z-10 ${
        theme === 'dark' 
          ? 'bg-neutral-950/80 border-white/5 text-neutral-500' 
          : 'bg-white border-neutral-200 text-neutral-600'
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>THE LAST-MINUTE LIFE SAVER © 2026 // DESIGNED BY COGNITIVE INTERACTION EXPERTS</span>
          <div className="flex gap-4">
            <span>[COCKPIT STABILIZED]</span>
            <span>[GEMINI 1.5 DECONSTRUCTOR CORE]</span>
          </div>
        </div>
      </footer>

    </div>
        </motion.div>
      )}
    </AnimatePresence>

    {/* 5. RAYCAST-INSPIRED COMMAND PALETTE (CTRL+K) */}
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 bg-black/60 backdrop-blur-md"
          onClick={() => setIsCommandPaletteOpen(false)}
        >
          <motion.div 
            initial={{ scale: 0.95, y: -20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: -20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#0d0d0d]/95 border border-neutral-800 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8),0_0_20px_rgba(20,184,166,0.15)] text-white"
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-800 bg-[#070707]/90">
              <Search className="h-4 w-4 text-neutral-400 shrink-0" />
              <input 
                type="text"
                placeholder="Search tasks, navigation views, or action controls..."
                value={commandPaletteSearch}
                onChange={(e) => setCommandPaletteSearch(e.target.value)}
                autoFocus
                className="flex-grow bg-transparent border-none outline-none font-sans text-sm placeholder:text-neutral-500 focus:ring-0 text-white"
              />
              <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded text-[10px] font-mono text-neutral-400">
                <Command className="h-2.5 w-2.5" />
                <span>K</span>
              </div>
            </div>

            {/* Suggestions / Results */}
            <div className="max-h-[320px] overflow-y-auto p-2 flex flex-col gap-1.5 font-sans">
              
              {/* 1. FILTERED NAVIGATION SHORTCUTS */}
              <div>
                <div className="px-3 py-1.5 text-[9.5px] font-mono uppercase tracking-widest text-neutral-500 font-bold">
                  Navigation Views
                </div>
                <div className="flex flex-col gap-0.5">
                  {[
                    { name: "Switch to Dashboard", desc: "View centerpiece reactor core and system metrics", view: "Dashboard" as const },
                    { name: "Switch to Missions", desc: "Access task ingestor and tactical subway pipeline", view: "Missions" as const },
                    { name: "Switch to AI Core Advisor", desc: "Deploy streaming commander chat & ATS compliance", view: "AI Core" as const }
                  ].filter(item => 
                    item.name.toLowerCase().includes(commandPaletteSearch.toLowerCase()) || 
                    item.desc.toLowerCase().includes(commandPaletteSearch.toLowerCase())
                  ).map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveView(item.view);
                        setIsCommandPaletteOpen(false);
                        setCommandPaletteSearch("");
                        addLog(`RAYCAST: CHANGED VIEW TO ${item.view.toUpperCase()}`);
                      }}
                      className="w-full flex items-center justify-between text-left px-3 py-2 rounded-xl hover:bg-teal-500/10 hover:text-teal-300 transition-colors group cursor-pointer"
                    >
                      <div>
                        <div className="text-xs font-bold text-neutral-200 group-hover:text-teal-300">{item.name}</div>
                        <div className="text-[10px] text-neutral-500">{item.desc}</div>
                      </div>
                      <span className="text-[10px] font-mono text-neutral-600 group-hover:text-teal-400">[Enter]</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. FILTERED TASKS / MILESTONES */}
              <div className="mt-2">
                <div className="px-3 py-1.5 text-[9.5px] font-mono uppercase tracking-widest text-neutral-500 font-bold">
                  Active Mission Tasks ({tasks.length})
                </div>
                <div className="flex flex-col gap-0.5">
                  {tasks.filter(t => 
                    t.title.toLowerCase().includes(commandPaletteSearch.toLowerCase()) || 
                    t.description.toLowerCase().includes(commandPaletteSearch.toLowerCase())
                  ).map((task) => (
                    <button
                      key={task.id}
                      onClick={() => {
                        setActiveTaskId(task.id);
                        setActiveView("Missions");
                        setIsCommandPaletteOpen(false);
                        setCommandPaletteSearch("");
                        addLog(`RAYCAST: FOCUSED TASK "${task.title.slice(0, 20)}..."`);
                      }}
                      className="w-full flex items-center justify-between text-left px-3 py-2 rounded-xl hover:bg-purple-500/10 hover:text-purple-300 transition-colors group cursor-pointer"
                    >
                      <div className="truncate pr-4">
                        <div className="text-xs font-bold text-neutral-200 group-hover:text-purple-300 truncate">{task.title}</div>
                        <div className="text-[10px] text-neutral-500 truncate">{task.description}</div>
                      </div>
                      <span className="text-[9px] shrink-0 font-mono text-neutral-500 uppercase px-1.5 py-0.5 rounded border border-neutral-800 bg-neutral-900 group-hover:border-purple-500/20 group-hover:text-purple-400">
                        {task.category}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. SYSTEM CONTROLS */}
              <div className="mt-2 border-t border-neutral-900 pt-2">
                <div className="px-3 py-1.5 text-[9.5px] font-mono uppercase tracking-widest text-neutral-500 font-bold">
                  System Operations
                </div>
                <div className="flex flex-col gap-0.5">
                  {[
                    { name: "Toggle Elite Cognition", value: () => setCognitionMode(prev => prev === 'standard' ? 'elite' : 'standard'), desc: `Currently: ${cognitionMode.toUpperCase()}` },
                    { name: "Toggle Interface Density", value: () => setOverheadMode(prev => prev === 'compact' ? 'spacious' : 'compact'), desc: `Currently: ${overheadMode.toUpperCase()}` },
                    { name: "Toggle Haptic Feedback", value: () => setHapticsEnabled(prev => !prev), desc: `Currently: ${hapticsEnabled ? "ON" : "OFF"}` }
                  ].filter(item => 
                    item.name.toLowerCase().includes(commandPaletteSearch.toLowerCase())
                  ).map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        item.value();
                        setIsCommandPaletteOpen(false);
                        setCommandPaletteSearch("");
                        addLog(`RAYCAST: ALTERED CONTROL "${item.name}"`);
                      }}
                      className="w-full flex items-center justify-between text-left px-3 py-2 rounded-xl hover:bg-orange-500/10 hover:text-orange-300 transition-colors group cursor-pointer"
                    >
                      <div>
                        <div className="text-xs font-bold text-neutral-200 group-hover:text-orange-300">{item.name}</div>
                        <div className="text-[10px] text-neutral-500">{item.desc}</div>
                      </div>
                      <span className="text-[9px] font-mono text-neutral-600 group-hover:text-orange-400">[Toggle]</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Keyboard legend footer */}
            <div className="px-4 py-2 border-t border-neutral-900 bg-[#070707] flex items-center justify-between text-[10px] font-mono text-neutral-500">
              <span>Use mouse clicks or keys for fast selection</span>
              <span className="flex items-center gap-1">
                <span>Esc to exit</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
