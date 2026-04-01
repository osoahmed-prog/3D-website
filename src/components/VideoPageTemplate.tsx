"use client";
import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Testimonials from "./Testimonials";
import { Logos3 } from "@/components/Logos3";
import { SkillMarquee } from "@/components/SkillMarquee";

const FEATURES = [
  { num: "01", title: "Immersive 3D Environments", body: "Not decoration — engineered spatial experiences that guide attention, build trust, and convert visitors into customers without friction." },
  { num: "02", title: "Zero Subscription Setup", body: "No monthly fees. No platform lock-in. You pay once and own it outright — forever. A permanent digital asset, not a rental." },
  { num: "03", title: "Hosting & Domain, Free", body: "We include your domain and hosting in the build. You focus on growing the business. We handle the infrastructure — indefinitely." },
  { num: "04", title: "Marketing Ready From Day One", body: "SEO architecture, analytics, conversion tracking, and social meta — all wired in at build time, not added as an afterthought." },
  { num: "05", title: "Customised to Your Brand", body: "Every Spline scene is built from scratch to match your brand identity. No generic templates. No off-the-shelf 3D." },
  { num: "06", title: "Scales to TBs of Data", body: "Vector store backend underneath every site. Your content, products, and media can scale to terabytes without slowing the experience down." },
];

const STEPS = [
  { question: "What type of business is this for?", options: ["Agency", "E-commerce", "Personal Brand", "Startup", "Restaurant & Hospitality", "Other"] },
  { question: "What's the main goal of your website?", options: ["Generate leads", "Showcase my portfolio", "Sell products", "Build brand authority", "Launch a product", "Other"] },
  { question: "Do you currently have a website?", options: ["Yes — needs a full redesign", "No — starting from scratch", "Yes — just needs a 3D upgrade", "Have one but it's outdated"] },
  { question: "What's your ideal timeline?", options: ["ASAP — under 2 weeks", "About 1 month", "2–3 months", "Flexible"] },
  { question: "What's your budget range?", options: ["Under £1,000", "£1,000–£3,000", "£3,000–£10,000", "£10,000+", "Let's discuss"] },
];

