"use client";

import { useState } from "react";
import BeforeAfter from "./BeforeAfter";
import Reveal from "./Reveal";
import ScrambleText from "./ScrambleText";

const examples = [
  {
    id: "kitchen",
    label: "Kitchen",
    title: "Fitler Kitchen",
    meta: "2024 · Full gut · 4 weeks",
    before: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1800&q=85",
    after: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1800&q=85",
  },
  {
    id: "bath",
    label: "Bath",
    title: "Rittenhouse Primary Bath",
    meta: "2024 · Wet-room · 3 weeks",
    before: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=1800&q=85",
    after: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1800&q=85",
  },
  {
    id: "living",
    label: "Living",
    title: "Society Hill Parlor",
    meta: "2024 · Historic · 6 weeks",
    before: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=85",
    after: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1800&q=85",
  },
];

export default function BeforeAfterSection() {
  const [active, setActive] = useState(0);
  const ex = examples[active];

  return (
    <section className="relative overflow-hidden bg-graphite-900 py-28 md:py-40">
      <div className="grid-blueprint absolute inset-0 opacity-60 mask-radial" />
      <div className="mesh-glow -right-40 top-10 opacity-50" />

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="mb-14 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-volt-300" />
                <span className="eyebrow">
                  <ScrambleText text="Signature · Transformation" speed={35} />
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-balance text-5xl leading-[0.92] tracking-tightest text-bone-50 md:text-7xl lg:text-[6rem]">
                Before. <span className="italic text-volt-300">After.</span>
                <br />
                Drag to see.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-lg text-pretty leading-relaxed text-bone-300">
                Slide the divider to reveal the raw starting point against the finished build.
                Every Nu-View project is an engineered transformation — documented, measured, and
                delivered on a schedule you can set your watch to.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <div className="flex flex-wrap gap-2">
              {examples.map((e, i) => (
                <button
                  key={e.id}
                  onClick={() => setActive(i)}
                  className={`border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-500 ${
                    i === active
                      ? "border-volt-300 bg-volt-300 text-graphite-950"
                      : "border-bone-400/20 text-bone-200 hover:border-volt-300 hover:text-volt-300"
                  }`}
                >
                  {e.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <BeforeAfter
            key={ex.id}
            before={ex.before}
            after={ex.after}
            caption={`${ex.title} · ${ex.meta}`}
          />
        </Reveal>
      </div>
    </section>
  );
}
