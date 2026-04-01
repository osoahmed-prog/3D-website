"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PROJECTS = [
  { title: "Tooth Video Experience", link: "/video-tooth", img: "/previews/video-tooth.jpg" },
  { title: "Flow Video Experience", link: "/video-flow", img: "/previews/video-flow.jpg" },
  { title: "Main Portfolio", link: "https://zaheer-portfolio.vercel.app", img: "/previews/main.jpg", external: true },
];

export default function WorkSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 = left, 1 = right
  const total = PROJECTS.length;
  const project = PROJECTS[current];

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent((c) => (c + dir + total) % total);
  };

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 600 : -600, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? -600 : 600, opacity: 0, scale: 0.95 }),
  };

  return (
    <section id="work" className="py-32 md:py-40 px-6 md:px-20 border-t border-zinc-900 bg-black">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <div className="mb-6 flex">
          <span className="pill-accent">Explore</span>
        </div>
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
          Selected<br /><span className="text-[#00D4CC]">Work.</span>
        </h2>
      </motion.div>

      {/* Slider */}
      <div className="relative w-full max-w-4xl mx-auto">
        {/* Counter */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#00D4CC]/70">
            {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => go(-1)}
              className="w-10 h-10 flex items-center justify-center border border-zinc-800 hover:border-[#00D4CC]/50 hover:bg-[#00D4CC]/10 text-white hover:text-[#00D4CC] transition-all text-lg"
            >
              ‹
            </button>
            <button
              onClick={() => go(1)}
              className="w-10 h-10 flex items-center justify-center border border-zinc-800 hover:border-[#00D4CC]/50 hover:bg-[#00D4CC]/10 text-white hover:text-[#00D4CC] transition-all text-lg"
            >
              ›
            </button>
          </div>
        </div>

        {/* Track line */}
        <div className="relative h-0.5 bg-zinc-900 mb-10">
          <motion.div
            className="absolute left-0 top-0 h-full bg-[#00D4CC]"
            animate={{ width: `${((current + 1) / total) * 100}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ boxShadow: "0 0 8px rgba(0,212,204,0.6)" }}
          />
        </div>

        {/* Slide container */}
        <div className="relative overflow-hidden" style={{ minHeight: 420 }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.a
              key={current}
              href={project.link}
              target={project.external ? "_blank" : "_self"}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
              className="group block border border-white/5 rounded-2xl bg-zinc-950 overflow-hidden cursor-pointer hover:border-[#00D4CC]/50 hover:shadow-[0_10px_40px_-10px_rgba(0,212,204,0.2)] transition-[border-color,box-shadow]"
            >
              <div
                className="aspect-video bg-zinc-900 border-b border-white/5 relative flex items-center justify-center overflow-hidden bg-cover bg-center"
                style={{ backgroundImage: `url(${project.img})` }}
              >
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/10 transition-colors z-10" />
              </div>
              <div className="p-8 md:p-10">
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#00D4CC]/70 group-hover:text-[#00D4CC] text-[10px] font-bold tracking-[0.2em] uppercase mt-4 transition-colors">
                  View Case Study →
                </p>
              </div>
            </motion.a>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-3 mt-8">
          {PROJECTS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className="transition-all"
              style={{
                width: i === current ? 28 : 8,
                height: 8,
                borderRadius: 4,
                background: i === current ? "#00D4CC" : "rgba(255,255,255,0.15)",
                boxShadow: i === current ? "0 0 12px rgba(0,212,204,0.6)" : "none",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
