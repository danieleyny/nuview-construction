import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Counter from "@/components/Counter";
import ScrambleText from "@/components/ScrambleText";
import { promises, about } from "@/lib/data";

export const metadata = {
  title: "About · Nu-View Construction",
  description:
    "A Philadelphia-rooted design-build general contractor delivering residential and commercial construction with craftsmanship, transparency, and precision.",
};

const stats = [
  { to: 10, suffix: "+", label: "Years of Philly Craft" },
  { to: 250, suffix: "+", label: "Projects Delivered" },
  { to: 98, suffix: "%", label: "On-Time Record" },
  { to: 5.0, decimals: 1, suffix: "", label: "Google Rating" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        number="01 / About"
        eyebrow="About Nu-View"
        title="Not just a crew."
        italic="A system."
        sub="More than a building team — a Philadelphia design-build firm engineered to deliver residential, commercial, and outdoor construction with modern precision."
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=2400&q=90"
      />

      <section className="relative bg-graphite-900 py-28 md:py-40">
        <div className="mesh-glow -left-32 top-20 opacity-40" />
        <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal>
                <div className="relative aspect-[4/5] overflow-hidden border border-bone-400/10">
                  <Image
                    src="https://images.unsplash.com/photo-1581141849291-1125c7b692b5?w=1400&q=85"
                    alt="Nu-View craftsmanship"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
            <div className="md:col-span-7">
              <Reveal>
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-10 bg-volt-300" />
                  <span className="eyebrow">
                    <ScrambleText text="Mission · Core" speed={45} />
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="display text-4xl leading-[0.95] tracking-tightest text-bone-50 md:text-5xl lg:text-6xl">
                  Craftsmanship that never <span className="italic text-volt-300">compromises.</span>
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
                    the Philadelphia community. We know the permit process, the weather, and the
                    architecture — and we design to all three.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>

          <div className="mt-28 grid grid-cols-2 gap-px border border-bone-400/15 bg-bone-400/10 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="group bg-graphite-900 px-6 py-10 transition-colors duration-500 hover:bg-graphite-800 md:px-10 md:py-16">
                  <Counter
                    to={s.to}
                    decimals={s.decimals ?? 0}
                    suffix={s.suffix}
                    className="display text-5xl text-bone-50 transition-colors group-hover:text-volt-300 md:text-6xl"
                  />
                  <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-bone-400">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-graphite-950 py-28 md:py-40">
        <div className="grid-blueprint absolute inset-0 opacity-50 mask-radial" />
        <div className="mesh-glow right-0 bottom-0 opacity-40" />
        <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-volt-300" />
                <span className="eyebrow">
                  <ScrambleText text="Our Promise · 06" speed={45} />
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display text-4xl leading-[0.95] tracking-tightest text-bone-50 md:text-6xl lg:text-7xl">
                Six commitments, <span className="italic text-volt-300">every project.</span>
              </h2>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-px bg-bone-400/10 md:grid-cols-3">
            {promises.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.06}>
                <div className="group relative h-full bg-graphite-950 p-8 transition-colors duration-500 hover:bg-graphite-900 md:p-10">
                  <div className="absolute right-0 top-0 h-6 w-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <div className="absolute right-0 top-0 h-3 w-px bg-volt-300" />
                    <div className="absolute right-0 top-0 h-px w-3 bg-volt-300" />
                  </div>
                  <div className="font-mono text-[11px] font-semibold text-volt-300">
                    0{i + 1} / 06
                  </div>
                  <h3 className="display mt-6 text-2xl font-semibold text-bone-50 md:text-3xl">
                    {p.t}
                  </h3>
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
