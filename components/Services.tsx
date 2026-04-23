"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { services } from "@/lib/data";
import Reveal from "./Reveal";
import ScrambleText from "./ScrambleText";

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Horizontal scroll: move track by -75% over the scroll range
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={ref} className="relative bg-graphite-950" style={{ height: `${services.length * 60}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="grid-blueprint absolute inset-0 opacity-40 mask-radial" />
        <div className="mesh-glow -left-40 bottom-0 opacity-50" />

        <div className="relative z-10 mx-auto mb-10 w-full max-w-[1600px] px-6 md:px-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <Reveal>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-volt-300" />
                  <span className="eyebrow">
                    <ScrambleText text="Capabilities · 06" speed={40} />
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="display max-w-[18ch] text-balance text-4xl leading-[0.95] tracking-tightest text-bone-50 md:text-6xl lg:text-7xl">
                  Full-scope <span className="italic text-volt-300">construction,</span> end to end.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <div className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-bone-400 md:block">
                Scroll ↓ to traverse →
              </div>
            </Reveal>
          </div>
        </div>

        <div className="relative z-10 w-full overflow-hidden">
          <motion.div style={{ x }} className="flex w-max gap-6 px-6 md:gap-10 md:px-10 will-animate">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} s={s} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, index }: { s: typeof services[number]; index: number }) {
  return (
    <Link
      href={`/services#${s.slug}`}
      className="group relative block h-[62vh] w-[82vw] shrink-0 overflow-hidden border border-bone-400/10 bg-graphite-800 md:h-[70vh] md:w-[54vw] lg:w-[42vw]"
    >
      <Image
        src={s.image}
        alt={s.title}
        fill
        sizes="(max-width: 768px) 85vw, 45vw"
        className="object-cover transition-transform duration-[1600ms] group-hover:scale-[1.07]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/50 to-graphite-950/10" />

      <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-12">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-volt-300">
            {s.number} / 06
          </span>
          <div className="flex h-11 w-11 items-center justify-center border border-bone-200/25 text-bone-100 transition-all duration-500 group-hover:border-volt-300 group-hover:bg-volt-300 group-hover:text-graphite-950">
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </div>
        </div>

        <div>
          <h3 className="display text-3xl leading-[0.95] tracking-tightest text-bone-50 md:text-5xl lg:text-6xl">
            {s.title}
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-bone-200 md:text-base">
            {s.short}
          </p>
          <div className="mt-6 hairline" />
          <div className="mt-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-bone-300">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-6 bg-bone-400/40" />
            <span className="transition-colors group-hover:text-volt-300">Explore service</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
