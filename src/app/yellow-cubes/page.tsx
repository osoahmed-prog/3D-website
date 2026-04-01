"use client";
// ─────────────────────────────────────────────────────────────────────────────
// PROJECT:  NATZAK 3D Websites — Landing Page 1 (Yellow Cubes)
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Testimonials from "@/components/Testimonials";
import { Logos3 } from "@/components/Logos3";
import { SkillMarquee } from "@/components/SkillMarquee";

const ACCENT = "#C9A227";
const BG = "#f2f0eb";
const TEXT = "#0a0a0a";
const BORDER = "#d8d3c8";
const MUTED = "#ffffff";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "spline-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { url?: string; "loading-anim-type"?: string },
        HTMLElement
      >;
    }
  }
}

function SplineHero() {
  const splineRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://unpkg.com/@splinetool/viewer@1.12.69/build/spline-viewer.js";
    document.head.appendChild(script);

    const preventScroll = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };
    
    const container = splineRef.current;
    if (container) container.addEventListener("wheel", preventScroll, { passive: false });

    return () => { 
      document.head.removeChild(script); 
      if (container) container.removeEventListener("wheel", preventScroll);
    };
  }, []);
  return (
    <spline-viewer
      ref={splineRef}
      url="https://prod.spline.design/3BmG3QMbUTEVEeFy/scene.splinecode"
      loading-anim-type="none"
      style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}
    />
  );
}

const FEATURES = [
  { num: "01", title: "No Subscriptions. Ever.", body: "No Webflow, Wix, or Squarespace ransom. You pay once and own it outright — a permanent digital asset that compounds in value the longer it runs." },
  { num: "02", title: "3D That Stops the Scroll", body: "Your Spline scene is built to match your brand. No generic templates. A custom 3D environment that is uniquely and permanently yours." },
  { num: "03", title: "Hosting & Domain, Free", body: "We include your domain and hosting in the build. You focus on growing the business. We handle the infrastructure — indefinitely." },
  { num: "04", title: "Marketing Ready From Day One", body: "SEO architecture, analytics, conversion tracking, and social meta — all wired in at build time, not bolted on as an afterthought six months later." },
  { num: "05", title: "Designed with Neuropsychology", body: "Our 3D environments are engineered using how the brain processes spatial information — guiding attention, building trust, and converting without overwhelming." },
  { num: "06", title: "One Build. Permanent Asset.", body: "Subscriptions vanish the moment you stop paying. Your NATZAK site is yours — a permanent digital asset that works for you around the clock." },
];

const STEPS = [
  { question: "What type of business is this for?", options: ["Agency", "E-commerce", "Personal Brand", "Startup", "Restaurant & Hospitality", "Other"] },
  { question: "What's the main goal of your website?", options: ["Generate leads", "Showcase my portfolio", "Sell products", "Build brand authority", "Launch a product", "Other"] },
  { question: "Do you currently have a website?", options: ["Yes — needs a full redesign", "No — starting from scratch", "Yes — just needs a 3D upgrade", "Have one but it's outdated"] },
  { question: "What's your ideal timeline?", options: ["ASAP — under 2 weeks", "About 1 month", "2–3 months", "Flexible"] },
  { question: "What's your budget range?", options: ["Under £1,000", "£1,000–£3,000", "£3,000–£10,000", "£10,000+", "Let's discuss"] },
];

