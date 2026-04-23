"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { nav, company } from "@/lib/data";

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
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-ink-950/80 backdrop-blur-xl border-b border-bone-400/10 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10">
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border border-gold-500/50 text-gold-500 display text-xl italic transition-colors duration-500 group-hover:border-gold-400 group-hover:text-gold-400">
              N
            </div>
            <div className="flex flex-col leading-none">
              <span className="display text-lg tracking-tight text-bone-50">Nu-View</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-bone-400">
                Construction
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="line-link text-sm uppercase tracking-widest text-bone-100 transition-colors duration-500 hover:text-gold-500"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={company.phoneHref}
              className="hidden items-center gap-2 text-sm tracking-wider text-bone-100 transition-colors hover:text-gold-500 lg:flex"
            >
              <Phone size={14} strokeWidth={1.5} />
              {company.phone}
            </a>
            <Link
              href="/contact"
              className="hidden bg-gold-500 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-900 transition-all duration-500 hover:bg-gold-400 md:inline-block"
            >
              Free Consultation
            </Link>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center border border-bone-400/20 text-bone-100 transition-colors hover:border-gold-500 hover:text-gold-500 md:hidden"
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
            className="fixed inset-0 z-[60] bg-ink-950/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="display text-lg tracking-tight text-bone-50">Nu-View</span>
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
              className="flex flex-col gap-2 px-6 pt-8"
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
                    className="display block border-b border-bone-400/10 py-5 text-4xl tracking-tight text-bone-50 transition-colors hover:text-gold-500"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } },
                }}
                className="mt-10 flex flex-col gap-3"
              >
                <a href={company.phoneHref} className="text-bone-400 uppercase tracking-widest text-sm">
                  {company.phone}
                </a>
                <a href={company.emailHref} className="text-bone-400 text-sm">
                  {company.email}
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
