import { Link as RouterLink } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children?: ReactNode;
  prefetch?: boolean;
  scroll?: boolean;
};

/** Drop-in replacement for next/link on top of TanStack Router. */
export default function Link({ href, prefetch: _p, scroll: _s, children, ...rest }: Props) {
  if (/^(https?:|mailto:|tel:)/.test(href) || href.startsWith("#")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  const [path = "/", hash] = href.split("#");
  return (
    // Paths come from the site content as plain strings, so they are not route-typed.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <RouterLink {...({ to: path || "/", ...(hash ? { hash } : {}), ...rest } as any)}>
      {children}
    </RouterLink>
  );
}
