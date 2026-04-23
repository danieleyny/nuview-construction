"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { about } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink-900 py-32 md:py-48">
      <div className="mx-auto grid max-w-[1600px] gap-16 px-6 md:grid-cols-12 md:gap-20 md:px-10">
        <div className="relative md:col-span-5">
          <motion.div style={{ y }} className="relative aspect-[3/4] overflow-hidden will-change-transform">
            <Image
              src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1400&q=85"
              alt="Nu-View craftsmanship"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute -bottom-8 -right-4 hidden items-center gap-4 bg-gold-500 px-8 py-6 text-ink-900 md:flex">
            <div className="display text-5xl leading-none">10<span className="text-3xl">+</span></div>
            <div className="text-[11px] font-medium uppercase leading-tight tracking-[0.2em]">
              Years of<br />Philadelphia<br />Craft
            </div>
          </div>
        </div>

        <div className="md:col-span-7 md:pt-8">
          <Reveal>
            <div className="mb-8 flex items-center gap-4">
              <div className="h-px w-12 bg-gold-500" />
              <span className="eyebrow">{about.eyebrow}</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="display max-w-[22ch] text-balance text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl lg:text-7xl">
              {about.heading.split(" — ")[0]} —{" "}
              <span className="italic text-gold-500">{about.heading.split(" — ")[1]}</span>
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
            <div className="mt-12 grid grid-cols-1 gap-px border-t border-bone-400/15 bg-bone-400/15 sm:grid-cols-2">
              {about.pillars.map((p) => (
                <div key={p.k} className="group bg-ink-900 p-6 transition-colors duration-500 hover:bg-ink-800">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-gold-500">{p.k}</span>
                    <h3 className="display text-xl text-bone-50">{p.t}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-bone-300">{p.d}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.6}>
            <Link
              href="/about"
              className="group mt-12 inline-flex items-center gap-3 text-sm uppercase tracking-widest text-bone-100 transition-colors hover:text-gold-500"
            >
              Our Story
              <ArrowUpRight
                size={16}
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