export default function Page() {
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(STEPS.length).fill(""));
  const [selected, setSelected] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const totalSteps = STEPS.length + 1;
  const progress = Math.round((quizStep / totalSteps) * 100);

  const handleNext = () => {
    if (!selected) return;
    const newAnswers = [...answers];
    newAnswers[quizStep] = selected;
    setAnswers(newAnswers);
    setSelected("");
    setQuizStep((s) => s + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, answers }),
      });
    } finally {
      setQuizStep(6);
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen" style={{ background: BG, color: TEXT }}>

      {/* ── HERO ── */}
      <section className="relative h-screen w-full overflow-hidden">
        <SplineHero />
        <div style={{ position: "absolute", bottom: "12px", right: "16px", width: "140px", height: "44px", background: "#e5e5e5", zIndex: 50, borderRadius: "8px", boxShadow: "0 0 15px 15px #e5e5e5" }} />
        <nav className="absolute top-0 left-0 w-full z-20 flex items-center justify-between px-6 md:px-12 py-8 pointer-events-none">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="pointer-events-auto">
            <span className="font-black text-xl tracking-tighter" style={{ color: TEXT }}>NATZAK</span>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex items-center gap-8 pointer-events-auto">
            <a href="#features" className="hidden md:block text-[10px] font-bold tracking-[0.3em] uppercase hover:opacity-60 transition-opacity" style={{ color: TEXT }}>Features</a>
            <a href="#build" className="font-black italic uppercase tracking-tighter px-5 py-2.5 text-sm transition-colors hover:opacity-90" style={{ background: ACCENT, color: "#000", boxShadow: `0 0 20px ${ACCENT}55` }}>Get Started →</a>
          </motion.div>
        </nav>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
          <span className="text-[9px] font-bold tracking-[0.4em] uppercase" style={{ color: `${ACCENT}88` }}>Scroll</span>
          <motion.div
            className="w-px h-8"
            style={{ background: `linear-gradient(to bottom, ${ACCENT}, transparent)`, originY: 0 }}
            animate={{ scaleY: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* ── FEATURES (GRID LAYOUT) ── */}
      <section id="features" className="py-24 md:py-32 px-6 md:px-20" style={{ borderTop: `1px solid ${BORDER}` }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-6" style={{ color: ACCENT }}>Why NATZAK</p>
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9]">
            Not a website.<br /><span style={{ color: ACCENT }}>An experience.</span>
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((f, i) => (
            <motion.div key={f.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-8 border transition-all hover:-translate-y-2 hover:shadow-xl" style={{ borderColor: BORDER, background: "#ffffff" }}>
              <span className="text-4xl font-black italic" style={{ color: `${ACCENT}40` }}>{f.num}</span>
              <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter mt-4 mb-3" style={{ color: TEXT }}>{f.title}</h3>
              <p className="text-lg md:text-xl leading-relaxed" style={{ color: MUTED }}>{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <div style={{ borderTop: `1px solid ${BORDER}` }}>
        <Testimonials themeColor={ACCENT} wrapperBg={BG} cardBgClass="bg-white" borderClass="border-[#d8d3c8]" textClass="text-white" mutedClass="text-white" />
      </div>

      {/* ── LOGOS & MARQUEE ── */}
      <div className="relative z-10 w-full">
        <Logos3 themeColor={ACCENT} bgHex={BG} textColor={TEXT} />
        <SkillMarquee bgHex={BG} textColor={TEXT} />
      </div>

      {/* ── QUIZ (CENTERED & PULSING) ── */}
      <section id="build" className="py-32 md:py-40 px-6 md:px-20 flex flex-col items-center justify-center text-center" style={{ borderTop: `1px solid ${BORDER}` }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-6" style={{ color: ACCENT }}>Start Here</p>
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9]">
            Let&apos;s build<br /><span style={{ color: ACCENT }}>your vision.</span>
          </h2>
          <p className="text-lg md:text-xl mt-6 max-w-lg mx-auto leading-relaxed" style={{ color: MUTED }}>Six questions. That&apos;s all we need to understand your project and come back with a plan.</p>
        </motion.div>

        <motion.div 
           className="w-full max-w-3xl"
           animate={{ scale: [1, 1.01, 1] }} 
           transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div style={{ border: `1px solid ${BORDER}`, background: "#fff", boxShadow: `0 0 60px ${ACCENT}20`, textAlign: "left" }}>
            {quizStep < 6 && (
              <div style={{ borderBottom: `1px solid ${BORDER}` }}>
                <div className="h-0.5" style={{ background: "#e8e3d8" }}>
                  <motion.div className="h-full" style={{ background: ACCENT }} animate={{ width: `${progress}%` }} transition={{ duration: 0.4, ease: "easeOut" }} />
                </div>
                <div className="flex justify-between px-6 py-3">
                  <span className="text-[9px] font-bold tracking-[0.3em] uppercase" style={{ color: `${ACCENT}88` }}>{quizStep < STEPS.length ? `Step ${quizStep + 1} of ${totalSteps}` : "Almost done"}</span>
                  <span className="text-[9px] font-bold tracking-[0.3em] uppercase" style={{ color: ACCENT }}>{progress}%</span>
                </div>
              </div>
            )}
            <div className="p-8 md:p-10">
              <AnimatePresence mode="wait">
                {quizStep < STEPS.length && (
                  <motion.div key={`step-${quizStep}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-[10px] font-black tracking-[0.4em] uppercase mb-4" style={{ color: ACCENT }}>Question {quizStep + 1}</p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-8" style={{ color: TEXT }}>{STEPS[quizStep].question}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {STEPS[quizStep].options.map((opt) => (
                        <motion.button key={opt} onClick={() => setSelected(opt)} whileHover={{ x: 4 }}
                          className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wide transition-all"
                          style={selected === opt
                            ? { border: `1px solid ${ACCENT}`, background: `${ACCENT}18`, color: ACCENT }
                            : { border: `1px solid ${BORDER}`, color: TEXT }}>
                          {selected === opt && <span className="mr-2" style={{ color: ACCENT }}>✓</span>}{opt}
                        </motion.button>
                      ))}
                    </div>
                    <motion.button onClick={handleNext} disabled={!selected}
                      whileHover={selected ? { scale: 1.01 } : {}} whileTap={selected ? { scale: 0.99 } : {}}
                      className="mt-8 w-full font-black italic uppercase tracking-tighter py-4 text-lg transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
                      style={{ background: ACCENT, color: "#000", boxShadow: selected ? `0 0 20px ${ACCENT}44` : "none" }}>
                      Continue →
                    </motion.button>
                  </motion.div>
                )}

                {quizStep === STEPS.length && (
                  <motion.div key="contact" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-[10px] font-black tracking-[0.4em] uppercase mb-4" style={{ color: ACCENT }}>Final Step</p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-2" style={{ color: TEXT }}>Where should we reach you?</h3>
                    <p className="text-xs uppercase tracking-widest font-bold mb-8" style={{ color: MUTED }}>We respond within 24 hours. No spam. Ever.</p>
                    <form onSubmit={handleSubmit}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] font-bold tracking-widest uppercase" style={{ color: ACCENT }}>Your Name</label>
                          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Smith"
                            className="bg-transparent pb-3 focus:outline-none text-sm uppercase placeholder:opacity-30"
                            style={{ borderBottom: `1px solid ${BORDER}`, color: TEXT }} />
                        </div>
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] font-bold tracking-widest uppercase" style={{ color: ACCENT }}>Email Address</label>
                          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@company.com"
                            className="bg-transparent pb-3 focus:outline-none text-sm uppercase placeholder:opacity-30"
                            style={{ borderBottom: `1px solid ${BORDER}`, color: TEXT }} />
                        </div>
                      </div>
                      <div className="p-4 mb-8 space-y-2" style={{ border: `1px solid ${BORDER}`, background: BG }}>
                        <p className="text-[9px] font-bold tracking-[0.35em] uppercase mb-3" style={{ color: `${ACCENT}88` }}>Your Answers</p>
                        {STEPS.map((_, i) => (
                          <div key={i} className="flex gap-3 text-xs">
                            <span className="font-black uppercase tracking-wider flex-shrink-0" style={{ color: `${ACCENT}66` }}>0{i + 1}</span>
                            <span className="font-bold uppercase tracking-wide" style={{ color: TEXT }}>{answers[i] || "—"}</span>
                          </div>
                        ))}
                      </div>
                      <button type="submit" disabled={submitting || !name.trim() || !email.trim()}
                        className="w-full font-black italic uppercase tracking-tighter py-4 text-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{ background: ACCENT, color: "#000", boxShadow: `0 0 20px ${ACCENT}44` }}>
                        {submitting ? "Sending…" : "Send My Brief →"}
                      </button>
                    </form>
                  </motion.div>
                )}

                {quizStep === 6 && (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1, bounce: 0.5 }}
                      className="w-20 h-20 flex items-center justify-center text-3xl mx-auto mb-8"
                      style={{ background: `${ACCENT}18`, border: `1px solid ${ACCENT}44`, boxShadow: `0 0 40px ${ACCENT}22` }}>✓</motion.div>
                    <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter mb-3" style={{ color: TEXT }}>Brief received.</h3>
                    <p className="text-xs uppercase tracking-[0.3em] font-bold mb-2" style={{ color: ACCENT }}>We&apos;ll be in touch within 24 hours.</p>
                    <p className="text-sm leading-relaxed max-w-sm mx-auto" style={{ color: MUTED }}>Zaheer will review your brief personally and come back with a plan tailored to your project.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          {quizStep > 0 && quizStep < 6 && (
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              onClick={() => { setSelected(quizStep === STEPS.length ? "" : answers[quizStep - 1]); setQuizStep((s) => s - 1); }}
              className="mt-4 text-[10px] font-bold tracking-[0.3em] uppercase hover:opacity-70 transition-opacity" style={{ color: MUTED }}>
              ← Back
            </motion.button>
          )}
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-16 px-6 md:px-20 flex flex-col md:flex-row justify-between items-center gap-6" style={{ borderTop: `1px solid ${BORDER}` }}>
        <p className="text-[10px] tracking-[0.4em] uppercase" style={{ color: `${ACCENT}66` }}>© NATZAK — 2026</p>
      </footer>
    </main>
  );
}
