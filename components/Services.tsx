"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { services } from "@/lib/data";
import Reveal from "./Reveal";

export default function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-ink-950 py-32 md:py-48">
      <div className="grid-lines absolute inset-0 mask-fade-t opacity-70" />

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <div className="mb-8 flex items-center gap-4">
                <div className="h-px w-12 bg-gold-500" />
                <span className="eyebrow">Capabilities</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-4xl leading-[1.02] tracking-tight text-bone-50 md:text-6xl lg:text-7xl">
                Full-scope
                <br />
                <span className="italic text-gold-500">construction</span>
                <br />
                expertise.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-pretty leading-relaxed text-bone-300">
                From single-room remodels to ground-up commercial builds, we operate across every scale —
                with the same discipline, the same standards, and the same people who answer their phones.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <ul className="border-t border-bone-400/15">
              {services.map((s, i) => (
                <ServiceRow key={s.slug} s={s} i={i} active={active === i} onHover={() => setActive(i)} onLeave={() => setActive(null)} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceRow({
  s,
  i,
  active,
  onHover,
  onLeave,
}: {
  s: typeof services[number];
  i: number;
  active: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  return (
    <Reveal delay={i * 0.05}>
      <li
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
        className="group relative border-b border-bone-400/15"
      >
        <Link
          href={`/services#${s.slug}`}
          className="relative grid grid-cols-12 items-center gap-6 py-8 transition-colors duration-500 md:py-10"
        >
          <span className="col-span-2 font-mono text-xs text-gold-500 md:col-span-1">{s.number}</span>
          <div className="col-span-10 md:col-span-7">
            <h3 className="display text-2xl leading-tight tracking-tight text-bone-100 transition-colors duration-500 group-hover:text-gold-500 md:text-4xl">
              {s.title}
            </h3>
            <p className="mt-2 hidden text-sm text-bone-400 md:block">{s.short}</p>
          </div>
          <div className="col-span-12 flex items-center justify-end md:col-span-4">
            <ArrowUpRight
              size={22}
              strokeWidth={1.25}
              className="text-bone-400 transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:text-gold-500"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.9 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute right-8 top-1/2 hidden h-40 w-56 -translate-y-1/2 overflow-hidden border border-gold-500/20 xl:block"
          >
            <Image src={s.image} alt={s.title} fill sizes="224px" className="object-cover" />
          </motion.div>
        </Link>
      </li>
    </Reveal>
  );
}
