"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplineBackground from "@/components/SplineBackground";
import { FeaturesSectionWithHoverEffects } from "@/components/ui/feature-section-with-hover-effects";
import { ScrollingTestimonials } from "@/components/ui/scrolling-testimonials";

const ACCENT = "#00C8FF";
const BG = "#000000";
const SCENE = "https://prod.spline.design/f9-0IloVCfYvCJOp/scene.splinecode";

const STEPS = [
  { type: "choice" as const, question: "What type of business is this for?", options: ["Agency", "E-commerce", "Personal Brand", "Startup", "Restaurant & Hospitality", "Other"], ack: "Perfect. Let's keep going." },
  { type: "choice" as const, question: "What's the main goal of your website?", options: ["Generate leads", "Showcase my portfolio", "Sell products", "Build brand authority", "Launch a product", "Other"], ack: "Good to know." },
  { type: "choice" as const, question: "What's your biggest pain point right now?", options: ["No online presence", "High agency costs", "Site doesn't convert", "Outdated design", "No 3D / interactive feel", "Hard to stand out"], ack: "We hear that a lot. We fix exactly that." },
  { type: "text" as const, question: "Describe your vision.", placeholder: "Tell us what you're building, what feeling you want visitors to have, what inspires you — anything goes...", ack: "Love it. Almost there." },
  { type: "choice" as const, question: "Do you currently have a website?", options: ["Yes — needs a full redesign", "No — starting from scratch", "Yes — just needs a 3D upgrade", "Have one but it's outdated"], ack: "Got it." },
  { type: "choice" as const, question: "What's your ideal timeline?", options: ["ASAP — under 2 weeks", "About 1 month", "2–3 months", "Flexible"], ack: "Noted." },
  { type: "choice" as const, question: "What's your budget range?", options: ["Under £1,000", "£1,000–£3,000", "£3,000–£10,000", "£10,000+", "Let's discuss"], ack: "Understood. Last step." },
];

