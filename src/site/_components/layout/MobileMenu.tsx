import Link from "../../next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { clinic } from "../../_lib/clinic";
import { homeAnchors, primaryNav } from "../../_lib/nav";

const EASE = [0.2, 0.8, 0.2, 1] as const;

export function MobileMenu({ pillClass = "" }: { pillClass?: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();

  // Gate the portal to client-only render (the overlay must escape the fixed
  // header, so it portals to <body>). Avoids a hydration mismatch by
  // rendering null on both server and first client pass.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    const prevPad = document.body.style.paddingRight;
    // Compensate for the removed scrollbar so the page doesn't shift sideways.
    const sw = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (sw > 0) document.body.style.paddingRight = `${sw}px`;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPad;
    };
  }, [open]);

  const panel: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration: 0.3, ease: EASE, staggerChildren: 0.05, delayChildren: 0.08 },
    },
    exit: { opacity: 0, transition: { duration: 0.2, ease: EASE } },
  };
  const line: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
    exit: { opacity: 0 },
  };

  const overlay = (
    <motion.div
      key="mobile-menu"
      variants={panel}
      initial="hidden"
      animate="show"
      exit="exit"
      className="fixed inset-0 z-[80] flex flex-col bg-paper"
    >
      <div aria-hidden className="h-1 w-full shrink-0 bg-gradient-to-r from-teal-deep via-teal to-clay" />
      <div className="flex h-[72px] items-center justify-between border-b border-line px-5 sm:px-8">
        <span className="font-serif text-[22px] text-ink">Meniu</span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Închide meniul"
          className="grid h-10 w-10 place-items-center rounded-md border border-line text-ink transition-colors hover:bg-sand"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <nav className="mx-auto flex w-full max-w-xl flex-col px-5 py-4 sm:px-8">
        {[...primaryNav, ...homeAnchors].map((n) => (
          <motion.div key={n.href} variants={line}>
            <Link
              href={n.href}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between border-b border-line py-5 font-serif text-[28px] leading-none text-ink transition-colors hover:text-teal"
            >
              {n.label}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
                className="text-line transition-all duration-300 group-hover:translate-x-1 group-hover:text-teal"
              >
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>
        ))}
      </nav>

      <motion.div
        variants={line}
        className="mx-auto mt-auto flex w-full max-w-xl flex-col gap-3 px-5 py-6 sm:px-8"
      >
        <a
          href={`tel:${clinic.contact.phoneHref}`}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-paper shadow-soft transition-colors hover:bg-teal-deep"
        >
          Sună-mă · {clinic.contact.phone}
        </a>
      </motion.div>
    </motion.div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Deschide meniul"
        aria-expanded={open}
        className={`grid h-10 w-10 place-items-center rounded-full shadow-soft transition-colors ${pillClass}`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 7h16M4 12h16M4 17h16"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {mounted
        ? createPortal(
            <AnimatePresence>{open ? overlay : null}</AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
