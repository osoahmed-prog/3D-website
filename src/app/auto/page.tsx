"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { FeaturesSectionWithHoverEffects } from "@/components/ui/feature-section-with-hover-effects";
import { ScrollingTestimonials } from "@/components/ui/scrolling-testimonials";

// ─── Quiz Data ───────────────────────────────────────────────────────────────

const STEPS = [
  {
    type: "choice" as const,
    question: "What type of business is this for?",
    options: ["Agency", "E-commerce", "Personal Brand", "Startup", "Restaurant & Hospitality", "Other"],
    ack: "Perfect. Let's keep going.",
  },
  {
    type: "choice" as const,
    question: "What's the main goal of your website?",
    options: ["Generate leads", "Showcase my portfolio", "Sell products", "Build brand authority", "Launch a product", "Other"],
    ack: "Good to know.",
  },
  {
    type: "choice" as const,
    question: "What's your biggest pain point right now?",
    options: ["No online presence", "High agency costs", "Site doesn't convert", "Outdated design", "No 3D / interactive feel", "Hard to stand out"],
    ack: "We hear that a lot. We fix exactly that.",
  },
  {
    type: "text" as const,
    question: "Describe your vision.",
    placeholder: "Tell us what you're building, what feeling you want visitors to have, what inspires you — anything goes...",
    ack: "Love it. Almost there.",
  },
  {
    type: "choice" as const,
    question: "Do you currently have a website?",
    options: ["Yes — needs a full redesign", "No — starting from scratch", "Yes — just needs a 3D upgrade", "Have one but it's outdated"],
    ack: "Got it.",
  },
  {
    type: "choice" as const,
    question: "What's your ideal timeline?",
    options: ["ASAP — under 2 weeks", "About 1 month", "2–3 months", "Flexible"],
    ack: "Noted.",
  },
  {
    type: "choice" as const,
    question: "What's your budget range?",
    options: ["Under £1,000", "£1,000–£3,000", "£3,000–£10,000", "£10,000+", "Let's discuss"],
    ack: "Understood. Last step.",
  },
];

