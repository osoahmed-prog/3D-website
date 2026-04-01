"use client";

import { lazy, Suspense, useState, useEffect, useRef } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface SplineBackgroundProps {
  sceneUrl: string;
  fallbackColor?: string;
  children?: React.ReactNode;
}

function shouldLoadSpline(mobileBreakpoint = 768): boolean {
  if (typeof window === "undefined") return false;
  const isMobile = window.innerWidth < mobileBreakpoint;
  const isLowEnd = navigator.hardwareConcurrency <= 2;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
  const noWebGL = !gl;
  return !isMobile && !isLowEnd && !noWebGL;
}

export default function SplineBackground({
  sceneUrl,
  fallbackColor = "#000",
  children,
}: SplineBackgroundProps) {
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [splineFailed, setSplineFailed] = useState(false);
  const [canLoad, setCanLoad] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    setCanLoad(shouldLoadSpline());
  }, []);

  useEffect(() => {
    if (!canLoad) return;
    timeoutRef.current = setTimeout(() => {
      if (!splineLoaded) setSplineFailed(true);
    }, 8000);
    return () => clearTimeout(timeoutRef.current);
  }, [canLoad, splineLoaded]);

  function onLoad() {
    clearTimeout(timeoutRef.current);
    setSplineLoaded(true);
  }

  const showFallback = !canLoad || splineFailed;

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden", zIndex: 0 }}>

      {/* Fallback */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background: fallbackColor,
          opacity: splineLoaded && !showFallback ? 0 : 1,
          transition: "opacity 0.6s ease",
        }}
      />

      {/* Spline */}
      {canLoad && !splineFailed && (
        <Suspense fallback={null}>
          <div style={{ position: "absolute", inset: 0, zIndex: 1, overflow: "hidden" }}>
            <Spline
              scene={sceneUrl}
              onLoad={onLoad}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "max(100%, 177.78vh)",
                height: "max(100%, 56.25vw)",
                transform: "translate(-50%, -50%)",
                opacity: splineLoaded ? 1 : 0,
                transition: "opacity 0.6s ease",
                pointerEvents: "all",
              }}
            />
          </div>
        </Suspense>
      )}

      {/* Watermark cover (Bottom Right) */}
      <div style={{ position: "absolute", bottom: 0, right: 0, width: 210, height: 52, background: "#000", zIndex: 20 }} />

      {/* Content */}
      {children && (
        <div style={{ position: "relative", zIndex: 10, width: "100%", height: "100%" }}>
          {children}
        </div>
      )}
    </div>
  );
}
