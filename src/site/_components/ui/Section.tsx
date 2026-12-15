type Bg = "cream" | "paper" | "sand";

export function Section({
  id,
  bg = "cream",
  className = "",
  children,
}: {
  id?: string;
  bg?: Bg;
  className?: string;
  children: React.ReactNode;
}) {
  const tone =
    bg === "sand" ? "bg-sand" : bg === "paper" ? "bg-paper" : "bg-cream";
  return (
    <section id={id} className={`${tone} ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {children}
      </div>
    </section>
  );
}

/**
 * Flat section label, hauskit-style: `01 · SERVICII`. No pill, no dot.
 * `tone="soft"` is for dark plates (lighter brown).
 */
export function Eyebrow({
  children,
  index,
  tone = "teal",
}: {
  children: React.ReactNode;
  index?: string;
  tone?: "teal" | "soft";
}) {
  const color = tone === "soft" ? "text-teal-soft" : "text-accent-text";
  return (
    <span
      className={`inline-flex items-baseline gap-2 text-[12px] font-bold uppercase tracking-[0.16em] ${color}`}
    >
      {index ? (
        <>
          <span className="tabular-nums">{index}</span>
          <span aria-hidden className="opacity-50">
            ·
          </span>
        </>
      ) : null}
      {children}
    </span>
  );
}

export function SectionHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 className={`text-h2 font-serif text-ink ${className}`}>{children}</h2>
  );
}
