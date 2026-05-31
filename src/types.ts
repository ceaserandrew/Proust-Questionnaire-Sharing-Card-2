export interface ProustQuestion {
  id: string;
  question: string;
  placeholder: string;
  defaultAnswer: string;
}

export interface PersonalityDimension {
  name: string;
  value: number; // 0-100
}

export interface ProfileCardState {
  name: string;
  futureSelfDate: string; // e.g. "Future Self · 2038" or "Identity Record · 2045"
  fragmentId: string; // e.g. "Identity Fragment #0281"
  selectedQuestionId: string;
  customAnswers: Record<string, string>;
  signals: PersonalityDimension[];
  assessment: string;
  // Card Customizations
  glowColor: "emerald" | "amber" | "cyan" | "ruby" | "indigo" | "custom";
  canvasScale: number;
}

export const PROUST_QUESTIONS: ProustQuestion[] = [
  {
    id: "greatest-fear",
    question: "What is your greatest fear?",
    placeholder: "E.g., Becoming someone I can no longer recognize...",
    defaultAnswer: "Becoming someone I can no longer recognize.",
  },
  {
    id: "perfect-happiness",
    question: "What is your idea of perfect happiness?",
    placeholder: "E.g., Complete clarity of mind in an empty space...",
    defaultAnswer: "A temporary suspension of the need to explain or justify my actions.",
  },
  {
    id: "main-characteristic",
    question: "What is your most marked characteristic?",
    placeholder: "E.g., Restless searching for structural systems...",
    defaultAnswer: "A persistent refusal to confuse movement with progress.",
  },
  {
    id: "reincarnation",
    question: "If you were to come back as a person or thing, what would it be?",
    placeholder: "E.g., An unread book in a quiet archive...",
    defaultAnswer: "A stone at the bottom of a fast, silent river.",
  },
  {
    id: "greatest-regret",
    question: "What is your greatest regret?",
    placeholder: "E.g., Allowing convenience to override truth...",
    defaultAnswer: "Allowing a temporary safety to stifle my cognitive autonomy.",
  },
  {
    id: "motto",
    question: "What is your motto?",
    placeholder: "E.g., Rigorous search, absolute silence...",
    defaultAnswer: "Rigor first. Truth after. Rest in the void.",
  }
];

export const GLOW_PRESETS = [
  { id: "emerald", name: "Emerald & Cyan (Oasis Prime)", gradient: "from-emerald-950/20 via-cyan-950/10 to-black", glow: "rgba(16, 185, 129, 0.08) 0px, rgba(6, 182, 212, 0.06) 400px" },
  { id: "indigo", name: "Cyber Indigo (Null Space)", gradient: "from-indigo-950/20 via-slate-950/10 to-black", glow: "rgba(99, 102, 241, 0.08) 0px, rgba(168, 85, 247, 0.05) 400px" },
  { id: "amber", name: "Erosion Amber (Decay Record)", gradient: "from-amber-950/15 via-orange-950/5 to-black", glow: "rgba(245, 158, 11, 0.06) 0px, rgba(239, 68, 68, 0.04) 400px" },
  { id: "ruby", name: "Garnet Core (Immortal Core)", gradient: "from-rose-950/18 via-red-950/8 to-black", glow: "rgba(244, 63, 94, 0.07) 0px, rgba(236, 72, 153, 0.04) 400px" },
  { id: "cyan", name: "Synthesized Cryo (Arc Browser)", gradient: "from-cyan-950/20 via-blue-950/10 to-black", glow: "rgba(6, 182, 212, 0.08) 0px, rgba(59, 130, 246, 0.06) 400px" }
] as const;

export interface PlatformPreviewTemplate {
  name: string;
  icon: string;
  bgColor: string;
  textColor: string;
  descColor: string;
  cardWidth: string;
}
