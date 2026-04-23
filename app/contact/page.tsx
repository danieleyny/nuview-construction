"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Phone, Mail, MapPin, Clock, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { company } from "@/lib/data";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative min-h-screen bg-ink-900 pt-40 md:pt-44">
      <div className="mx-auto max-w-[1600px] px-6 pb-32 md:px-10 md:pb-48">
        <div className="grid gap-16 md:grid-cols-12 md:gap-20">
          <div className="md:col-span-5">
            <Reveal>
              <div className="mb-8 flex items-center gap-4">
                <div className="h-px w-12 bg-gold-500" />
                <span className="eyebrow">Let&apos;s Begin</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="display text-5xl leading-[0.98] tracking-tightest text-bone-50 md:text-7xl lg:text-8xl">
                Start your
                <br />
                <span className="italic text-gold-500">project.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-pretty leading-relaxed text-bone-200 md:text-lg">
                Schedule a free in-home consultation. Tell us about your space, your vision, and
                your timeline — we&apos;ll be in touch within one business day.
              </p>
            </Reveal>

            <div className="mt-14 space-y-8">
              <Reveal delay={0.3}>
                <div className="flex items-start gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold-500/30 text-gold-500">
                    <Phone size={14} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="eyebrow mb-1">Direct</div>
                    <a
                      href={company.phoneHref}
                      className="display text-2xl text-bone-50 transition-colors hover:text-gold-500"
                    >
                      {company.phone}
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.35}>
                <div className="flex items-start gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold-500/30 text-gold-500">
                    <Mail size={14} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="eyebrow mb-1">Email</div>
                    <a
                      href={company.emailHref}
                      className="text-lg text-bone-100 transition-colors hover:text-gold-500"
                    >
                      {company.email}
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.4}>
                <div className="flex items-start gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold-500/30 text-gold-500">
                    <MapPin size={14} strokeWidth={1.5} />
                  </div>
                  <div className="space-y-4">
                    <div className="eyebrow mb-1">Offices</div>
                    {company.offices.map((o) => (
                      <div key={o.address}>
                        <div className="text-xs uppercase tracking-widest text-gold-500/80">
                          {o.label}
                        </div>
                        <div className="mt-1 text-bone-100">
                          {o.address}, {o.city}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.45}>
                <div className="flex items-start gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold-500/30 text-gold-500">
                    <Clock size={14} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="eyebrow mb-2">Hours</div>
                    <div className="space-y-1 text-sm text-bone-200">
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
              <div className="relative border border-bone-400/15 bg-ink-950 p-8 md:p-12">
                <div className="absolute -top-px left-8 h-px w-24 bg-gold-500" />
                <div className="mb-2 text-xs uppercase tracking-widest text-gold-500">
                  Free Consultation · 5% Off When You Submit
                </div>
                <h2 className="display text-3xl text-bone-50 md:text-4xl">Tell us about your project</h2>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 flex flex-col items-start gap-6 border border-gold-500/30 p-10"
                  >
                    <div className="flex h-14 w-14 items-center justify-center border border-gold-500 text-gold-500">
                      <Check size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="display text-2xl text-bone-50">Thank you.</h3>
                      <p className="mt-2 text-bone-300">
                        Your request is in. A member of our team will reach out within one business
                        day to schedule your walkthrough.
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
                          className="mt-3 w-full appearance-none border-0 border-b border-bone-400/20 bg-transparent py-4 text-bone-100 focus:border-gold-500 focus:outline-none focus:ring-0"
                        >
                          <option className="bg-ink-950">Residential Remodel</option>
                          <option className="bg-ink-950">Kitchen</option>
                          <option className="bg-ink-950">Bathroom</option>
                          <option className="bg-ink-950">Commercial</option>
                          <option className="bg-ink-950">Outdoor / Deck</option>
                          <option className="bg-ink-950">Other</option>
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
                          className="mt-3 w-full resize-none border-0 border-b border-bone-400/20 bg-transparent py-4 text-bone-100 placeholder:text-bone-400 focus:border-gold-500 focus:outline-none focus:ring-0"
                          placeholder="Scope, timeline, inspiration, budget range — share anything that helps."
                        />
                      </label>
                    </div>

                    <div className="md:col-span-2">
                      <button type="submit" className="btn-primary group w-full justify-center md:w-auto">
                        Submit Request
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.75}
                          className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </button>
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
        className="mt-3 w-full border-0 border-b border-bone-400/20 bg-transparent py-4 text-bone-100 placeholder:text-bone-400 focus:border-gold-500 focus:outline-none focus:ring-0"
      />
    </label>
  );
}
