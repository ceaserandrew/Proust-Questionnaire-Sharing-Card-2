import React, { useState } from "react";
import { Check, Copy, Code, BookOpen, Layers, ShieldCheck, Eye } from "lucide-react";

export const DesignSystemSpecs: React.FC = () => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2500);
  };

  const nextJsOgRoute = `import { ImageResponse } from 'next/og';
// Repo Destination: https://github.com/Oasis-Company/OasisBio
// Target route file: app/api/og/route.tsx (Next.js App Router) or pages/api/og.tsx

export const runtime = 'edge';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    // Parse dynamic identity factors from URL parameters
    const name = searchParams.get('name') || 'CEASER ZHAO';
    const fragmentId = searchParams.get('fragmentId') || 'Identity Fragment #0281';
    const epoch = searchParams.get('epoch') || 'Future Self · 2038';
    const question = searchParams.get('question') || 'What is your greatest fear?';
    const answer = searchParams.get('answer') || 'Becoming someone I can no longer recognize.';
    const assessment = searchParams.get('assessment') || 'A consciousness tracing complex cognitive patterns.';
    
    // Inferred dimensions
    const rawSignals = searchParams.get('signals') || 'Curiosity:91,Ambition:87,Romanticism:73';
    const signals = rawSignals.split(',').map(sig => {
      const [key, val] = sig.split(':');
      return { name: key || 'Curiosity', value: parseInt(val || '50', 10) };
    });

    // Theme color choices
    const theme = searchParams.get('theme') || 'emerald';
    const themeColors: Record<string, { main: string; glow: string; text: string }> = {
      emerald: { main: '#10b981', glow: 'rgba(16, 185, 129, 0.08)', text: 'text-emerald-400' },
      indigo: { main: '#6366f1', glow: 'rgba(99, 102, 241, 0.08)', text: 'text-indigo-400' },
      amber: { main: '#f59e0b', glow: 'rgba(245, 158, 11, 0.06)', text: 'text-amber-400' },
      ruby: { main: '#f43f5e', glow: 'rgba(244, 63, 94, 0.07)', text: 'text-rose-400' },
      cyan: { main: '#06b6d4', glow: 'rgba(6, 182, 212, 0.08)', text: 'text-cyan-400' },
    };
    
    const color = themeColors[theme] || themeColors.emerald;

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundColor: '#000000',
            fontFamily: 'Inter, system-ui, sans-serif',
            color: '#ffffff',
            padding: '64px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Cyber Grid (SVG embedded) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(ellipse at top, ' + color.main + '22, transparent), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 40px 40px, 40px 40px',
              opacity: 0.8,
            }}
          />

          {/* Hairline Brackets in corners */}
          <div style={{ position: 'absolute', top: '48px', left: '48px', width: '32px', height: '32px', borderTop: '1px solid #262626', borderLeft: '1px solid #262626' }} />
          <div style={{ position: 'absolute', top: '48px', right: '48px', width: '32px', height: '32px', borderTop: '1px solid #262626', borderRight: '1px solid #262626' }} />
          <div style={{ position: 'absolute', bottom: '48px', left: '48px', width: '32px', height: '32px', borderBottom: '1px solid #262626', borderLeft: '1px solid #262626' }} />
          <div style={{ position: 'absolute', bottom: '48px', right: '48px', width: '32px', height: '32px', borderBottom: '1px solid #262626', borderRight: '1px solid #262626' }} />

          {/* Header Layout */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ fontSize: '24px', fontWeight: 900, letterSpacing: '4px', textTransform: 'uppercase' }}>
                  Oasis<span style={{ color: color.main }}>Bio</span>
                </span>
                <span style={{ fontSize: '10px', marginLeft: '12px', backgroundColor: '#171717', color: '#737373', borderRadius: '4px', padding: '2px 8px', border: '1px solid #262626', fontFamily: 'monospace' }}>
                  PORT: 3000 // SECURE
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginTop: '6px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: color.main, marginRight: '8px' }} />
                <span style={{ fontSize: '12px', fontFamily: 'monospace', textTransform: 'uppercase', color: '#a3a3a3', letterSpacing: '2px' }}>
                  {fragmentId}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', fontFamily: 'monospace' }}>
              <span style={{ fontSize: '10px', color: '#737373', textTransform: 'uppercase', letterSpacing: '2px' }}>Archive Status</span>
              <span style={{ fontSize: '12px', color: '#d4d4d4', display: 'flex', alignItems: 'center', marginTop: '2px' }}>
                PRESERVED / COGNITIVE
              </span>
            </div>
          </div>

          {/* Questionnaire Hero (Centered focus) */}
          <div style={{ display: 'flex', flexDirection: 'column', paddingLeft: '40px', paddingRight: '100px', zIndex: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 'bold', fontFamily: 'monospace', letterSpacing: '3px', textTransform: 'uppercase', color: color.main, backgroundColor: color.main + '11', padding: '2px 8px', borderRadius: '4px', border: '1px solid ' + color.main + '22' }}>
                PROUST QUERY RECORD
              </span>
            </div>
            
            <span style={{ fontSize: '24px', fontWeight: 500, color: '#a3a3a3', marginTop: '12px', fontFamily: 'monospace' }}>
              {question}
            </span>

            <span style={{ fontSize: '42px', fontWeight: 300, color: '#f5f5f5', fontStyle: 'italic', marginTop: '14px', lineHeight: 1.4, maxWidth: '900px' }}>
              &ldquo;{answer}&rdquo;
            </span>

            {assessment && (
              <div style={{ display: 'flex', fontSize: '12px', color: '#737373', marginTop: '12px', padding: '10px 16px', backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '4px', maxWidth: '800px', fontFamily: 'monospace' }}>
                <span style={{ color: '#a3a3a3', marginRight: '6px' }}>// COGNITIVE OVERVIEW:</span> {assessment}
              </div>
            )}
          </div>

          {/* Footer Metadata */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #171717', paddingTop: '16px', zIndex: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#737373', textTransform: 'uppercase', letterSpacing: '2px' }}>
                Cognitive Core Subject
              </span>
              <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#f5f5f5', letterSpacing: '4px', textTransform: 'uppercase', marginTop: '4px' }}>
                {name}
              </span>
              <span style={{ fontSize: '12px', fontFamily: 'monospace', color: '#a3a3a3', marginTop: '4px' }}>
                Trace Epoch: <span style={{ color: color.main }}>{epoch}</span>
              </span>
            </div>

            {/* Analytical Identity stats columns */}
            <div style={{ display: 'flex', flexDirection: 'column', width: '360px', backgroundColor: 'rgba(5,5,5,0.85)', padding: '16px', borderRadius: '6px', border: '1px solid #171717' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', borderBottom: '1px solid #171717', paddingBottom: '6px' }}>
                <span style={{ fontSize: '9px', color: '#737373', fontFamily: 'monospace', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  IDENTITY COHERENCE SIGNAL
                </span>
                <span style={{ fontSize: '9px', color: color.main, fontFamily: 'monospace', fontWeight: 'bold' }}>
                  99.2% DETECTED
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
                {signals.map((sig, index) => (
                  <div key={index} style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'monospace', color: '#d4d4d4' }}>
                      <span>{sig.name}</span>
                      <span style={{ color: color.main, fontWeight: 'bold' }}>{sig.value}%</span>
                    </div>
                    {/* Simplified ImageResponse compatible bar */}
                    <div style={{ display: 'flex', width: '100%', height: '3px', backgroundColor: '#171717', borderRadius: '2px', marginTop: '2px', overflow: 'hidden' }}>
                      <div style={{ display: 'flex', width: sig.value + '%', height: '100%', backgroundColor: color.main }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (e: any) {
    return new Response('Failed to generate image', { status: 500 });
  }
}`;

  return (
    <div className="bg-white/[0.012] border border-white/[0.05] backdrop-blur-xl rounded-xl p-6 flex flex-col gap-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.35)] text-neutral-300">
      <div className="flex items-center gap-2.5 pb-4 border-b border-white/[0.05]">
        <BookOpen className="w-5 h-5 text-emerald-500" />
        <div>
          <h2 className="text-base font-bold tracking-tight text-white font-mono uppercase">
            OasisBio Spec Sheet & Architecture
          </h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Core design primitives and dynamic Open Graph image integration rules.
          </p>
        </div>
      </div>
 
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Design Philosophy & Tokens */}
        <div className="space-y-4">
          <div className="bg-white/[0.02] border border-white/[0.05] p-4 rounded-lg">
            <h4 className="text-xs font-bold text-white font-mono uppercase flex items-center gap-2 mb-3">
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              1. Spatial & Typography Primitives
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between items-baseline py-1 border-b border-white/[0.03]">
                <span className="text-neutral-500">Target Resolution:</span>
                <span className="font-mono text-neutral-300 font-bold">1200 × 630 px</span>
              </div>
              <div className="flex justify-between items-baseline py-1 border-b border-white/[0.03]">
                <span className="text-neutral-500">Aspect Ratio:</span>
                <span className="font-mono text-neutral-100">1.91 : 1 (True Metadata standard)</span>
              </div>
              <div className="flex justify-between items-baseline py-1 border-b border-white/[0.03]">
                <span className="text-neutral-500">Margin Boundaries:</span>
                <span className="font-mono text-neutral-300">Outer: 48px to 64px (Apple Grid scale)</span>
              </div>
              <div className="flex justify-between items-baseline py-1 border-b border-white/[0.03]">
                <span className="text-neutral-500">Display Face (Queries):</span>
                <span className="font-mono text-emerald-400">"JetBrains Mono" or "Inter" Medium</span>
              </div>
              <div className="flex justify-between items-baseline py-1 border-b border-white/[0.03]">
                <span className="text-neutral-500">Hero Typography (Answers):</span>
                <span className="font-mono text-neutral-100">"New York" (Apple Serif style) or "Inter" Light Italic</span>
              </div>
              <div className="flex justify-between items-baseline py-1">
                <span className="text-neutral-500">Base Grid Lines:</span>
                <span className="font-mono text-neutral-400">40px Grid pattern overlapping subtle radial glow</span>
              </div>
            </div>
          </div>
 
          <div className="bg-white/[0.02] border border-white/[0.05] p-4 rounded-lg">
            <h4 className="text-xs font-bold text-white font-mono uppercase flex items-center gap-2 mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              2. Cognitive Mood & CTR Guidelines
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              OasisBio targets link-sharing environments (e.g., Discord chats, Twitter threads). Rather than screaming for attention with high saturation colors or emojis like standard blog posts, OasisBio captures user clicks via <strong>Architectural Dignity</strong> and <strong>Curiosity</strong>. 
            </p>
            <ul className="text-xs text-neutral-400 list-disc ml-4 mt-2 space-y-1.5 leading-relaxed">
              <li>
                <strong className="text-white">Immortality Archive Vibe:</strong> The card feels like a cold data readout retrieved from a preserved terminal storage cell in 2038.
              </li>
              <li>
                <strong className="text-white">Intellectual Friction:</strong> Putting exactly *one* deep Proust Question encourages readers to read the answer, provoking immediate psychological intrigue.
              </li>
              <li>
                <strong className="text-white">Subtle Signals:</strong> Dynamic cognitive percentages (dimensions) trigger high trust, resembling active brain core scans.
              </li>
            </ul>
          </div>
        </div>
 
        {/* Implementation Guideline Code box */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-400 font-mono flex items-center gap-1.5 uppercase">
              <Code className="w-4 h-4 text-emerald-500" />
              Next.js ImageResponse Edge Template
            </span>
            <button
              onClick={() => handleCopy(nextJsOgRoute, "og-route")}
              className="flex items-center gap-1.5 px-3 py-1 bg-white/[0.02] text-xs rounded border border-white/[0.06] hover:text-white hover:bg-white/[0.06] transition-all cursor-pointer shadow-sm"
            >
              {copiedSection === "og-route" ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  Copied Specs!
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  Copy Next.js Route
                </>
              )}
            </button>
          </div>
 
          <div className="relative">
            <pre className="text-[10px] font-mono p-4 bg-black/40 border border-white/[0.05] rounded-lg max-h-[350px] overflow-y-auto text-neutral-400 leading-normal scrollbar-thin scrollbar-thumb-neutral-800">
              {nextJsOgRoute}
            </pre>
            <div className="absolute bottom-2 right-2 bg-neutral-950/90 text-[9px] text-neutral-500 px-2 py-0.5 rounded border border-neutral-900 font-mono">
              app/api/og/route.tsx
            </div>
          </div>
          <p className="text-[11px] text-neutral-500 leading-snug">
            <strong>Integration Hint:</strong> Connect this endpoint inside your Next.js project. You can link this dynamically by querying your metadata tags inside head `<meta property="og:image" content={"https://yourdomain.com/api/og?name=" + name} />`.
          </p>
        </div>
      </div>
    </div>
  );
};
