"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "@/lib/data";
import Reveal from "./Reveal";

export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % testimonials.length), 8000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[i];

  return (
    <section className="relative overflow-hidden bg-ink-900 py-32 md:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <div className="mb-8 flex items-center gap-4">
                <div className="h-px w-12 bg-gold-500" />
                <span className="eyebrow">Client Voice</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-5xl lg:text-6xl">
                What our <span className="italic text-gold-500">clients</span> say.
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <Reveal delay={0.2}>
              <div className="relative">
                <Quote size={80} strokeWidth={1} className="absolute -left-4 -top-6 text-gold-500/20 md:-left-8 md:-top-8" />

                <div className="relative min-h-[260px] md:min-h-[280px]">
                  <AnimatePresence mode="wait">
                    <motion.blockquote
                      key={i}
                      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="display text-2xl font-light leading-[1.3] text-bone-50 md:text-4xl lg:text-[2.75rem]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <footer className="mt-10 flex items-center gap-4">
                        <div className="h-px w-10 bg-gold-500" />
                        <div>
                          <div className="text-sm font-medium tracking-wider text-bone-100">
                            {t.author}
                          </div>
                          <div className="text-xs uppercase tracking-widest text-bone-400">{t.role}</div>
                        </div>
                      </footer>
                    </motion.blockquote>
                  </AnimatePresence>
                </div>

                <div className="mt-12 flex items-center justify-between border-t border-bone-400/15 pt-6">
                  <div className="flex gap-2">
                    {testimonials.map((_, j) => (
                      <button
                        key={j}
                        onClick={() => setI(j)}
                        className={`h-px transition-all duration-500 ${
                          j === i ? "w-12 bg-gold-500" : "w-6 bg-bone-400/30"
                        }`}
                        aria-label={`Testimonial ${j + 1}`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setI((p) => (p - 1 + testimonials.length) % testimonials.length)}
                      className="flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100 transition-colors hover:border-gold-500 hover:text-gold-500"
                      aria-label="Previous"
                    >
                      <ChevronLeft size={18} strokeWidth={1.5} />
                    </button>
                    <button
                      onClick={() => setI((p) => (p + 1) % testimonials.length)}
                      className="flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100 transition-colors hover:border-gold-500 hover:text-gold-500"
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
