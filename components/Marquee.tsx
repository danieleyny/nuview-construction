"use client";

import { neighborhoods } from "@/lib/data";

export default function Marquee() {
  const items = [...neighborhoods, ...neighborhoods];
  return (
    <div className="relative overflow-hidden border-y border-bone-400/10 bg-graphite-950 py-5">
      <div className="absolute left-0 top-0 z-10 h-full w-40 bg-gradient-to-r from-graphite-950 to-transparent" />
      <div className="absolute right-0 top-0 z-10 h-full w-40 bg-gradient-to-l from-graphite-950 to-transparent" />

      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {items.map((n, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="display text-2xl font-medium tracking-tightest text-bone-200/70 md:text-3xl">
              {n}
            </span>
            <svg width="16" height="16" viewBox="0 0 16 16" className="text-volt-300">
              <path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5L8 0Z" fill="currentColor" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
