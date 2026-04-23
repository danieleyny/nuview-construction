"use client";

import Link from "next/link";
import { Instagram, Facebook, Youtube, MapPin, ArrowUpRight } from "lucide-react";
import { company, nav } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative bg-ink-950 pt-24 md:pt-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid gap-12 border-b border-bone-400/15 pb-16 md:grid-cols-12 md:gap-10 md:pb-24">
          <div className="md:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-gold-500/50 text-gold-500 display text-xl italic">
                N
              </div>
              <div className="flex flex-col leading-none">
                <span className="display text-xl tracking-tight text-bone-50">Nu-View</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-bone-400">
                  Construction
                </span>
              </div>
            </Link>

            <p className="mt-8 max-w-sm text-pretty leading-relaxed text-bone-300">
              Philadelphia&apos;s premier design-build general contractor. Residential renovations,
              kitchen and bath remodeling, commercial construction.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <a
                href={company.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100 transition-colors hover:border-gold-500 hover:text-gold-500"
              >
                <Instagram size={16} strokeWidth={1.5} />
              </a>
              <a
                href={company.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100 transition-colors hover:border-gold-500 hover:text-gold-500"
              >
                <Facebook size={16} strokeWidth={1.5} />
              </a>
              <a
                href={company.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100 transition-colors hover:border-gold-500 hover:text-gold-500"
              >
                <Youtube size={16} strokeWidth={1.5} />
              </a>
              <a
                href={company.socials.google}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Reviews"
                className="flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100 transition-colors hover:border-gold-500 hover:text-gold-500"
              >
                <MapPin size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="eyebrow mb-6">Navigate</h4>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-sm text-bone-200 transition-colors hover:text-gold-500"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="eyebrow mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-bone-200">
              <li>Residential</li>
              <li>Kitchen Remodel</li>
              <li>Bathroom Remodel</li>
              <li>Commercial</li>
              <li>Interior Design</li>
              <li>Outdoor Spaces</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="eyebrow mb-6">Contact</h4>
            <div className="space-y-5 text-sm">
              <div>
                <a
                  href={company.phoneHref}
                  className="display text-2xl text-bone-50 transition-colors hover:text-gold-500"
                >
                  {company.phone}
                </a>
              </div>
              <a
                href={company.emailHref}
                className="block text-bone-200 transition-colors hover:text-gold-500"
              >
                {company.email}
              </a>

              <div className="space-y-4 pt-4">
                {company.offices.map((o) => (
                  <div key={o.address}>
                    <div className="text-[10px] uppercase tracking-[0.25em] text-gold-500">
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

              <div className="space-y-1 pt-4 text-bone-300">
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
          <div className="text-xs uppercase tracking-widest text-bone-400">
            © {new Date().getFullYear()} Nu-View Construction · Licensed & Insured · Philadelphia, PA
          </div>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="group inline-flex items-center gap-2 text-xs uppercase tracking-widest text-bone-200 hover:text-gold-500">
              Free Consultation
              <ArrowUpRight size={12} strokeWidth={1.5} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="pb-8">
          <div className="display select-none overflow-hidden text-center text-[18vw] font-light leading-none tracking-tightest text-bone-100/5 md:text-[14vw]">
            NU-VIEW
          </div>
        </div>
      </div>
    </footer>
  );
}
