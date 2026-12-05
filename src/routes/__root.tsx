import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import SiteNotFound from "../site/pages/not-found";
import { CookieConsent } from "../site/_components/layout/CookieConsent";
import { Footer } from "../site/_components/layout/Footer";
import { WhatsAppButton } from "../site/_components/layout/WhatsAppButton";
import { HashScroll } from "../site/_components/layout/HashScroll";
import { Header } from "../site/_components/layout/Header";
import { Plate } from "../site/_components/layout/Plate";
import { ScrollToTop } from "../site/_components/layout/ScrollToTop";
import { StackController } from "../site/_components/layout/StackController";
import { ScrollProgress } from "../site/_components/ui/motion/ScrollProgress";
import { JsonLd } from "../site/_components/seo/JsonLd";
import { jsonLdSite, site } from "../site/_lib/site";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: site.themeColor },
      { name: "color-scheme", content: "light" },
      { title: site.defaultTitle },
      { name: "description", content: site.defaultDescription },
      { name: "author", content: site.brand },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "keywords", content: "radioterapie piatra neamt" },
      { name: "publisher", content: "Radioterapie Piatra Neamț - Dr. Tudor Ciobanu" },
      { name: "apple-mobile-web-app-title", content: "Radioterapie" },
      { property: "og:title", content: site.defaultTitle },
      { property: "og:description", content: site.defaultDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300..800&family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/icon0.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/icon1.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-icon.png" },
      { rel: "manifest", href: "/manifest.json" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: SiteNotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className="h-full antialiased">
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-full flex-col bg-cream text-ink">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Sari la conținut
      </a>
      <JsonLd data={jsonLdSite()} />
      <ScrollToTop />
      <StackController />
      <HashScroll />
      <Header />
      <main id="main" className="relative p-[var(--gap)] pt-[var(--top-inset)] pb-0 [&>*+*]:mt-[var(--stack-gap)]">
        {/* Required: nested routes render here. */}
        <Outlet />
      </main>
      <div className="relative p-[var(--gap)]">
        <Plate tone="sand" fill={false} className="border-teal-deep!">
          <Footer />
        </Plate>
      </div>
      <WhatsAppButton />
      <CookieConsent />
    </QueryClientProvider>
  );
}
