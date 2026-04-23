"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { process } from "@/lib/data";
import Reveal from "./Reveal";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="relative bg-ink-900 py-32 md:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <Reveal>
                <div className="mb-8 flex items-center gap-4">
                  <div className="h-px w-12 bg-gold-500" />
                  <span className="eyebrow">Our Approach</span>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-5xl lg:text-6xl">
                  A process built on <span className="italic text-gold-500">clarity.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-8 max-w-sm text-pretty leading-relaxed text-bone-300">
                  Four phases. Zero ambiguity. Every Nu-View project moves through the same rigorous
                  sequence — so you always know what's next, who's responsible, and when it'll be done.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="relative md:col-span-8">
            <div className="absolute left-0 top-0 h-full w-px bg-bone-400/15 md:left-6" />
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="absolute left-0 top-0 h-full w-px bg-gold-500 md:left-6"
            />

            <ol className="space-y-16 pl-10 md:pl-20">
              {process.map((p, i) => (
                <Reveal key={p.k} delay={i * 0.1}>
                  <li className="relative">
                    <div className="absolute -left-10 top-2 flex h-3 w-3 items-center justify-center md:-left-[3.85rem]">
                      <span className="absolute h-3 w-3 rounded-full bg-gold-500" />
                      <span className="absolute h-6 w-6 animate-ping rounded-full bg-gold-500/30" />
                    </div>
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-gold-500">{p.k}</span>
                      <h3 className="display text-3xl tracking-tight text-bone-50 md:text-5xl">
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
