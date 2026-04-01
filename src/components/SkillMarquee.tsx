"use client";

import * as React from "react";

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  pauseOnHover?: boolean;
  direction?: "left" | "right";
  speed?: number;
}

export function Marquee({
  children,
  pauseOnHover = false,
  direction = "left",
  speed = 30,
  className,
  ...props
}: MarqueeProps) {
  return (
    <div 
      className={cn("w-full overflow-hidden sm:mt-24 mt-10 z-10", className)} 
      {...props}
    >
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee var(--duration) linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee var(--duration) linear infinite reverse;
        }
      `}</style>
      <div className="relative flex max-w-[100vw] overflow-hidden py-5">
        <div 
          className={cn(
            "flex min-w-max shrink-0 animate-marquee",
            pauseOnHover && "hover:[animation-play-state:paused]",
            direction === "right" && "animate-marquee-reverse"
          )}
          style={{ "--duration": `${speed}s` } as React.CSSProperties}
        >
          {children}
          {children}
        </div>
      </div>
    </div>
  );
}

const TECH_LOGOS = [
  { name: "React", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", invertOnDark: false },
  { name: "TypeScript", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", invertOnDark: false },
  { name: "Node.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", invertOnDark: false },
  { name: "Tailwind", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", invertOnDark: false },
  { name: "Python", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", invertOnDark: false },
  { name: "PostgreSQL", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg", invertOnDark: false },
  { name: "Supabase", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg", invertOnDark: false },
  { name: "Docker", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg", invertOnDark: false },
  { name: "AWS", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", invertOnDark: true },
  { name: "Figma", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg", invertOnDark: false },
  { name: "OpenAI", url: "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg", invertOnDark: true },
  { name: "Claude", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Anthropic.png/600px-Anthropic.png", invertOnDark: false },
  { name: "LangChain", url: "https://avatars.githubusercontent.com/u/126720054?s=200&v=4", invertOnDark: false },
  { name: "Shopify", url: "https://vectorlogo.zone/logos/shopify/shopify-icon.svg", invertOnDark: false },
  { name: "WordPress", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-plain.svg", invertOnDark: true }
];

export default function SkillMarquee({ bgHex = "#000", textColor = "#fff" }: { bgHex?: string, textColor?: string }) {
  const isInverted = bgHex === "#000000" || bgHex === "#0a0a0a" || bgHex === "#000";

  return (
    <section className="pb-10 pt-0" style={{ background: bgHex }}>
      <Marquee speed={40} className="mt-0 sm:mt-4 gap-8" pauseOnHover>
        <div className="flex items-center gap-16 px-8 mr-8">
          {TECH_LOGOS.map((tech, i) => (
             <div key={i} className="flex flex-shrink-0 items-center gap-3 opacity-90 hover:opacity-100 transition-all">
               <img src={tech.url} alt={tech.name} className={`h-8 md:h-12 w-auto object-contain flex-shrink-0 min-w-[32px] ${isInverted && tech.invertOnDark ? 'invert' : ''}`} />
               <span className="font-poppins font-light text-xs md:text-sm tracking-widest uppercase flex-shrink-0 whitespace-nowrap" style={{ color: textColor }}>{tech.name}</span>
             </div>
          ))}
        </div>
      </Marquee>
    </section>
  );
}

// Named export mapping
export { SkillMarquee };
