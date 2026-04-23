"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin, Zap } from "lucide-react";
import { useRef } from "react";
import ScrambleText from "./ScrambleText";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 280]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[108vh] w-full overflow-hidden bg-graphite-950 pt-32 md:pt-40"
    >
      {/* background image + mesh */}
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0 z-0 will-animate">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2400&q=90"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-graphite-950/70 via-graphite-950/80 to-graphite-950" />
      </motion.div>

      <div className="mesh-glow -left-64 top-1/4" />
      <div className="mesh-glow right-0 bottom-0 opacity-70" />
      <div className="grid-blueprint absolute inset-0 z-[1] opacity-60 mask-radial" />

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative z-10 mx-auto grid w-full max-w-[1600px] gap-10 px-6 pb-14 md:px-10 md:pb-20 lg:grid-cols-12"
      >
        {/* Left content */}
        <div className="flex flex-col justify-between lg:col-span-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 flex flex-wrap items-center gap-3"
            >
              <div className="chip chip-volt">
                <Zap size={10} strokeWidth={2.5} /> Philadelphia
              </div>
              <div className="chip">
                <span className="h-1.5 w-1.5 animate-pulse-volt rounded-full bg-volt-300" />
                Accepting 2026 Projects
              </div>
              <div className="chip">
                <ScrambleText text="EST · 2015" speed={55} />
              </div>
            </motion.div>

            <h1 className="display text-[clamp(3.2rem,11vw,10.5rem)] font-medium leading-[0.88] tracking-tightest text-bone-50">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  We build
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  <span className="text-stroke">what&apos;s</span>{" "}
                  <span className="italic text-volt-300">next.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.0 }}
              className="mt-10 max-w-xl text-pretty text-base leading-relaxed text-bone-200 md:text-lg"
            >
              A Philadelphia design-build general contractor engineered for modern residences,
              commercial interiors, and the structures that redefine the city skyline.
              <span className="text-volt-300"> Precision in · Nothing out of place.</span>
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2 }}
            className="mt-12 flex flex-wrap items-center gap-5"
          >
            <MagneticButton href="/contact">
              Start a Project
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </MagneticButton>
            <MagneticButton href="/projects" className="btn-ghost" strength={14}>
              Explore Work
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right rail */}
        <motion.aside
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="relative hidden lg:col-span-4 lg:flex lg:flex-col lg:justify-end"
        >
          <div className="relative h-[340px] w-full overflow-hidden border border-bone-400/10 bg-graphite-800">
            <Image
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1400&q=85"
              alt="Rittenhouse Penthouse"
              fill
              sizes="30vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-graphite-950 via-graphite-950/60 to-transparent p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-volt-300">
                <span className="h-1 w-4 bg-volt-300" /> Featured
              </div>
              <div className="display mt-2 text-xl leading-tight text-bone-50">
                Rittenhouse Penthouse
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-[11px] text-bone-300">
                <MapPin size={11} strokeWidth={1.5} />
                Rittenhouse Square · 2024
              </div>
            </div>
            <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-volt-300 bg-graphite-950/70 text-volt-300 backdrop-blur">
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-px bg-bone-400/15">
            <div className="bg-graphite-900 p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-400">Licensed</div>
              <div className="display mt-1 text-sm text-bone-50">PA · NJ</div>
            </div>
            <div className="bg-graphite-900 p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-400">Rating</div>
              <div className="display mt-1 text-sm text-volt-300">★ 5.0 Google</div>
            </div>
          </div>
        </motion.aside>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-bone-400"
        >
          Scroll
          <ArrowDown size={12} strokeWidth={1.5} className="text-volt-300" />
        </motion.div>
      </motion.div>
    </section>
  );
}
