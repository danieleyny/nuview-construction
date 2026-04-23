"use client";

import Link from "next/link";
import { Instagram, Facebook, Youtube, MapPin, ArrowUpRight } from "lucide-react";
import { company, nav } from "@/lib/data";
import ScrambleText from "./ScrambleText";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-bone-400/10 bg-graphite-950 pt-24 md:pt-32">
      <div className="mesh-glow -right-40 -top-40 opacity-40" />

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid gap-12 border-b border-bone-400/15 pb-16 md:grid-cols-12 md:gap-10 md:pb-24">
          <div className="md:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center bg-volt-300 text-graphite-950 transition-transform duration-500 group-hover:rotate-90">
                <span className="display font-bold italic">N⁺</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="display text-xl font-semibold tracking-tightest text-bone-50">
                  NU-VIEW
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone-400">
                  Construction · PHL
                </span>
              </div>
            </Link>

            <p className="mt-8 max-w-sm text-pretty leading-relaxed text-bone-300">
              Philadelphia&apos;s design-build general contractor. Residential renovations, kitchen
              and bath remodeling, commercial construction — engineered for what&apos;s next.
            </p>

            <div className="mt-10 flex items-center gap-2">
              {[
                { Icon: Instagram, href: company.socials.instagram, label: "Instagram" },
                { Icon: Facebook, href: company.socials.facebook, label: "Facebook" },
                { Icon: Youtube, href: company.socials.youtube, label: "YouTube" },
                { Icon: MapPin, href: company.socials.google, label: "Google Reviews" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100 transition-all duration-500 hover:border-volt-300 hover:bg-volt-300 hover:text-graphite-950"
                >
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="eyebrow mb-6">Navigate</h4>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="group inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.2em] text-bone-200 transition-colors hover:text-volt-300"
                  >
                    <span className="inline-block h-px w-0 bg-volt-300 transition-all duration-500 group-hover:w-3" />
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="eyebrow mb-6">Services</h4>
            <ul className="space-y-3 font-mono text-[12px] uppercase tracking-[0.15em] text-bone-200">
              <li>Residential</li>
              <li>Kitchen</li>
              <li>Bathroom</li>
              <li>Commercial</li>
              <li>Interior</li>
              <li>Outdoor</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="eyebrow mb-6">Contact</h4>
            <div className="space-y-5 text-sm">
              <div>
                <a
                  href={company.phoneHref}
                  className="display text-2xl font-semibold text-bone-50 transition-colors hover:text-volt-300"
                >
                  <ScrambleText text={company.phone} speed={45} />
                </a>
              </div>
              <a
                href={company.emailHref}
                className="block font-mono text-[12px] uppercase tracking-[0.15em] text-bone-200 transition-colors hover:text-volt-300"
              >
                {company.email}
              </a>

              <div className="space-y-4 pt-4">
                {company.offices.map((o) => (
                  <div key={o.address}>
                    <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-volt-300">
                      {o.label}
                    </div>
                    <div className="mt-2 text-bone-200">
                      {o.address}
                      <br />
                      {o.city}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-1 pt-4 font-mono text-[11px] uppercase tracking-[0.15em] text-bone-300">
                {company.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className="text-bone-400">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone-400">
            © {new Date().getFullYear()} Nu-View Construction · Licensed · Insured · PHL
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-bone-200 hover:text-volt-300"
            >
              Free Consultation
              <ArrowUpRight
                size={12}
                strokeWidth={1.5}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        <div className="pb-8">
          <div className="display select-none overflow-hidden text-center text-[18vw] font-semibold leading-none tracking-tightest text-bone-100/[0.04] md:text-[14vw]">
            NU-VIEW
          </div>
        </div>
      </div>
    </footer>
  );
}
