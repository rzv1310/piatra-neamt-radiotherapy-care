import Link from "../../next/link";

export type ButtonVariant = "primary" | "ghost" | "light" | "outline";

export const btnBase =
  "group relative inline-flex min-h-12 items-center justify-center gap-2 rounded-[9px] px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep";

export const btnVariants: Record<ButtonVariant, string> = {
  // solid brown pill
  primary: "bg-teal-deep text-paper hover:bg-ink",
  // hairline-outlined, on light plates
  ghost: "border border-line text-ink hover:bg-sand",
  // solid white, on photo / dark plates
  light: "bg-paper text-ink hover:bg-cream",
  // outlined, on photo / dark plates
  outline: "border border-white/70 text-paper hover:bg-white/10",
};

/** Deprecated sheen - kept as a no-op so existing imports don't break. */
export function ButtonSweep(props: { variant: ButtonVariant }) {
  void props;
  return null;
}

export function Button({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}) {
  const cls = `${btnBase} ${btnVariants[variant]} ${className}`;
  const internal = href.startsWith("/") && !href.startsWith("//");
  const inner = (
    <>
      <ButtonSweep variant={variant} />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );
  if (internal) {
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {inner}
    </a>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={`transition-transform duration-300 group-hover:translate-x-1 ${className}`}
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
