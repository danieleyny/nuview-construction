import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Process from "@/components/Process";
import CTA from "@/components/CTA";
import { services } from "@/lib/data";

export const metadata = {
  title: "Services · Nu-View Construction",
  description:
    "Residential construction, kitchen and bath remodeling, commercial construction, interior design, and outdoor spaces — delivered across Philadelphia with rigorous craftsmanship.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Full-scope"
        italic="expertise."
        sub="From single-room remodels to ground-up commercial builds — the same disciplined team, the same exacting standards, on every project we deliver."
        image="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=2400&q=90"
      />

      <section className="bg-ink-900 py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          {services.map((s, i) => (
            <div
              key={s.slug}
              id={s.slug}
              className={`grid items-center gap-12 border-b border-bone-400/15 py-24 md:grid-cols-12 md:gap-16 md:py-32 ${
                i === services.length - 1 ? "border-b-0" : ""
              }`}
            >
              <Reveal className={`md:col-span-6 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>

              <div className={`md:col-span-6 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <Reveal delay={0.1}>
                  <div className="mb-8 flex items-center gap-4">
                    <span className="font-mono text-xs text-gold-500">{s.number}</span>
                    <div className="h-px w-12 bg-gold-500" />
                    <span className="eyebrow">Service</span>
                  </div>
                </Reveal>
                <Reveal delay={0.15}>
                  <h2 className="display text-4xl leading-[1.02] tracking-tight text-bone-50 md:text-5xl lg:text-6xl">
                    {s.title}
                  </h2>
                </Reveal>
                <Reveal delay={0.2}>
                  <p className="mt-4 display text-xl italic text-gold-500 md:text-2xl">
                    {s.short}
                  </p>
                </Reveal>
                <Reveal delay={0.25}>
                  <p className="mt-8 max-w-lg text-pretty leading-relaxed text-bone-200 md:text-lg">
                    {s.body}
                  </p>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Process />
      <CTA />
    </>
  );
}
