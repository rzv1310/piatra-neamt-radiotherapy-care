import Link from "../../next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const STORAGE_KEY = "radioterapiepn.consent.v1";
type Choice = "accepted" | "essential";

function readChoice(): Choice | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "accepted" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

function writeChoice(c: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, c);
    window.dispatchEvent(new CustomEvent("consent:change", { detail: c }));
  } catch {
    /* localStorage disabled, no-op */
  }
}

export function useCookieConsent(): Choice | null {
  const [choice, setChoice] = useState<Choice | null>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setChoice(readChoice()));
    function onChange(e: Event) {
      setChoice((e as CustomEvent<Choice>).detail);
    }
    window.addEventListener("consent:change", onChange as EventListener);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("consent:change", onChange as EventListener);
    };
  }, []);

  return choice;
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(readChoice() === null));
    function onReopen() {
      setVisible(true);
    }
    window.addEventListener("consent:reopen", onReopen);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("consent:reopen", onReopen);
    };
  }, []);

  function decide(c: Choice) {
    writeChoice(c);
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="dialog"
          aria-label="Consimțământ cookie-uri"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          className="fixed inset-x-3 bottom-3 z-[55] mx-auto max-w-md rounded-xl border border-line bg-paper p-5 shadow-lift sm:inset-x-auto sm:right-4 sm:bottom-4"
        >
      <p className="text-[12px] font-bold uppercase text-accent-text">
        Cookie-uri & confidențialitate
      </p>
      <p className="mt-3 text-[14px] leading-6 text-muted">
        Folosim cookie-uri esențiale pentru funcționarea site-ului și o hartă
        Google încorporată. Detalii în{" "}
        <Link
          href="/confidentialitate"
          className="text-accent-text underline-offset-2 hover:underline"
        >
          Politica de confidențialitate
        </Link>
        .
      </p>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={() => decide("accepted")}
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-teal-deep"
        >
          Accept toate
        </button>
        <button
          type="button"
          onClick={() => decide("essential")}
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-line px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cream"
        >
          Doar esențiale
        </button>
      </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