// Brand Accent Color
const ACCENT = "#94A3B8"; // Brand Color for auto

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AutoPage() {
  // Hero Animation Logic
  const containerRef = useRef(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [currentFrame, setCurrentFrame] = useState(1);

  // 1. PRELOAD 60 FRAMES (Super Smooth Scrubbing)
  useEffect(() => {
    const preloadImages = () => {
      const loadedImages: HTMLImageElement[] = [];
      for (let i = 1; i <= 60; i++) {
        const img = new Image();
        img.src = `/frames/auto/${i}.webp`;
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };
    preloadImages();
  }, []);

  // 2. SCROLL ANIMATION LOGIC
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll to Frame Index (1 to 60) across 80% of the 200vh section
  const frameIndex = useTransform(scrollYProgress, [0, 0.8], [1, 60]);

  useMotionValueEvent(frameIndex, "change", (latest: number) => {
    setCurrentFrame(Math.round(latest));
  });

  // Map scroll to Text UI (Fades out early)
  const textOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const scrollIconOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  // Quiz State (From Spline Page)
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(STEPS.length).fill(""));
  const [selected, setSelected] = useState("");
  const [showAck, setShowAck] = useState(false);
  const [ackMessage, setAckMessage] = useState("");
  const [advancing, setAdvancing] = useState(false);

  // Contact fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [hasWhatsapp, setHasWhatsapp] = useState<"yes" | "no" | "">("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = STEPS.length + 1;
  const progress = Math.round((quizStep / totalSteps) * 100);

  const triggerAckAndAdvance = (value: string) => {
    const step = STEPS[quizStep];
    const newAnswers = [...answers];
    newAnswers[quizStep] = value;
    setAnswers(newAnswers);
    setAckMessage(step.ack);
    setShowAck(true);
    setAdvancing(true);
    setTimeout(() => {
      setShowAck(false);
      setSelected("");
      setQuizStep((s) => s + 1);
      setAdvancing(false);
    }, 1000);
  };

  const handleChoiceClick = (option: string) => {
    if (advancing) return;
    setSelected(option);
    triggerAckAndAdvance(option);
  };

  const handleTextContinue = () => {
    if (!selected.trim() || advancing) return;
    triggerAckAndAdvance(selected);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, hasWhatsapp, answers }),
      });
    } catch {
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const goBack = () => {
    if (advancing) return;
    setSelected(quizStep === STEPS.length ? "" : answers[quizStep - 1]);
    setQuizStep((s) => s - 1);
  };

  return (
    <main className="bg-black text-white selection:bg-[#94A3B8] selection:text-black min-h-screen" style={{ margin: 0, padding: 0 }}>
      
      {/* ── HYBRID HERO (200vh Smooth Scroll Animation Sequence) ── */}
      <section ref={containerRef} className="relative h-[200vh] bg-black">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          
          {/* Background Image Sequence */}
          <div className="absolute inset-0 w-full h-full z-0 opacity-50">
             <img
               src={`/frames/auto/${currentFrame}.webp`}
               alt="Video Frame Animation"
               className="w-full h-full object-cover transition-transform duration-100"
             />
             {/* Gradient Overlay */}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black z-10" />
          </div>

          {/* Hero Content Wrapper */}
          <div className="relative z-20 w-full h-full flex items-center justify-center">
            {/* Pinned Nav */}
            <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-6 md:px-12 py-8 pointer-events-none">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="pointer-events-auto">
                <span className="text-white font-black text-xl tracking-tighter">NATZAK</span>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex items-center gap-8 pointer-events-auto">
                <a href="#features" className="hidden md:block text-[10px] font-bold tracking-[0.3em] uppercase text-white hover:text-[#94A3B8] transition-colors">Features</a>
                <a href="#build" className="bg-[#94A3B8] text-black font-black italic uppercase tracking-tighter px-5 py-2.5 text-sm hover:bg-white transition-colors" style={{ boxShadow: "0 0 20px rgba(148,163,184,0.4)" }}>Get Started →</a>
              </motion.div>
            </nav>

            {/* Fading Hero Text */}
            <motion.div
              style={{ opacity: textOpacity }}
              className="text-center px-4"
            >
              <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase leading-[0.9]">
                We build the coolest <br />
                <span className="text-[#94A3B8]">3D Websites</span>
              </h1>
            </motion.div>

            {/* Fading Scroll Indicator — Fades out instantly so it doesn't overlap Features! */}
            <motion.div 
              style={{ opacity: scrollIconOpacity }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
              <span className="text-[9px] font-bold tracking-[0.4em] uppercase text-[#94A3B8]/70">Scroll</span>
              <motion.div className="w-px h-8 bg-gradient-to-b from-[#38BDF8] to-transparent" animate={{ scaleY: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} style={{ originY: 0 }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="relative z-30 bg-black py-32 md:py-40 px-6 md:px-20 border-t border-zinc-900">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <p className="text-[#94A3B8] text-xs font-bold tracking-[0.3em] uppercase mb-6">Why NATZAK</p>
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9]">
            Not a website.<br />
            <span className="text-[#94A3B8]">An experience.</span>
          </h2>
        </motion.div>

        {/* Note: The FeaturesComponent might be using hardcoded #00D4CC colors internally depending on how it's built, 
            but for layout purposes it sits perfectly here. Feel free to inject CSS variables if needed. */}
        <div style={{ "--brand-color": ACCENT } as React.CSSProperties}>
           <FeaturesSectionWithHoverEffects />
        </div>

        {/* Stat pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap gap-4 mt-4"
        >
          {[
            { val: "0", label: "Annual Subscriptions" },
            { val: "∞", label: "Scalability" },
            { val: "100%", label: "Ownership" },
            { val: "Free", label: "Hosting & Domain" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3 border border-zinc-800 px-4 py-2 hover:border-[#94A3B8] transition-colors">
              <span className="text-[#94A3B8] font-black text-base italic">{s.val}</span>
              <span className="text-white text-[10px] uppercase tracking-wider font-bold">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── QUIZ / CONTACT ── */}
      <section id="build" className="w-full border-t border-zinc-900 py-32 md:py-40 bg-black">
        <div className="max-w-4xl mx-auto px-6 md:px-12">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <p className="text-[#94A3B8] text-xs font-bold tracking-[0.3em] uppercase mb-6">Start Here</p>
            <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9]">
              Let&apos;s build<br />
              <span className="text-[#94A3B8]">your vision.</span>
            </h2>
            <p className="text-white text-base mt-6 max-w-lg mx-auto leading-relaxed">
              Seven questions. That&apos;s all we need to understand your project and come back with a plan.
            </p>
          </motion.div>

          {/* Quiz card — pulse border */}
          <motion.div
            animate={{
              boxShadow: [
                "0 0 0 1px rgba(148,163,184,0.15), 0 0 60px rgba(148,163,184,0.04)",
                "0 0 0 1px rgba(148,163,184,0.45), 0 0 80px rgba(148,163,184,0.12)",
                "0 0 0 1px rgba(148,163,184,0.15), 0 0 60px rgba(148,163,184,0.04)",
              ],
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full border border-[#94A3B8]/20 bg-zinc-950"
          >
            {/* Progress bar */}
            {!submitted && (
              <div className="border-b border-zinc-900">
                <div className="h-0.5 bg-zinc-900">
                  <motion.div
                    className="h-full bg-[#94A3B8]"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                </div>
                <div className="flex justify-between px-8 py-3">
                  <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#94A3B8]/60">
                    {quizStep < STEPS.length ? `Step ${quizStep + 1} of ${totalSteps}` : "Final step"}
                  </span>
                  <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#94A3B8]">{progress}%</span>
                </div>
              </div>
            )}

            <div className="p-8 md:p-12 min-h-[420px] flex flex-col justify-center">
              <AnimatePresence mode="wait">

                {/* ACK overlay */}
                {showAck && (
                  <motion.div
                    key="ack"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col items-center justify-center gap-4 py-8 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
                      className="w-14 h-14 rounded-full border border-[#94A3B8]/40 bg-[#94A3B8]/10 flex items-center justify-center text-[#94A3B8] text-2xl"
                      style={{ boxShadow: "0 0 30px rgba(148,163,184,0.2)" }}
                    >
                      ✓
                    </motion.div>
                    <p className="text-2xl font-black italic uppercase tracking-tighter text-white">{ackMessage}</p>
                  </motion.div>
                )}

                {/* CHOICE STEP */}
                {!showAck && quizStep < STEPS.length && STEPS[quizStep].type === "choice" && (
                  <motion.div
                    key={`choice-${quizStep}`}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-[#94A3B8] text-[10px] font-black tracking-[0.4em] uppercase mb-4">
                      Question {quizStep + 1}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-8 text-white">
                      {STEPS[quizStep].question}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(STEPS[quizStep] as { options: string[] }).options.map((opt) => (
                        <motion.button
                          key={opt}
                          onClick={() => handleChoiceClick(opt)}
                          whileHover={{ x: 4 }}
                          disabled={advancing}
                          className={`text-left px-5 py-4 border text-xs font-bold uppercase tracking-wide transition-all disabled:cursor-not-allowed ${
                            selected === opt
                              ? "border-[#94A3B8] bg-[#94A3B8]/10 text-[#94A3B8]"
                              : "border-zinc-800 text-white hover:border-[#94A3B8]/40 hover:text-[#94A3B8]"
                          }`}
                        >
                          {selected === opt && <span className="text-[#94A3B8] mr-2">✓</span>}
                          {opt}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* TEXT STEP */}
                {!showAck && quizStep < STEPS.length && STEPS[quizStep].type === "text" && (
                  <motion.div
                    key={`text-${quizStep}`}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-[#94A3B8] text-[10px] font-black tracking-[0.4em] uppercase mb-4">
                      Question {quizStep + 1}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-6 text-white">
                      {STEPS[quizStep].question}
                    </h3>
                    <textarea
                      value={selected}
                      onChange={(e) => setSelected(e.target.value)}
                      placeholder={(STEPS[quizStep] as { placeholder: string }).placeholder}
                      rows={5}
                      className="w-full bg-black border border-zinc-800 focus:border-[#94A3B8] text-white text-sm leading-relaxed p-4 resize-none focus:outline-none transition-colors placeholder:text-white text-opacity-80"
                    />
                    <motion.button
                      onClick={handleTextContinue}
                      disabled={!selected.trim() || advancing}
                      whileHover={selected.trim() ? { scale: 1.01 } : {}}
                      whileTap={selected.trim() ? { scale: 0.99 } : {}}
                      className="mt-4 w-full bg-[#94A3B8] text-black font-black italic uppercase tracking-tighter py-4 text-lg hover:bg-white transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
                      style={selected.trim() ? { boxShadow: "0 0 20px rgba(148,163,184,0.3)" } : {}}
                    >
                      Continue →
                    </motion.button>
                  </motion.div>
                )}

                {/* CONTACT STEP */}
                {!showAck && quizStep === STEPS.length && !submitted && (
                  <motion.div
                    key="contact"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-[#94A3B8] text-[10px] font-black tracking-[0.4em] uppercase mb-4">Final Step</p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-2 text-white">
                      Where should we reach you?
                    </h3>
                    <p className="text-white text-xs uppercase tracking-widest font-bold mb-8">
                      We respond within 24 hours. No spam. Ever.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] text-[#94A3B8] font-bold tracking-widest uppercase">Your Name</label>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="John Smith"
                            className="bg-transparent border-b border-zinc-800 pb-3 focus:outline-none focus:border-[#94A3B8] transition-colors text-white text-sm uppercase placeholder:text-white text-opacity-80"
                          />
                        </div>
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] text-[#94A3B8] font-bold tracking-widest uppercase">Email Address</label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="john@company.com"
                            className="bg-transparent border-b border-zinc-800 pb-3 focus:outline-none focus:border-[#94A3B8] transition-colors text-white text-sm uppercase placeholder:text-white text-opacity-80"
                          />
                        </div>
                      </div>

                      {/* Phone + WhatsApp */}
                      <div className="space-y-4">
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] text-[#94A3B8] font-bold tracking-widest uppercase">
                            Phone Number
                            <span className="text-zinc-600 ml-2 normal-case tracking-normal font-normal">— this is what we&apos;ll use to contact you</span>
                          </label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+44 7700 000000"
                            className="bg-transparent border-b border-zinc-800 pb-3 focus:outline-none focus:border-[#94A3B8] transition-colors text-white text-sm placeholder:text-white text-opacity-80"
                          />
                        </div>

                        {/* WhatsApp question */}
                        {phone.length > 4 && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <p className="text-[10px] text-[#94A3B8] font-bold tracking-widest uppercase mb-3">
                              Does this number have WhatsApp?
                            </p>
                            <div className="flex gap-3">
                              {["yes", "no"].map((val) => (
                                <button
                                  key={val}
                                  type="button"
                                  onClick={() => setHasWhatsapp(val as "yes" | "no")}
                                  className={`px-6 py-2.5 border text-xs font-black uppercase tracking-widest transition-all ${
                                    hasWhatsapp === val
                                      ? "border-[#94A3B8] bg-[#94A3B8]/10 text-[#94A3B8]"
                                      : "border-zinc-800 text-white hover:border-[#94A3B8]/40 hover:text-[#94A3B8]"
                                  }`}
                                >
                                  {val === "yes" ? "✓ Yes" : "✗ No"}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </div>

                      {/* Answer summary */}
                      <div className="border border-zinc-900 bg-black p-5 space-y-2">
                        <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-[#94A3B8]/60 mb-3">Your Answers</p>
                        {STEPS.map((step, i) => (
                          <div key={i} className="flex gap-3 text-xs">
                            <span className="text-[#94A3B8]/40 font-black uppercase tracking-wider flex-shrink-0">0{i + 1}</span>
                            <span className="text-white font-bold uppercase tracking-wide line-clamp-1">{answers[i] || "—"}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="submit"
                        disabled={submitting || !name.trim() || !email.trim() || !phone.trim()}
                        className="w-full bg-[#94A3B8] text-black font-black italic uppercase tracking-tighter py-5 text-xl hover:bg-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{ boxShadow: "0 0 20px rgba(148,163,184,0.3)" }}
                      >
                        {submitting ? "Sending…" : "Send My Brief →"}
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* SUCCESS */}
                {submitted && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.1, bounce: 0.5 }}
                      className="w-20 h-20 bg-[#94A3B8]/10 border border-[#94A3B8]/30 flex items-center justify-center text-3xl mx-auto mb-8 text-[#94A3B8]"
                      style={{ boxShadow: "0 0 40px rgba(148,163,184,0.2)" }}
                    >
                      ✓
                    </motion.div>
                    <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-white mb-3">Brief received.</h3>
                    <p className="text-[#94A3B8] text-xs uppercase tracking-[0.3em] font-bold mb-2">We&apos;ll be in touch within 24 hours.</p>
                    <p className="text-white text-sm leading-relaxed max-w-sm mx-auto">
                      Zaheer will review your brief personally and come back with a plan tailored to your project.
                    </p>
                    <div className="flex items-center justify-center gap-2 mt-6">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#BEF264] animate-pulse" />
                      <span className="text-[9px] font-bold tracking-[0.4em] uppercase text-[#BEF264]/70">oso.ahmed@gmail.com</span>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </motion.div>

          {/* Back button */}
          {quizStep > 0 && !submitted && !showAck && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={goBack}
              className="mt-4 text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-600 hover:text-[#94A3B8] transition-colors mx-auto block"
            >
              ← Back
            </motion.button>
          )}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-32 md:py-40 bg-black border-t border-zinc-900">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="px-6 md:px-20 mb-16"
        >
          <p className="text-[#94A3B8] text-xs font-bold tracking-[0.3em] uppercase mb-6">Client Results</p>
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9]">
            Clients who<br />
            <span className="text-[#94A3B8]">never went back.</span>
          </h2>
        </motion.div>
        
        {/* We reuse the ScrollingTestimonials. 
            Note: If it has hardcoded #00D4CC, it'll still look okay alongside the blue, 
            but using CSS variables `--brand-color` inside globals.css or adapting the component is better long-term. */}
        <div style={{ "--brand-color": ACCENT } as React.CSSProperties}>
          <ScrollingTestimonials />
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-16 px-6 md:px-20 bg-black border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-6 text-[10px] font-bold tracking-[0.3em] uppercase text-white">
          <span className="text-[#94A3B8] font-black text-lg tracking-tighter">NATZAK</span>
          <span className="text-zinc-800">·</span>
          <a href="#features" className="hover:text-[#94A3B8] transition-colors">Features</a>
          <span className="text-zinc-800">·</span>
          <a href="#build" className="hover:text-[#94A3B8] transition-colors">Get Started</a>
        </div>
        <div className="flex items-center gap-6 text-[10px] font-bold tracking-[0.3em] uppercase text-[#94A3B8]/70">
          <span>Spline 3D</span>
          <span className="text-zinc-800">·</span>
          <span>Next.js</span>
        </div>
        <p className="text-[10px] tracking-[0.4em] text-[#94A3B8]/50 uppercase">© NEXUS DATA — 2026</p>
      </footer>
    </main>
  );
}
