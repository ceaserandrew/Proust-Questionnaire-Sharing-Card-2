import React from "react";
import { Sparkles, Terminal, Shield, Eye, Flame, Landmark } from "lucide-react";
import { GLOW_PRESETS, PersonalityDimension } from "../types";

interface IdentityCardProps {
  name: string;
  futureSelfDate: string;
  fragmentId: string;
  question: string;
  answer: string;
  signals: PersonalityDimension[];
  glowColor: "emerald" | "amber" | "cyan" | "ruby" | "indigo" | "custom";
  assessment?: string;
  showScanline?: boolean;
  customGlow?: { g1: string; g2: string; accent: string; name: string };
}

export const IdentityCard: React.FC<IdentityCardProps> = ({
  name,
  futureSelfDate,
  fragmentId,
  question,
  answer,
  signals,
  glowColor,
  assessment,
  showScanline = true,
  customGlow,
}) => {
  // Find current color preset
  const preset = GLOW_PRESETS.find((p) => p.id === glowColor) || GLOW_PRESETS[0];

  // Dynamic colors for the dual-point frosted radial glow
  const glowColors: Record<string, { g1: string; g2: string; accent: string }> = {
    emerald: { g1: "rgba(16,185,129,0.08)", g2: "rgba(6,182,212,0.07)", accent: "#10b981" },
    indigo: { g1: "rgba(99,102,241,0.09)", g2: "rgba(168,85,247,0.06)", accent: "#6366f1" },
    amber: { g1: "rgba(245,158,11,0.08)", g2: "rgba(239,68,68,0.04)", accent: "#f59e0b" },
    ruby: { g1: "rgba(244,63,94,0.09)", g2: "rgba(236,72,153,0.04)", accent: "#f43f5e" },
    cyan: { g1: "rgba(6,182,212,0.09)", g2: "rgba(59,130,246,0.06)", accent: "#06b6d4" },
  };

  const colors = glowColor === "custom" && customGlow
    ? customGlow
    : (glowColors[glowColor] || glowColors.emerald);

  return (
    <div
      id="oasis-og-card"
      className="relative w-[1200px] h-[630px] bg-black text-white font-sans overflow-hidden select-none border border-white/[0.06] rounded-xl flex flex-col justify-between p-[80px]"
      style={{
        boxShadow: "0 0 1px 1px rgba(255,255,255,0.03) inset, 0 30px 60px -15px rgba(0,0,0,0.8)",
      }}
    >
      {/* 2-point ambient glow from Frosted Glass spec sheet */}
      <div 
        className="absolute inset-0 transition-all duration-1000 ease-in-out pointer-events-none"
        style={{
          background: `radial-gradient(circle at 20% 30%, ${colors.g1} 0%, transparent 40%), radial-gradient(circle at 80% 70%, ${colors.g2} 0%, transparent 40%)`,
        }}
      />

      {/* Subtle modern cyber layout lines. Glass highlight card center */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Dynamic light refraction glass overlay (simulation) */}
      <div className="absolute inset-[40px] rounded-lg border border-white/[0.02] pointer-events-none bg-gradient-to-tr from-white/[0.003] via-transparent to-white/[0.015]" />

      {/* Subtle identity corner indicators */}
      <div className="absolute top-[40px] left-[40px] w-4 h-4 border-t border-l border-white/[0.12]" />
      <div className="absolute top-[40px] right-[40px] w-4 h-4 border-t border-r border-white/[0.12]" />
      <div className="absolute bottom-[40px] left-[40px] w-4 h-4 border-b border-l border-white/[0.12]" />
      <div className="absolute bottom-[40px] right-[40px] w-4 h-4 border-b border-r border-white/[0.12]" />

      {/* Header Block */}
      <div className="relative z-10 flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <div className="text-[14px] font-bold tracking-[0.3em] text-white uppercase font-sans">
            OASIS<span style={{ color: colors.accent }} className="transition-all duration-500">BIO</span>
          </div>
          <div className="text-[12px] text-white/40 font-mono tracking-wider uppercase">
            {fragmentId || "Identity Fragment #0281"}
          </div>
        </div>

        {/* Status indicator pill - frosted style */}
        <div className="font-mono text-right flex flex-col gap-1">
          <div className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Archive Frame</div>
          <div className="text-[11px] text-neutral-300 font-medium tracking-widest flex items-center gap-1.5 bg-white/[0.03] px-2.5 py-1 rounded border border-white/[0.05] backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" style={{ backgroundColor: colors.accent }} />
            PRESERVED // SECURE
          </div>
        </div>
      </div>

      {/* Main Content (Proust Question & Big Answer) */}
      <div className="relative z-10 my-auto flex flex-col justify-center">
        {/* Question: 16px, 0.5 opacity, mb-8 */}
        <div className="text-[16px] text-white/50 tracking-[0.05em] mb-4 font-mono uppercase flex items-center gap-2">
          <span style={{ color: colors.accent }} className="font-bold">//</span>
          {question || "What is your greatest fear?"}
        </div>

        {/* Answer: size 64px, font-weight 600, leading 1.1, tracking -0.03em */}
        <div className="relative max-w-[950px]">
          <h1 className="text-[58px] font-semibold leading-[1.1] tracking-[-0.03em] text-neutral-100 font-sans">
            &ldquo;{answer || "Becoming someone I can no longer recognize."}&rdquo;
          </h1>
        </div>

        {/* Assessment box - Frosted overlay */}
        {assessment && (
          <p className="text-[11px] font-mono text-white/40 tracking-wider mt-6 leading-relaxed bg-white/[0.02] border border-white/[0.05] py-2 px-3.5 rounded-md max-w-[850px] backdrop-blur-md">
            <span className="text-white/60 mr-1.5 font-bold uppercase tracking-wider">// Cognitive Core Summary:</span>
            {assessment}
          </p>
        )}
      </div>

      {/* Footer Block */}
      <div className="relative z-10 flex justify-between items-end border-t border-white/[0.06] pt-6">
        {/* User Info */}
        <div className="flex flex-col gap-1.5">
          <div className="text-[24px] font-medium tracking-[0.05em] text-white uppercase font-sans">
            {name || "CEASER ZHAO"}
          </div>
          <div className="text-[14px] text-white/40 font-mono">
            {futureSelfDate || "Future Self · 2038"}
          </div>
        </div>

        {/* Identity Signal columns styled as exact spec bars */}
        <div className="flex flex-col gap-3">
          <div className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-mono font-bold">
            Identity Signal
          </div>
          
          <div className="flex flex-col gap-2.5">
            {signals.map((sig, i) => (
              <div key={i} className="flex items-center justify-between w-[220px] font-mono text-[12px] border-b border-white/[0.08] pb-1">
                <span className="text-white/60 text-[11px] uppercase tracking-wider">{sig.name}</span>
                <span className="text-white/90 font-bold" style={{ color: colors.accent }}>{sig.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Retro scanline overlay */}
      {showScanline && (
        <div 
          className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 10) 50%)",
            backgroundSize: "100% 4px",
          }}
        />
      )}

      {/* Cyber label tape at very bottom */}
      <div className="absolute bottom-[10px] right-[40px] text-[7.5px] font-mono text-white/10 tracking-[0.2em] uppercase">
        OASISBIO IDENTITY SYSTEM RECT_D7 // FROSTED GLASS SCHEMA v2.10 // CONFIDENTIAL REPOSITORY
      </div>
    </div>
  );
};
