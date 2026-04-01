"use client";

import { Marquee } from "@/components/SkillMarquee";

interface Logo {
  id: string;
  description: string;
  image: string;
  className?: string;
  invertOnDark?: boolean;
}

interface Logos3Props {
  heading?: string;
  logos?: Logo[];
  className?: string;
  themeColor?: string;
  bgHex?: string;
  textColor?: string;
}

const Logos3 = ({
  heading = "Trusted by these companies",
  themeColor = "#BEF264",
  bgHex = "#000000",
  textColor = "#ffffff",
  logos = [
    {
      id: "pepsi",
      description: "Pepsi",
      image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Pepsi_logo_2014.svg",
      className: "h-11 w-auto",
      invertOnDark: false,
    },
    {
      id: "mcdonalds",
      description: "McDonald's",
      image: "https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg",
      className: "h-9 w-auto",
      invertOnDark: false,
    },
    {
      id: "google",
      description: "Google",
      image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      className: "h-8 w-auto",
      invertOnDark: false,
    },
    {
      id: "microsoft",
      description: "Microsoft",
      image: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
      className: "h-7 w-auto",
      invertOnDark: false,
    },
    {
      id: "amazon",
      description: "Amazon",
      image: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
      className: "h-8 w-auto mt-2",
      invertOnDark: true,
    },
    {
      id: "apple",
      description: "Apple",
      image: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      className: "h-9 w-auto mb-1",
      invertOnDark: true,
    },
  ],
}: Logos3Props) => {
  // Shadcn generic templates use black SVG files. If the page is black, invert them to white.
  const isInverted = bgHex === "#000000" || bgHex === "#0a0a0a";

  return (
    <section className="py-24" style={{ background: bgHex, borderTop: `1px solid ${isInverted ? '#1a1a1a' : '#d8d3c8'}` }}>
      <div className="container px-6 md:px-20 flex flex-col items-center text-center mx-auto">
        <div className="mb-10 flex justify-center">
          <span className="pill-accent">{heading}</span>
        </div>
      </div>
      <div className="pt-2">
        <div className="relative mx-auto flex items-center justify-center lg:max-w-5xl">
          <Marquee speed={30} className="mt-0 sm:mt-0" pauseOnHover>
            <div className="flex items-center gap-16 px-8 flex-shrink-0">
              {logos.map((logo) => (
                <div key={logo.id} className={`flex shrink-0 items-center justify-center transition-opacity opacity-100 ${isInverted && logo.invertOnDark ? 'invert' : ''}`}>
                  <img
                    src={logo.image}
                    alt={logo.description}
                    className={`object-contain min-w-[120px] ${logo.className}`}
                  />
                </div>
              ))}
            </div>
          </Marquee>
          <div className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none" style={{ background: `linear-gradient(to right, ${bgHex}, transparent)` }}></div>
          <div className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none" style={{ background: `linear-gradient(to left, ${bgHex}, transparent)` }}></div>
        </div>
      </div>
    </section>
  );
};

export { Logos3 };
