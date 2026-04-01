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
import { motion, AnimatePresence, useInView, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { Logos3 } from "@/components/Logos3";
import { SkillMarquee } from "@/components/SkillMarquee";
import Testimonials from "@/components/Testimonials";

// ─── Removed Spline global types and SplineHero in favor of Video Scroll ────────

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

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Page() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [currentFrame, setCurrentFrame] = useState(1);
  const frameCount = 60;

  useEffect(() => {
    const preloadImages = () => {
      const loadedImages: HTMLImageElement[] = [];
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = `/frames/auto/${i}.webp`;
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };
    preloadImages();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const frame = Math.max(1, Math.min(frameCount, Math.round(latest)));
    setCurrentFrame(frame);
  });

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

      {/* ── HERO SCROLL SEQUENCE (300VH CONTAINER) ── */}
      <div ref={containerRef} className="relative h-[300vh] w-full z-0">
        <section className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-black">
          
          {/* Rim Auto Video Frames */}
          <img 
            src={`/frames/auto/${currentFrame}.webp`}
            alt="Hero Sequence Frame"
            className="absolute inset-0 w-full h-full object-cover opacity-70 pointer-events-none transition-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black z-10 pointer-events-none" />
          
          <nav className="absolute top-0 left-0 w-full z-10 flex items-center justify-between px-6 md:px-12 py-5 bg-transparent pointer-events-auto">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <span className="text-white font-black text-xl tracking-tighter">NATZAK</span>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex items-center gap-8">
              <a href="#features" className="hidden md:block text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-400 hover:text-[#00D4CC] transition-colors cursor-pointer">Features</a>
              <a href="#build" className="bg-[#00D4CC] text-black font-black italic uppercase tracking-tighter px-5 py-2.5 text-sm hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all cursor-pointer">Get Started →</a>
            </motion.div>
          </nav>

          <div className="relative z-20 text-center px-4 mt-20 pointer-events-none">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-6">
              <span className="pill-accent">
                <span className="dot-live" />
                AVAILABLE FOR WORK
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }} className="text-[clamp(3.5rem,8vw,7rem)] font-black uppercase tracking-tighter leading-[0.9] text-white">
              Immersive 3D<br /><span className="text-[#00D4CC]">Experiences.</span>
            </motion.h1>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }} className="flex flex-col items-center gap-2 mt-20">
              <span className="text-[9px] font-bold tracking-[0.4em] uppercase text-[#00D4CC]/70">Scroll To Play</span>
              <motion.div
                className="w-px h-12 bg-gradient-to-b from-[#00D4CC] to-transparent"
                style={{ originY: 0 }}
                animate={{ scaleY: [1, 0.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </section>
      </div>

      <div className="relative z-20 bg-black">
        {/* ── SELECTED WORK ── */}
      <section id="work" className="py-32 md:py-40 px-6 md:px-20 border-t border-zinc-900 bg-black">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-16">
          <div className="mb-6 flex">
            <span className="pill-accent">Explore</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
            Selected<br /><span className="text-[#00D4CC]">Work.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "Wave Video Experience", link: "/video-wave", img: "/previews/video-wave.jpg" },
            { title: "Tooth Video Experience", link: "/video-tooth", img: "/previews/video-tooth.jpg" },
            { title: "Flow Video Experience", link: "/video-flow", img: "/previews/video-flow.jpg" },
            { title: "Main Portfolio", link: "https://zaheer-portfolio.vercel.app", img: "/previews/main.jpg", external: true }
          ].map((item, i) => (
            <motion.a 
              key={item.title}
              href={item.link}
              target={item.external ? "_blank" : "_self"}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group block border border-white/5 rounded-2xl bg-zinc-950 overflow-hidden cursor-pointer hover:-translate-y-1 hover:border-[#00D4CC]/50 hover:shadow-[0_10px_40px_-10px_rgba(0,212,204,0.2)] transition-all"
            >
              <div 
                className="aspect-video bg-zinc-900 border-b border-white/5 relative flex items-center justify-center overflow-hidden bg-cover bg-center"
                style={{ backgroundImage: `url(${item.img})` }}
              >
                 <div className="absolute inset-0 bg-black/60 group-hover:bg-black/10 transition-colors z-10" />
              </div>
              <div className="p-8">
                <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors">{item.title}</h3>
                <p className="text-[#00D4CC]/70 group-hover:text-[#00D4CC] text-[10px] font-bold tracking-[0.2em] uppercase mt-3 transition-colors">View Case Study →</p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* ── LOGOS ── */}
      <div className="relative z-10 w-full pt-20 pb-10 bg-black">
        <Logos3 themeColor="#00D4CC" bgHex="#000000" textColor="#ffffff" />
      </div>

      {/* ── FEATURES (GRID LAYOUT) ── */}
      <section id="features" className="py-24 md:py-32 px-6 md:px-20 border-t border-zinc-900 bg-black">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-16">
          <div className="mb-6 flex">
            <span className="pill-accent">Why NATZAK</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.95]">
            Not a website.<br /><span className="text-[#00D4CC]">An experience.</span>
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div key={f.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group p-10 rounded-2xl border border-white/5 bg-gradient-to-br from-zinc-900/50 to-black transition-all duration-300 hover:-translate-y-1 hover:border-[#00D4CC]/30 hover:shadow-[0_10px_40px_-10px_rgba(0,212,204,0.1)] cursor-pointer overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00D4CC]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 text-xl font-bold text-[#00D4CC]/30 transition-colors group-hover:text-[#00D4CC]">{f.num}</span>
              <h3 className="relative z-10 text-xl md:text-2xl font-bold tracking-tight mt-6 mb-4 text-white/90 group-hover:text-white transition-colors">{f.title}</h3>
              <p className="relative z-10 text-sm md:text-base leading-relaxed text-zinc-400">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SKILL MARQUEE ── */}
      <div className="relative z-10 w-full bg-black pb-12 pt-24 text-center">
        <div className="mb-2 flex justify-center">
          <span className="pill-accent">Things I Specialize In</span>
        </div>
        <SkillMarquee bgHex="#000000" textColor="#ffffff" />
      </div>

      {/* ── QUIZ (CENTERED & PULSING) ── */}
      <section id="build" className="py-32 md:py-40 px-6 md:px-20 border-t border-zinc-900 bg-black flex flex-col items-center justify-center text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-16">
          <div className="mb-6 flex justify-center">
            <span className="pill-accent">Start Here</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
            Let&apos;s build<br /><span className="text-[#00D4CC]">your vision.</span>
          </h2>
          <p className="text-lg md:text-xl mt-6 max-w-lg mx-auto leading-relaxed text-white">Six questions. That&apos;s all we need to understand your project and come back with a plan.</p>
        </motion.div>

        <motion.div 
           className="w-full max-w-3xl"
           animate={{ scale: [1, 1.01, 1] }} 
           transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="border border-zinc-800 bg-zinc-950 text-left" style={{ boxShadow: "0 0 60px rgba(0,212,204,0.1)" }}>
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
                          className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wide transition-all"
                          style={selected === opt
                            ? { border: `1px solid #00D4CC`, background: `rgba(0,212,204,0.1)`, color: "#00D4CC" }
                            : { border: `1px solid #1a1a1a`, color: "#ffffff" }}>
                          {selected === opt && <span className="mr-2 text-[#00D4CC]">✓</span>}{opt}
                        </motion.button>
                      ))}
                    </div>
                    <motion.button onClick={handleNext} disabled={!selected}
                      whileHover={selected ? { scale: 1.01 } : {}} whileTap={selected ? { scale: 0.99 } : {}}
                      className="mt-8 w-full font-black italic uppercase tracking-tighter py-4 text-lg transition-colors disabled:opacity-20 disabled:cursor-not-allowed bg-[#00D4CC] text-black"
                      style={{ boxShadow: selected ? `0 0 20px rgba(0,212,204,0.3)` : "none" }}>
                      Continue →
                    </motion.button>
                  </motion.div>
                )}

                {quizStep === STEPS.length && !submitted && (
                  <motion.div key="contact" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-[#00D4CC] text-[10px] font-black tracking-[0.4em] uppercase mb-4">Final Step</p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-2 text-white">Where should we reach you?</h3>
                    <p className="text-xs uppercase tracking-widest font-bold mb-8 text-white">We respond within 24 hours. No spam. Ever.</p>
                    <form onSubmit={handleSubmit}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] font-bold tracking-widest uppercase text-[#00D4CC] cursor-pointer">Your Name</label>
                          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Smith"
                            className="bg-white/5 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00D4CC]/50 focus:border-transparent text-sm uppercase placeholder:opacity-30 border-b border-white/10 text-white transition-all rounded-sm cursor-text" />
                        </div>
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] font-bold tracking-widest uppercase text-[#00D4CC] cursor-pointer">Email Address</label>
                          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@company.com"
                            className="bg-white/5 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00D4CC]/50 focus:border-transparent text-sm uppercase placeholder:opacity-30 border-b border-white/10 text-white transition-all rounded-sm cursor-text" />
                        </div>
                      </div>
                      <div className="p-4 mb-8 space-y-2 border border-zinc-800 bg-black">
                        <p className="text-[9px] font-bold tracking-[0.35em] uppercase mb-3 text-[#00D4CC]/70">Your Answers</p>
                        {STEPS.map((_, i) => (
                          <div key={i} className="flex gap-3 text-xs">
                            <span className="font-black uppercase tracking-wider flex-shrink-0 text-[#00D4CC]/50">0{i + 1}</span>
                            <span className="font-bold uppercase tracking-wide text-white">{answers[i] || "—"}</span>
                          </div>
                        ))}
                      </div>
                      <button type="submit" disabled={submitting || !name.trim() || !email.trim()}
                        className="w-full font-black italic uppercase tracking-tighter py-4 text-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed bg-[#00D4CC] text-black"
                        style={{ boxShadow: `0 0 20px rgba(0,212,204,0.3)` }}>
                        {submitting ? "Sending…" : "Send My Brief →"}
                      </button>
                    </form>
                  </motion.div>
                )}

                {quizStep === 6 && (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1, bounce: 0.5 }}
                      className="w-20 h-20 flex items-center justify-center text-3xl mx-auto mb-8 bg-[#00D4CC]/10 border border-[#00D4CC]/30"
                      style={{ boxShadow: `0 0 40px rgba(0,212,204,0.1)` }}>✓</motion.div>
                    <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter mb-3 text-white">Brief received.</h3>
                    <p className="text-xs uppercase tracking-[0.3em] font-bold mb-2 text-[#00D4CC]">We&apos;ll be in touch within 24 hours.</p>
                    <p className="text-sm leading-relaxed max-w-sm mx-auto text-white">Zaheer will review your brief personally and come back with a plan tailored to your project.</p>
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
              className="mt-4 text-[10px] font-bold tracking-[0.3em] uppercase transition-opacity text-white hover:text-[#00D4CC]">
              ← Back
            </motion.button>
          )}
        </motion.div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="border-t border-zinc-900 bg-black">
        <Testimonials themeColor="#00D4CC" wrapperBg="#000000" cardBgClass="bg-zinc-950" borderClass="border-zinc-900" textClass="text-zinc-400" mutedClass="text-zinc-500" />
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
      </div>
    </main>
  );
}
