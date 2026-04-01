"use client";
import React, { useState } from 'react';
import { motion } from "framer-motion";
import { CheckCircle2 } from 'lucide-react';
import SplineBackground from './SplineBackground';

// --- Zaheer Testimonials Data ---
const testimonials = [
  { text: "Zaheer's code quality and speed revolutionized our MVP launch. He is a truly exceptional developer.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150", name: "Briana Patton", role: "Startup Founder" },
  { text: "Working with Zaheer was seamless. His creative vision and frontend skills took our brand to an entirely different league.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150", name: "Bilal Ahmed", role: "Creative Director" },
  { text: "The most reliable freelancer we have ever hired. Incredible communication and breathtaking UI/UX execution.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150", name: "Saman Malik", role: "Product Owner" },
  { text: "Zaheer's seamless integration of 3D elements enhanced our business operations instantly. Highly recommend his skills.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150", name: "Omar Raza", role: "CEO" },
  { text: "His robust technical awareness and quick support transformed our web workflow, making us significantly more efficient.", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150", name: "Zainab Hussain", role: "Project Manager" },
  { text: "The smooth implementation exceeded all my expectations. He literally built the impossible in record time.", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150", name: "Aliza Khan", role: "Business Lead" },
  { text: "Our business functions improved with Zaheer's stunning, user-friendly design strategies.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150", name: "Farhan Siddiqui", role: "Marketing Director" },
  { text: "He delivered a solution that exceeded everything I envisioned. A genius full-stack freelancer.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150", name: "Sana Sheikh", role: "Sales Manager" },
  { text: "Using Zaheer's structural codebase, our online conversions skyrocketed within days.", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150", name: "Hassan Ali", role: "E-commerce Manager" },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const TestimonialsColumn = (props: { className?: string; data: any[]; duration?: number; themeColor: string }) => {
  return (
    <div className={props.className}>
      <motion.ul
        animate={{ translateY: "-50%" }}
        transition={{ duration: props.duration || 10, repeat: Infinity, ease: "linear", repeatType: "loop" }}
        className="flex flex-col gap-6 pb-6 bg-transparent list-none m-0 p-0"
      >
        {[...new Array(2).fill(0).map((_, index) => (
          <React.Fragment key={index}>
            {props.data.map(({ text, image, name, role }, i) => (
              <motion.li 
                key={`${index}-${i}`}
                whileHover={{ scale: 1.03, y: -8 }}
                className="p-10 rounded-3xl border border-zinc-800 shadow-lg shadow-black/50 max-w-xs w-full bg-zinc-950 transition-all duration-300" 
              >
                <blockquote className="m-0 p-0">
                  <p className="text-zinc-400 leading-relaxed font-normal m-0">{text}</p>
                  <footer className="flex items-center gap-3 mt-6">
                    <img width={40} height={40} src={image} alt={name} className="h-10 w-10 rounded-full object-cover ring-2 ring-zinc-800" />
                    <div className="flex flex-col">
                      <cite className="font-semibold not-italic tracking-tight text-white" style={{ color: props.themeColor }}>{name}</cite>
                      <span className="text-sm tracking-tight text-zinc-500 mt-0.5">{role}</span>
                    </div>
                  </footer>
                </blockquote>
              </motion.li>
            ))}
          </React.Fragment>
        ))]}
      </motion.ul>
    </div>
  );
};

export default function SplinePageTemplate({ 
  sceneUrl, 
  themeColor, 
  titlePrefix, 
  titleSuffix 
}: { 
  sceneUrl: string, 
  themeColor: string, 
  titlePrefix: string, 
  titleSuffix: string 
}) {
  return (
    <div className="w-full bg-black text-white selection:bg-white selection:text-black font-sans relative">
      
      {/* ── SPLINE HERO SECTION (STICKY PARALLAX) ── */}
      <section className="sticky top-0 h-screen w-full overflow-hidden z-0">
         <SplineBackground sceneUrl={sceneUrl} fallbackColor="#0a0a0a">
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black z-10 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center px-4 pointer-events-none">
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-xs font-bold tracking-[0.4em] uppercase mb-4 pointer-events-auto" style={{ color: themeColor }}>
                Zaheer's 3D Engineering
              </motion.p>
              <motion.h1 initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter text-white pointer-events-auto">
                {titlePrefix}<br /><span style={{ color: themeColor }}>{titleSuffix}.</span>
              </motion.h1>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-12 pointer-events-auto text-center mx-auto flex items-center justify-center">
                <a href="/" className="inline-block font-black italic uppercase tracking-widest px-8 py-3 text-sm text-black transition-colors" style={{ backgroundColor: themeColor, boxShadow: `0 0 20px ${themeColor}40` }}>
                  ← Return to Grid
                </a>
              </motion.div>
            </div>
         </SplineBackground>
      </section>

      {/* ── CONTENT CONTAINER (SLIDES OVER HERO) ── */}
      <div className="relative z-20 bg-black pt-10">
      
        {/* ── FEATURES GRID SECTION ── */}
        <section className="py-24 px-6 md:px-20 border-t border-zinc-900 bg-black">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
               <span className="text-xs font-bold tracking-widest uppercase" style={{ color: themeColor }}>Systems</span>
               <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter mt-2 text-white">Architectural<br/>Features.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {['Lightning Performance', 'Dynamic WebGL Layer', 'Flawless Interaction'].map((feat, i) => (
                <div key={i} className="bg-zinc-950 border border-zinc-900 p-8 hover:border-zinc-700 transition-colors">
                   <CheckCircle2 color={themeColor} size={32} className="mb-6" />
                   <h3 className="text-xl font-bold text-white mb-2">{feat}</h3>
                   <p className="text-zinc-500 text-sm">Engineered by Zaheer to seamlessly blend 3D and frontend states.</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 21ST DEV TESTIMONIALS SECTION ── */}
        <section className="bg-black py-24 relative overflow-hidden border-t border-zinc-900">
          <div className="container px-4 z-10 mx-auto">
            <div className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-16">
              <div className="border border-zinc-700 py-1 px-4 rounded-full text-xs font-semibold tracking-wide uppercase bg-zinc-900" style={{ color: themeColor }}>
                Zaheer Reviews
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mt-6 text-center text-white italic uppercase">
                What they say
              </h2>
            </div>
            <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[740px] overflow-hidden">
              <TestimonialsColumn data={firstColumn} duration={15} themeColor={themeColor} />
              <TestimonialsColumn data={secondColumn} className="hidden md:block" duration={19} themeColor={themeColor} />
              <TestimonialsColumn data={thirdColumn} className="hidden lg:block" duration={17} themeColor={themeColor} />
            </div>
          </div>
        </section>

        {/* ── HUGE PULSING QUIZ SECTION ── */}
        <section className="py-40 px-6 bg-black flex flex-col items-center justify-center relative overflow-hidden border-t border-zinc-900">
           <div className="absolute inset-0 opacity-10 flex items-center justify-center">
              <div className="w-[800px] h-[800px] rounded-full blur-[120px]" style={{ backgroundColor: themeColor }} />
           </div>
           <motion.div 
             animate={{ scale: [1, 1.02, 1] }} 
             transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
             className="relative z-10 w-full max-w-2xl bg-zinc-950 border p-12 text-center"
             style={{ borderColor: themeColor, boxShadow: `0 0 40px ${themeColor}30` }}
           >
              <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter mb-4 text-white">Start Your Project</h2>
              <p className="text-zinc-400 mb-8">Ready to build something breathtaking? Tell Zaheer about your scale.</p>
              <div className="flex flex-col gap-4">
                 <input type="email" placeholder="YOUR EMAIL ADDRESS" className="bg-black border border-zinc-800 p-4 text-white text-center focus:outline-none focus:border-white transition-colors uppercase font-bold text-xs tracking-widest" />
                 <button className="text-black font-black italic uppercase tracking-widest py-4 transition-transform hover:scale-105" style={{ backgroundColor: themeColor }}>
                   Deploy Vision →
                 </button>
              </div>
           </motion.div>
        </section>

      </div>
    </div>
  );
}
