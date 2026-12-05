import Link from "../../../next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ButtonSweep,
  btnBase,
  btnVariants,
  type ButtonVariant,
} from "../Button";

const MotionLink = motion.create(Link);

/**
 * A Button that subtly leans toward the cursor (magnetic hover) and springs
 * back on leave. Falls back to a plain Button-styled link under reduced-motion.
 */
export function MagneticButton({
  href,
  variant = "primary",
  className = "",
  strength = 0.3,
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  strength?: number;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const cls = `${btnBase} ${btnVariants[variant]} ${className}`;
  const internal = href.startsWith("/") && !href.startsWith("//");

  function onMove(e: React.MouseEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength * 1.3);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  const inner = (
    <>
      <ButtonSweep variant={variant} />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );
  const motionProps = reduce
    ? {}
    : { style: { x: sx, y: sy }, onMouseMove: onMove, onMouseLeave: onLeave };

  if (internal) {
    return (
      <MotionLink href={href} className={cls} {...motionProps}>
        {inner}
      </MotionLink>
    );
  }
  return (
    <motion.a href={href} className={cls} {...motionProps}>
      {inner}
    </motion.a>
  );
}
