import { cn } from "@/lib/utils";
import { DollarSign, Database, Globe, TrendingUp, Brain, Shield } from "lucide-react";

const features = [
  {
    title: "Zero Subscriptions",
    description: "No monthly fees. No platform lock-in. You pay once, you own it outright — forever. No Webflow, Wix, or Squarespace ransom.",
    icon: <DollarSign className="w-6 h-6" />,
  },
  {
    title: "Built to Scale — TBs of Data",
    description: "Vector store backend underneath every site. Your content and media can scale to terabytes without ever slowing the experience.",
    icon: <Database className="w-6 h-6" />,
  },
  {
    title: "Hosting & Domain, Free",
    description: "Domain and hosting included in every build. You focus on growing the business. We handle the infrastructure — indefinitely.",
    icon: <Globe className="w-6 h-6" />,
  },
  {
    title: "Marketing Ready From Day One",
    description: "SEO architecture, analytics, conversion tracking, and social meta — all wired in at build time. Not bolted on six months later.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    title: "Designed with Neuropsychology",
    description: "Our 3D environments are engineered using how the brain actually processes spatial information — guiding attention and converting.",
    icon: <Brain className="w-6 h-6" />,
  },
  {
    title: "One Build. Permanent Asset.",
    description: "Subscriptions disappear the moment you stop paying. Your NATZAK site is yours — a permanent digital asset that compounds in value.",
    icon: <Shield className="w-6 h-6" />,
  },
];

export function FeaturesSectionWithHoverEffects() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 relative z-10 py-10 max-w-7xl mx-auto">
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r py-10 relative group/feature border-zinc-900",
        (index === 0 || index === 3) && "lg:border-l border-zinc-900",
        index < 3 && "lg:border-b border-zinc-900"
      )}
    >
      {/* Top-row hover gradient — rises from bottom */}
      {index < 3 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-zinc-900/60 to-transparent pointer-events-none" />
      )}
      {/* Bottom-row hover gradient — falls from top */}
      {index >= 3 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-zinc-900/60 to-transparent pointer-events-none" />
      )}

      {/* Icon */}
      <div className="mb-4 relative z-10 px-10 text-[#00D4CC]/60 group-hover/feature:text-[#00D4CC] transition-colors duration-200">
        {icon}
      </div>

      {/* Title */}
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-zinc-800 group-hover/feature:bg-[#00D4CC] transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-white font-black italic uppercase tracking-tighter">
          {title}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-zinc-500 group-hover/feature:text-zinc-300 transition-colors duration-200 max-w-xs relative z-10 px-10 leading-relaxed">
        {description}
      </p>
    </div>
  );
};