export default function Page() {
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(STEPS.length).fill(""));
  const [selected, setSelected] = useState("");
  const [showAck, setShowAck] = useState(false);
  const [ackMessage, setAckMessage] = useState("");
  const [advancing, setAdvancing] = useState(false);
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
    setTimeout(() => { setShowAck(false); setSelected(""); setQuizStep((s) => s + 1); setAdvancing(false); }, 1000);
  };

  const handleChoiceClick = (option: string) => { if (advancing) return; setSelected(option); triggerAckAndAdvance(option); };
  const handleTextContinue = () => { if (!selected.trim() || advancing) return; triggerAckAndAdvance(selected); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    setSubmitting(true);
    try { await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, phone, hasWhatsapp, answers }) }); } catch {}
    finally { setSubmitting(false); setSubmitted(true); }
  };

  const goBack = () => { if (advancing) return; setSelected(quizStep === STEPS.length ? "" : answers[quizStep - 1]); setQuizStep((s) => s - 1); };

  return (
    <main style={{ background: BG, color: "#ffffff", margin: 0, padding: 0 }}>

      {/* ── HERO ── */}
      <SplineBackground sceneUrl={SCENE} fallbackColor={BG} disableInteraction>
        <div style={{ position: "absolute", bottom: 0, right: 0, width: 210, height: 52, background: BG, zIndex: 20 }} />
        <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-6 md:px-12 py-8 pointer-events-none">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="pointer-events-auto">
            <span className="font-black text-xl tracking-tighter" style={{ color: "#ffffff" }}>NATZAK</span>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex items-center gap-8 pointer-events-auto">
            <a href="#features" className="hidden md:block text-[10px] font-bold tracking-[0.3em] uppercase hover:opacity-60 transition-opacity" style={{ color: "#0a0a0a" }}>Features</a>
            <a href="#build" className="font-black italic uppercase tracking-tighter px-5 py-2.5 text-sm hover:opacity-90 transition-opacity" style={{ background: ACCENT, color: "#000", boxShadow: `0 0 20px ${ACCENT}55` }}>Get Started →</a>
          </motion.div>
        </nav>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[9px] font-bold tracking-[0.4em] uppercase" style={{ color: `${ACCENT}99` }}>Scroll</span>
          <motion.div className="w-px h-8" style={{ background: `linear-gradient(to bottom, ${ACCENT}, transparent)`, originY: 0 }} animate={{ scaleY: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} />
        </motion.div>
      </SplineBackground>

      {/* ── FEATURES ── */}
      <section id="features" className="py-32 md:py-40 px-6 md:px-20" style={{ borderTop: "1px solid #e5e1d8" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-4">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-6" style={{ color: ACCENT }}>Why NATZAK</p>
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9]" style={{ color: "#0a0a0a" }}>
            Not a website.<br /><span style={{ color: ACCENT }}>An experience.</span>
          </h2>
        </motion.div>
        <FeaturesSectionWithHoverEffects accent={ACCENT} dark={true} />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-wrap gap-4 mt-4">
          {[{ val: "0", label: "Annual Subscriptions" }, { val: "∞", label: "Scalability" }, { val: "100%", label: "Ownership" }, { val: "Free", label: "Hosting & Domain" }].map((s) => (
            <div key={s.label} className="flex items-center gap-3 px-4 py-2" style={{ border: "1px solid #e5e1d8" }}>
              <span className="font-black text-base italic" style={{ color: ACCENT }}>{s.val}</span>
              <span className="text-[10px] uppercase tracking-wider font-bold" style={{ color: "#0a0a0a" }}>{s.label}</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── QUIZ ── */}
      <section id="build" className="w-full py-32 md:py-40" style={{ borderTop: "1px solid #e5e1d8" }}>
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-16 text-center">
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-6" style={{ color: ACCENT }}>Start Here</p>
            <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9]" style={{ color: "#0a0a0a" }}>
              Let&apos;s build<br /><span style={{ color: ACCENT }}>your vision.</span>
            </h2>
            <p className="text-lg md:text-xl mt-6 max-w-lg mx-auto leading-relaxed" style={{ color: "#6b6560" }}>Seven questions. That&apos;s all we need to understand your project and come back with a plan.</p>
          </motion.div>

          <motion.div
            animate={{ boxShadow: [`0 0 0 1px ${ACCENT}26, 0 0 60px ${ACCENT}0a`, `0 0 0 1px ${ACCENT}73, 0 0 80px ${ACCENT}1f`, `0 0 0 1px ${ACCENT}26, 0 0 60px ${ACCENT}0a`] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ border: `1px solid ${ACCENT}33`, background: "#0a0a0a" }}
          >
            {!submitted && (
              <div style={{ borderBottom: "1px solid #e5e1d8" }}>
                <div className="h-0.5" style={{ background: "#e5e1d8" }}>
                  <motion.div className="h-full" style={{ background: ACCENT }} animate={{ width: `${progress}%` }} transition={{ duration: 0.4, ease: "easeOut" }} />
                </div>
                <div className="flex justify-between px-8 py-3">
                  <span className="text-[9px] font-bold tracking-[0.3em] uppercase" style={{ color: `${ACCENT}99` }}>{quizStep < STEPS.length ? `Step ${quizStep + 1} of ${totalSteps}` : "Final step"}</span>
                  <span className="text-[9px] font-bold tracking-[0.3em] uppercase" style={{ color: ACCENT }}>{progress}%</span>
                </div>
              </div>
            )}

            <div className="p-8 md:p-12 min-h-[420px] flex flex-col justify-center">
              <AnimatePresence mode="wait">

                {showAck && (
                  <motion.div key="ack" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2 }} className="flex flex-col items-center justify-center gap-4 py-8 text-center">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
                      className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                      style={{ border: `1px solid ${ACCENT}66`, background: `${ACCENT}18`, color: ACCENT, boxShadow: `0 0 30px ${ACCENT}33` }}>✓</motion.div>
                    <p className="text-2xl font-black italic uppercase tracking-tighter" style={{ color: "#0a0a0a" }}>{ackMessage}</p>
                  </motion.div>
                )}

                {!showAck && quizStep < STEPS.length && STEPS[quizStep].type === "choice" && (
                  <motion.div key={`choice-${quizStep}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-[10px] font-black tracking-[0.4em] uppercase mb-4" style={{ color: ACCENT }}>Question {quizStep + 1}</p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-8" style={{ color: "#0a0a0a" }}>{STEPS[quizStep].question}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(STEPS[quizStep] as { options: string[] }).options.map((opt) => (
                        <motion.button key={opt} onClick={() => handleChoiceClick(opt)} whileHover={{ x: 4 }} disabled={advancing}
                          className="text-left px-5 py-4 text-xs font-bold uppercase tracking-wide transition-all disabled:cursor-not-allowed"
                          style={selected === opt ? { border: `1px solid ${ACCENT}`, background: `${ACCENT}18`, color: ACCENT } : { border: "1px solid #e5e1d8", color: "#0a0a0a" }}>
                          {selected === opt && <span className="mr-2" style={{ color: ACCENT }}>✓</span>}{opt}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {!showAck && quizStep < STEPS.length && STEPS[quizStep].type === "text" && (
                  <motion.div key={`text-${quizStep}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-[10px] font-black tracking-[0.4em] uppercase mb-4" style={{ color: ACCENT }}>Question {quizStep + 1}</p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-6" style={{ color: "#0a0a0a" }}>{STEPS[quizStep].question}</h3>
                    <textarea value={selected} onChange={(e) => setSelected(e.target.value)} placeholder={(STEPS[quizStep] as { placeholder: string }).placeholder} rows={5}
                      className="w-full text-sm leading-relaxed p-4 resize-none focus:outline-none transition-colors"
                      style={{ background: "#0a0a0a", border: "1px solid #1a1a1a", color: "#0a0a0a" }} />
                    <motion.button onClick={handleTextContinue} disabled={!selected.trim() || advancing}
                      whileHover={selected.trim() ? { scale: 1.01 } : {}} whileTap={selected.trim() ? { scale: 0.99 } : {}}
                      className="mt-4 w-full font-black italic uppercase tracking-tighter py-4 text-lg transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
                      style={{ background: ACCENT, color: "#000", boxShadow: selected.trim() ? `0 0 20px ${ACCENT}44` : "none" }}>
                      Continue →
                    </motion.button>
                  </motion.div>
                )}

                {!showAck && quizStep === STEPS.length && !submitted && (
                  <motion.div key="contact" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <p className="text-[10px] font-black tracking-[0.4em] uppercase mb-4" style={{ color: ACCENT }}>Final Step</p>
                    <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-2" style={{ color: "#0a0a0a" }}>Where should we reach you?</h3>
                    <p className="text-xs uppercase tracking-widest font-bold mb-8" style={{ color: "#9a9590" }}>We respond within 24 hours. No spam. Ever.</p>
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] font-bold tracking-widest uppercase" style={{ color: ACCENT }}>Your Name</label>
                          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Smith" className="bg-transparent pb-3 focus:outline-none text-sm uppercase placeholder:opacity-30 transition-colors" style={{ borderBottom: "1px solid #e5e1d8", color: "#0a0a0a" }} />
                        </div>
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] font-bold tracking-widest uppercase" style={{ color: ACCENT }}>Email Address</label>
                          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@company.com" className="bg-transparent pb-3 focus:outline-none text-sm uppercase placeholder:opacity-30 transition-colors" style={{ borderBottom: "1px solid #e5e1d8", color: "#0a0a0a" }} />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] font-bold tracking-widest uppercase" style={{ color: ACCENT }}>
                            Phone Number <span className="normal-case tracking-normal font-normal" style={{ color: "#9a9590" }}>— this is what we&apos;ll use to contact you</span>
                          </label>
                          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+44 7700 000000" className="bg-transparent pb-3 focus:outline-none text-sm placeholder:opacity-30 transition-colors" style={{ borderBottom: "1px solid #e5e1d8", color: "#0a0a0a" }} />
                        </div>
                        {phone.length > 4 && (
                          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                            <p className="text-[10px] font-bold tracking-widest uppercase mb-3" style={{ color: ACCENT }}>Does this number have WhatsApp?</p>
                            <div className="flex gap-3">
                              {["yes", "no"].map((val) => (
                                <button key={val} type="button" onClick={() => setHasWhatsapp(val as "yes" | "no")}
                                  className="px-6 py-2.5 text-xs font-black uppercase tracking-widest transition-all"
                                  style={hasWhatsapp === val ? { border: `1px solid ${ACCENT}`, background: `${ACCENT}18`, color: ACCENT } : { border: "1px solid #e5e1d8", color: "#9a9590" }}>
                                  {val === "yes" ? "✓ Yes" : "✗ No"}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </div>
                      <div className="p-5 space-y-2" style={{ border: "1px solid #e5e1d8", background: BG }}>
                        <p className="text-[9px] font-bold tracking-[0.35em] uppercase mb-3" style={{ color: `${ACCENT}88` }}>Your Answers</p>
                        {STEPS.map((_, i) => (
                          <div key={i} className="flex gap-3 text-xs">
                            <span className="font-black uppercase tracking-wider flex-shrink-0" style={{ color: `${ACCENT}66` }}>0{i + 1}</span>
                            <span className="font-bold uppercase tracking-wide line-clamp-1" style={{ color: "#6b6560" }}>{answers[i] || "—"}</span>
                          </div>
                        ))}
                      </div>
                      <button type="submit" disabled={submitting || !name.trim() || !email.trim() || !phone.trim()}
                        className="w-full font-black italic uppercase tracking-tighter py-5 text-xl transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{ background: ACCENT, color: "#000", boxShadow: `0 0 20px ${ACCENT}44` }}>
                        {submitting ? "Sending…" : "Send My Brief →"}
                      </button>
                    </form>
                  </motion.div>
                )}

                {submitted && (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1, bounce: 0.5 }}
                      className="w-20 h-20 flex items-center justify-center text-3xl mx-auto mb-8"
                      style={{ background: `${ACCENT}18`, border: `1px solid ${ACCENT}44`, color: ACCENT, boxShadow: `0 0 40px ${ACCENT}22` }}>✓</motion.div>
                    <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter mb-3" style={{ color: "#0a0a0a" }}>Brief received.</h3>
                    <p className="text-xs uppercase tracking-[0.3em] font-bold mb-2" style={{ color: ACCENT }}>We&apos;ll be in touch within 24 hours.</p>
                    <p className="text-sm leading-relaxed max-w-sm mx-auto" style={{ color: "#6b6560" }}>Zaheer will review your brief personally and come back with a plan tailored to your project.</p>
                    <div className="flex items-center justify-center gap-2 mt-6">
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: ACCENT }} />
                      <span className="text-[9px] font-bold tracking-[0.4em] uppercase" style={{ color: `${ACCENT}88` }}>oso.ahmed@gmail.com</span>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </motion.div>

          {quizStep > 0 && !submitted && !showAck && (
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={goBack}
              className="mt-4 text-[10px] font-bold tracking-[0.3em] uppercase hover:opacity-70 transition-opacity mx-auto block" style={{ color: "#9a9590" }}>
              ← Back
            </motion.button>
          )}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-32 md:py-40" style={{ borderTop: "1px solid #e5e1d8" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="px-6 md:px-20 mb-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-6" style={{ color: ACCENT }}>Client Results</p>
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9]" style={{ color: "#0a0a0a" }}>
            Clients who<br /><span style={{ color: ACCENT }}>never went back.</span>
          </h2>
        </motion.div>
        <ScrollingTestimonials accent={ACCENT} dark={true} />
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-16 px-6 md:px-20 flex flex-col md:flex-row justify-between items-center gap-6" style={{ borderTop: "1px solid #e5e1d8" }}>
        <div className="flex items-center gap-6 text-[10px] font-bold tracking-[0.3em] uppercase" style={{ color: "#0a0a0a" }}>
          <span className="font-black text-lg tracking-tighter" style={{ color: ACCENT }}>NATZAK</span>
          <span style={{ color: "#e5e1d8" }}>·</span>
          <a href="#features" className="hover:opacity-60 transition-opacity">Features</a>
          <span style={{ color: "#e5e1d8" }}>·</span>
          <a href="#build" className="hover:opacity-60 transition-opacity">Get Started</a>
        </div>
        <div className="flex items-center gap-6 text-[10px] font-bold tracking-[0.3em] uppercase" style={{ color: `${ACCENT}88` }}>
          <span>Spline 3D</span><span style={{ color: "#e5e1d8" }}>·</span><span>Next.js</span><span style={{ color: "#e5e1d8" }}>·</span><span>Vercel</span><span style={{ color: "#e5e1d8" }}>·</span><span>Neuropsychology</span>
        </div>
        <p className="text-[10px] tracking-[0.4em] uppercase" style={{ color: `${ACCENT}66` }}>© NATZAK — 2026</p>
      </footer>
    </main>
  );
}
