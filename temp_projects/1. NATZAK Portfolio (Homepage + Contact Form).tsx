"use client"
// ─────────────────────────────────────────────────────────────────────────────
// PROJECT:  NATZAK Portfolio — Homepage
// STACK:    Next.js 14 · Framer Motion · Tailwind CSS
// SECTIONS: Hero (scroll animation, 15 frame sequence) · Portfolio Grid · Contact Form · Footer
// PALETTE:  Black #000 · Lime #BEF264 · White #FFF
// FULL PROJECT AT: Desktop/New folder (3)/natzak-portfolio
// ─────────────────────────────────────────────────────────────────────────────

import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

export default function NatzakPortfolio() {
  const containerRef = useRef(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [currentFrame, setCurrentFrame] = useState(1);

  // 1. PRELOAD 15 FRAMES (Prevents flickering)
  useEffect(() => {
    const preloadImages = () => {
      const loadedImages: HTMLImageElement[] = [];
      for (let i = 1; i <= 15; i++) {
        const img = new Image();
        img.src = `/frames/hand-${i}.webp`; // Using webp extension as requested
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

  // Map scroll to Frame Index (1 to 15)
  const frameIndex = useTransform(scrollYProgress, [0, 0.6], [1, 15]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    setCurrentFrame(Math.round(latest));
  });

  // Map scroll to Text UI (Fades out early)
  const textOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const textBlur = useTransform(scrollYProgress, [0, 0.15], [0, 10]);
  const subtitleOpacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);

  return (
    <main className="bg-black text-white selection:bg-[#BEF264] selection:text-black min-h-screen">

      {/* PINNED NAV */}
      <nav className="fixed top-0 left-0 w-full z-50 p-8 flex justify-between items-center pointer-events-none">
        <div className="text-[#BEF264] font-black text-2xl tracking-tighter pointer-events-auto">
          NATZAK
        </div>
        <div className="hidden md:flex space-x-12 text-[10px] tracking-[0.3em] font-bold pointer-events-auto">
          <a href="#work" className="hover:text-[#BEF264] transition-colors">PROJECTS</a>
          <a href="#contact" className="hover:text-[#BEF264] transition-colors">CONTACT</a>
        </div>
      </nav>

      {/* HERO / ANIMATION SECTION */}
      <section ref={containerRef} className="relative h-[400vh]">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">

          {/* Main Text Fade Out */}
          <motion.div
            style={{ opacity: textOpacity, filter: `blur(${textBlur}px)` }}
            className="absolute z-20 text-center px-4"
          >
            <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase leading-[0.9]">
              Partner with <br />
              <span className="text-[#BEF264]">Intelligence</span>
            </h1>
          </motion.div>

          {/* Particle Hands Frame Sequence */}
          <div className="relative w-full h-full flex items-center justify-center">
             <img
               src={`/frames/hand-${currentFrame}.webp`}
               alt="Hands Joining"
               className="h-[70%] w-auto object-contain transition-transform duration-100"
             />
             {/* Subtitle that appears as hands join */}
             <motion.p
               style={{ opacity: subtitleOpacity }}
               className="absolute bottom-20 text-[10px] tracking-[0.5em] text-zinc-500 uppercase"
             >
               Synergy achieved
             </motion.p>
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="work" className="relative z-30 bg-black py-40 px-6 md:px-20 border-t border-zinc-900">
        <h2 className="text-[#BEF264] text-xs font-bold tracking-[0.3em] uppercase mb-20">Selected Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-32">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] bg-zinc-900 overflow-hidden relative border border-zinc-800 group-hover:border-[#BEF264] transition-colors duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-black group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="mt-6 flex justify-between">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tighter">Project Placeholder {i}</h3>
                  <p className="text-zinc-500 text-xs mt-2 uppercase tracking-widest font-bold">Creative / Interaction</p>
                </div>
                <div className="text-[#BEF264] text-2xl group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300">↗</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-40 px-6 md:px-20 bg-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-7xl md:text-[12rem] font-black italic uppercase tracking-tighter leading-none mb-20 leading-tight">
            Let's <span className="text-[#BEF264]">Work.</span>
          </h2>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] text-[#BEF264] font-bold tracking-widest uppercase">Name</label>
              <input type="text" className="bg-transparent border-b border-zinc-800 p-4 focus:outline-none focus:border-[#BEF264] transition-colors uppercase text-sm" />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] text-[#BEF264] font-bold tracking-widest uppercase">Email</label>
              <input type="email" className="bg-transparent border-b border-zinc-800 p-4 focus:outline-none focus:border-[#BEF264] transition-colors uppercase text-sm" />
            </div>
            <div className="flex flex-col space-y-2 md:col-span-2">
              <label className="text-[10px] text-[#BEF264] font-bold tracking-widest uppercase">Message</label>
              <textarea rows={4} className="bg-transparent border-b border-zinc-800 p-4 focus:outline-none focus:border-[#BEF264] transition-colors uppercase text-sm resize-none" />
            </div>
            <button type="button" className="bg-[#BEF264] text-black font-black uppercase italic py-6 px-12 text-xl hover:bg-white transition-colors duration-300 w-fit">
              Send Enquiry
            </button>
          </form>
        </div>
      </section>

      <footer className="p-10 text-center border-t border-zinc-900">
        <p className="text-[10px] tracking-[0.5em] text-zinc-600">© NATZAK — 2026</p>
      </footer>
    </main>
  );
}
