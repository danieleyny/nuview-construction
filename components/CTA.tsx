"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { useRef } from "react";
import { company } from "@/lib/data";
import Reveal from "./Reveal";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="relative h-[90vh] min-h-[680px] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2400&q=90"
          alt="Nu-View project"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink-950/75" />
      </motion.div>

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <div className="max-w-4xl">
            <Reveal>
              <div className="mb-8 flex items-center gap-4">
                <div className="h-px w-12 bg-gold-500" />
                <span className="eyebrow">Begin The Work</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-balance text-5xl leading-[0.98] tracking-tightest text-bone-50 md:text-7xl lg:text-[8rem]">
                Let&apos;s build <br />
                <span className="italic text-gold-500">something lasting.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-10 max-w-xl text-pretty text-lg leading-relaxed text-bone-200">
                Schedule a free in-home consultation. We&apos;ll walk the space together, talk through
                your vision, and give you an honest read on scope, timeline, and investment.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-12 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="btn-primary group">
                  Request Consultation
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
                <a
                  href={company.phoneHref}
                  className="group inline-flex items-center gap-3 text-sm uppercase tracking-widest text-bone-100 transition-colors hover:text-gold-500"
                >
                  <Phone size={14} strokeWidth={1.5} />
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