export default function VideoPageTemplate({ 
  frameSequenceDir,
  frameCount,
  themeColor, 
  titlePrefix, 
  titleSuffix 
}: { 
  frameSequenceDir: string;
  frameCount: number;
  themeColor: string; 
  titlePrefix: string; 
  titleSuffix: string; 
}) {
  const BG = "#000000";
  const TEXT = "#ffffff";
  const BORDER = "#1a1a1a";
  const MUTED = "#888888";

  // SCROLL-LINKED KEYFRAME SEQUENCE
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [currentFrame, setCurrentFrame] = useState(1);

  useEffect(() => {
    const preloadImages = () => {
      const loadedImages: HTMLImageElement[] = [];
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = `${frameSequenceDir}/${i}.webp`;
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };
    preloadImages();
  }, [frameSequenceDir, frameCount]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    // Avoid dropping beyond 1 to frameCount
    const frame = Math.max(1, Math.min(frameCount, Math.round(latest)));
    setCurrentFrame(frame);
  });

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

      {/* ── HERO SCROLL SEQUENCE (300VH CONTAINER) ── */}
      <div ref={containerRef} className="relative h-[300vh] w-full z-0">
        <section className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-black">
          
          <img 
            src={`${frameSequenceDir}/${currentFrame}.webp`}
            alt="Hero Sequence Frame"
            className="absolute inset-0 w-full h-full object-cover opacity-70 pointer-events-none transition-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black z-10 pointer-events-none" />
          
          <nav className="absolute top-0 left-0 w-full z-20 flex items-center justify-between px-6 md:px-12 py-8 pointer-events-none">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="pointer-events-auto">
              <span className="font-black text-xl tracking-tighter" style={{ color: TEXT }}>NATZAK</span>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex items-center gap-8 pointer-events-auto">
              <a href="/" className="font-black italic uppercase tracking-tighter px-5 py-2.5 text-sm transition-colors hover:opacity-90 cursor-pointer" style={{ background: themeColor, color: "#000", boxShadow: `0 0 20px ${themeColor}55` }}>Return Home</a>
            </motion.div>
          </nav>

          <div className="relative z-20 text-center px-4 mt-20">
            <div className="relative z-20 text-center px-4 mt-16 pointer-events-none">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-6">
                <span className="pill-accent" style={{ borderColor: `${themeColor}80`, color: themeColor, boxShadow: `0 0 15px ${themeColor}60` }}>
                  <span className="dot-live" style={{ background: themeColor, boxShadow: `0 0 8px ${themeColor}` }} />
                  AVAILABLE FOR WORK
                </span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }} className="text-[clamp(3.5rem,8vw,7rem)] font-black uppercase tracking-tighter leading-[0.9]" style={{ color: TEXT }}>
                {titlePrefix}<br /><span style={{ color: themeColor }}>{titleSuffix}.</span>
              </motion.h1>
            </div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }} className="flex flex-col items-center gap-2 mt-20">
              <span className="text-[9px] font-bold tracking-[0.4em] uppercase" style={{ color: `${themeColor}88` }}>Scroll Through Frame</span>
              <motion.div
                className="w-px h-12"
                style={{ background: `linear-gradient(to bottom, ${themeColor}, transparent)`, originY: 0 }}
                animate={{ scaleY: [1, 0.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </section>
      </div>

      {/* ── CONTENT CONTAINER (SLIDES UP AFTER HERO SEQUENCE) ── */}
      <div className="relative z-20 bg-black">
      
      {/* ── LOGOS ── */}
      <div className="relative z-10 pt-20 pb-10" style={{ borderTop: `1px solid ${BORDER}` }}>
        <Logos3 themeColor={themeColor} bgHex={BG} textColor={TEXT} />
      </div>

      {/* ── FEATURES (GRID LAYOUT) ── */}
      <section id="features" className="py-24 md:py-32 px-6 md:px-20" style={{ borderTop: `1px solid ${BORDER}` }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-16">
          <div className="mb-6 flex">
            <span className="pill-accent" style={{ borderColor: `${themeColor}80`, color: themeColor, boxShadow: `0 0 15px ${themeColor}60` }}>Why NATZAK</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.95]" style={{ color: TEXT }}>
            Not a website.<br /><span style={{ color: themeColor }}>An experience.</span>
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div key={f.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group p-10 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.05)] cursor-pointer overflow-hidden relative" style={{ borderColor: BORDER, background: "#050505" }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundImage: `linear-gradient(to bottom right, ${themeColor}15, transparent)` }} />
              <span className="relative z-10 text-xl font-bold transition-colors" style={{ color: `${themeColor}40` }}>{f.num}</span>
              <h3 className="relative z-10 text-xl md:text-2xl font-bold tracking-tight mt-6 mb-4 transition-colors text-white/90 group-hover:text-white">{f.title}</h3>
              <p className="relative z-10 text-sm md:text-base leading-relaxed" style={{ color: MUTED }}>{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SKILL MARQUEE ── */}
      <div className="relative z-10 pb-12 pt-24 text-center">
        <div className="mb-2 flex justify-center">
          <span className="pill-accent" style={{ borderColor: `${themeColor}80`, color: themeColor, boxShadow: `0 0 15px ${themeColor}60` }}>Things I Specialize In</span>
        </div>
        <SkillMarquee bgHex={BG} textColor={TEXT} />
      </div>

      {/* ── QUIZ (CENTERED & PULSING) ── */}
      <section id="build" className="py-32 md:py-40 px-6 md:px-20 flex flex-col items-center justify-center text-center" style={{ borderTop: `1px solid ${BORDER}` }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-16">
          <div className="mb-6 flex justify-center">
            <span className="pill-accent" style={{ borderColor: `${themeColor}80`, color: themeColor, boxShadow: `0 0 15px ${themeColor}60` }}>Start Here</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]" style={{ color: TEXT }}>
            Let&apos;s build<br /><span style={{ color: themeColor }}>your vision.</span>
          </h2>
          <p className="text-base mt-6 max-w-lg mx-auto leading-relaxed" style={{ color: MUTED }}>Six questions. That&apos;s all we need to understand your project and come back with a plan.</p>
        </motion.div>

        <motion.div 
           className="w-full max-w-3xl"
           animate={{ scale: [1, 1.01, 1] }} 
           transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div style={{ border: `1px solid ${BORDER}`, background: "#0a0a0a", boxShadow: `0 0 60px ${themeColor}20`, textAlign: "left" }}>
            {quizStep < 6 && (
              <div style={{ borderBottom: `1px solid ${BORDER}` }}>
                <div className="h-0.5" style={{ background: "#111" }}>
                  <motion.div className="h-full" style={{ background: themeColor }} animate={{ width: `${progress}%` }} transition={{ duration: 0.4, ease: "easeOut" }} />
                </div>
                <div className="flex justify-between px-6 py-3">
                  <span className="text-[9px] font-bold tracking-[0.3em] uppercase" style={{ color: `${themeColor}88` }}>{quizStep < STEPS.length ? `Step ${quizStep + 1} of ${totalSteps}` : "Almost done"}</span>
                  <span className="text-[9px] font-bold tracking-[0.3em] uppercase" style={{ color: themeColor }}>{progress}%</span>
                </div>
              </div>
            )}
            <div className="p-8 md:p-10">
              <AnimatePresence mode="wait">
                {quizStep < STEPS.length && (
                  <motion.div key={`step-${quizStep}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-[10px] font-black tracking-[0.4em] uppercase mb-4" style={{ color: themeColor }}>Question {quizStep + 1}</p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-8" style={{ color: TEXT }}>{STEPS[quizStep].question}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {STEPS[quizStep].options.map((opt) => (
                        <motion.button key={opt} onClick={() => setSelected(opt)} whileHover={{ x: 4 }}
                          className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wide transition-all"
                          style={selected === opt
                            ? { border: `1px solid ${themeColor}`, background: `${themeColor}18`, color: themeColor }
                            : { border: `1px solid ${BORDER}`, color: TEXT }}>
                          {selected === opt && <span className="mr-2" style={{ color: themeColor }}>✓</span>}{opt}
                        </motion.button>
                      ))}
                    </div>
                    <motion.button onClick={handleNext} disabled={!selected}
                      whileHover={selected ? { scale: 1.01 } : {}} whileTap={selected ? { scale: 0.99 } : {}}
                      className="mt-8 w-full font-black italic uppercase tracking-tighter py-4 text-lg transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
                      style={{ background: themeColor, color: "#000", boxShadow: selected ? `0 0 20px ${themeColor}44` : "none" }}>
                      Continue →
                    </motion.button>
                  </motion.div>
                )}

                {quizStep === STEPS.length && (
                  <motion.div key="contact" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-[10px] font-black tracking-[0.4em] uppercase mb-4" style={{ color: themeColor }}>Final Step</p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-2" style={{ color: TEXT }}>Where should we reach you?</h3>
                    <p className="text-xs uppercase tracking-widest font-bold mb-8" style={{ color: MUTED }}>We respond within 24 hours. No spam. Ever.</p>
                    <form onSubmit={handleSubmit}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] font-bold tracking-widest uppercase" style={{ color: themeColor }}>Your Name</label>
                          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Smith"
                            className="bg-transparent pb-3 focus:outline-none text-sm uppercase placeholder:opacity-30"
                            style={{ borderBottom: `1px solid ${BORDER}`, color: TEXT }} />
                        </div>
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] font-bold tracking-widest uppercase" style={{ color: themeColor }}>Email Address</label>
                          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@company.com"
                            className="bg-transparent pb-3 focus:outline-none text-sm uppercase placeholder:opacity-30"
                            style={{ borderBottom: `1px solid ${BORDER}`, color: TEXT }} />
                        </div>
                      </div>
                      <div className="p-4 mb-8 space-y-2" style={{ border: `1px solid ${BORDER}`, background: BG }}>
                        <p className="text-[9px] font-bold tracking-[0.35em] uppercase mb-3" style={{ color: `${themeColor}88` }}>Your Answers</p>
                        {STEPS.map((_, i) => (
                          <div key={i} className="flex gap-3 text-xs">
                            <span className="font-black uppercase tracking-wider flex-shrink-0" style={{ color: `${themeColor}66` }}>0{i + 1}</span>
                            <span className="font-bold uppercase tracking-wide" style={{ color: TEXT }}>{answers[i] || "—"}</span>
                          </div>
                        ))}
                      </div>
                      <button type="submit" disabled={submitting || !name.trim() || !email.trim()}
                        className="w-full font-black italic uppercase tracking-tighter py-4 text-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{ background: themeColor, color: "#000", boxShadow: `0 0 20px ${themeColor}44` }}>
                        {submitting ? "Sending…" : "Send My Brief →"}
                      </button>
                    </form>
                  </motion.div>
                )}

                {quizStep === 6 && (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1, bounce: 0.5 }}
                      className="w-20 h-20 flex items-center justify-center text-3xl mx-auto mb-8"
                      style={{ background: `${themeColor}18`, border: `1px solid ${themeColor}44`, boxShadow: `0 0 40px ${themeColor}22` }}>✓</motion.div>
                    <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter mb-3" style={{ color: TEXT }}>Brief received.</h3>
                    <p className="text-xs uppercase tracking-[0.3em] font-bold mb-2" style={{ color: themeColor }}>We&apos;ll be in touch within 24 hours.</p>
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

      {/* ── TESTIMONIALS ── */}
      <div style={{ borderTop: `1px solid ${BORDER}` }}>
        <Testimonials themeColor={themeColor} wrapperBg={BG} cardBgClass="bg-[#0a0a0a]" borderClass="border-[#1a1a1a]" textClass="text-[#888888]" mutedClass="text-[#666666]" />
      </div>

      {/* ── FOOTER ── */}
      <footer className="py-16 px-6 md:px-20 flex flex-col md:flex-row justify-between items-center gap-6" style={{ borderTop: `1px solid ${BORDER}` }}>
        <p className="text-[10px] tracking-[0.4em] uppercase" style={{ color: `${themeColor}66` }}>© NATZAK — 2026</p>
      </footer>
      </div>
    </main>
  );
}
