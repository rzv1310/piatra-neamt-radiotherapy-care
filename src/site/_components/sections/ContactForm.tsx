import Link from "../../next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clinic } from "../../_lib/clinic";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const fieldCls =
  "mt-2 h-12 w-full rounded-md border border-line bg-cream px-4 text-[15px] text-ink outline-none transition-all duration-200 focus:border-teal focus:bg-paper focus:ring-4 focus:ring-teal/10";

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div className="group">
      <label
        htmlFor={name}
        className="block text-[12px] font-bold uppercase tracking-[0.1em] text-paper/80 transition-colors group-focus-within:text-paper"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={fieldCls}
      />
    </div>
  );
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const reduce = useReducedMotion();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body = new URLSearchParams();
    fd.forEach((v, k) => body.append(k, String(v)));
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      setSubmitted(true);
      form.reset();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Eroare de conexiune",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="done"
          role="status"
          aria-live="polite"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex flex-col items-start gap-3"
        >
          <span className="grid h-12 w-12 place-items-center rounded-md bg-teal-soft text-teal">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
              <motion.path
                d="M5 12l4 4L19 7"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
              />
            </svg>
          </span>
          <h3 className="font-serif text-[26px] text-paper">
            Solicitarea a fost trimisă.
          </h3>
          <p className="text-[15px] leading-7 text-paper/80">
            Vă contactez telefonic în cel mult o zi lucrătoare.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          name="programare"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={onSubmit}
          initial={false}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="flex flex-col gap-5"
        >
          <input type="hidden" name="form-name" value="programare" />
          <p className="hidden">
            <label>
              Nu completați acest câmp: <input name="bot-field" />
            </label>
          </p>

          <Field label="Nume" name="nume" autoComplete="name" required />
          <Field
            label="Telefon"
            name="telefon"
            type="tel"
            autoComplete="tel"
            required
            placeholder="+40 ___ ___ ___"
          />
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="adresa@email.ro"
          />

          <div className="group">
            <label
              htmlFor="mesaj"
              className="block text-[12px] font-bold uppercase tracking-[0.1em] text-paper/80 transition-colors group-focus-within:text-paper"
            >
              Motivul solicitării
            </label>
            <textarea
              id="mesaj"
              name="mesaj"
              rows={5}
              required
              placeholder="Pe scurt: diagnostic, recomandare medic, întrebare…"
              className="mt-2 w-full rounded-md border border-line bg-cream px-4 py-3 text-[15px] leading-6 text-ink outline-none transition-all duration-200 focus:border-teal focus:bg-paper focus:ring-4 focus:ring-teal/10"
            />
          </div>

          <label className="flex items-start gap-3 text-[13px] leading-5 text-paper/80">
            <input type="checkbox" name="gdpr" required className="mt-0.5 h-4 w-4 accent-ink" />
            <span>
              Sunt de acord cu prelucrarea datelor cu caracter personal conform{" "}
              <Link href="/confidentialitate" className="text-paper underline underline-offset-2">
                Politicii de confidențialitate
              </Link>
              .
            </span>
          </label>

          {errorMessage ? (
            <p
              role="alert"
              className="rounded-md border border-teal/40 bg-sand px-4 py-3 text-[13px] leading-6 text-ink"
            >
              Nu am putut trimite solicitarea ({errorMessage}). Vă rog să
              încercați din nou, să sunați la{" "}
              <a
                href={`tel:${clinic.contact.phoneHref}`}
                className="font-semibold text-teal-deep underline underline-offset-2"
              >
                {clinic.contact.phone}
              </a>{" "}
              sau să scrieți la{" "}
              <a
                href={`mailto:${clinic.contact.email}`}
                className="font-semibold text-teal-deep underline underline-offset-2"
              >
                {clinic.contact.email}
              </a>
              .
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-paper px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-cream disabled:cursor-progress disabled:opacity-80"
          >
            {submitting ? "Se trimite…" : "Trimite solicitarea"}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
