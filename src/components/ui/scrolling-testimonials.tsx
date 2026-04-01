"use client";
import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    text: "Zaheer built our 3D landing page in 4 days. It's the first thing every investor mentions in meetings.",
    name: "Marcus",
    role: "Founder at PulseStudio",
    image: "https://i.pravatar.cc/150?img=11",
  },
  {
    text: "The AI knowledge base he built for us replaced three junior analysts. I mean that as a compliment.",
    name: "Tom",
    role: "COO at DataEdge",
    image: "https://i.pravatar.cc/150?img=14",
  },
  {
    text: "Zero revisions. First delivery was the final delivery. That genuinely doesn't happen with other freelancers.",
    name: "Carlos",
    role: "Product Lead at LaunchHQ",
    image: "https://i.pravatar.cc/150?img=57",
  },
  {
    text: "Our 3D product showcase increased conversions by 43% in month one. Zaheer understood the brief before I finished explaining it.",
    name: "Priya",
    role: "Head of E-commerce at LuxeStore",
    image: "https://i.pravatar.cc/150?img=47",
  },
  {
    text: "The RAG bot handles 400 customer queries a day. Zero hallucinations. Every answer cited. Extraordinary work.",
    name: "Sarah",
    role: "CTO at LexisAI",
    image: "https://i.pravatar.cc/150?img=44",
  },
  {
    text: "Zaheer doesn't just build what you ask for. He builds what you actually needed.",
    name: "Nia",
    role: "CPO at GrowthOS",
    image: "https://i.pravatar.cc/150?img=49",
  },
  {
    text: "I've hired 20+ freelancers over the years. Zaheer is the only one I call back every single time.",
    name: "James",
    role: "Founder at NovaBrand",
    image: "https://i.pravatar.cc/150?img=15",
  },
  {
    text: "He built us a private AI system that indexes our entire 10-year document archive. Ahead of schedule and under budget.",
    name: "Rachel",
    role: "Legal Director at Nexus Law",
    image: "https://i.pravatar.cc/150?img=46",
  },
  {
    text: "The Spline integration alone was worth twice the price. Our clients spend 20 minutes on the hero section.",
    name: "Diego",
    role: "Creative Director at FormFactor",
    image: "https://i.pravatar.cc/150?img=59",
  },
  {
    text: "Working with Zaheer felt like having a senior engineer embedded in the team — not a hired contractor.",
    name: "Aisha",
    role: "CTO at ScaleStack",
    image: "https://i.pravatar.cc/150?img=45",
  },
  {
    text: "Our website went from a template nobody looked at to a 3D experience people screenshot and share. Insane ROI.",
    name: "Brett",
    role: "CMO at VertexBrand",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    text: "Zaheer's work is neuropsychology applied to code. You feel the difference before you understand why.",
    name: "Elena",
    role: "Brand Director at Mindframe",
    image: "https://i.pravatar.cc/150?img=48",
  },
];

const firstColumn = testimonials.slice(0, 4);
const secondColumn = testimonials.slice(4, 8);
const thirdColumn = testimonials.slice(8, 12);

const TestimonialsColumn = (props: {
  className?: string;
  testimonials: typeof testimonials;
  duration?: number;
}) => {
  return (
    <div className={props.className} style={{ overflow: "hidden" }}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2).fill(0).map((_, index) => (
          <React.Fragment key={index}>
            {props.testimonials.map(({ text, image, name, role }, i) => (
              <div
                key={i}
                className="p-6 border border-zinc-800 bg-zinc-950 max-w-xs w-full"
                style={{ boxShadow: "0 0 20px rgba(0,212,204,0.04)" }}
              >
                <p className="text-white text-sm leading-relaxed mb-5">&ldquo;{text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <img
                    width={36}
                    height={36}
                    src={image}
                    alt={name}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div className="flex flex-col">
                    <span className="text-[#00D4CC] text-xs font-black uppercase tracking-widest leading-tight">
                      {name}
                    </span>
                    <span className="text-zinc-500 text-xs tracking-wide leading-tight">
                      {role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))]}
      </motion.div>
    </div>
  );
};

export function ScrollingTestimonials() {
  return (
    <div className="flex justify-center gap-6 overflow-hidden" style={{ height: 600, maskImage: "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)" }}>
      <TestimonialsColumn testimonials={firstColumn} duration={15} />
      <TestimonialsColumn testimonials={secondColumn} duration={19} className="hidden md:block" />
      <TestimonialsColumn testimonials={thirdColumn} duration={17} className="hidden lg:block" />
    </div>
  );
}
