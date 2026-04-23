"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Props = {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
  className?: string;
};

export default function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  caption,
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const pct = useMotionValue(50);
  const smooth = useSpring(pct, { damping: 26, stiffness: 220, mass: 0.4 });
  const clip = useTransform(smooth, (v) => `inset(0 ${100 - v}% 0 0)`);
  const left = useTransform(smooth, (v) => `${v}%`);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = (clientX: number) => {
      const r = el.getBoundingClientRect();
      const p = ((clientX - r.left) / r.width) * 100;
      pct.set(Math.max(2, Math.min(98, p)));
    };

    const onMove = (e: MouseEvent) => {
      if (!dragging) return;
      e.preventDefault();
      update(e.clientX);
    };
    const onTouch = (e: TouchEvent) => {
      if (!dragging || !e.touches[0]) return;
      update(e.touches[0].clientX);
    };
    const stop = () => setDragging(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("mouseup", stop);
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchend", stop);
    };
  }, [dragging, pct]);

  const start = () => setDragging(true);

  return (
    <figure className={className}>
      <div
        ref={ref}
        data-cursor="drag"
        onMouseDown={start}
        onTouchStart={start}
        className="group relative aspect-[16/10] w-full overflow-hidden border border-bone-400/10 bg-graphite-950 select-none"
      >
        {/* AFTER (base layer) */}
        <div className="absolute inset-0">
          <Image
            src={after}
            alt={afterLabel}
            fill
            sizes="(max-width: 1024px) 100vw, 90vw"
            className="object-cover"
            priority
          />
          <div className="absolute left-6 top-6 z-10">
            <span className="chip chip-volt">{afterLabel}</span>
          </div>
        </div>

        {/* BEFORE (clipped) */}
        <motion.div style={{ clipPath: clip }} className="absolute inset-0 will-animate">
          <Image
            src={before}
            alt={beforeLabel}
            fill
            sizes="(max-width: 1024px) 100vw, 90vw"
            className="object-cover"
            style={{ filter: "grayscale(100%) contrast(0.92) brightness(0.78)" }}
          />
          <div className="absolute left-6 top-6 z-20">
            <span className="chip">{beforeLabel}</span>
          </div>
        </motion.div>

        {/* divider line */}
        <motion.div
          style={{ left }}
          className="absolute top-0 z-20 flex h-full w-0 items-center justify-center will-animate"
        >
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-volt-300" />
          <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-volt-300/40 blur-[6px]" />
          <div
            className={`relative flex h-14 w-14 cursor-none items-center justify-center rounded-full border border-volt-300 bg-graphite-950 transition-transform duration-300 ${
              dragging ? "scale-110" : "scale-100"
            } group-hover:scale-110`}
            style={{ boxShadow: "0 0 0 6px rgba(212,255,58,0.08), 0 0 30px rgba(212,255,58,0.3)" }}
          >
            <svg width="22" height="12" viewBox="0 0 22 12" fill="none">
              <path
                d="M6 1L1 6L6 11M16 1L21 6L16 11"
                stroke="#D4FF3A"
                strokeWidth="1.4"
                strokeLinecap="square"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </motion.div>

        {/* corner crosshairs */}
        {[
          "top-0 left-0",
          "top-0 right-0 rotate-90",
          "bottom-0 left-0 -rotate-90",
          "bottom-0 right-0 rotate-180",
        ].map((pos) => (
          <div
            key={pos}
            className={`pointer-events-none absolute z-10 h-6 w-6 ${pos}`}
            aria-hidden
          >
            <div className="absolute left-0 top-0 h-3 w-px bg-volt-300/80" />
            <div className="absolute left-0 top-0 h-px w-3 bg-volt-300/80" />
          </div>
        ))}

        {/* scan line */}
        <div className="pointer-events-none absolute inset-0 z-10 opacity-[0.04]" style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent 0, transparent 2px, rgba(212,255,58,0.6) 2px, rgba(212,255,58,0.6) 3px)"
        }}/>
      </div>

      {caption && (
        <figcaption className="mt-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-bone-400">
          <span>{caption}</span>
          <span className="text-volt-300">Drag to reveal ↔</span>
        </figcaption>
      )}
    </figure>
  );
}
