"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ElementType;
  relatedIds: number[];
  status: "completed" | "in-progress" | "upcoming";
  energy: number;
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
}

export function RadialOrbitalTimeline({
  timelineData,
}: RadialOrbitalTimelineProps) {
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [pulsingItems, setPulsingItems] = useState<number[]>([]);
  const [centerPulse, setCenterPulse] = useState(false);

  const totalItems = timelineData.length;
  const angleStep = 360 / totalItems;

  useEffect(() => {
    let animFrame: number;
    if (autoRotate) {
      const rotate = () => {
        setRotationAngle((prev) => (prev + 0.2) % 360);
        animFrame = requestAnimationFrame(rotate);
      };
      animFrame = requestAnimationFrame(rotate);
    }
    return () => cancelAnimationFrame(animFrame);
  }, [autoRotate]);

  const handleItemClick = useCallback(
    (id: number) => {
      setAutoRotate(false);
      if (activeItem === id) {
        setActiveItem(null);
        setPulsingItems([]);
        setCenterPulse(false);
        setAutoRotate(true);
        return;
      }
      setActiveItem(id);
      const item = timelineData.find((i) => i.id === id);
      if (item) {
        setPulsingItems(item.relatedIds);
        setCenterPulse(true);
        setTimeout(() => setCenterPulse(false), 2000);
      }
    },
    [activeItem, timelineData]
  );

  const activeData = timelineData.find((i) => i.id === activeItem);

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-8 w-full min-h-[600px] py-8 px-4">
      {/* Orbital ring */}
      <div className="relative flex items-center justify-center" style={{ width: 500, height: 500, flexShrink: 0 }}>
        {/* Outer ring */}
        <div
          className="absolute rounded-full border border-[#00D4CC]/20"
          style={{ width: 460, height: 460 }}
        />
        {/* Inner ring */}
        <div
          className="absolute rounded-full border border-[#00D4CC]/10"
          style={{ width: 340, height: 340 }}
        />

        {/* Center orb */}
        <div
          className={cn(
            "absolute z-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-500",
            centerPulse ? "scale-110" : "scale-100"
          )}
          style={{
            width: 90,
            height: 90,
            background: "radial-gradient(circle at 40% 40%, #00D4CC, #00a8a2, #006664)",
            boxShadow: centerPulse
              ? "0 0 60px rgba(0,212,204,0.8), 0 0 120px rgba(0,212,204,0.4)"
              : "0 0 30px rgba(0,212,204,0.5), 0 0 60px rgba(0,212,204,0.2)",
          }}
          onClick={() => {
            setActiveItem(null);
            setPulsingItems([]);
            setAutoRotate((r) => !r);
          }}
        >
          <span className="text-black font-black text-xs tracking-widest uppercase select-none">
            NATZAK
          </span>
        </div>

        {/* Nodes */}
        {timelineData.map((item, index) => {
          const angle = ((index * angleStep + rotationAngle) * Math.PI) / 180;
          const radius = 200;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const isActive = activeItem === item.id;
          const isPulsing = pulsingItems.includes(item.id);
          const isHovered = hoveredItem === item.id;
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="absolute"
              style={{
                transform: `translate(${x}px, ${y}px)`,
                transition: "transform 0.05s linear",
              }}
            >
              {/* Pulse ring */}
              {(isPulsing || isActive) && (
                <div
                  className="absolute rounded-full animate-ping"
                  style={{
                    width: 56,
                    height: 56,
                    top: -28,
                    left: -28,
                    background: "rgba(0,212,204,0.15)",
                    animationDuration: "1.5s",
                  }}
                />
              )}

              {/* Node button */}
              <button
                onClick={() => handleItemClick(item.id)}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className={cn(
                  "relative rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none",
                  isActive
                    ? "bg-[#00D4CC] text-black shadow-lg"
                    : isPulsing
                    ? "bg-[#00D4CC]/30 text-[#00D4CC] border border-[#00D4CC]"
                    : isHovered
                    ? "bg-[#00D4CC]/20 text-[#00D4CC] border border-[#00D4CC]/60"
                    : "bg-zinc-900 text-[#00D4CC]/70 border border-zinc-800 hover:border-[#00D4CC]/40"
                )}
                style={{
                  width: 48,
                  height: 48,
                  transform: "translate(-50%, -50%)",
                  boxShadow: isActive
                    ? "0 0 20px rgba(0,212,204,0.6)"
                    : isPulsing
                    ? "0 0 12px rgba(0,212,204,0.3)"
                    : "none",
                }}
                aria-label={item.title}
              >
                <Icon size={18} />
              </button>

              {/* Label */}
              {(isHovered || isActive) && (
                <div
                  className="absolute pointer-events-none"
                  style={{
                    top: "50%",
                    left: "50%",
                    transform: `translate(${x > 0 ? "8px" : "calc(-100% - 8px)"}, -50%)`,
                    whiteSpace: "nowrap",
                  }}
                >
                  <span className="text-[10px] font-black tracking-widest uppercase text-[#00D4CC] bg-black px-2 py-1 border border-[#00D4CC]/30">
                    {item.title}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Detail panel */}
      <div className="w-full lg:w-80 xl:w-96">
        {activeData ? (
          <div
            className="border border-[#00D4CC]/30 bg-zinc-950 p-6"
            style={{ boxShadow: "0 0 40px rgba(0,212,204,0.08)" }}
          >
            {/* Category badge */}
            <div className="flex items-center justify-between mb-4">
              <Badge className="bg-[#00D4CC]/10 text-[#00D4CC] border border-[#00D4CC]/30 rounded-none text-[9px] tracking-[0.3em] uppercase font-black">
                {activeData.category}
              </Badge>
              <span className="text-[9px] font-black tracking-[0.4em] uppercase text-[#00D4CC]">
                INCLUDED
              </span>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white mb-3">
              {activeData.title}
            </h3>

            {/* Content */}
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              {activeData.content}
            </p>

            {/* Energy bar */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#00D4CC]/60">
                  Capability
                </span>
                <span className="text-[9px] font-black text-[#00D4CC]">
                  {activeData.energy}%
                </span>
              </div>
              <div className="h-0.5 bg-zinc-900 w-full">
                <div
                  className="h-full transition-all duration-700"
                  style={{
                    width: `${activeData.energy}%`,
                    background: "linear-gradient(to right, #00D4CC, #fff)",
                  }}
                />
              </div>
            </div>

            {/* Related */}
            {activeData.relatedIds.length > 0 && (
              <div className="border-t border-zinc-900 pt-4 mt-4">
                <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-zinc-600 mb-2">
                  Connected Features
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeData.relatedIds.map((rid) => {
                    const rel = timelineData.find((t) => t.id === rid);
                    if (!rel) return null;
                    return (
                      <button
                        key={rid}
                        onClick={() => handleItemClick(rid)}
                        className="text-[9px] font-black tracking-widest uppercase text-[#00D4CC]/70 border border-[#00D4CC]/20 px-2 py-1 hover:border-[#00D4CC] hover:text-[#00D4CC] transition-colors"
                      >
                        {rel.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="border border-zinc-900 bg-zinc-950/50 p-6 text-center">
            <div
              className="w-12 h-12 rounded-full border border-[#00D4CC]/20 flex items-center justify-center mx-auto mb-4"
              style={{ boxShadow: "0 0 20px rgba(0,212,204,0.1)" }}
            >
              <div className="w-2 h-2 rounded-full bg-[#00D4CC] animate-pulse" />
            </div>
            <p className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-600">
              Select a node to explore
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
