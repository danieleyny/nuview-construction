"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "@/lib/data";
import Reveal from "./Reveal";
import ScrambleText from "./ScrambleText";

export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % testimonials.length), 9000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[i];

  return (
    <section className="relative overflow-hidden bg-graphite-950 py-28 md:py-40">
      <div className="mesh-glow -right-40 top-10 opacity-40" />
      <div className="grid-blueprint absolute inset-0 opacity-30 mask-radial" />

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-volt-300" />
                <span className="eyebrow">
                  <ScrambleText text="Clients · On the Record" speed={40} />
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-4xl leading-[0.95] tracking-tightest text-bone-50 md:text-5xl lg:text-6xl">
                Trusted by the <span className="italic text-volt-300">people</span> we build for.
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <Reveal delay={0.2}>
              <div className="relative border border-bone-400/10 bg-graphite-900 p-8 md:p-12">
                <div className="absolute left-0 top-0 h-px w-24 bg-volt-300" />
                <div className="absolute left-0 top-0 h-24 w-px bg-volt-300" />

                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-volt-300">
                  Testimonial 0{i + 1} / 0{testimonials.length}
                </div>

                <div className="relative mt-8 min-h-[260px] md:min-h-[280px]">
                  <AnimatePresence mode="wait">
                    <motion.blockquote
                      key={i}
                      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="display text-2xl font-medium leading-[1.18] tracking-tightest text-bone-50 md:text-4xl lg:text-[2.5rem]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <footer className="mt-10 flex items-center gap-4">
                        <div className="h-px w-10 bg-volt-300" />
                        <div>
                          <div className="font-mono text-[12px] font-medium tracking-wider text-bone-100">
                            {t.author}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-400">{t.role}</div>
                        </div>
                      </footer>
                    </motion.blockquote>
                  </AnimatePresence>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-bone-400/15 pt-6">
                  <div className="flex gap-2">
                    {testimonials.map((_, j) => (
                      <button
                        key={j}
                        onClick={() => setI(j)}
                        className={`h-px transition-all duration-500 ${
                          j === i ? "w-12 bg-volt-300" : "w-6 bg-bone-400/30"
                        }`}
                        aria-label={`Testimonial ${j + 1}`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setI((p) => (p - 1 + testimonials.length) % testimonials.length)}
                      className="flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100 transition-colors hover:border-volt-300 hover:text-volt-300"
                      aria-label="Previous"
                    >
                      <ChevronLeft size={18} strokeWidth={1.5} />
                    </button>
                    <button
                      onClick={() => setI((p) => (p + 1) % testimonials.length)}
                      className="flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100 transition-colors hover:border-volt-300 hover:text-volt-300"
                      aria-label="Next"
                    >
                      <ChevronRight size={18} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
