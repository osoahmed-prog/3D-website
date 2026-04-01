"use client";
// ─────────────────────────────────────────────────────────────────────────────
// PROJECT:  Zaheer's RAG Bot — Portfolio Showcase Page
// STACK:    Next.js 14 · Vercel AI SDK v5 · Cohere · Supabase pgvector · Framer Motion · Tailwind
// SECTIONS: Hero · Teach-It Demo · Comparison Table · Stat Cards · Live Chat
// PALETTE:  Black #000 · Lime #BEF264 · White #FFF
// FULL PROJECT AT: Desktop/ai-sdk-preview-rag
// ─────────────────────────────────────────────────────────────────────────────
// COMPONENTS IMPORTED (each in their own file in the full project):
//   PortfolioNav    → components/showcase/PortfolioNav.tsx
//   HeroDemo        → components/showcase/HeroDemo.tsx      (3 pre-loaded docs, 6 questions each)
//   AhaDemo         → components/showcase/AhaDemo.tsx       (teach-store-prove flow)
//   ComparisonTable → components/showcase/ComparisonTable.tsx
//   StatCards       → components/showcase/StatCards.tsx
//   LiveChat        → components/showcase/LiveChat.tsx      (seeded knowledge base chat)
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { motion } from "framer-motion";
import PortfolioNav from "@/components/showcase/PortfolioNav";
import HeroDemo from "@/components/showcase/HeroDemo";
import AhaDemo from "@/components/showcase/AhaDemo";
import StatCards from "@/components/showcase/StatCards";
import ComparisonTable from "@/components/showcase/ComparisonTable";
import LiveChat from "@/components/showcase/LiveChat";

