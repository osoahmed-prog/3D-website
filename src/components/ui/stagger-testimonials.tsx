"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const SQRT_5000 = Math.sqrt(5000);

const testimonials = [
  {
    tempId: 0,
    testimonial: "Zaheer built our 3D landing page in 4 days. It's the first thing every investor mentions in meetings.",
    by: "Marcus, Founder at PulseStudio",
    imgSrc: "https://i.pravatar.cc/150?img=11",
  },
  {
    tempId: 1,
    testimonial: "The AI knowledge base he built for us replaced three junior analysts. I mean that as a compliment.",
    by: "Tom, COO at DataEdge",
    imgSrc: "https://i.pravatar.cc/150?img=14",
  },
  {
    tempId: 2,
    testimonial: "Zero revisions. First delivery was the final delivery. That genuinely doesn't happen with other freelancers.",
    by: "Carlos, Product Lead at LaunchHQ",
    imgSrc: "https://i.pravatar.cc/150?img=57",
  },
  {
    tempId: 3,
    testimonial: "Our 3D product showcase increased conversions by 43% in month one. Zaheer understood the brief before I finished explaining it.",
    by: "Priya, Head of E-commerce at LuxeStore",
    imgSrc: "https://i.pravatar.cc/150?img=47",
  },
  {
    tempId: 4,
    testimonial: "The RAG bot handles 400 customer queries a day. Zero hallucinations. Every answer cited. Extraordinary work.",
    by: "Sarah, CTO at LexisAI",
    imgSrc: "https://i.pravatar.cc/150?img=44",
  },
  {
    tempId: 5,
    testimonial: "Zaheer doesn't just build what you ask for. He builds what you actually needed.",
    by: "Nia, CPO at GrowthOS",
    imgSrc: "https://i.pravatar.cc/150?img=49",
  },
  {
    tempId: 6,
    testimonial: "I've hired 20+ freelancers over the years. Zaheer is the only one I call back every single time.",
    by: "James, Founder at NovaBrand",
    imgSrc: "https://i.pravatar.cc/150?img=15",
  },
  {
    tempId: 7,
    testimonial: "He built us a private AI system that indexes our entire 10-year document archive. Ahead of schedule and under budget.",
    by: "Rachel, Legal Director at Nexus Law",
    imgSrc: "https://i.pravatar.cc/150?img=46",
  },
  {
    tempId: 8,
    testimonial: "The Spline integration alone was worth twice the price. Our clients spend 20 minutes on the hero section.",
    by: "Diego, Creative Director at FormFactor",
    imgSrc: "https://i.pravatar.cc/150?img=59",
  },
  {
    tempId: 9,
    testimonial: "Working with Zaheer felt like having a senior engineer embedded in the team — not a hired contractor.",
    by: "Aisha, CTO at ScaleStack",
    imgSrc: "https://i.pravatar.cc/150?img=45",
  },
  {
    tempId: 10,
    testimonial: "Our website went from a template nobody looked at to a 3D experience people screenshot and share. Insane ROI.",
    by: "Brett, CMO at VertexBrand",
    imgSrc: "https://i.pravatar.cc/150?img=12",
  },
  {
    tempId: 11,
    testimonial: "Zaheer's work is neuropsychology applied to code. You feel the difference before you understand why.",
    by: "Elena, Brand Director at Mindframe",
    imgSrc: "https://i.pravatar.cc/150?img=48",
  },
];

interface TestimonialCardProps {
  position: number;
  testimonial: (typeof testimonials)[0];
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  position,
  testimonial,
  handleMove,
  cardSize,
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out",
        isCenter
          ? "z-10 bg-primary text-primary-foreground border-primary"
          : "z-0 bg-card text-card-foreground border-border hover:border-primary/50"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%)
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter
          ? "0px 8px 0px 4px hsl(var(--border))"
          : "0px 0px 0px 0px transparent",
      }}
    >
      <span
        className="absolute block origin-top-right rotate-45 bg-border"
        style={{
          right: -2,
          top: 48,
          width: SQRT_5000,
          height: 2,
        }}
      />
      <img
        src={testimonial.imgSrc}
        alt={testimonial.by.split(",")[0]}
        className="mb-4 h-14 w-12 bg-muted object-cover object-top"
        style={{
          boxShadow: "3px 3px 0px hsl(var(--background))",
        }}
      />
      <h3
        className={cn(
          "text-base sm:text-lg font-bold uppercase tracking-tight leading-snug",
          isCenter ? "text-primary-foreground" : "text-foreground"
        )}
      >
        &ldquo;{testimonial.testimonial}&rdquo;
      </h3>
      <p
        className={cn(
          "absolute bottom-8 left-8 right-8 mt-2 text-xs font-bold uppercase tracking-widest",
          isCenter ? "text-primary-foreground/80" : "text-muted-foreground"
        )}
      >
        — {testimonial.by}
      </p>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState(testimonials);

  const handleMove = (steps: number) => {
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 640px)");
      setCardSize(matches ? 365 : 290);
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-muted/30" style={{ height: 600 }}>
      {testimonialsList.map((testimonial, index) => {
        const position =
          testimonialsList.length % 2
            ? index - (testimonialsList.length + 1) / 2
            : index - testimonialsList.length / 2;
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        );
      })}

      {/* Nav buttons */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          onClick={() => handleMove(-1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-background border-2 border-border hover:bg-primary hover:text-primary-foreground hover:border-primary",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => handleMove(1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-background border-2 border-border hover:bg-primary hover:text-primary-foreground hover:border-primary",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
