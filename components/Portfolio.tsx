"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { projects } from "@/lib/data";
import Reveal from "./Reveal";
import ScrambleText from "./ScrambleText";

export default function Portfolio() {
  return (
    <section className="relative overflow-hidden bg-graphite-900 py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-volt-300" />
                <span className="eyebrow">
                  <ScrambleText text="Selected Work · 2024" speed={40} />
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display max-w-[20ch] text-balance text-4xl leading-[0.95] tracking-tightest text-bone-50 md:text-6xl lg:text-7xl">
                Projects that <span className="italic text-volt-300">re-draw</span> Philadelphia.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-bone-100 transition-colors hover:text-volt-300"
            >
              Index of Projects
              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
                className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-12 md:gap-8">
          {projects.slice(0, 6).map((p, i) => {
            const large = i === 0 || i === 3;
            return <ProjectCard key={p.id} p={p} large={large} index={i} />;
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  p,
  large,
  index,
}: {
  p: typeof projects[number];
  large: boolean;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { damping: 22, stiffness: 220 });
  const sry = useSpring(ry, { damping: 22, stiffness: 220 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 8);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Reveal delay={index * 0.06} className={large ? "md:col-span-8" : "md:col-span-4"}>
      <Link href="/projects" className="group block">
        <motion.div
          ref={cardRef}
          onMouseMove={onMove}
          onMouseLeave={reset}
          style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
          className={`relative overflow-hidden border border-bone-400/10 bg-graphite-800 will-animate ${
            large ? "aspect-[16/10]" : "aspect-[4/5]"
          }`}
        >
          <motion.div
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={p.image}
              alt={p.title}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

          {/* corner ticks */}
          {[
            "top-3 left-3",
            "top-3 right-3 rotate-90",
            "bottom-3 left-3 -rotate-90",
            "bottom-3 right-3 rotate-180",
          ].map((pos) => (
            <div key={pos} className={`absolute h-3 w-3 ${pos} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}>
              <div className="absolute left-0 top-0 h-full w-px bg-volt-300" />
              <div className="absolute left-0 top-0 h-px w-full bg-volt-300" />
            </div>
          ))}

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <div className="flex items-end justify-between gap-4">
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-volt-300">
                  <span>{p.category}</span>
                  <span className="h-px w-5 bg-volt-300/60" />
                  <span className="text-bone-300">{p.year}</span>
                </div>
                <h3 className="display text-2xl font-medium tracking-tightest text-bone-50 md:text-3xl lg:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-bone-300">{p.location}</p>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-bone-200/25 text-bone-100 transition-all duration-500 group-hover:border-volt-300 group-hover:bg-volt-300 group-hover:text-graphite-950">
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    </Reveal>
  );
}
