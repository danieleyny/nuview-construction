"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { about } from "@/lib/data";
import Reveal from "./Reveal";
import ScrambleText from "./ScrambleText";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-graphite-900 py-28 md:py-40">
      <div className="mesh-glow -right-40 top-20 opacity-60" />
      <div className="mx-auto grid max-w-[1600px] gap-14 px-6 md:grid-cols-12 md:gap-16 md:px-10">
        <div className="relative md:col-span-5">
          <motion.div style={{ y }} className="relative aspect-[3/4] overflow-hidden border border-bone-400/10 will-animate">
            <motion.div style={{ scale }} className="absolute inset-0 will-animate">
              <Image
                src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1400&q=85"
                alt="Nu-View craftsmanship"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute left-4 top-4 flex items-center gap-2">
              <span className="chip">Studio · PHL</span>
            </div>
            <div className="absolute bottom-4 right-4">
              <span className="chip chip-volt">
                <span className="h-1 w-1 animate-pulse-volt rounded-full bg-graphite-950" />
                On site · Now
              </span>
            </div>
          </motion.div>

          <div className="absolute -bottom-10 -right-4 hidden items-center gap-4 border border-volt-300 bg-graphite-950 px-7 py-5 md:flex">
            <div className="display text-5xl leading-none text-volt-300">10<span className="text-3xl">+</span></div>
            <div className="font-mono text-[10px] font-medium uppercase leading-tight tracking-[0.2em] text-bone-200">
              Years of<br />Philadelphia<br />Craft
            </div>
          </div>
        </div>

        <div className="md:col-span-7 md:pt-4">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-volt-300" />
              <span className="eyebrow">
                <ScrambleText text="About · Nu-View" speed={45} />
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="display max-w-[22ch] text-balance text-4xl leading-[0.95] tracking-tightest text-bone-50 md:text-6xl lg:text-[4.5rem]">
              Not just a crew.
              <br />
              A <span className="italic text-volt-300">construction system.</span>
            </h2>
          </Reveal>

          <div className="mt-10 space-y-6 text-pretty text-base leading-relaxed text-bone-200 md:text-lg">
            {about.body.map((p, i) => (
              <Reveal key={i} delay={0.2 + i * 0.1}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.5}>
            <div className="mt-12 grid grid-cols-1 gap-px border-t border-bone-400/15 bg-bone-400/10 sm:grid-cols-2">
              {about.pillars.map((p) => (
                <div key={p.k} className="group relative overflow-hidden bg-graphite-900 p-6 transition-colors duration-500 hover:bg-graphite-800">
                  <div className="absolute right-0 top-0 h-6 w-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <div className="absolute right-0 top-0 h-3 w-px bg-volt-300" />
                    <div className="absolute right-0 top-0 h-px w-3 bg-volt-300" />
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-volt-300">{p.k}</span>
                    <h3 className="display text-xl font-semibold text-bone-50">{p.t}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-bone-300">{p.d}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.6}>
            <Link
              href="/about"
              className="group mt-12 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-bone-100 transition-colors hover:text-volt-300"
            >
              Read the full story
              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
                className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
