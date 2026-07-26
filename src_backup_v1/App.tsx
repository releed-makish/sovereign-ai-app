import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  Activity, 
  Brain, 
  BookOpen, 
  Compass, 
  TrendingUp, 
  DollarSign, 
  Cpu, 
  User, 
  Send, 
  Plus, 
  Check, 
  Trash2, 
  Clock, 
  Sparkles, 
  AlertCircle,
  RefreshCw,
  Award,
  Maximize2
} from 'lucide-react';
import { HackingCanvas } from './components/HackingCanvas';
import logoImg from './assets/Desperado_Enforcement_Logo.webp';
import raidenImg from './assets/Raiden.jpg';

// Types for our Sovereign Core Dashboard
interface Architectonic {
  id: string;
  name: string;
  philosophers: string;
  tagline: string;
  description: string;
  actions: string[];
  icon: React.ReactNode;
}

interface Goal {
  id: string;
  text: string;
  category: 'Action' | 'Simulacrum' | 'Equilibrium' | 'Vigor' | 'Hygiene';
  completed: boolean;
}

interface LogEntry {
  time: string;
  text: string;
}

interface ChatMessage {
  id: string;
  sender: 'analyst' | 'subject';
  text: string;
  timestamp: string;
}

export default function App() {
  // 8 Architectonics Core Data
  const architectonics: Architectonic[] = [
    {
      id: "B1",
      name: "Nietzschean Vigor",
      philosophers: "Friedrich Nietzsche",
      tagline: "Will to Power vs Resentment & Envy",
      description: "Rejection of slave morality and victimhood. Treat every obstacle as weight training for the mind. The most dangerous enemy is your own comfortable internal saboteur.",
      actions: [
        "Do not complain or explain. Translate resistance into personal training.",
        "Spot any moment of toxic envy (resentment) and vaporize it immediately.",
        "Take on one highly difficult physical or intellectual test daily."
      ],
      icon: <TrendingUp className="w-4 h-4 text-[#FFD700]" />
    },
    {
      id: "B2",
      name: "Simulacra Disruption",
      philosophers: "Jean Baudrillard",
      tagline: "Breaking Digital Sign Codes & Hype",
      description: "Modern life is saturated with empty virtual signs. Escape the digital womb of Big Data trying to profile and program your consumption behaviors.",
      actions: [
        "Eliminate passive social media consumption. Disconnect completely for 4 hours.",
        "Refuse to react to trending digital headlines or algorithmically injected outrage.",
        "Prioritize physical, analogue encounters and direct physical reality."
      ],
      icon: <Cpu className="w-4 h-4 text-[#FFD700]" />
    },
    {
      id: "B3",
      name: "Sanitary Vocabulary",
      philosophers: "George Orwell & Ray Bradbury",
      tagline: "Quarantine against Newspeak & Mind Decay",
      description: "Protect the precision of your speech and thought. Reconstruct yourself as a living repository of human wisdom (like the people-books in Fahrenheit 451).",
      actions: [
        "Memorize one complex quote or passage of deep literature today.",
        "Keep an analogue handwritten log that cannot be corrupted or tracked.",
        "Speak precisely. Avoid buzzwords, corporate jargon, and filler words."
      ],
      icon: <BookOpen className="w-4 h-4 text-[#FFD700]" />
    },
    {
      id: "B4",
      name: "Radical Sovereignty",
      philosophers: "Sartre, Kierkegaard & Poincaré",
      tagline: "Absolute Accountability & Freedom",
      description: "Total obliteration of 'bad faith' (blaming circumstances for lack of results). Your condition is a direct outcome of your actions. You are fully responsible.",
      actions: [
        "Admit that you alone choose your emotional responses and direction.",
        "Eliminate one excuse you have been repeating to yourself this month.",
        "Act with full intentionality; reject passive conformity."
      ],
      icon: <Shield className="w-4 h-4 text-[#FFD700]" />
    },
    {
      id: "B5",
      name: "Market Equilibrium",
      philosophers: "Adam Smith & Karl Marx",
      tagline: "Sovereign Transactions & Beauty laws",
      description: "Fight against being reduced to a mindless cog in industrial or digital loops. Create according to the laws of beauty. Balance commerce with craftsmanship.",
      actions: [
        "Ensure all business trades are perfectly direct and symmetrical.",
        "Engage in at least 30 minutes of high-craftsmanship, unmonetized labor.",
        "Say NO to any deal that requires sacrificing your personal autonomy."
      ],
      icon: <DollarSign className="w-4 h-4 text-[#FFD700]" />
    },
    {
      id: "B6",
      name: "Cognitive Hygiene",
      philosophers: "Immanuel Kant & Franz Kafka",
      tagline: "Sapere Aude - Have Courage to Reason",
      description: "Vaporize cognitive laziness, impatience, and administrative fear. Exit the flock of mindless phenomena into the realm of self-determining sovereign noumens.",
      actions: [
        "Read original reference material instead of summaries or AI syntheses.",
        "Spend 15 minutes of silence analyzing your own core beliefs.",
        "Apply strict logical critique to any belief you currently hold."
      ],
      icon: <Brain className="w-4 h-4 text-[#FFD700]" />
    },
    {
      id: "B7",
      name: "Underground Analysis",
      philosophers: "Fedor Dostoevsky & Eric Berne",
      tagline: "Demolishing Sabotaging Psychological Games",
      description: "Expose your underground saboteur. Break out of destructive subconscious scripts (like 'Yes, but...' or victim-persecutor games) into Adult-to-Adult dialogue.",
      actions: [
        "Call out your internal child when you start throwing silent tantrums.",
        "Communicate from a state of clean, calm adulthood. Refuse to play games.",
        "Turn failures into clean empirical lessons without emotional drama."
      ],
      icon: <Compass className="w-4 h-4 text-[#FFD700]" />
    },
    {
      id: "B8",
      name: "Autarchic Strategy",
      philosophers: "Niccolò Machiavelli & Horace",
      tagline: "Absolute Self-Control in Chaos",
      description: "Limbic hijack is the path to servitude. Keep your composure under stressful circumstances. Raw strength without strategic foresight is self-destructive.",
      actions: [
        "Delay action by 10 minutes when faced with sudden annoying stimuli.",
        "Map your personal boundaries clearly and enforce them with cold logic.",
        "Conserve your mental energy. Never react to provocation."
      ],
      icon: <Activity className="w-4 h-4 text-[#FFD700]" />
    }
  ];

  // Core metrics state
  const [metrics, setMetrics] = useState<Record<string, number>>({
    B1: 90,
    B2: 65,
    B3: 78,
    B4: 55,
    B5: 70,
    B6: 60,
    B7: 82,
    B8: 75
  });

  // Selected Architectonic for detail view
  const [selectedB, setSelectedB] = useState<string>("B1");
  const activeB = architectonics.find(b => b.id === selectedB) || architectonics[0];

  // Goals state
  const [goals, setGoals] = useState<Goal[]>([
    { id: "1", text: "Daily 1-hour Deep Work on American English (Shadowing)", category: "Action", completed: false },
    { id: "2", text: "Restrict daily digital streams to zero; delete toxic feeds", category: "Simulacrum", completed: true },
    { id: "3", text: "Close pending commercial transaction with absolute honesty", category: "Equilibrium", completed: false },
    { id: "4", text: "Daily 30-min physical calibration (piano/guitar or physical dexterity)", category: "Vigor", completed: false }
  ]);
  const [newGoalText, setNewGoalText] = useState("");
  const [newGoalCategory, setNewGoalCategory] = useState<Goal['category']>("Action");

  // Telemetry logs
  const [logs, setLogs] = useState<LogEntry[]>([
    { time: "14:40", text: "В Английский ходил" },
    { time: "18:00", text: "Дома изучал Английский до 19:00" }
  ]);
  const [newLogText, setNewLogText] = useState("");

  // Clock time
  const [timeStr, setTimeStr] = useState("10:04:45 UTC");

  // Chat terminal state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { 
      id: "init", 
      sender: "analyst", 
      text: "PERIMETER SECURED. I am the Sovereign Analyst. No pleasantries, no empty comforting. State the exact habit, fear, or conflict that is eroding your personal autonomy today.", 
      timestamp: "10:04" 
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [configError, setConfigError] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Quote of the day state
  const [quoteIndex, setQuoteIndex] = useState(0);
  const quotes = [
    { text: "Have courage to use your own reason.", author: "Immanuel Kant" },
    { text: "He who does not command himself is doomed to remain a servant.", author: "Horace" },
    { text: "Will to power is the drive to overcome your current boundaries.", author: "Friedrich Nietzsche" },
    { text: "The worst enemy you can meet will always be yourself.", author: "Friedrich Nietzsche" },
    { text: "You are the author of your own constraints. Bad faith is your prison.", author: "Jean-Paul Sartre" }
  ];

  // Dynamic calculations
  const calculateAutonomyScore = () => {
    let sum = 0;
    for (const key in metrics) {
      if (Object.prototype.hasOwnProperty.call(metrics, key)) {
        sum += metrics[key];
      }
    }
    const avgMetric = sum / 8;
    const completedGoalsRatio = (goals.filter(g => g.completed).length / Math.max(goals.length, 1)) * 100;
    return Math.round(avgMetric * 0.6 + completedGoalsRatio * 0.4);
  };

  const autonomyScore = calculateAutonomyScore();

  // Handle ticking clock
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const h = String(now.getUTCHours()).padStart(2, '0');
      const m = String(now.getUTCMinutes()).padStart(2, '0');
      const s = String(now.getUTCSeconds()).padStart(2, '0');
      setTimeStr(`${h}:${m}:${s} UTC`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Adjust metrics
  const updateMetric = (id: string, val: number) => {
    setMetrics(prev => ({
      ...prev,
      [id]: Math.min(Math.max(val, 0), 100)
    }));
  };

  // Add goal
  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalText.trim()) return;
    const newGoal: Goal = {
      id: Date.now().toString(),
      text: newGoalText.trim(),
      category: newGoalCategory,
      completed: false
    };
    setGoals([...goals, newGoal]);
    setNewGoalText("");

    // Add to logs
    addLog(`Goal created: [${newGoalCategory}] ${newGoal.text.slice(0, 30)}...`);
  };

  // Toggle goal
  const toggleGoal = (id: string) => {
    setGoals(prev => prev.map(g => {
      if (g.id === id) {
        const nextState = !g.completed;
        addLog(`Goal ${nextState ? 'Completed' : 'Reopened'}: ${g.text.slice(0, 30)}...`);
        return { ...g, completed: nextState };
      }
      return g;
    }));
  };

  // Delete goal
  const deleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  // Add Log manually
  const handleAddLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogText.trim()) return;
    const textToLog = newLogText.trim();
    setNewLogText("");
    
    // Add user log immediately
    addLog(textToLog);

    try {
      const response = await fetch('/api/parse-schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToLog })
      });
      const data = await response.json();
      if (data.reply) {
        addLog(data.reply);
      }
    } catch (err) {
      console.error("Failed to parse schedule", err);
    }
  };

  const addLog = (text: string) => {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setLogs(prev => [{ time, text }, ...prev].slice(0, 15));
  };

  // Handle chatbot analysis
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isAnalyzing) return;

    const userMsgText = chatInput.trim();
    const now = new Date();
    const timeFormatted = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "subject",
      text: userMsgText,
      timestamp: timeFormatted
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsAnalyzing(true);
    setConfigError(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsgText,
          selectedArchitectonic: `${activeB.id}: ${activeB.name} (${activeB.philosophers})`,
          metrics: metrics,
          goals: goals.map(g => ({ text: g.text, completed: g.completed, category: g.category })),
          recentLogs: logs.slice(0, 5)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze constraints");
      }

      const analystMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "analyst",
        text: data.reply,
        timestamp: timeFormatted
      };

      setChatMessages(prev => [...prev, analystMsg]);
    } catch (err: any) {
      console.error(err);
      const isConfigError = err.message.includes("GEMINI_API_KEY");
      setConfigError(err.message);
      
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "analyst",
        text: isConfigError 
          ? "CRITICAL ALERT: Your GEMINI_API_KEY is missing from workspace Secrets. To enable strategic model consultations, open the Secrets panel in AI Studio UI and insert your API key."
          : `SYSTEM CONSTRAINT EXCEEDED: ${err.message}. Remain sovereign. Act purely on local coordinates.`,
        timestamp: timeFormatted
      };
      setChatMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Footer interactive step handling
  const [footerCommitment, setFooterCommitment] = useState("");
  const [footerSubmitted, setFooterSubmitted] = useState(false);

  // Deep Analysis module state
  const [analysisInput, setAnalysisInput] = useState("");
  const [analysisOutput, setAnalysisOutput] = useState("");
  const [isDeepAnalyzing, setIsDeepAnalyzing] = useState(false);

  const handleRunAnalysis = async () => {
    if (!analysisInput.trim() || isDeepAnalyzing) return;
    setIsDeepAnalyzing(true);
    setAnalysisOutput("Processing large dataset synthesis...");
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `DEEP ANALYSIS REQUEST:\n${analysisInput}`,
          selectedArchitectonic: `${activeB.id}: ${activeB.name}`,
          metrics: metrics,
          goals: [],
          recentLogs: []
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed deep analysis");
      setAnalysisOutput(data.reply);
    } catch (err: any) {
      console.error(err);
      setAnalysisOutput(`SYSTEM FAULT: ${err.message}`);
    } finally {
      setIsDeepAnalyzing(false);
    }
  };

  const handleFooterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!footerCommitment.trim()) return;
    addLog(`Autonomy statement declared: ${footerCommitment}`);
    
    // Add custom message to chat from user & automated reply
    const now = new Date();
    const timeFormatted = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    setChatMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'subject',
        text: `I declare my Internal Betrayer: ${footerCommitment}`,
        timestamp: timeFormatted
      },
      {
        id: (Date.now() + 1).toString(),
        sender: 'analyst',
        text: `Betrayer identified. Excellent. Radical honesty is your weapon. Daily physical action is the only antidote. Proceed to work immediately.`,
        timestamp: timeFormatted
      }
    ]);

    setFooterSubmitted(true);
    setFooterCommitment("");
    setTimeout(() => setFooterSubmitted(false), 5000);
  };

  return (
    <div id="app-container" className="flex flex-col h-screen w-full bg-[#050505] text-[#cccccc] font-mono overflow-hidden border-[12px] border-[#220000] text-xs crt glitch-container relative">
      {/* HEADER */}
      <header id="main-header" className="h-20 flex items-center justify-between px-8 border-b border-[#400010] bg-[#110000] shrink-0 relative z-10">
        <div id="header-left" className="flex items-center space-x-4">
          <div className="w-12 h-12 animate-spin-y">
            <img 
              src={logoImg} 
              alt="Desperado" 
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="text-xs tracking-[0.2em] font-bold uppercase text-[#ff003c] glitch" data-text="DESPERADO ENFORCEMENT.LLC">
              DESPERADO ENFORCEMENT.LLC
            </h1>
            <p className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#cccccc] mt-1">
              SOVEREIGN AI ANALYST // V1.1.2
            </p>
          </div>
        </div>
        <div id="header-right" className="flex items-center space-x-6 text-[10px] tracking-widest uppercase opacity-60">
          <span className="flex items-center text-[#FFD700]">
            <div className="w-2 h-[1px] bg-[#FFD700] mr-2"></div>
            PROTOCOL: WIND OF DESTRUCTION
          </span>
          <span className="flex items-center">
            <div className="w-2 h-[1px] bg-[#FFD700] mr-2"></div>
            Locus: ACTIVE
          </span>
          <span className="bg-[#050505] border border-[#400010] px-3 py-1 font-digital text-lg text-[#FFD700]">
            {timeStr}
          </span>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main id="main-content" className="flex-1 flex overflow-hidden min-h-0">
        
        {/* ASIDE LEFT: The 8 Architectonics */}
        <aside id="architectonics-sidebar" className="w-76 border-r border-[#400010] bg-[#050505] p-5 flex flex-col space-y-4 overflow-hidden shrink-0">
          <div className="space-y-1 shrink-0">
            <p className="text-[9px] uppercase tracking-wider opacity-40 font-mono">Cognitive Core Calibration</p>
            <h2 className="text-base font-serif italic text-[#FFD700] flex items-center space-x-2">
              <span>The 8 Architectonics</span>
            </h2>
          </div>
          
          <div id="architectonics-list" className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {architectonics.map((b) => {
              const isSelected = selectedB === b.id;
              const value = metrics[b.id] || 50;
              return (
                <div 
                  key={b.id}
                  id={`block-${b.id}`}
                  onClick={() => setSelectedB(b.id)}
                  className={`p-3 border transition-all cursor-pointer text-left ${
                    isSelected 
                      ? 'border-[#FFD700] bg-[#110000] ring-1 ring-[#FFD700]/30' 
                      : 'border-[#400010] hover:border-[#FFD700]/50 hover:bg-[#110000]/40'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-[10px] text-[#FFD700] uppercase font-bold tracking-wider flex items-center space-x-2">
                      <span>{b.id}: {b.name.split(' ')[0]}</span>
                    </p>
                    <span className="text-[10px] font-mono text-[#FFD700]">{value}%</span>
                  </div>
                  
                  {/* Metric Slider Container */}
                  <div className="h-1.5 w-full bg-[#220000] relative overflow-hidden rounded-sm" onClick={(e) => e.stopPropagation()}>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={value}
                      onChange={(e) => updateMetric(b.id, parseInt(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                    />
                    <div 
                      className={`h-full transition-all duration-300 ${isSelected ? 'bg-[#FFD700]' : 'bg-[#8c8c82]'}`} 
                      style={{ width: `${value}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between mt-1 text-[8px] opacity-50 font-mono">
                    <span>{b.philosophers.split(' ')[0]}</span>
                    <span>calibrate</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Info Box */}
          <div className="p-3 bg-[#110000] border border-[#400010] rounded-sm shrink-0">
            <p className="text-[9px] text-[#FFD700] uppercase font-bold mb-1 flex items-center">
              <Shield className="w-3 h-3 mr-1" /> CORE BALANCE METRIC
            </p>
            <p className="text-[10px] leading-relaxed opacity-70">
              Drag core sliders dynamically. Adjust to represent your daily resilience, linguistic precision, and boundary security.
            </p>
          </div>
        </aside>

        {/* CENTER COLUMN: Live Strategy Console */}
        <section id="strategy-center" className="flex-1 bg-[#050505] p-6 flex flex-col min-w-0 overflow-y-auto space-y-6">

          {/* Active Philosophical Block Details */}
          <div id="active-block-card" className="p-5 border border-[#400010] bg-[#110000] relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 p-2 bg-[#FFD700]/10 border-l border-b border-[#400010] text-[#FFD700] font-serif italic text-sm">
              {activeB.id}
            </div>
            
            <div className="flex items-start space-x-3 mb-2">
              <div className="p-2 bg-[#220000] border border-[#400010]">
                {activeB.icon}
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#FFD700] font-bold">
                  {activeB.philosophers}
                </span>
                <h3 className="text-lg font-serif text-[#FFD700] italic mt-0.5">
                  {activeB.name} — {activeB.tagline}
                </h3>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#cccccc] border-l-2 border-[#FFD700]/50 pl-4 py-1 mb-4 italic">
              \"{activeB.description}\"
            </p>

            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-wider text-[#FFD700] font-bold">Tactical Action Directives:</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {activeB.actions.map((act, i) => (
                  <div key={i} className="p-2 bg-[#050505] border border-[#400010] text-[10px] leading-relaxed relative hover:border-[#FFD700]/50 transition-colors">
                    <span className="absolute top-1 right-2 text-[9px] text-[#FFD700] font-mono">0{i+1}</span>
                    <p className="pr-4">{act}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TWO PANEL INTERACTIVE SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 shrink-0">
            
            {/* GOALS CONTROL PANEL - 5 columns */}
            <div id="goals-panel" className="lg:col-span-5 border border-[#400010] bg-[#050505] p-5 flex flex-col space-y-4 h-[420px]">
              <div className="flex justify-between items-center shrink-0">
                <h4 className="text-[11px] uppercase tracking-widest text-[#FFD700] font-bold flex items-center">
                  <Award className="w-3.5 h-3.5 mr-1.5" /> Core Autonomy Board
                </h4>
                <span className="text-[9px] bg-[#220000] px-2 py-0.5 text-[#cccccc] border border-[#400010]">
                  {goals.filter(g => g.completed).length}/{goals.length} Acted
                </span>
              </div>

              {/* Add Goal Form */}
              <form onSubmit={handleAddGoal} className="space-y-2 shrink-0">
                <input 
                  type="text"
                  placeholder="Insert actionable sovereign goal..."
                  value={newGoalText}
                  onChange={(e) => setNewGoalText(e.target.value)}
                  maxLength={70}
                  className="w-full bg-[#110000] border border-[#400010] p-2 text-xs text-[#FFD700] focus:outline-none focus:border-[#FFD700] placeholder-opacity-40"
                />
                <div className="flex space-x-2">
                  <select 
                    value={newGoalCategory}
                    onChange={(e) => setNewGoalCategory(e.target.value as Goal['category'])}
                    className="flex-1 bg-[#110000] border border-[#400010] p-1.5 text-[10px] text-[#cccccc] focus:outline-none focus:border-[#FFD700]"
                  >
                    <option value="Action">Action (Study/Dexterity)</option>
                    <option value="Simulacrum">Simulacrum (Digital Detox)</option>
                    <option value="Equilibrium">Equilibrium (Market Trade)</option>
                    <option value="Vigor">Vigor (Nietzschean Pain)</option>
                    <option value="Hygiene">Hygiene (Sapere Aude)</option>
                  </select>
                  <button 
                    type="submit"
                    className="px-4 bg-[#FFD700] text-[#050505] font-bold text-xs hover:bg-[#c2c2ae] transition-colors flex items-center justify-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> <span>Add</span>
                  </button>
                </div>
              </form>

              {/* Scrollable list */}
              <div id="goals-list" className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {goals.map((g) => (
                  <div 
                    key={g.id}
                    id={`goal-item-${g.id}`}
                    className={`flex items-start justify-between p-2.5 border transition-all ${
                      g.completed 
                        ? 'bg-[#110000]/40 border-[#400010]/50 opacity-50' 
                        : 'bg-[#110000] border-[#400010] hover:border-[#FFD700]/40'
                    }`}
                  >
                    <div className="flex items-start space-x-2 flex-1 min-w-0 mr-2">
                      <button 
                        type="button"
                        onClick={() => toggleGoal(g.id)}
                        className={`w-4 h-4 rounded-sm border shrink-0 mt-0.5 flex items-center justify-center transition-all ${
                          g.completed 
                            ? 'bg-[#FFD700] border-[#FFD700]' 
                            : 'border-[#400010] hover:border-[#FFD700] bg-[#050505]'
                        }`}
                      >
                        {g.completed && <Check className="w-3 h-3 text-[#050505] stroke-[3]" />}
                      </button>
                      <div className="min-w-0">
                        <span className={`text-[8px] uppercase tracking-tight px-1 py-0.5 bg-[#220000] border border-[#400010] text-[#FFD700] font-mono mr-1.5`}>
                          {g.category}
                        </span>
                        <p className={`text-[11px] inline leading-normal ${g.completed ? 'line-through text-[#8c8c82]' : 'text-[#FFD700]'}`}>
                          {g.text}
                        </p>
                      </div>
                    </div>
                    <button 
                      type="button"
                      onClick={() => deleteGoal(g.id)}
                      className="text-[#8c8c82] hover:text-[#FFD700] p-1 transition-colors self-center shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                {goals.length === 0 && (
                  <p className="text-center text-[10px] opacity-40 py-8 italic">No active autonomy targets. Create a coordinate.</p>
                )}
              </div>
            </div>

            {/* CHAT TERMINAL PANEL - 7 columns */}
            <div id="chat-panel" className="lg:col-span-7 border border-[#400010] bg-[#050505] p-5 flex flex-col space-y-3 h-[420px]">
              
              <div className="flex justify-between items-center shrink-0 border-b border-[#400010] pb-2">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#FFD700] animate-pulse" />
                  <h4 className="text-[11px] uppercase tracking-widest text-[#FFD700] font-bold">
                    Sovereign Strategy Terminal
                  </h4>
                </div>
                {configError && (
                  <div className="flex items-center text-[9px] text-[#FFD700] bg-yellow-900/40 border border-yellow-800 px-2 py-0.5">
                    <AlertCircle className="w-3 h-3 mr-1" /> Secrets Missing
                  </div>
                )}
              </div>

              {/* Message Feed */}
              <div id="chat-messages-container" className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar font-mono text-[11px] leading-relaxed">
                {chatMessages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`p-3 border ${
                      msg.sender === 'analyst' 
                        ? 'bg-[#110000] border-[#400010] text-[#cccccc]' 
                        : 'bg-[#220000] border-[#FFD700]/30 text-[#FFD700] ml-6'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1 text-[9px] opacity-50">
                      <span className="font-bold uppercase tracking-wider text-[#FFD700]">
                        {msg.sender === 'analyst' ? '◇ Analyst bot' : '◆ Sovereign Subject'}
                      </span>
                      <span>{msg.timestamp}</span>
                    </div>
                    
                    {/* Render message with line breaks and markdown styles easily */}
                    <div className="whitespace-pre-line text-left">
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isAnalyzing && (
                  <div className="p-3 border bg-[#110000]/50 border-[#400010] text-left">
                    <div className="flex items-center space-x-2 text-[10px] text-[#FFD700] animate-pulse">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      <span className="uppercase tracking-widest font-bold">Running model analysis...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Message Form */}
              <form onSubmit={handleSendMessage} className="flex space-x-2 shrink-0">
                <input 
                  type="text"
                  placeholder={isAnalyzing ? "Analyst is drafting strategy..." : "Submit existential trade, boundary leak, or block failure..."}
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={isAnalyzing}
                  className="flex-1 bg-[#110000] border border-[#400010] p-2.5 text-xs text-[#FFD700] focus:outline-none focus:border-[#FFD700] placeholder-opacity-40"
                />
                <button 
                  type="submit"
                  disabled={isAnalyzing || !chatInput.trim()}
                  className="px-4 bg-[#FFD700] text-[#050505] hover:bg-[#c2c2ae] disabled:bg-[#400010] disabled:text-[#8c8c82] font-bold text-xs flex items-center justify-center transition-all shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

          </div>

          {/* DEEP ANALYSIS MODULE */}
          <div className="border border-[#400010] bg-[#110000] p-5 flex flex-col space-y-4 shrink-0">
            <div className="flex items-center justify-between border-b border-[#400010] pb-2">
              <h4 className="text-[11px] uppercase tracking-widest text-[#FFD700] font-bold flex items-center">
                <Maximize2 className="w-3.5 h-3.5 mr-1.5" /> Deep Analysis Studio
              </h4>
              <span className="text-[9px] opacity-60 uppercase font-mono tracking-widest">Input & Output Buffer</span>
            </div>
            
            <div className="flex flex-col lg:flex-row gap-6 h-[400px]">
               {/* Input Window */}
               <div className="flex-1 flex flex-col">
                 <p className="text-[9px] uppercase tracking-wider text-[#FFD700] mb-1.5 font-bold font-mono">Input Thoughts / Queries</p>
                 <textarea 
                   className="flex-1 bg-[#050505] border border-[#400010] p-3 text-xs text-[#FFD700] focus:outline-none focus:border-[#FFD700] resize-none custom-scrollbar placeholder-[#FFD700]/20 font-mono leading-relaxed"
                   placeholder="Enter complex data, thoughts, or deep queries here for systematic breakdown..."
                   value={analysisInput}
                   onChange={(e) => setAnalysisInput(e.target.value)}
                 />
                 <button 
                   onClick={handleRunAnalysis}
                   disabled={isDeepAnalyzing || !analysisInput.trim()}
                   className="mt-3 w-full py-2.5 bg-[#FFD700] text-[#050505] font-bold text-xs uppercase tracking-widest hover:bg-[#c2c2ae] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center space-x-2"
                 >
                   {isDeepAnalyzing ? (
                     <>
                       <RefreshCw className="w-3 h-3 animate-spin" />
                       <span>Processing Synthesis...</span>
                     </>
                   ) : (
                     <>
                       <Brain className="w-3.5 h-3.5" />
                       <span>Execute Analysis</span>
                     </>
                   )}
                 </button>
               </div>
               
               {/* Output Window */}
               <div className="flex-1 flex flex-col">
                 <p className="text-[9px] uppercase tracking-wider text-[#FFD700] mb-1.5 font-bold font-mono">Synthesis Results</p>
                 <div className="flex-1 bg-[#050505] border border-[#400010] p-4 text-[11px] text-[#cccccc] overflow-y-auto custom-scrollbar font-mono leading-relaxed whitespace-pre-line relative">
                   {analysisOutput ? analysisOutput : (
                     <div className="absolute inset-0 flex items-center justify-center opacity-30 text-center p-4">
                       Awaiting target data for structural synthesis.
                     </div>
                   )}
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* ASIDE RIGHT: Metrics, logs & quotes */}
        <aside id="telemetry-sidebar" className="w-72 border-l border-[#400010] bg-[#110000] p-5 flex flex-col space-y-6 shrink-0 overflow-y-auto">
          
          {/* Hacking Canvas / Raiden Image Area */}
          <div className="h-48 shrink-0 relative overflow-hidden border border-[#400010]">
            <HackingCanvas onComplete={() => console.log('Hacking complete.')} />
          </div>

          {/* Autonomy Rating Gauge */}
          <div id="autonomy-gauge-card" className="space-y-2">
            <p className="text-[10px] uppercase tracking-widest text-[#FFD700] font-bold">Autonomy Metrics</p>
            <div className="flex justify-between items-end">
              <span className="text-3xl font-bold text-[#FFD700] tracking-tighter">
                {autonomyScore}%
              </span>
              <span className="text-[9px] opacity-40 uppercase mb-1">
                Internal Locus Index
              </span>
            </div>
            
            {/* Health Bar */}
            <div className="h-2 w-full bg-[#050505] rounded-sm overflow-hidden border border-[#400010]">
              <div 
                className="h-full bg-[#FFD700] transition-all duration-500" 
                style={{ width: `${autonomyScore}%` }}
              ></div>
            </div>

            <div className="flex justify-between text-[8px] opacity-50 pt-1 font-mono uppercase">
              <span>Slave mindset</span>
              <span>Sovereignty</span>
            </div>
          </div>

          {/* Core Quote Box */}
          <div 
            id="quote-capsule" 
            className="p-3 bg-[#220000] border border-[#400010] relative group cursor-pointer"
            onClick={() => setQuoteIndex((prev) => (prev + 1) % quotes.length)}
            title="Click to rotate wisdom"
          >
            <span className="absolute -top-2 left-2 bg-[#050505] border border-[#400010] text-[8px] text-[#FFD700] px-1 font-mono uppercase tracking-widest">
              Thinker Wisdom
            </span>
            <p className="text-[10px] italic text-[#cccccc] leading-relaxed mb-2 pt-1 font-serif">
              \"{quotes[quoteIndex].text}\"
            </p>
            <p className="text-[9px] text-right text-[#FFD700] font-mono font-bold uppercase">
              — {quotes[quoteIndex].author}
            </p>
          </div>

          {/* Daily Telemetry Chrono Log */}
          <div id="telemetry-logs-card" className="flex-1 flex flex-col min-h-0 pt-4 border-t border-[#400010] space-y-3">
            <p className="text-[10px] uppercase tracking-widest text-[#FFD700] font-bold shrink-0">Chrono Daily Log</p>
            
            {/* Add Log Form */}
            <form onSubmit={handleAddLog} className="flex space-x-1 shrink-0">
              <input 
                type="text"
                placeholder="Log physical action or daily schedule..."
                value={newLogText}
                onChange={(e) => setNewLogText(e.target.value)}
                className="flex-1 bg-[#050505] border border-[#400010] p-1.5 text-[10px] text-[#cccccc] focus:outline-none focus:border-[#FFD700]"
              />
              <button 
                type="submit"
                className="px-2 bg-[#FFD700] text-[#050505] font-bold hover:bg-[#c2c2ae]"
              >
                Log
              </button>
            </form>

            <div id="chrono-logs-list" className="flex-1 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar text-[10px]">
              {logs.map((log, i) => (
                <div key={i} className="flex justify-between border-b border-[#400010]/30 pb-1 font-mono text-[#cccccc]">
                  <span className="text-[#FFD700] opacity-80 shrink-0 font-bold">[{log.time}]</span>
                  <span className="text-right ml-2 whitespace-pre-wrap break-words">{log.text}</span>
                </div>
              ))}
            </div>
          </div>

        </aside>

      </main>

      {/* FOOTER: Actionable step */}
      <footer id="interactive-footer" className="h-20 bg-[#110000] border-t-2 border-[#FFD700] text-[#FFD700] flex items-center px-8 justify-between shrink-0 relative z-10">
        <div id="footer-message-panel" className="flex items-center mr-4">
          <div className="flex flex-col text-left">
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-85">
              Interactive Autonomy Challenge
            </p>
            <p className="text-xs font-serif italic font-bold leading-snug">
              Identify your <span className="underline decoration-wavy decoration-[#FFD700]/60">Internal Betrayer</span>: what subconscious comfort habit is actively eroding your <span className="uppercase tracking-wide font-bold">Sovereignty</span> today?
            </p>
          </div>
        </div>

        {/* Commitment box */}
        <form onSubmit={handleFooterSubmit} className="flex items-center space-x-2 shrink-0">
          <input 
            type="text"
            required
            placeholder={footerSubmitted ? "Declared! Process loaded." : "Enter betrayer / commit to action..."}
            value={footerCommitment}
            onChange={(e) => setFooterCommitment(e.target.value)}
            disabled={footerSubmitted}
            className={`w-64 border border-[#050505] bg-transparent p-2 text-xs font-mono font-bold text-[#050505] focus:outline-none placeholder-[#050505]/60 transition-all ${
              footerSubmitted ? 'bg-[#050505]/10 border-dashed text-emerald-800' : ''
            }`}
          />
          <button 
            type="submit"
            disabled={footerSubmitted}
            className="h-9 w-9 bg-[#050505] text-[#FFD700] flex items-center justify-center hover:bg-[#220000] transition-colors"
          >
            <div className={`w-3.5 h-3.5 border-2 border-[#FFD700] flex items-center justify-center transition-all ${footerSubmitted ? 'rotate-180' : 'rotate-45'}`}>
              <div className="w-1.5 h-1.5 bg-[#FFD700]"></div>
            </div>
          </button>
        </form>
      </footer>

      {/* Embedded styles for beautiful look and custom elements */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #050505;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #400010;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #FFD700;
        }
      `}</style>

    </div>
  );
}
