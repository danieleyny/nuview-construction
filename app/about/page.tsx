import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import { promises, stats, about } from "@/lib/data";

export const metadata = {
  title: "About · Nu-View Construction",
  description:
    "A Philadelphia-rooted design-build general contractor delivering residential and commercial construction with craftsmanship, transparency, and timeliness.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Nu-View"
        title="A firm built"
        italic="on craft."
        sub="More than a building team — a construction firm deeply rooted in Philadelphia, with a decade of projects delivered across the city's most demanding neighborhoods."
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=2400&q=90"
      />

      <section className="bg-ink-900 py-32 md:py-48">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1581141849291-1125c7b692b5?w=1400&q=85"
                    alt="Nu-View Philadelphia craftsmanship"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
            <div className="md:col-span-7">
              <Reveal>
                <div className="mb-8 flex items-center gap-4">
                  <div className="h-px w-12 bg-gold-500" />
                  <span className="eyebrow">Our Mission</span>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-5xl lg:text-6xl">
                  Craftsmanship that never <span className="italic text-gold-500">compromises.</span>
                </h2>
              </Reveal>
              <div className="mt-10 space-y-6 text-pretty text-lg leading-relaxed text-bone-200">
                {about.body.map((p, i) => (
                  <Reveal key={i} delay={0.2 + i * 0.1}>
                    <p>{p}</p>
                  </Reveal>
                ))}
                <Reveal delay={0.5}>
                  <p>
                    When you choose Nu-View, you&apos;re working with a team who live and work in
                    the Philadelphia community. We know how to navigate the city&apos;s permit
                    process, address weather-related concerns, and create designs that blend
                    seamlessly with the city&apos;s architecture.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>

          <div className="mt-32 grid grid-cols-2 gap-px border border-bone-400/15 bg-bone-400/15 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="bg-ink-900 px-6 py-10 md:px-10 md:py-16">
                  <div className="display text-5xl text-bone-50 md:text-6xl">{s.value}</div>
                  <div className="mt-4 text-xs uppercase tracking-widest text-bone-400">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink-950 py-32 md:py-48">
        <div className="grid-lines absolute inset-0 opacity-50 mask-fade-t" />
        <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-8 flex items-center gap-4">
                <div className="h-px w-12 bg-gold-500" />
                <span className="eyebrow">Our Promise</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-4xl leading-[1.05] tracking-tight text-bone-50 md:text-6xl lg:text-7xl">
                Six commitments, <span className="italic text-gold-500">every project.</span>
              </h2>
            </Reveal>
          </div>

          <div className="mt-20 grid gap-px bg-bone-400/15 md:grid-cols-3">
            {promises.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.06}>
                <div className="group h-full bg-ink-950 p-8 transition-colors duration-500 hover:bg-ink-900 md:p-10">
                  <div className="font-mono text-xs text-gold-500">0{i + 1}</div>
                  <h3 className="display mt-6 text-2xl text-bone-50 md:text-3xl">{p.t}</h3>
                  <p className="mt-4 leading-relaxed text-bone-300">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CTA />
    </>
  );
}
