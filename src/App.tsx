import { useState, useEffect } from "react";
import {
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  Code,
  Terminal,
  Cpu,
  Bookmark,
  ChevronRight,
  Database,
  ExternalLink,
  Sliders,
  AlertTriangle,
  ZoomIn,
  Eye,
  Settings,
  Flame
} from "lucide-react";
import { IdentityCard } from "./components/IdentityCard";
import { PlatformSimulator } from "./components/PlatformSimulator";
import { DesignSystemSpecs } from "./components/DesignSystemSpecs";
import { PROUST_QUESTIONS, GLOW_PRESETS, ProustQuestion, PersonalityDimension } from "./types";

export default function App() {
  // Client Identity State
  const [name, setName] = useState("CEASER ZHAO");
  const [futureSelfDate, setFutureSelfDate] = useState("Future Self · 2038");
  const [fragmentId, setFragmentId] = useState("Identity Fragment #0281");
  const [glowColor, setGlowColor] = useState<"emerald" | "amber" | "cyan" | "ruby" | "indigo" | "custom">("emerald");
  const [customGlow, setCustomGlow] = useState<{ g1: string; g2: string; accent: string; name: string } | undefined>(undefined);

  // Question & Answers states
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>("greatest-fear");
  const [customQuestionText, setCustomQuestionText] = useState("");
  const [isCustomQuestion, setIsCustomQuestion] = useState(false);

  // Store custom answers typed in by the user
  const [customAnswers, setCustomAnswers] = useState<Record<string, string>>({
    "greatest-fear": "Becoming someone I can no longer recognize.",
    "perfect-happiness": "A temporary suspension of the need to explain or justify my actions.",
    "main-characteristic": "A persistent refusal to confuse movement with progress.",
    "reincarnation": "A stone at the bottom of a fast, silent river.",
    "greatest-regret": "Allowing a temporary safety to stifle my cognitive autonomy.",
    "motto": "Rigor first. Truth after. Rest in the void."
  });

  // Current selected question detail
  const currentPresetQuestion = PROUST_QUESTIONS.find((q) => q.id === selectedQuestionId);
  const activeQuestionText = isCustomQuestion 
    ? (customQuestionText || "What is your custom existential inquiry?") 
    : (currentPresetQuestion?.question || "What is your main characteristic?");
  
  const activeAnswerText = customAnswers[isCustomQuestion ? "custom" : selectedQuestionId] || "";

  // Dynamic analysis outcomes
  const [signals, setSignals] = useState<PersonalityDimension[]>([
    { name: "Existential Depth", value: 91 },
    { name: "Tempered Ambition", value: 87 },
    { name: "Aesthetic Romanticism", value: 73 },
  ]);
  const [assessment, setAssessment] = useState(
    "A consciousness suspended cleanly between future-forward simulation and a deep, archaic record of human reflection."
  );

  // Editor states
  const [showScanline, setShowScanline] = useState(true);
  const [canvasScale, setCanvasScale] = useState(0.6); // Default comfortable preview scale
  const [copiedStatus, setCopiedStatus] = useState<string | null>(null);
  
  // Endpoint loaders
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMockResponse, setIsMockResponse] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Monitor screen width to fit canvas better
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCanvasScale(0.28);
      } else if (window.innerWidth < 1024) {
        setCanvasScale(0.45);
      } else if (window.innerWidth < 1400) {
        setCanvasScale(0.55);
      } else {
        setCanvasScale(0.65);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Update answer in state
  const handleAnswerChange = (val: string) => {
    const idKey = isCustomQuestion ? "custom" : selectedQuestionId;
    setCustomAnswers(prev => ({
      ...prev,
      [idKey]: val
    }));
  };

  // Switch questions
  const handleQuestionSelect = (qId: string) => {
    if (qId === "custom") {
      setIsCustomQuestion(true);
      setSelectedQuestionId("custom");
    } else {
      setIsCustomQuestion(false);
      setSelectedQuestionId(qId);
    }
  };

  // Perform Gemini full-stack AI analysis
  const handleSynthesizeProfile = async () => {
    setIsAnalyzing(true);
    setApiError(null);

    // Collect answers
    const answersPayload = { ...customAnswers };
    
    try {
      const response = await fetch("/api/profile/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          answers: answersPayload,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      // Update states with newly inferred intelligence signals
      if (data.signals) setSignals(data.signals);
      if (data.assessment) setAssessment(data.assessment);
      if (data.fragmentId) setFragmentId(data.fragmentId);
      setIsMockResponse(!!data.isMock);
    } catch (err: any) {
      console.error(err);
      setApiError(err.message || "An error occurred during cognitive matching.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Generate randomized glow style keeping back base
  const handleGenerateRandomGlow = () => {
    const h1 = Math.floor(Math.random() * 360);
    const h2 = (h1 + 80 + Math.floor(Math.random() * 120)) % 360; // beautiful color shifts
    const s = 80 + Math.floor(Math.random() * 20); // 80% to 100% saturation
    const l = 50 + Math.floor(Math.random() * 10);  // 50% to 60% lightness

    const hslToHex = (h: number, s: number, lVal: number) => {
      let light = lVal / 100;
      const a = (s * Math.min(light, 1 - light)) / 100;
      const f = (n: number) => {
        const k = (n + h / 30) % 12;
        const color = light - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, "0");
      };
      return `#${f(0)}${f(8)}${f(4)}`;
    };

    const hslToRgba = (h: number, s: number, lVal: number, alpha: number) => {
      let light = lVal / 100;
      const a = (s * Math.min(light, 1 - light)) / 100;
      const f = (n: number) => {
        const k = (n + h / 30) % 12;
        const color = light - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color);
      };
      return `rgba(${f(0)}, ${f(8)}, ${f(4)}, ${alpha})`;
    };

    const accent = hslToHex(h1, s, l);
    const g1 = hslToRgba(h1, s, l, 0.08);
    const g2 = hslToRgba(h2, s, l, 0.07);

    setCustomGlow({
      g1,
      g2,
      accent,
      name: `Neural Aura #${Math.floor(Math.random() * 9000 + 1000)}`
    });
    setGlowColor("custom");
  };

  // Copy elements helper
  const handleCopyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStatus(id);
    setTimeout(() => setCopiedStatus(null), 2000);
  };

  const getProfileJson = () => {
    return JSON.stringify(
      {
        identity: {
          name,
          fragment: fragmentId,
          epoch: futureSelfDate,
        },
        curatedQuestion: activeQuestionText,
        curatedAnswer: activeAnswerText,
        extractedSignals: signals,
        cognitiveAssessment: assessment,
        designSystem: {
          glowPreset: glowColor,
          scanlines: showScanline,
        },
      },
      null,
      2
    );
  };

  const bgGlows: Record<string, { g1: string; g2: string; text: string; ringClass: string }> = {
    emerald: { g1: "rgba(16,185,129,0.07)", g2: "rgba(6,182,212,0.05)", text: "text-emerald-400", ringClass: "focus:border-emerald-500/40" },
    indigo: { g1: "rgba(99,102,241,0.08)", g2: "rgba(168,85,247,0.05)", text: "text-indigo-400", ringClass: "focus:border-indigo-500/40" },
    amber: { g1: "rgba(245,158,11,0.07)", g2: "rgba(239,68,68,0.04)", text: "text-amber-400", ringClass: "focus:border-amber-500/40" },
    ruby: { g1: "rgba(244,63,94,0.08)", g2: "rgba(236,72,153,0.04)", text: "text-rose-400", ringClass: "focus:border-rose-500/40" },
    cyan: { g1: "rgba(6,182,212,0.08)", g2: "rgba(59,130,246,0.05)", text: "text-cyan-400", ringClass: "focus:border-cyan-500/40" },
  };

  const activeScheme = glowColor === "custom" && customGlow
    ? {
        g1: customGlow.g1,
        g2: customGlow.g2,
        text: "text-neutral-300",
        ringClass: "focus:border-white/40",
        style: { color: customGlow.accent }
      }
    : {
        ...(bgGlows[glowColor] || bgGlows.emerald),
        style: {}
      };

  return (
    <div 
      className="min-h-screen text-neutral-200 selection:bg-neutral-800 selection:text-white flex flex-col transition-all duration-1000 relative"
      style={{
        background: `radial-gradient(circle at 10% 25%, ${activeScheme.g1} 0%, transparent 45%), radial-gradient(circle at 90% 75%, ${activeScheme.g2} 0%, transparent 45%), #030303`,
      }}
    >
      {/* Sci-fi Subtle Scan Grid overlay on page backgrounds */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(20,20,20,0.25)_0%,rgba(0,0,0,1)_100%)] z-0" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#080808_1px,transparent_1px),linear-gradient(to_bottom,#080808_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.25] pointer-events-none z-0" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 flex flex-col gap-6 flex-1">
        
        {/* Upper Header strip */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 py-4 px-6 bg-white/[0.015] border border-white/[0.05] rounded-xl backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.35)]">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-black tracking-[0.25em] text-white">
                OASIS<span className={`${activeScheme.text} font-black transition-colors duration-500`} style={activeScheme.style}>BIO</span>
              </span>
              <span className="text-[10px] font-mono tracking-widest text-[#a3a3a3] uppercase px-2 py-0.5 rounded border border-white/[0.06] bg-black/60">
                RELEASE v4.12
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1.5 font-mono">
              <Database className="w-3.5 h-3.5 text-neutral-500" />
              COGNITIVE STORAGE CORE & OPEN GRAPH SANDBOX // EST. 2026
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* API Status Badge */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono text-[11px] backdrop-blur-md ${
              isMockResponse
                ? "bg-amber-950/20 text-amber-400 border-amber-500/20"
                : "bg-emerald-950/20 text-emerald-400 border-emerald-500/20"
            }`}>
              <div className={`w-2 h-2 rounded-full ${isMockResponse ? "bg-amber-500" : "bg-emerald-500"} animate-pulse`} />
              <span>
                {isMockResponse 
                  ? "LOCAL SYMBOLIC COGNITIVES (FALLBACK)" 
                  : "GEMINI 3.5 INTEL-CORE BOUND"
                }
              </span>
            </div>
          </div>
        </header>

        {/* Gemini Unconfigured API Warn message */}
        {isMockResponse && (
          <div className="bg-gradient-to-r from-amber-950/10 via-white/[0.005] to-transparent border border-amber-500/10 p-5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-md shadow-lg">
            <div className="flex gap-3 items-start">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                  Operational Mode: Local Archive Synthesizer
                </h4>
                <p className="text-xs text-neutral-400 mt-0.5 max-w-[700px]">
                  The application is running in local matching mode because no <code className="text-amber-400 bg-white/5 px-1 rounded">GEMINI_API_KEY</code> has been configured yet. Analysis results are fully simulated. Add your actual API key under <strong>Settings &gt; Secrets</strong> to unlock real-time Gemini AI personality inference.
                </p>
              </div>
            </div>
            <a 
              href="https://ai.studio/build"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-white hover:text-amber-400 bg-white/[0.02] border border-white/[0.06] hover:border-amber-500/30 px-3.5 py-2 rounded-lg font-mono flex items-center gap-1.5 self-start sm:self-center transition-all cursor-pointer shadow-sm"
            >
              Secrets Console
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}

        {/* Studio Panel Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT: Configurator Controls Form (5 columns) */}
          <div className="lg:col-span-5 bg-white/[0.012] border border-white/[0.05] rounded-2xl p-6 flex flex-col justify-between gap-6 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.35)]">
            <div className="flex flex-col gap-6">
              
              {/* Form Section Header */}
              <div className="flex items-center gap-2 pb-3 border-b border-white/[0.05]">
                <Sliders className={`w-4 h-4 ${activeScheme.text}`} style={activeScheme.style} />
                <h3 className="text-xs font-bold uppercase tracking-widest text-white font-mono">
                  1. Identity Fragment Configuration
                </h3>
              </div>

              {/* Subject Information fields */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                    Subject Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`bg-white/[0.02] text-xs font-mono font-bold tracking-wider uppercase text-white rounded-lg border border-white/[0.06] px-3 py-2.5 outline-none ${activeScheme.ringClass} focus:bg-white/[0.04] transition-all text-neutral-200`}
                    placeholder="E.g., CEASER ZHAO"
                    id="input-name"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                    Epoch & Timestamp
                  </label>
                  <input
                    type="text"
                    value={futureSelfDate}
                    onChange={(e) => setFutureSelfDate(e.target.value)}
                    className={`bg-white/[0.02] text-xs font-mono text-white rounded-lg border border-white/[0.06] px-3 py-2.5 outline-none ${activeScheme.ringClass} focus:bg-white/[0.04] transition-all text-neutral-200`}
                    placeholder="E.g., Future Self · 2038"
                    id="input-epoch"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                  Identity Fragment Identifier
                </label>
                <input
                  type="text"
                  value={fragmentId}
                  onChange={(e) => setFragmentId(e.target.value)}
                  className={`bg-white/[0.02] text-xs font-mono text-white rounded-lg border border-white/[0.06] px-3 py-2.5 outline-none ${activeScheme.ringClass} focus:bg-white/[0.04] transition-all text-neutral-200`}
                  placeholder="Identity Fragment #0281"
                  required
                  id="input-fragment-id"
                />
              </div>

              {/* Proust Focus Question dropdown selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex justify-between">
                  <span>Proust Question Focus Range</span>
                  <span className="text-neutral-600 font-mono italic">Choose 1 of 6 presets or Custom</span>
                </label>
                <select
                  value={isCustomQuestion ? "custom" : selectedQuestionId}
                  onChange={(e) => handleQuestionSelect(e.target.value)}
                  className={`bg-white/[0.02] hover:bg-white/[0.03] text-xs rounded-lg border border-white/[0.06] px-3 py-3 outline-none text-neutral-200 ${activeScheme.ringClass} cursor-pointer transition-all`}
                >
                  <option value="greatest-fear" className="bg-[#0e0e0e] text-neutral-300">Preset 1 — Greatest Fear</option>
                  <option value="perfect-happiness" className="bg-[#0e0e0e] text-neutral-300">Preset 2 — Perfect Happiness</option>
                  <option value="main-characteristic" className="bg-[#0e0e0e] text-neutral-300">Preset 3 — Most Marked Characteristic</option>
                  <option value="reincarnation" className="bg-[#0e0e0e] text-neutral-300">Preset 4 — Reincarnation Choice</option>
                  <option value="greatest-regret" className="bg-[#0e0e0e] text-neutral-300">Preset 5 — Memory/Greatest Regret</option>
                  <option value="motto" className="bg-[#0e0e0e] text-neutral-300">Preset 6 — Personal Motto Code</option>
                  <option value="custom" className="bg-[#0e0e0e] text-neutral-300">-- Custom Philosophical Query --</option>
                </select>
              </div>

              {/* If "Custom" was selected, show custom question input field */}
              {isCustomQuestion && (
                <div className="flex flex-col gap-1.5 animate-fadeIn">
                  <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest text-[#10b981]">
                    Enter Custom Question Focus
                  </label>
                  <input
                    type="text"
                    value={customQuestionText}
                    onChange={(e) => setCustomQuestionText(e.target.value)}
                    className={`bg-white/[0.02] text-xs text-white rounded-lg border border-white/[0.06] px-3 py-2.5 outline-none ${activeScheme.ringClass} focus:bg-white/[0.04] transition-all text-neutral-200`}
                    placeholder="E.g., What is your absolute non-negotiable truth?"
                    id="input-custom-question"
                  />
                </div>
              )}

              {/* Hero Answer input area */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-baseline">
                  <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                    Your Cognitive Answer (The Hero Focus)
                  </label>
                  <span className="text-[10px] font-mono text-neutral-600">
                    {activeAnswerText.length} chars
                  </span>
                </div>
                <textarea
                  value={activeAnswerText}
                  onChange={(e) => handleAnswerChange(e.target.value)}
                  rows={4}
                  className={`bg-white/[0.02] text-sm font-sans text-white rounded-lg border border-white/[0.06] px-3.5 py-3 outline-none ${activeScheme.ringClass} focus:bg-white/[0.04] transition-all leading-relaxed`}
                  placeholder={
                    isCustomQuestion 
                      ? "Write your personal, deep, customized answer..."
                      : (currentPresetQuestion?.placeholder || "Write your response...")
                  }
                  id="input-proust-answer"
                />
              </div>

              {/* Style Presets and Aesthetics */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex justify-between items-center">
                  <span>Database Aura Preset (Glow and Styling Tone)</span>
                  {glowColor === "custom" && customGlow && (
                    <span className="text-[9px] font-mono tracking-wider font-bold animate-pulse" style={{ color: customGlow.accent }}>
                      {customGlow.name}
                    </span>
                  )}
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {GLOW_PRESETS.map((p) => {
                    const isSelected = glowColor === p.id;
                    const borderAccent = {
                      emerald: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.1)]",
                      amber: "border-amber-500/40 bg-amber-500/10 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.1)]",
                      cyan: "border-cyan-500/40 bg-cyan-500/10 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.1)]",
                      ruby: "border-rose-500/40 bg-rose-500/10 text-rose-300 shadow-[0_0_12px_rgba(244,63,94,0.1)]",
                      indigo: "border-indigo-500/40 bg-indigo-500/10 text-indigo-300 shadow-[0_0_12px_rgba(99,102,241,0.1)]",
                    }[p.id] || "border-white/10";

                    return (
                      <button
                        key={p.id}
                        onClick={() => setGlowColor(p.id)}
                        className={`text-[10px] py-1.5 px-0.5 rounded-lg border text-center font-mono tracking-wider transition-all cursor-pointer ${
                          isSelected
                            ? borderAccent + " font-bold scale-[1.03] border-t-white/30"
                            : "bg-white/[0.015] border-white/[0.04] text-neutral-500 hover:text-neutral-300 hover:bg-white/[0.03]"
                        }`}
                      >
                        {p.id.toUpperCase()}
                      </button>
                    );
                  })}
                </div>

                {/* Randomize Option */}
                <div className="flex flex-col gap-1.5 mt-2 pt-2.5 border-t border-white/[0.05]">
                  <button
                    type="button"
                    onClick={handleGenerateRandomGlow}
                    className={`w-full py-2.5 rounded-xl border text-center font-mono text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer ${
                      glowColor === "custom"
                        ? "bg-white/[0.03] text-white font-semibold"
                        : "bg-white/[0.01] border-white/[0.04] text-neutral-400 hover:text-neutral-300 hover:bg-white/[0.02]"
                    }`}
                    style={glowColor === "custom" && customGlow ? { boxShadow: `inset 0 0 12px ${customGlow.accent}0a, 0 0 15px ${customGlow.accent}12`, borderColor: `${customGlow.accent}35`, color: customGlow.accent } : { borderColor: "rgba(255,255,255,0.04)" }}
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${glowColor === "custom" ? "animate-spin" : ""}`} />
                    <span>⚡ Generate Random Gradient款式 (Black Base)</span>
                  </button>
                </div>
              </div>

            </div>

            {/* AI Synthesizer trigger buttons */}
            <div className="flex flex-col gap-3 pt-6 border-t border-white/[0.05] mt-4">
              <div className="text-[10px] font-mono text-neutral-500 text-center uppercase tracking-wider flex items-center justify-center gap-1">
                <span>⚡ COGNITIVE PATTERN RECOGNITION ACTIVE</span>
              </div>
              
              <button
                onClick={handleSynthesizeProfile}
                disabled={isAnalyzing || !activeAnswerText.trim()}
                className={`w-full py-3.5 rounded-xl text-xs font-bold font-mono uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all ${
                  isAnalyzing
                    ? "bg-neutral-900 border border-neutral-800 text-neutral-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-neutral-950 shadow-emerald-900/15 active:scale-[0.99] cursor-pointer"
                }`}
                id="btn-synthesize"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Scanning Neuron Fragments...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Synthesize Digital Trace via AI
                  </>
                )}
              </button>

              <p className="text-[10px] text-neutral-500 text-center leading-normal">
                AI analyzes all typed answers from the Proust questionnaire to infer and update indicators on the right side.
              </p>
            </div>

          </div>

          {/* RIGHT: Live Visual Mockup & Adjustments (7 columns) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Realtime Canvas Container */}
            <div className="bg-white/[0.012] border border-white/[0.05] rounded-2xl p-6 flex flex-col justify-between backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.35)] relative overflow-hidden flex-1 select-none">
              
              {/* Header inside Preview Box */}
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.05]">
                <span className="text-xs font-bold uppercase tracking-widest text-[#a3a3a3] font-mono flex items-center gap-2">
                  <Eye className="w-4 h-4 text-emerald-500" />
                  Live Open Graph Canvas Preview ({1200} x {630} px)
                </span>
                
                {/* Scale buttons */}
                <div className="flex items-center gap-1.5 bg-white/[0.02] px-2 py-1 rounded-lg border border-white/[0.06] font-mono">
                  <span className="text-[9px] text-neutral-500 mr-2">Zoom:</span>
                  <button
                    onClick={() => setCanvasScale(0.4)}
                    className={`text-[9px] px-2 py-0.5 rounded ${canvasScale === 0.4 ? "bg-white/[0.08] text-white font-bold" : "text-neutral-500 hover:text-neutral-300"}`}
                  >
                    40%
                  </button>
                  <button
                    onClick={() => setCanvasScale(0.5)}
                    className={`text-[9px] px-2 py-0.5 rounded ${canvasScale === 0.5 ? "bg-white/[0.08] text-white font-bold" : "text-neutral-500 hover:text-neutral-300"}`}
                  >
                    50%
                  </button>
                  <button
                    onClick={() => setCanvasScale(0.6)}
                    className={`text-[9px] px-2 py-0.5 rounded ${canvasScale === 0.6 ? "bg-white/[0.08] text-white font-bold" : "text-neutral-500 hover:text-neutral-300"}`}
                  >
                    60%
                  </button>
                  <button
                    onClick={() => setCanvasScale(0.7)}
                    className={`text-[9px] px-2 py-0.5 rounded ${canvasScale === 0.7 ? "bg-white/[0.08] text-white font-bold" : "text-neutral-500 hover:text-neutral-300"}`}
                  >
                    70%
                  </button>
                </div>
              </div>

              {/* Simulated Screen with crop marks and sizing specs */}
              <div className="relative border border-white/[0.03] rounded-xl bg-black/40 min-h-[460px] flex items-center justify-center p-6 my-4 overflow-hidden">
                
                {/* Visual crop lines around preview space */}
                <div className="absolute top-4 left-4 text-[10px] font-mono text-neutral-700">OG IMAGE AREA [1200x630]</div>
                <div className="absolute bottom-4 left-4 text-[10px] font-mono text-neutral-700">SCALE: {Math.round(canvasScale * 100)}%</div>
                
                {/* Render full IdentityCard centered with native scaling */}
                <div
                  className="transition-transform duration-500 ease-out origin-center shrink-0 shadow-[0_0_80px_rgba(0,0,0,0.9)]"
                  style={{
                    transform: `scale(${canvasScale})`,
                    width: "1200px",
                    height: "630px",
                    // This creates clean margin spacing inside the wrapper box
                    marginLeft: `calc((1200px * ${canvasScale} - 1200px) / 2)`,
                    marginRight: `calc((1200px * ${canvasScale} - 1200px) / 2)`,
                    marginTop: `calc((630px * ${canvasScale} - 630px) / 2)`,
                    marginBottom: `calc((630px * ${canvasScale} - 630px) / 2)`,
                  }}
                >
                  <IdentityCard
                    name={name}
                    futureSelfDate={futureSelfDate}
                    fragmentId={fragmentId}
                    question={activeQuestionText}
                    answer={activeAnswerText}
                    signals={signals}
                    glowColor={glowColor}
                    assessment={assessment}
                    showScanline={showScanline}
                    customGlow={customGlow}
                  />
                </div>
              </div>

              {/* Bottom Canvas toggles & export items */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.05] mt-auto">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-neutral-500 hover:text-neutral-400 transition-colors select-none">
                  <input
                    type="checkbox"
                    checked={showScanline}
                    onChange={(e) => setShowScanline(e.target.checked)}
                    className="rounded border-white/[0.1] bg-neutral-900 text-emerald-500 focus:ring-0 focus:ring-offset-0"
                  />
                  <span>Display Retro Scanline Layers</span>
                </label>

                {/* Developer Export actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyToClipboard(getProfileJson(), "json")}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.06] text-xs font-mono rounded-lg transition-colors cursor-pointer text-neutral-300 hover:text-white shadow-sm"
                  >
                    {copiedStatus === "json" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Copied Profile!
                      </>
                    ) : (
                      <>
                        <Terminal className="w-3.5 h-3.5 text-neutral-500" />
                        Export JSON Profile
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      const copiedCss = glowColor === "custom" && customGlow
                        ? `.glow-card {\n  background: #000000;\n  box-shadow: inset 0 0 1px 1px rgba(255,255,255,0.05);\n  background-image:\n    radial-gradient(circle at 10% 25%, ${customGlow.g1} 0%, transparent 45%),\n    radial-gradient(circle at 90% 75%, ${customGlow.g2} 0%, transparent 45%);\n}`
                        : `.glow-card {\n  background: #000000;\n  box-shadow: inset 0 0 1px 1px rgba(255,255,255,0.05);\n  background-image: radial-gradient(circle at 50% 20%, ${GLOW_PRESETS.find(p => p.id === glowColor)?.glow});\n}`;
                      handleCopyToClipboard(copiedCss, "css");
                    }}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.06] text-xs font-mono rounded-lg transition-colors cursor-pointer text-neutral-300 hover:text-white shadow-sm"
                  >
                    {copiedStatus === "css" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Copied Styling CSS!
                      </>
                    ) : (
                      <>
                        <Code className="w-3.5 h-3.5 text-neutral-500" />
                        Copy Card CSS
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Platform Share Simulators Block */}
        <section className="mt-2 text-left z-10 relative">
          <PlatformSimulator
            name={name}
            futureSelfDate={futureSelfDate}
            fragmentId={fragmentId}
            question={activeQuestionText}
            answer={activeAnswerText}
            signals={signals}
            glowColor={glowColor}
            assessment={assessment}
            customGlow={customGlow}
          />
        </section>

        {/* Next.js Specification reference Panel */}
        <section className="mt-2 text-left z-10 relative mb-12">
          <DesignSystemSpecs />
        </section>

      </div>
    </div>
  );
}
