"use client";

import { neighborhoods } from "@/lib/data";

export default function Marquee() {
  const items = [...neighborhoods, ...neighborhoods];
  return (
    <div className="relative overflow-hidden border-y border-bone-400/10 bg-ink-950 py-6">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {items.map((n, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="display text-3xl italic text-bone-300/60 md:text-4xl">{n}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
          </div>
        ))}
      </div>
    </div>
  );
}
