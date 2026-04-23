"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Phone, Mail, MapPin, Clock, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import ScrambleText from "@/components/ScrambleText";
import MagneticButton from "@/components/MagneticButton";
import { company } from "@/lib/data";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative min-h-screen overflow-hidden bg-graphite-900 pt-40 md:pt-44">
      <div className="mesh-glow -left-40 top-20 opacity-40" />
      <div className="mesh-glow right-0 bottom-0 opacity-40" />
      <div className="grid-blueprint absolute inset-0 opacity-30 mask-radial" />

      <div className="relative mx-auto max-w-[1600px] px-6 pb-28 md:px-10 md:pb-40">
        <div className="grid gap-16 md:grid-cols-12 md:gap-20">
          <div className="md:col-span-5">
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-volt-300" />
                <span className="eyebrow">
                  <ScrambleText text="Contact · 04" speed={40} />
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="display text-5xl font-medium leading-[0.9] tracking-tightest text-bone-50 md:text-7xl lg:text-8xl">
                Start your
                <br />
                <span className="italic text-volt-300">project.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-pretty leading-relaxed text-bone-200 md:text-lg">
                Free in-home consultation. Tell us about the space, the vision, and the timeline —
                we&apos;ll reach out within one business day.
              </p>
            </Reveal>

            <div className="mt-12 space-y-6">
              <Reveal delay={0.3}>
                <div className="flex items-start gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-volt-300/40 text-volt-300">
                    <Phone size={14} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="eyebrow mb-1">Direct</div>
                    <a href={company.phoneHref} className="display text-2xl font-semibold text-bone-50 transition-colors hover:text-volt-300">
                      {company.phone}
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.35}>
                <div className="flex items-start gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-volt-300/40 text-volt-300">
                    <Mail size={14} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="eyebrow mb-1">Email</div>
                    <a href={company.emailHref} className="font-mono text-[13px] uppercase tracking-[0.1em] text-bone-100 transition-colors hover:text-volt-300">
                      {company.email}
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.4}>
                <div className="flex items-start gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-volt-300/40 text-volt-300">
                    <MapPin size={14} strokeWidth={1.5} />
                  </div>
                  <div className="space-y-4">
                    <div className="eyebrow mb-1">Offices</div>
                    {company.offices.map((o) => (
                      <div key={o.address}>
                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-volt-300">{o.label}</div>
                        <div className="mt-1 text-bone-100">{o.address}, {o.city}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.45}>
                <div className="flex items-start gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-volt-300/40 text-volt-300">
                    <Clock size={14} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="eyebrow mb-2">Hours</div>
                    <div className="space-y-1 font-mono text-[11px] uppercase tracking-[0.15em] text-bone-200">
                      {company.hours.map((h) => (
                        <div key={h.day} className="flex gap-6">
                          <span className="w-36">{h.day}</span>
                          <span className="text-bone-400">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="md:col-span-7">
            <Reveal delay={0.2}>
              <div className="relative border border-bone-400/15 bg-graphite-950 p-8 md:p-12">
                <div className="absolute -top-px left-8 h-px w-24 bg-volt-300" />
                <div className="absolute left-0 top-8 h-24 w-px bg-volt-300" />

                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-volt-300">
                  Free Consultation · 5% Off on Submit
                </div>
                <h2 className="display mt-2 text-3xl font-medium tracking-tightest text-bone-50 md:text-4xl">
                  Tell us about your project
                </h2>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 flex flex-col items-start gap-6 border border-volt-300/40 bg-graphite-900/40 p-10"
                  >
                    <div className="flex h-14 w-14 items-center justify-center border border-volt-300 bg-volt-300 text-graphite-950">
                      <Check size={24} strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="display text-2xl font-medium text-bone-50">Received.</h3>
                      <p className="mt-2 text-bone-300">
                        Your request is in. A member of the team will reach out within one
                        business day to schedule your walkthrough.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="mt-10 grid gap-6 md:grid-cols-2"
                  >
                    <Field label="Full Name" name="name" required />
                    <Field label="Phone" name="phone" type="tel" required />
                    <Field label="Email" name="email" type="email" required wide />
                    <Field label="Project Address" name="address" wide />

                    <div className="md:col-span-2">
                      <label className="block">
                        <span className="eyebrow">Project Type</span>
                        <select
                          name="type"
                          className="mt-3 w-full appearance-none border-0 border-b border-bone-400/20 bg-transparent py-4 font-mono text-sm text-bone-100 focus:border-volt-300 focus:outline-none focus:ring-0"
                        >
                          <option className="bg-graphite-950">Residential Remodel</option>
                          <option className="bg-graphite-950">Kitchen</option>
                          <option className="bg-graphite-950">Bathroom</option>
                          <option className="bg-graphite-950">Commercial</option>
                          <option className="bg-graphite-950">Outdoor / Deck</option>
                          <option className="bg-graphite-950">Other</option>
                        </select>
                      </label>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block">
                        <span className="eyebrow">Tell us about your vision</span>
                        <textarea
                          name="message"
                          rows={5}
                          required
                          className="mt-3 w-full resize-none border-0 border-b border-bone-400/20 bg-transparent py-4 text-bone-100 placeholder:text-bone-400 focus:border-volt-300 focus:outline-none focus:ring-0"
                          placeholder="Scope, timeline, inspiration, budget range — anything helps."
                        />
                      </label>
                    </div>

                    <div className="md:col-span-2">
                      <MagneticButton onClick={() => {}}>
                        Submit Request
                        <ArrowUpRight size={14} strokeWidth={1.75} />
                      </MagneticButton>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  wide = false,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  wide?: boolean;
  required?: boolean;
}) {
  return (
    <label className={`block ${wide ? "md:col-span-2" : ""}`}>
      <span className="eyebrow">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-3 w-full border-0 border-b border-bone-400/20 bg-transparent py-4 text-bone-100 placeholder:text-bone-400 focus:border-volt-300 focus:outline-none focus:ring-0"
      />
    </label>
  );
}
