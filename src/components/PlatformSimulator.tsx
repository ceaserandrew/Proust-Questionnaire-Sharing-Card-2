import React, { useState } from "react";
import { MessageSquare, Twitter, Slack, Smartphone, MoreHorizontal, Heart, MessageCircle, Repeat2, Send, ExternalLink } from "lucide-react";
import { IdentityCard } from "./IdentityCard";
import { PersonalityDimension } from "../types";

interface PlatformSimulatorProps {
  name: string;
  futureSelfDate: string;
  fragmentId: string;
  question: string;
  answer: string;
  signals: PersonalityDimension[];
  glowColor: "emerald" | "amber" | "cyan" | "ruby" | "indigo" | "custom";
  assessment: string;
  customGlow?: { g1: string; g2: string; accent: string; name: string };
}

export const PlatformSimulator: React.FC<PlatformSimulatorProps> = ({
  name,
  futureSelfDate,
  fragmentId,
  question,
  answer,
  signals,
  glowColor,
  assessment,
  customGlow,
}) => {
  const [activePlatform, setActivePlatform] = useState<"discord" | "twitter" | "slack" | "imessage">("discord");

  // Discord color variables or glows
  const activePresetInfo = glowColor === "custom" && customGlow
    ? customGlow.accent
    : ({
        emerald: "#10b981",
        amber: "#f59e0b",
        cyan: "#06b6d4",
        ruby: "#f43f5e",
        indigo: "#6366f1",
      }[glowColor as string] || "#10b981");

  return (
    <div className="bg-white/[0.012] border border-white/[0.05] backdrop-blur-xl rounded-xl p-6 flex flex-col gap-6 select-none shadow-[0_8px_32px_0_rgba(0,0,0,0.35)]">
      {/* Platform Selector buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/[0.05]">
        <div>
          <h3 className="text-sm font-semibold tracking-wider text-neutral-400 uppercase font-mono">
            Social Link Share Sandbox
          </h3>
          <p className="text-xs text-neutral-500 mt-1">
            Simulate how your digital fragment looks under real Open Graph previews
          </p>
        </div>

        <div className="flex items-center gap-1 bg-white/[0.02] p-1.5 rounded-lg border border-white/[0.05] backdrop-blur-md">
          <button
            onClick={() => setActivePlatform("discord")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-all ${
              activePlatform === "discord"
                ? "bg-indigo-600/15 text-indigo-400 border border-indigo-500/20"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Discord
          </button>
          <button
            onClick={() => setActivePlatform("twitter")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-all ${
              activePlatform === "twitter"
                ? "bg-white/10 text-white border border-white/10"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Twitter className="w-3.5 h-3.5" />
            Twitter / X
          </button>
          <button
            onClick={() => setActivePlatform("slack")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-all ${
              activePlatform === "slack"
                ? "bg-teal-600/10 text-teal-400 border border-teal-500/20"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Slack className="w-3.5 h-3.5" />
            Slack
          </button>
          <button
            onClick={() => setActivePlatform("imessage")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-all ${
              activePlatform === "imessage"
                ? "bg-blue-600/15 text-blue-400 border border-blue-500/20"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            iMessage
          </button>
        </div>
      </div>

      {/* Simulator Window */}
      <div className="relative min-h-[440px] bg-black/40 rounded-xl border border-white/[0.03] p-8 flex items-center justify-center overflow-hidden">
        {/* Subtle decorative background watermarks */}
        <div className="absolute top-2 right-4 text-[10px] font-mono text-neutral-800 uppercase tracking-widest">
          Active Preview: {activePlatform.toUpperCase()}
        </div>

        {/* --- DISCORD SIMULATOR --- */}
        {activePlatform === "discord" && (
          <div className="w-full max-w-[650px] bg-[#313338] text-[#dbdee1] rounded-lg p-4 font-sans text-[14px] flex flex-col gap-3 shadow-md">
            {/* User header */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#5865F2] flex items-center justify-center font-bold text-white text-sm">
                CZ
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#f2f3f5] text-[15px] hover:underline cursor-pointer">Ceaser Zhao</span>
                  <span className="bg-[#5865F2] text-white text-[10px] px-1 py-0.5 rounded font-medium">BOT</span>
                  <span className="text-xs text-[#949ba4]">Today at 1:11 AM</span>
                </div>
                <div className="text-[#dbdee1] mt-1">
                  Just preserved my cognitive self on OasisBio. Decided to archive my mind as a cognitive profile trace fragment for 2038. See my Proust results:
                </div>
              </div>
            </div>

            {/* Discord Embed Layout */}
            <div className="ml-14 flex flex-col relative bg-[#2b2d31] rounded-md border-l-4 overflow-hidden"
                 style={{ borderLeftColor: activePresetInfo }}>
              <div className="p-4 flex flex-col gap-1 max-w-[550px]">
                <div className="text-[#949ba4] text-xs font-semibold uppercase tracking-wider">OasisBio — Identity Lockbox</div>
                <div className="text-[#00a8fc] font-semibold text-lg hover:underline cursor-pointer flex items-center gap-1 mt-1">
                  OasisBio Identity Archive: {name || "CEASER ZHAO"}
                  <ExternalLink className="w-3.5 h-3.5 inline" />
                </div>
                <p className="text-[#dbdee1] text-xs mt-1 font-mono">
                  {fragmentId || "Identity Fragment #0281"} focus: &ldquo;{answer}&rdquo; — {assessment}
                </p>

                {/* Scaled Render of the actual identity card */}
                <div className="mt-3 relative w-[1200px] h-[630px] origin-top-left overflow-hidden rounded bg-black select-none border border-neutral-800"
                     style={{
                       transform: "scale(0.38)",
                       width: "1200px",
                       height: "630px",
                       marginBottom: "-390px", // Offset scaling height discrepancy
                       marginRight: "-744px", // Offset scaling width discrepancy
                     }}>
                  <IdentityCard
                    name={name}
                    futureSelfDate={futureSelfDate}
                    fragmentId={fragmentId}
                    question={question}
                    answer={answer}
                    signals={signals}
                    glowColor={glowColor}
                    assessment={assessment}
                    showScanline={false}
                    customGlow={customGlow}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- TWITTER / X SIMULATOR --- */}
        {activePlatform === "twitter" && (
          <div className="w-full max-w-[620px] bg-black text-white rounded-xl border border-neutral-800 p-4 flex flex-col gap-3 font-sans shadow-md">
            {/* User info */}
            <div className="flex gap-3">
              <div className="w-11 h-11 rounded-full bg-neutral-800 flex items-center justify-center font-bold text-neutral-300">
                CZ
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="leading-tight">
                    <div className="font-bold text-[15px] hover:underline cursor-pointer flex items-center gap-1">
                      Zhao Ceaser <span className="text-xs text-neutral-500 font-normal">@zhaoceaser</span>
                    </div>
                  </div>
                  <MoreHorizontal className="w-5 h-5 text-neutral-500 cursor-pointer hover:text-[#1d9bf0]" />
                </div>

                <div className="text-[15px] text-neutral-100 mt-2 space-y-1">
                  <p>Who will you be in fifteen years? Answer the Proust Questionnaire. Create a digital immortality artifact.</p>
                  <p className="text-[#1d9bf0] cursor-pointer hover:underline">#OasisBio #Proust #Identity #CognitiveArchive</p>
                </div>
              </div>
            </div>

            {/* Twitter Summary Large Image Card Embed */}
            <div className="flex flex-col rounded-2xl border border-neutral-800 overflow-hidden cursor-pointer hover:bg-neutral-900/40 transition-colors">
              {/* Scaled Render */}
              <div className="relative w-[1200px] h-[630px] origin-top-left overflow-hidden"
                   style={{
                     transform: "scale(0.49)",
                     width: "1200px",
                     height: "630px",
                     marginBottom: "-321px",
                     marginRight: "-612px",
                   }}>
                <IdentityCard
                  name={name}
                  futureSelfDate={futureSelfDate}
                  fragmentId={fragmentId}
                  question={question}
                  answer={answer}
                  signals={signals}
                  glowColor={glowColor}
                  assessment={assessment}
                  showScanline={false}
                  customGlow={customGlow}
                />
              </div>

              {/* Tweet Link footer */}
              <div className="p-3 border-t border-neutral-800 bg-neutral-950 font-sans">
                <div className="text-[13px] text-neutral-500 uppercase tracking-wider font-mono">oasis.bio</div>
                <div className="text-sm text-neutral-200 mt-0.5 font-medium tracking-tight">
                  OasisBio Identity Archive • {name || "CEASER ZHAO"} — {fragmentId}
                </div>
                <div className="text-xs text-neutral-400 mt-0.5 line-clamp-1">
                  &ldquo;{answer}&rdquo; | {assessment}
                </div>
              </div>
            </div>

            {/* Engagement buttons */}
            <div className="flex items-center justify-between text-neutral-500 text-xs px-2 pt-2 border-t border-neutral-900">
              <span className="flex items-center gap-1.5 hover:text-[#1d9bf0] cursor-pointer">
                <MessageCircle className="w-4 h-4" /> 12
              </span>
              <span className="flex items-center gap-1.5 hover:text-[#00ba7c] cursor-pointer">
                <Repeat2 className="w-4 h-4" /> 8
              </span>
              <span className="flex items-center gap-1.5 hover:text-[#f91880] cursor-pointer">
                <Heart className="w-4 h-4" /> 84
              </span>
              <span className="flex items-center gap-1.5 hover:text-[#1d9bf0] cursor-pointer">
                <Send className="w-4 h-4" />
              </span>
            </div>
          </div>
        )}

        {/* --- SLACK SIMULATOR --- */}
        {activePlatform === "slack" && (
          <div className="w-full max-w-[650px] bg-[#1a1d21] text-[#d1d2d3] rounded-lg p-5 font-sans text-sm flex flex-col gap-3 shadow-md border border-neutral-800">
            {/* Slack message user row */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded bg-[#e8a0bf] text-black font-black text-sm flex items-center justify-center">
                C
              </div>
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-black text-[#f8f8f8] hover:underline cursor-pointer">ceaser.zhao</span>
                  <span className="text-[11px] text-[#636466]">1:13 AM</span>
                </div>
                <p className="mt-1">oasis.bio profile is active: <span className="text-[#1264a3] hover:underline cursor-pointer">https://oasis.bio/profile/0281</span></p>

                {/* Slack Attachment Embed border-left */}
                <div className="mt-2.5 pl-3 border-l-4 flex flex-col gap-1"
                     style={{ borderLeftColor: activePresetInfo }}>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-white hover:underline cursor-pointer">OasisBio</span>
                    <span className="text-xs text-neutral-500 font-mono">// Cognitive</span>
                  </div>
                  <div className="text-[#fff] text-[15px] font-bold hover:underline cursor-pointer">
                    Proust Profile Record — {name || "CEASER ZHAO"}
                  </div>
                  <p className="text-xs text-neutral-300 leading-normal max-w-[480px]">
                    {fragmentId || "Identity Fragment #0281"}: &ldquo;{answer}&rdquo; | {assessment} {signals.map(s => `${s.name}: ${s.value}%`).join(" | ")}
                  </p>

                  {/* Attachment image preview scaled down */}
                  <div className="mt-2 rounded-lg overflow-hidden border border-neutral-800 bg-black relative"
                       style={{
                         transform: "scale(0.42)",
                         transformOrigin: "top left",
                         width: "1200px",
                         height: "630px",
                         marginBottom: "-365px",
                         marginRight: "-696px"
                       }}>
                    <IdentityCard
                      name={name}
                      futureSelfDate={futureSelfDate}
                      fragmentId={fragmentId}
                      question={question}
                      answer={answer}
                      signals={signals}
                      glowColor={glowColor}
                      assessment={assessment}
                      showScanline={false}
                      customGlow={customGlow}
                    />
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* --- IMESSAGE SIMULATOR --- */}
        {activePlatform === "imessage" && (
          <div className="w-full max-w-[380px] bg-black rounded-[40px] border-8 border-neutral-800 p-4 font-sans text-[13px] flex flex-col gap-4 shadow-2xl relative">
            {/* Top header */}
            <div className="flex justify-between items-center px-4 pt-1 pb-2 border-b border-neutral-900 text-neutral-400">
              <span className="font-medium">1:15 AM</span>
              <div className="flex flex-col items-center">
                <span className="font-bold text-white text-[11px]">OasisBio</span>
                <span className="text-[9px] text-neutral-500">iMessage contact</span>
              </div>
              <div className="w-5 h-5 rounded-full bg-neutral-900 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              </div>
            </div>

            {/* Chat area */}
            <div className="flex flex-col gap-4 min-h-[300px] justify-end pb-2">
              {/* Recipient Message */}
              <div className="self-end bg-[#007aff] text-white py-2 px-3 rounded-2xl rounded-tr-none max-w-[260px] leading-tight">
                Check my core cognitive trace! Built it with OasisBio Proust client.
              </div>

              {/* Link metadata preview bubble */}
              <div className="self-end bg-neutral-900 rounded-3xl overflow-hidden max-w-[275px] border border-neutral-800/80 cursor-pointer shadow-md">
                {/* Image top */}
                <div className="relative w-[1200px] h-[630px] origin-top-left overflow-hidden bg-black"
                     style={{
                       transform: "scale(0.229)",
                       width: "1200px",
                       height: "630px",
                       marginBottom: "-485px",
                       marginRight: "-925px"
                     }}>
                  <IdentityCard
                    name={name}
                    futureSelfDate={futureSelfDate}
                    fragmentId={fragmentId}
                    question={question}
                    answer={answer}
                    signals={signals}
                    glowColor={glowColor}
                    assessment={assessment}
                    showScanline={false}
                    customGlow={customGlow}
                  />
                </div>

                {/* Text bottom */}
                <div className="p-3 bg-neutral-900 text-left">
                  <div className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">oasis.bio</div>
                  <div className="text-xs text-white font-bold tracking-tight py-0.5 line-clamp-1">
                    OasisBio: {name || "CEASER ZHAO"}
                  </div>
                  <div className="text-[11px] text-neutral-400 leading-snug line-clamp-2">
                    &ldquo;{answer}&rdquo; | {assessment}
                  </div>
                </div>
              </div>
            </div>

            {/* Keyboard simulation strip */}
            <div className="mt-auto pt-2 border-t border-neutral-900 flex justify-between items-center text-neutral-600 font-mono text-[10px]">
              <span>[ iMessage ]</span>
              <span className="text-[#007aff] font-bold">SEND</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
