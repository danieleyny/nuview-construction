"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { useRef } from "react";
import { company } from "@/lib/data";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";
import ScrambleText from "./ScrambleText";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section ref={ref} className="relative h-[92vh] min-h-[720px] overflow-hidden bg-graphite-950">
      <motion.div style={{ y, scale }} className="absolute inset-0 will-animate">
        <Image
          src="https://images.unsplash.com/photo-1565402170291-8491f14678db?w=2400&q=90"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-graphite-950/60" />
      </motion.div>

      <div className="mesh-glow -left-32 bottom-10 opacity-60" />
      <div className="mesh-glow right-0 top-0 opacity-60" />
      <div className="grid-blueprint absolute inset-0 z-[1] opacity-40 mask-radial" />

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <div className="max-w-5xl">
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-volt-300" />
                <span className="eyebrow">
                  <ScrambleText text="Begin · 001" speed={35} />
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-balance text-5xl font-medium leading-[0.88] tracking-tightest text-bone-50 md:text-8xl lg:text-[10rem]">
                Let&apos;s build
                <br />
                <span className="italic text-volt-300">what&apos;s next.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-10 max-w-xl text-pretty text-lg leading-relaxed text-bone-200">
                Free in-home consultation. We walk the space, talk through your vision, and give
                you an honest read on scope, timeline, and investment — usually within a week.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-12 flex flex-wrap items-center gap-6">
                <MagneticButton href="/contact">
                  Request Consultation
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </MagneticButton>
                <a
                  href={company.phoneHref}
                  className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-bone-100 transition-colors hover:text-volt-300"
                >
                  <Phone size={12} strokeWidth={1.5} />
                  {company.phone}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
