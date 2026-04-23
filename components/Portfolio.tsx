"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import Reveal from "./Reveal";

export default function Portfolio() {
  return (
    <section className="relative bg-ink-950 py-32 md:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Reveal>
              <div className="mb-8 flex items-center gap-4">
                <div className="h-px w-12 bg-gold-500" />
                <span className="eyebrow">Selected Work</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display max-w-[18ch] text-4xl leading-[1.02] tracking-tight text-bone-50 md:text-6xl lg:text-7xl">
                Projects that <span className="italic text-gold-500">speak</span> for us.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 text-sm uppercase tracking-widest text-bone-100 transition-colors hover:text-gold-500"
            >
              View All Projects
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-12 md:gap-8">
          {projects.slice(0, 6).map((p, i) => {
            const large = i === 0 || i === 3;
            return (
              <ProjectCard key={p.id} p={p} large={large} index={i} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  p,
  large,
  index,
}: {
  p: typeof projects[number];
  large: boolean;
  index: number;
}) {
  return (
    <Reveal delay={index * 0.08} className={large ? "md:col-span-8" : "md:col-span-4"}>
      <Link href={`/projects`} className="group block">
        <div
          className={`relative overflow-hidden bg-ink-800 ${
            large ? "aspect-[16/10]" : "aspect-[4/5]"
          }`}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={p.image}
              alt={p.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <div className="flex items-end justify-between gap-4">
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-gold-500">
                  <span>{p.category}</span>
                  <span className="h-px w-6 bg-gold-500/60" />
                  <span className="text-bone-300">{p.year}</span>
                </div>
                <h3 className="display text-2xl tracking-tight text-bone-50 md:text-3xl lg:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-1 text-xs text-bone-300">{p.location}</p>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-bone-200/30 text-bone-100 transition-all duration-500 group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-ink-900">
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
