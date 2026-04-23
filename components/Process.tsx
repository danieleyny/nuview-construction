"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { process } from "@/lib/data";
import Reveal from "./Reveal";
import ScrambleText from "./ScrambleText";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-graphite-950 py-28 md:py-40">
      <div className="grid-blueprint absolute inset-0 opacity-50 mask-radial" />
      <div className="mesh-glow left-0 top-0 opacity-40" />

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Reveal>
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-10 bg-volt-300" />
                  <span className="eyebrow">
                    <ScrambleText text="Process · 04 Phases" speed={40} />
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="display text-4xl leading-[0.95] tracking-tightest text-bone-50 md:text-5xl lg:text-6xl">
                  Engineered <span className="italic text-volt-300">clarity</span>, every project.
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-sm text-pretty leading-relaxed text-bone-300">
                  Four phases. Zero ambiguity. A disciplined sequence so you always know what&apos;s
                  next, who&apos;s on it, and when it&apos;ll be done.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="relative md:col-span-8">
            <div className="absolute left-0 top-0 h-full w-px bg-bone-400/15 md:left-6" />
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="absolute left-0 top-0 h-full w-px bg-volt-300 will-animate"
            />
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="absolute left-0 top-0 h-full w-[3px] bg-volt-300/40 blur-[4px] will-animate md:left-[23px]"
            />

            <ol className="space-y-16 pl-10 md:pl-20">
              {process.map((p, i) => (
                <Reveal key={p.k} delay={i * 0.08}>
                  <li className="relative">
                    <div className="absolute -left-10 top-2 flex h-3 w-3 items-center justify-center md:-left-[3.85rem]">
                      <span className="absolute h-3 w-3 rotate-45 bg-volt-300" />
                      <span className="absolute h-8 w-8 animate-pulse-volt rounded-full border border-volt-300/40" />
                    </div>
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-[11px] font-semibold text-volt-300">
                        {p.k}/04
                      </span>
                      <h3 className="display text-3xl font-semibold tracking-tightest text-bone-50 md:text-5xl">
                        {p.t}
                      </h3>
                    </div>
                    <p className="mt-4 max-w-xl text-pretty leading-relaxed text-bone-300 md:text-lg">
                      {p.d}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
