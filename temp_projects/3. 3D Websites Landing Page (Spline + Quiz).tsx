"use client";
// ─────────────────────────────────────────────────────────────────────────────
// PROJECT:  NATZAK 3D Websites — Landing Page
// STACK:    Next.js 14 · Spline 3D Viewer · Framer Motion · Tailwind · Resend
// SECTIONS: Hero (Spline globe) · Features (6 rows) · Multi-step Quiz Form · Footer
// PALETTE:  Black #000 · Teal #00D4CC · Lime #BEF264 (accent) · White #FFF
// EMAIL:    Resend → oso.ahmed@gmail.com  (API route at /api/contact/route.ts)
// FULL PROJECT AT: Desktop/natzak-3d-websites
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

// ─── Spline custom element type declaration ───────────────────────────────────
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
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://unpkg.com/@splinetool/viewer@1.12.69/build/spline-viewer.js";
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);

  return (
    <spline-viewer
      url="https://prod.spline.design/k4eZimjKVc29n6Hg/scene.splinecode"
      loading-anim-type="none"
      style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}
    />
  );
}

// ─── Features ────────────────────────────────────────────────────────────────

const FEATURES = [
  { num: "01", title: "Zero Subscription Setup", body: "No monthly fees. No platform lock-in. No Webflow, Wix, or Squarespace ransom. You pay once, you own it outright — forever." },
  { num: "02", title: "Built to Scale — TBs of Data", body: "Vector store backend underneath every site. Your content, products, documents, and media can scale to terabytes without ever slowing the experience down." },
  { num: "03", title: "Hosting & Domain, Free", body: "We include your domain and hosting in the build. You focus on growing the business. We handle the infrastructure — indefinitely." },
  { num: "04", title: "Marketing Ready From Day One", body: "SEO architecture, analytics, conversion tracking, and social meta — all wired in at build time. Not added as an afterthought six months later." },
  { num: "05", title: "Designed with Neuropsychology", body: "Our 3D environments aren't decoration. They're engineered using how the brain actually processes spatial information — guiding attention, building trust, and converting — without overwhelming." },
  { num: "06", title: "One Build. Permanent Asset.", body: "Subscriptions disappear the moment you stop paying. Your NATZAK site is yours. A permanent digital asset that compounds in value the longer it runs." },
];

// ─── Quiz steps ───────────────────────────────────────────────────────────────

const STEPS = [
  { question: "What type of business is this for?", options: ["Agency", "E-commerce", "Personal Brand", "Startup", "Restaurant & Hospitality", "Other"] },
  { question: "What's the main goal of your website?", options: ["Generate leads", "Showcase my portfolio", "Sell products", "Build brand authority", "Launch a product", "Other"] },
  { question: "Do you currently have a website?", options: ["Yes — needs a full redesign", "No — starting from scratch", "Yes — just needs a 3D upgrade", "Have one but it's outdated"] },
  { question: "What's your ideal timeline?", options: ["ASAP — under 2 weeks", "About 1 month", "2–3 months", "Flexible"] },
  { question: "What's your budget range?", options: ["Under £1,000", "£1,000–£3,000", "£3,000–£10,000", "£10,000+", "Let's discuss"] },
];

// ─── Feature Row ──────────────────────────────────────────────────────────────

