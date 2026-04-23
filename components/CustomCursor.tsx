"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 28, stiffness: 400, mass: 0.35 });
  const sy = useSpring(y, { damping: 28, stiffness: 400, mass: 0.35 });

  const [mode, setMode] = useState<"default" | "link" | "drag">("default");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!hasFinePointer) return;
    setReady(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      if (t.closest("[data-cursor='drag']")) setMode("drag");
      else if (t.closest("a, button, [role='button'], [data-cursor='link']")) setMode("link");
      else setMode("default");
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  if (!ready) return null;

  const size = mode === "link" ? 56 : mode === "drag" ? 76 : 14;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] rounded-full"
        style={{
          x: sx,
          y: sy,
          translateX: "-50%",
          translateY: "-50%",
          width: size,
          height: size,
          backgroundColor: mode === "default" ? "#D4FF3A" : "transparent",
          border: mode === "default" ? "none" : "1px solid rgba(212,255,58,0.9)",
          mixBlendMode: mode === "default" ? "difference" : "normal",
          transition: "width 0.35s cubic-bezier(0.16,1,0.3,1), height 0.35s cubic-bezier(0.16,1,0.3,1), background-color 0.3s, border 0.3s",
        }}
      >
        {mode === "drag" && (
          <div className="flex h-full w-full items-center justify-center font-mono text-[9px] uppercase tracking-widest text-volt-300">
            ← Drag →
          </div>
        )}
      </motion.div>
    </>
  );
}
