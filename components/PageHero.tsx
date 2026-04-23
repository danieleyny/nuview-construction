"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ScrambleText from "./ScrambleText";

type Props = {
  eyebrow: string;
  title: string;
  italic?: string;
  sub?: string;
  image: string;
  number?: string;
};

export default function PageHero({ eyebrow, title, italic, sub, image, number }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} className="relative min-h-[86vh] overflow-hidden bg-graphite-950 pt-40">
      <motion.div style={{ y, scale }} className="absolute inset-0 will-animate">
        <Image src={image} alt={title} fill priority quality={90} sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-graphite-950/60 via-graphite-950/70 to-graphite-950" />
      </motion.div>

      <div className="mesh-glow -left-40 top-20 opacity-50" />
      <div className="grid-blueprint absolute inset-0 z-[1] opacity-40 mask-radial" />

      <div className="relative z-10 flex min-h-[80vh] items-end">
        <div className="mx-auto w-full max-w-[1600px] px-6 pb-20 md:px-10 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            {number && <div className="chip chip-volt">{number}</div>}
            <div className="chip">
              <ScrambleText text={eyebrow} speed={45} />
            </div>
          </motion.div>

          <h1 className="display max-w-[18ch] text-balance text-6xl font-medium leading-[0.9] tracking-tightest text-bone-50 md:text-8xl lg:text-[9rem]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {title}
              </motion.span>
            </span>
            {italic && (
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="block italic text-volt-300"
                >
                  {italic}
                </motion.span>
              </span>
            )}
          </h1>

          {sub && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-bone-200 md:text-lg"
            >
              {sub}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