export default function Page() {
  const [demoKey, setDemoKey] = useState(0);

  return (
    <main className="bg-black text-white min-h-screen selection:bg-[#BEF264] selection:text-black">
      <PortfolioNav />

      {/* ── HERO ── */}
      <section className="relative h-screen grid md:grid-cols-2 border-b border-zinc-900 overflow-hidden">
        {/* Grid bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(190,242,100,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(190,242,100,0.02) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* LEFT — text */}
        <div className="relative flex flex-col justify-center px-6 md:px-16 pt-20 md:pt-24 pb-10 md:border-r border-zinc-900">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 border border-[#BEF264]/30 bg-[#BEF264]/5 px-4 py-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#BEF264] animate-pulse" />
              <span className="text-[#BEF264] text-[10px] font-bold tracking-[0.4em] uppercase">
                Zaheer's RAG Bot
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[clamp(2.4rem,5vw,4.5rem)] font-black italic uppercase tracking-tighter leading-[0.9] mb-5"
          >
            Isolated<br />
            Intelligence.<br />
            <span className="text-[#BEF264]">Absolute<br />Detail.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-white text-base md:text-lg leading-snug max-w-lg mb-5 font-medium"
          >
            Humans take lunch breaks. General AI takes guesses.{" "}
            <span className="text-white font-bold">
              This bot takes your data and gives you the truth
            </span>{" "}
            for the cost of a byte.
          </motion.p>

          {/* Stat pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-wrap gap-2 mb-5"
          >
            {[
              { val: "97%", label: "Cheaper than GPT-4" },
              { val: "0%", label: "Hallucination" },
              { val: "100%", label: "Private" },
            ].map((s) => (
              <div
                key={s.val}
                className="flex items-center gap-2 border border-zinc-800 px-3 py-1.5"
              >
                <span className="text-[#BEF264] font-black text-sm italic">{s.val}</span>
                <span className="text-white text-[10px] uppercase tracking-wider font-bold">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <a
              href="#demo"
              className="group inline-flex items-center gap-3 bg-[#BEF264] text-black font-black italic uppercase tracking-tighter px-5 py-3 text-base hover:bg-white transition-colors"
            >
              Full Demo
              <span className="group-hover:translate-y-0.5 transition-transform">↓</span>
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-3 border border-zinc-800 text-white font-black italic uppercase tracking-tighter px-5 py-3 text-base hover:border-[#BEF264] hover:text-[#BEF264] transition-colors"
            >
              How It Works ↗
            </a>
          </motion.div>
        </div>

        {/* Curved SVG arrow — desktop only */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none hidden md:block z-10"
          viewBox="0 0 1440 820"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <marker id="lime-head" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0 0, 8 3, 0 6" fill="#BEF264" />
            </marker>
            <style>{`
              @keyframes dashFlow { from { stroke-dashoffset: 26; } to { stroke-dashoffset: 0; } }
              @keyframes glowPulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.45; } }
              .arrow-dash { animation: dashFlow 1.1s linear infinite; }
              .arrow-glow { animation: glowPulse 1.8s ease-in-out infinite; }
            `}</style>
          </defs>
          <path className="arrow-glow" d="M 380 420 C 460 320, 600 240, 710 230" stroke="#BEF264" strokeWidth="6" fill="none" filter="url(#g)" />
          <filter id="g"><feGaussianBlur stdDeviation="5" /></filter>
          <path id="cp" className="arrow-dash" d="M 380 420 C 460 320, 600 240, 710 230" stroke="#BEF264" strokeWidth="2" fill="none" strokeDasharray="8 5" markerEnd="url(#lime-head)" style={{ filter: "drop-shadow(0 0 5px rgba(190,242,100,0.9))" }} />
          <text fill="#BEF264" fontSize="11" fontFamily="Arial, sans-serif" fontWeight="900" letterSpacing="3" style={{ filter: "drop-shadow(0 0 4px rgba(190,242,100,0.8))" }}>
            <textPath href="#cp" startOffset="38%">TRY IT</textPath>
          </text>
        </svg>

        {/* RIGHT — live demo */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex flex-col px-6 md:px-10 pt-20 md:pt-24 pb-6 overflow-y-auto"
        >
          <div className="mb-4">
            <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#BEF264] mb-1">Live — try it now</p>
            <h2 className="text-xl font-black italic uppercase tracking-tighter text-white">Pick a document. Ask anything.</h2>
          </div>
          <HeroDemo />
        </motion.div>
      </section>

      {/* ── TEACH IT DEMO ── */}
      <section id="demo" className="py-32 md:py-40 px-6 md:px-20 border-t border-zinc-900">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[#BEF264] text-xs font-bold tracking-[0.3em] uppercase mb-6">Try It Now</p>
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9]">
            Watch it<br />
            <span className="text-[#BEF264]">learn.</span>
          </h2>
        </motion.div>
        <AhaDemo key={demoKey} onReset={() => setDemoKey((k) => k + 1)} />
      </section>

      {/* ── COMPARISON ── */}
      <ComparisonTable />

      {/* ── STATS ── */}
      <StatCards />

      {/* ── LIVE CHAT ── */}
      <LiveChat />

      {/* ── FOOTER ── */}
      <footer className="py-16 px-6 md:px-20 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-6 text-[10px] font-bold tracking-[0.3em] uppercase text-white">
          <a href="/" className="hover:text-[#BEF264] transition-colors">← Back to Portfolio</a>
          <span>·</span>
          <span>Built by Zaheer</span>
        </div>
        <div className="flex items-center gap-6 text-[10px] font-bold tracking-[0.3em] uppercase text-[#BEF264]/70">
          <span>Cohere</span>
          <span className="text-zinc-800">·</span>
          <span>Supabase</span>
          <span className="text-zinc-800">·</span>
          <span>Next.js</span>
          <span className="text-zinc-800">·</span>
          <span>Vercel AI SDK</span>
        </div>
        <p className="text-[10px] tracking-[0.4em] text-[#BEF264]/50 uppercase">© NATZAK — 2026</p>
      </footer>
    </main>
  );
}
