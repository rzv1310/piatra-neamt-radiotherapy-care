import type { Metadata } from "../next";
import { conditions } from "./conditions";
import { doctor } from "./doctor";
import { photos } from "./images";
import { doctorPath } from "./nav";
import { services } from "./services";

/* -- site-wide constants -- */

export const site = {
  name: "Radioterapie Piatra Neamț",
  shortName: "Radioterapie Piatra Neamț",
  metadataPublisher: "Radioterapie Piatra Neamt",
  url: "https://radioterapiepiatraneamt.ro",
  locale: "ro_RO",
  language: "ro",
  themeColor: "#ffffff",
  brand: "Radioterapie Piatra Neamț · Dr. Tudor Ciobanu",
  defaultTitle: "Radioterapie oncologică în Piatra Neamț · Dr. Tudor Ciobanu",
  titleTemplate: "%s · Radioterapie Piatra Neamț",
  defaultDescription:
    "Radioterapie oncologică în Piatra Neamț, cu Dr. Tudor Ciobanu: IMRT/VMAT, SBRT, SRS, DIBH, IGRT și un plan de tratament individual, explicat clar.",
  shortDescription:
    "Radioterapie oncologică modernă în Piatra Neamț, cu plan de tratament individual pentru fiecare pacient.",
  keywords: [
    "radioterapie Piatra Neamț",
    "radioterapie oncologică Piatra Neamț",
    "radioterapie Neamț",
    "Dr. Tudor Ciobanu",
    "cabinet radioterapie Piatra Neamț",
    "tratament cancer Piatra Neamț",
    "a doua opinie radioterapie",
    "IMRT",
    "VMAT",
    "SBRT",
    "SRS radiochirurgie stereotaxică",
    "DIBH",
    "IGRT",
    "planificare CT · 4D-CT",
    "radioterapie cancer de sân",
    "radioterapie cancer pulmonar",
    "metastaze oligometastatice",
  ],
  /** Geo hints for the root metadata (`geo.*` / ICBM meta tags). */
  geo: { region: "RO-NT", placename: "Piatra Neamț" },
} as const;

/** Bump when a static page's content changes (home, hubs, doctor, contact). */
export const SITE_LASTMOD = "2026-12-01";
/** Legal pages are complete and indexable. */
export const LEGAL_INDEXABLE = true;
const LEGAL_LASTMOD = "2026-12-01";

/** Absolute URL for a site path. */
export function abs(path: string): string {
  return new URL(path, site.url).toString();
}
export const servicePath = (slug: string) => `/servicii/${slug}`;
export const conditionPath = (slug: string) => `/afectiuni/${slug}`;

/* -- shared social-share image (1.91:1, used for OpenGraph + Twitter) -- */

export const ogImage = {
  url: "/open-graph.png",
  width: 1200,
  height: 630,
  alt: "Radioterapie oncologică de precizie în Piatra Neamț · Dr. Tudor Ciobanu",
} as const;

/* -- per-page Metadata helper -- */

type PageMetaInput = {
  /** A plain string goes through the layout title template; `{ absolute }` is rendered as-is. */
  title: string | { absolute: string };
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  noIndex?: boolean;
  keywords?: readonly string[];
  image?: { url: string; alt?: string; width?: number; height?: number };
  /** ISO dates for `article:published_time` / `article:modified_time`. */
  publishedTime?: string;
  modifiedTime?: string;
};

export function buildMetadata(input: PageMetaInput): Metadata {
  const canonical = abs(input.path);
  const plainTitle =
    typeof input.title === "string" ? input.title : input.title.absolute;
  const type = input.type ?? "website";
  const image = { ...ogImage, alt: plainTitle, ...input.image };
  const hasAuthor = services.some((service) => servicePath(service.slug) === input.path)
    || conditions.some((condition) => conditionPath(condition.slug) === input.path)
    || input.path === "/radioterapie-decontata-cas";
  const isReviewed = hasAuthor || ["/", "/servicii", "/afectiuni"].includes(input.path);
  return {
    title: input.title,
    ...(hasAuthor ? { authors: [{ name: site.metadataPublisher }] } : {}),
    ...(isReviewed ? { reviewedBy: doctor.name } : {}),
    description: input.description,
    ...(input.path === "/" ? { keywords: ["radioterapie piatra neamt"] } : {}),
    ...(input.noIndex ? {} : { alternates: { canonical } }),
    openGraph: {
      title: plainTitle,
      description: input.description,
      url: canonical,
      siteName: site.name,
      locale: site.locale,
      type,
      images: [image],
      ...(type === "article"
        ? {
            authors: [doctor.name],
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: plainTitle,
      description: input.description,
      images: [image.url],
    },
    robots: input.noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

/* -- Routes for sitemap -- */

export type RouteEntry = {
  path: string;
  lastModified?: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  images?: string[];
};

export function sitemapEntries(): RouteEntry[] {
  const legal = [
    "/confidentialitate",
    "/termeni",
    "/informare-pacient",
    "/drepturi-pacient",
  ];
  return [
    {
      path: "/",
      priority: 1,
      changeFrequency: "monthly",
      images: [photos.doctorHero, photos.doctorPortrait],
    },
    { path: "/servicii", priority: 0.9, changeFrequency: "monthly" },
    { path: "/afectiuni", priority: 0.9, changeFrequency: "monthly" },
    {
      path: doctorPath,
      priority: 0.7,
      changeFrequency: "monthly",
      images: [photos.doctorPortrait],
    },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { path: "/radioterapie-decontata-cas", lastModified: "2026-12-15", priority: 0.8, changeFrequency: "monthly" },
    { path: "/politica-editoriala", lastModified: "2026-12-15", priority: 0.3, changeFrequency: "yearly" },
    ...services.map((s) => ({
      path: servicePath(s.slug),
      lastModified: s.lastReviewed,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...conditions.map((c) => ({
      path: conditionPath(c.slug),
      lastModified: c.lastReviewed,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    // Legal pages are excluded while they carry placeholder text (LEGAL_INDEXABLE).
    ...(LEGAL_INDEXABLE
      ? legal.map((path) => ({
          path,
          priority: 0.3,
          changeFrequency: "yearly" as const,
        }))
      : []),
  ];
}

export const staticRoutes = [
  "/",
  "/servicii",
  "/afectiuni",
  doctorPath,
  "/contact",
  "/radioterapie-decontata-cas",
  "/confidentialitate",
  "/termeni",
  "/informare-pacient",
  "/drepturi-pacient",
  "/politica-editoriala",
] as const;

export function allRoutes(): string[] {
  return sitemapEntries().map((e) => e.path);
}
