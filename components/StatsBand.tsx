"use client";

import Counter from "./Counter";

const items = [
  { label: "Years of Philly Craft", value: 10, suffix: "+" },
  { label: "Projects Delivered", value: 250, suffix: "+" },
  { label: "On-Time Record", value: 98, suffix: "%" },
  { label: "Google Rating", value: 5.0, decimals: 1, suffix: "" },
];

export default function StatsBand() {
  return (
    <section className="relative z-10 border-y border-bone-400/10 bg-graphite-950">
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-px bg-bone-400/10 md:grid-cols-4">
        {items.map((s) => (
          <div
            key={s.label}
            className="group relative overflow-hidden bg-graphite-950 px-6 py-10 md:px-10 md:py-14"
          >
            <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
              <div className="grid-volt absolute inset-0" />
            </div>
            <div className="relative flex items-baseline gap-2">
              <Counter
                to={s.value}
                decimals={s.decimals ?? 0}
                suffix={s.suffix}
                className="display text-5xl text-bone-50 transition-colors duration-500 group-hover:text-volt-300 md:text-6xl lg:text-7xl"
              />
            </div>
            <div className="relative mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-bone-400">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
