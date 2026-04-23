"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { hero, stats } from "@/lib/data";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = hero.headline;

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-ink-950">
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        <Image
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=2400&q=90"
          alt="Architectural residence"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-ink-950/30 to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/70 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full w-full flex-col justify-between px-6 pb-14 pt-40 md:px-10 md:pb-20 md:pt-44"
      >
        <div className="mx-auto w-full max-w-[1600px] flex-1 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex items-center gap-4"
          >
            <div className="h-px w-12 bg-gold-500" />
            <span className="eyebrow">{hero.eyebrow}</span>
          </motion.div>

          <h1 className="display max-w-[18ch] text-[13vw] font-light leading-[0.95] tracking-tightest text-bone-50 md:text-[8vw] xl:text-[7.5rem]">
            {words.map((w, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 1.2,
                    delay: 0.4 + i * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`block ${w.style === "italic" ? "italic text-gold-500" : ""}`}
                >
                  {w.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-10 max-w-2xl text-pretty text-base leading-relaxed text-bone-200 md:text-lg"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-12 flex flex-wrap items-center gap-4"
          >
            <Link href={hero.ctaPrimary.href} className="btn-primary group">
              {hero.ctaPrimary.label}
              <ArrowUpRight
                size={16}
                strokeWidth={1.75}
                className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
            <Link href={hero.ctaSecondary.href} className="btn-ghost group">
              {hero.ctaSecondary.label}
              <ArrowUpRight
                size={16}
                strokeWidth={1.75}
                className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mx-auto mt-12 grid w-full max-w-[1600px] grid-cols-2 gap-8 border-t border-bone-400/15 pt-8 md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="display text-4xl text-bone-50 md:text-5xl">{s.value}</div>
              <div className="mt-2 text-xs uppercase tracking-widest text-bone-400">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-bone-400"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ArrowDown size={14} strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
