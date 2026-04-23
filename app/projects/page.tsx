"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { projects } from "@/lib/data";

export default function ProjectsPage() {
  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, []);

  const [filter, setFilter] = useState("All");
  const visible = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Selected Work"
        title="Projects that"
        italic="speak for us."
        sub="A curated selection from our recent portfolio — residential gut renovations, historic restorations, commercial build-outs, and everything in between."
        image="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=2400&q=90"
      />

      <section className="bg-ink-900 py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2 border-b border-bone-400/15 pb-8">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`px-4 py-2 text-xs uppercase tracking-widest transition-all duration-500 ${
                    filter === c
                      ? "bg-gold-500 text-ink-900"
                      : "border border-bone-400/20 text-bone-200 hover:border-gold-500 hover:text-gold-500"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-12 md:gap-8">
            {visible.map((p, i) => {
              const large = i % 4 === 0 || i % 4 === 3;
              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className={large ? "md:col-span-8" : "md:col-span-4"}
                >
                  <div className="group block">
                    <div
                      className={`relative overflow-hidden bg-ink-800 ${
                        large ? "aspect-[16/10]" : "aspect-[4/5]"
                      }`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={p.image}
                          alt={p.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 66vw"
                          className="object-cover"
                        />
                      </motion.div>
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                        <div className="mb-2 flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-gold-500">
                          <span>{p.category}</span>
                          <span className="h-px w-6 bg-gold-500/60" />
                          <span className="text-bone-300">{p.year}</span>
                        </div>
                        <div className="flex items-end justify-between gap-4">
                          <div>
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
                    <p className="mt-6 max-w-xl text-pretty leading-relaxed text-bone-300">
                      {p.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