function FeatureRow({ feature, index }: { feature: typeof FEATURES[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07, ease: "easeOut" }}
      className="group relative flex flex-col md:flex-row md:items-center gap-4 md:gap-12 border-b border-zinc-900 py-8 cursor-default overflow-hidden"
    >
      <motion.div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#00D4CC]" initial={{ scaleY: 0 }} whileHover={{ scaleY: 1 }} transition={{ duration: 0.2 }} style={{ originY: 0 }} />
      <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[clamp(5rem,10vw,9rem)] font-black italic leading-none select-none pointer-events-none text-zinc-950 group-hover:text-[#00D4CC]/10 transition-colors duration-500">{feature.num}</span>
      <div className="flex-shrink-0 pl-4 md:pl-0"><span className="text-[#00D4CC] text-[10px] font-black tracking-[0.4em] uppercase">{feature.num}</span></div>
      <h3 className="flex-shrink-0 w-full md:w-72 text-xl md:text-2xl font-black italic uppercase tracking-tighter leading-tight group-hover:text-[#00D4CC] transition-colors duration-300 pl-4 md:pl-0">{feature.title}</h3>
      <motion.div className="hidden md:block flex-shrink-0 h-px bg-zinc-800 group-hover:bg-[#00D4CC]/30 transition-colors duration-300" initial={{ width: 0 }} animate={inView ? { width: 40 } : {}} transition={{ duration: 0.4, delay: index * 0.07 + 0.3 }} />
      <p className="text-white text-sm leading-relaxed max-w-xl pl-4 md:pl-0 relative z-10">{feature.body}</p>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Page() {
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(STEPS.length).fill(""));
  const [selected, setSelected] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
      setSubmitted(true);
      setQuizStep(6);
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-black text-white min-h-screen selection:bg-[#00D4CC] selection:text-black">

      {/* ── HERO ── */}
      <section className="relative h-screen w-full overflow-hidden">
        <SplineHero />
        <nav className="absolute top-0 left-0 w-full z-20 flex items-center justify-between px-6 md:px-12 py-8 pointer-events-none">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="pointer-events-auto">
            <span className="text-white font-black text-xl tracking-tighter">NATZAK</span>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex items-center gap-8 pointer-events-auto">
            <a href="#features" className="hidden md:block text-[10px] font-bold tracking-[0.3em] uppercase text-white hover:text-[#00D4CC] transition-colors">Features</a>
            <a href="#build" className="bg-[#00D4CC] text-black font-black italic uppercase tracking-tighter px-5 py-2.5 text-sm hover:bg-white transition-colors" style={{ boxShadow: "0 0 20px rgba(0,212,204,0.4)" }}>Get Started →</a>
          </motion.div>
        </nav>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
          <span className="text-[9px] font-bold tracking-[0.4em] uppercase text-[#00D4CC]/70">Scroll</span>
          <motion.div className="w-px h-8 bg-gradient-to-b from-[#00D4CC] to-transparent" animate={{ scaleY: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} style={{ originY: 0 }} />
        </motion.div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-32 md:py-40 px-6 md:px-20 border-t border-zinc-900">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-16">
          <p className="text-[#00D4CC] text-xs font-bold tracking-[0.3em] uppercase mb-6">Why NATZAK</p>
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9]">
            Not a website.<br /><span className="text-[#00D4CC]">An experience.</span>
          </h2>
        </motion.div>
        <div>{FEATURES.map((f, i) => <FeatureRow key={f.num} feature={f} index={i} />)}</div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-wrap gap-4 mt-16">
          {[{ val: "0", label: "Annual Subscriptions" }, { val: "∞", label: "Scalability" }, { val: "100%", label: "Ownership" }, { val: "Free", label: "Hosting & Domain" }].map((s) => (
            <div key={s.label} className="flex items-center gap-3 border border-zinc-800 px-4 py-2">
              <span className="text-[#00D4CC] font-black text-base italic">{s.val}</span>
              <span className="text-white text-[10px] uppercase tracking-wider font-bold">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── QUIZ ── */}
      <section id="build" className="py-32 md:py-40 px-6 md:px-20 border-t border-zinc-900">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-16">
          <p className="text-[#00D4CC] text-xs font-bold tracking-[0.3em] uppercase mb-6">Start Here</p>
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9]">
            Let&apos;s build<br /><span className="text-[#00D4CC]">your vision.</span>
          </h2>
          <p className="text-white text-base mt-6 max-w-lg leading-relaxed">Six questions. That&apos;s all we need to understand your project and come back to you with a plan.</p>
        </motion.div>

        <div className="max-w-2xl">
          <div className="border border-zinc-800 bg-zinc-950" style={{ boxShadow: "0 0 60px rgba(0,212,204,0.05)" }}>
            {quizStep < 6 && (
              <div className="border-b border-zinc-800">
                <div className="h-0.5 bg-zinc-900">
                  <motion.div className="h-full bg-[#00D4CC]" animate={{ width: `${progress}%` }} transition={{ duration: 0.4, ease: "easeOut" }} />
                </div>
                <div className="flex justify-between px-6 py-3">
                  <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#00D4CC]/70">{quizStep < STEPS.length ? `Step ${quizStep + 1} of ${totalSteps}` : "Almost done"}</span>
                  <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#00D4CC]">{progress}%</span>
                </div>
              </div>
            )}

            <div className="p-8 md:p-10">
              <AnimatePresence mode="wait">
                {quizStep < STEPS.length && (
                  <motion.div key={`step-${quizStep}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-[#00D4CC] text-[10px] font-black tracking-[0.4em] uppercase mb-4">Question {quizStep + 1}</p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-8 text-white">{STEPS[quizStep].question}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {STEPS[quizStep].options.map((opt) => (
                        <motion.button key={opt} onClick={() => setSelected(opt)} whileHover={{ x: 4 }}
                          className={`text-left px-4 py-3 border text-xs font-bold uppercase tracking-wide transition-all ${selected === opt ? "border-[#00D4CC] bg-[#00D4CC]/10 text-[#00D4CC]" : "border-zinc-800 text-white hover:border-[#00D4CC]/40 hover:text-[#00D4CC]"}`}>
                          {selected === opt && <span className="text-[#00D4CC] mr-2">✓</span>}{opt}
                        </motion.button>
                      ))}
                    </div>
                    <motion.button onClick={handleNext} disabled={!selected} whileHover={selected ? { scale: 1.01 } : {}} whileTap={selected ? { scale: 0.99 } : {}}
                      className="mt-8 w-full bg-[#00D4CC] text-black font-black italic uppercase tracking-tighter py-4 text-lg hover:bg-white transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
                      style={selected ? { boxShadow: "0 0 20px rgba(0,212,204,0.3)" } : {}}>
                      Continue →
                    </motion.button>
                  </motion.div>
                )}

                {quizStep === STEPS.length && !submitted && (
                  <motion.div key="contact" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-[#00D4CC] text-[10px] font-black tracking-[0.4em] uppercase mb-4">Final Step</p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-2 text-white">Where should we reach you?</h3>
                    <p className="text-white text-xs uppercase tracking-widest font-bold mb-8">We respond within 24 hours. No spam. Ever.</p>
                    <form onSubmit={handleSubmit}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] text-[#00D4CC] font-bold tracking-widest uppercase">Your Name</label>
                          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Smith" className="bg-transparent border-b border-zinc-800 pb-3 focus:outline-none focus:border-[#00D4CC] transition-colors text-white text-sm uppercase placeholder:text-zinc-700" />
                        </div>
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] text-[#00D4CC] font-bold tracking-widest uppercase">Email Address</label>
                          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@company.com" className="bg-transparent border-b border-zinc-800 pb-3 focus:outline-none focus:border-[#00D4CC] transition-colors text-white text-sm uppercase placeholder:text-zinc-700" />
                        </div>
                      </div>
                      <div className="border border-zinc-800 bg-black p-4 mb-8 space-y-2">
                        <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-[#00D4CC]/70 mb-3">Your Answers</p>
                        {STEPS.map((_, i) => (
                          <div key={i} className="flex gap-3 text-xs">
                            <span className="text-[#00D4CC]/50 font-black uppercase tracking-wider flex-shrink-0">0{i + 1}</span>
                            <span className="text-white font-bold uppercase tracking-wide">{answers[i] || "—"}</span>
                          </div>
                        ))}
                      </div>
                      <button type="submit" disabled={submitting || !name.trim() || !email.trim()}
                        className="w-full bg-[#00D4CC] text-black font-black italic uppercase tracking-tighter py-4 text-lg hover:bg-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{ boxShadow: "0 0 20px rgba(0,212,204,0.3)" }}>
                        {submitting ? "Sending…" : "Send My Brief →"}
                      </button>
                    </form>
                  </motion.div>
                )}

                {quizStep === 6 && (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1, bounce: 0.5 }}
                      className="w-20 h-20 bg-[#00D4CC]/10 border border-[#00D4CC]/30 flex items-center justify-center text-3xl mx-auto mb-8"
                      style={{ boxShadow: "0 0 40px rgba(0,212,204,0.2)" }}>✓</motion.div>
                    <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-white mb-3">Brief received.</h3>
                    <p className="text-[#00D4CC] text-xs uppercase tracking-[0.3em] font-bold mb-2">We&apos;ll be in touch within 24 hours.</p>
                    <p className="text-white text-sm leading-relaxed max-w-sm mx-auto">Zaheer will review your brief personally and come back with a plan tailored to your project.</p>
                    <div className="flex items-center justify-center gap-2 mt-6">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#BEF264] animate-pulse" />
                      <span className="text-[9px] font-bold tracking-[0.4em] uppercase text-[#BEF264]/70">oso.ahmed@gmail.com</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {quizStep > 0 && quizStep < 6 && (
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              onClick={() => { setSelected(quizStep === STEPS.length ? "" : answers[quizStep - 1]); setQuizStep((s) => s - 1); }}
              className="mt-4 text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-600 hover:text-[#00D4CC] transition-colors">
              ← Back
            </motion.button>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-16 px-6 md:px-20 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-6 text-[10px] font-bold tracking-[0.3em] uppercase text-white">
          <span className="text-[#00D4CC] font-black text-lg tracking-tighter">NATZAK</span>
          <span className="text-zinc-800">·</span>
          <a href="#features" className="hover:text-[#00D4CC] transition-colors">Features</a>
          <span className="text-zinc-800">·</span>
          <a href="#build" className="hover:text-[#00D4CC] transition-colors">Get Started</a>
        </div>
        <div className="flex items-center gap-6 text-[10px] font-bold tracking-[0.3em] uppercase text-[#00D4CC]/70">
          <span>Spline 3D</span><span className="text-zinc-800">·</span>
          <span>Next.js</span><span className="text-zinc-800">·</span>
          <span>Vercel</span><span className="text-zinc-800">·</span>
          <span>Neuropsychology</span>
        </div>
        <p className="text-[10px] tracking-[0.4em] text-[#00D4CC]/50 uppercase">© NATZAK — 2026</p>
      </footer>
    </main>
  );
}
