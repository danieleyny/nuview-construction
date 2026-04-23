"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Props = {
  eyebrow: string;
  title: string;
  italic?: string;
  sub?: string;
  image: string;
};

export default function PageHero({ eyebrow, title, italic, sub, image }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} className="relative h-[80vh] min-h-[560px] overflow-hidden bg-ink-950">
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        <Image src={image} alt={title} fill priority quality={90} sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-ink-950/40 to-ink-950" />
      </motion.div>

      <div className="relative z-10 flex h-full items-end">
        <div className="mx-auto w-full max-w-[1600px] px-6 pb-20 md:px-10 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex items-center gap-4"
          >
            <div className="h-px w-12 bg-gold-500" />
            <span className="eyebrow">{eyebrow}</span>
          </motion.div>

          <h1 className="display max-w-[18ch] text-balance text-6xl leading-[0.95] tracking-tightest text-bone-50 md:text-8xl lg:text-[8.5rem]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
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
                  transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="block italic text-gold-500"
                >
                  {italic}
                </motion.span>
              </span>
            )}
          </h1>

          {sub && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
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
