import { notFound as routerNotFound, useLocation } from "@tanstack/react-router";

export function usePathname(): string {
  return useLocation({ select: (l) => l.pathname });
}

export function notFound(): never {
  throw routerNotFound();
}
