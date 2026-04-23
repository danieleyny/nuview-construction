"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { nav, company } from "@/lib/data";
import ScrambleText from "./ScrambleText";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-graphite-950/80 backdrop-blur-xl border-b border-bone-400/10 py-3.5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10">
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center bg-volt-300 transition-all duration-500 group-hover:rotate-90">
              <span className="display font-bold text-graphite-950 text-sm italic">N⁺</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="display text-[15px] font-semibold tracking-tightest text-bone-50">
                <ScrambleText text="NU-VIEW" speed={60} />
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone-400">
                Construction · PHL
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bone-200 transition-colors duration-500 hover:text-volt-300"
              >
                <span className="relative z-10">{item.label}</span>
                <span className="absolute left-3 bottom-1.5 h-px w-0 bg-volt-300 transition-all duration-500 group-hover:w-6" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={company.phoneHref}
              className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-bone-200 transition-colors hover:text-volt-300 xl:flex"
            >
              <Phone size={12} strokeWidth={1.5} />
              {company.phone}
            </a>
            <Link
              href="/contact"
              className="group relative hidden items-center gap-2 bg-volt-300 px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-graphite-950 transition-all duration-500 hover:bg-volt-200 md:inline-flex"
            >
              Start a Project
              <ArrowUpRight
                size={12}
                strokeWidth={2}
                className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100 transition-colors hover:border-volt-300 hover:text-volt-300 md:hidden"
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-graphite-950/97 backdrop-blur-2xl md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="display text-lg font-semibold text-bone-50">NU-VIEW</span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
              }}
              className="flex flex-col gap-1 px-6 pt-8"
            >
              {nav.map((item) => (
                <motion.div
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, x: -30 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="display group flex items-center justify-between border-b border-bone-400/10 py-5 text-4xl font-medium tracking-tightest text-bone-50"
                  >
                    {item.label}
                    <ArrowUpRight size={22} strokeWidth={1.5} className="text-volt-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } },
                }}
                className="mt-10"
              >
                <a href={company.phoneHref} className="display text-2xl text-volt-300">
                  {company.phone}
                </a>
                <div className="mt-2 text-sm text-bone-300">{company.email}</div>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
