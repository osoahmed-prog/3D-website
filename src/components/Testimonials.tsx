"use client";
import React from 'react';
import { motion } from "framer-motion";

const testimonials = [
  { text: "Zaheer's code quality and speed revolutionized our MVP launch. He is a truly exceptional developer.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150", name: "Briana Patton", role: "Startup Founder" },
  { text: "Working with Zaheer was seamless. His creative vision and frontend skills took our brand to an entirely different league.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150", name: "Ryan Cooper", role: "Creative Director" },
  { text: "The most reliable freelancer we have ever hired. Incredible communication and breathtaking UI/UX execution.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150", name: "Sarah Mitchell", role: "Product Owner" },
  { text: "Zaheer's seamless integration of 3D elements enhanced our business operations instantly. Highly recommend his skills.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150", name: "Marcus Vance", role: "CEO" },
  { text: "His robust technical awareness and quick support transformed our web workflow, making us significantly more efficient.", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150", name: "Jessica Hayes", role: "Project Manager" },
  { text: "The smooth implementation exceeded all my expectations. He literally built the impossible in record time.", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150", name: "Emily Davis", role: "Business Lead" },
  { text: "Our business functions improved with Zaheer's stunning, user-friendly design strategies.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150", name: "Tyler Bennett", role: "Marketing Director" },
  { text: "He delivered a solution that exceeded everything I envisioned. A genius full-stack freelancer.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150", name: "Madison Clark", role: "Sales Manager" },
  { text: "Using Zaheer's structural codebase, our online conversions skyrocketed within days.", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150", name: "Brandon Miller", role: "E-commerce Manager" },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const TestimonialsColumn = (props: { className?: string; data: any[]; duration?: number; themeColor: string; bgClass: string; borderClass: string; textClass: string; mutedClass: string }) => {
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
                className={`p-10 rounded-3xl border shadow-lg max-w-xs w-full transition-all duration-300 ${props.bgClass} ${props.borderClass}`} 
              >
                <blockquote className="m-0 p-0">
                  <p className={`leading-relaxed font-normal m-0 ${props.textClass}`}>{text}</p>
                  <footer className="flex items-center gap-3 mt-6">
                    <img width={40} height={40} src={image} alt={name} className={`h-10 w-10 rounded-full object-cover ring-2 ${props.borderClass}`} />
                    <div className="flex flex-col">
                      <cite className="font-semibold not-italic tracking-tight" style={{ color: props.themeColor }}>{name}</cite>
                      <span className={`text-sm tracking-tight mt-0.5 ${props.mutedClass}`}>{role}</span>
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

export default function Testimonials({ themeColor, wrapperBg, cardBgClass, borderClass, textClass, mutedClass }: { themeColor: string; wrapperBg: string; cardBgClass: string; borderClass: string; textClass: string; mutedClass: string }) {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: wrapperBg }}>
      <div className="container px-4 z-10 mx-auto">
        <div className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-16">
          <div className="flex justify-center mb-6">
            <span className="pill-accent">Zaheer Reviews</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-center uppercase" style={{ color: themeColor }}>
            What they say
          </h2>
        </div>
        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn data={firstColumn} duration={15} themeColor={themeColor} bgClass={cardBgClass} borderClass={borderClass} textClass={textClass} mutedClass={mutedClass} />
          <TestimonialsColumn data={secondColumn} className="hidden md:block" duration={19} themeColor={themeColor} bgClass={cardBgClass} borderClass={borderClass} textClass={textClass} mutedClass={mutedClass} />
          <TestimonialsColumn data={thirdColumn} className="hidden lg:block" duration={17} themeColor={themeColor} bgClass={cardBgClass} borderClass={borderClass} textClass={textClass} mutedClass={mutedClass} />
        </div>
      </div>
    </section>
  );
}
