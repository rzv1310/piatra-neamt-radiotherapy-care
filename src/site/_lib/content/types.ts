/**
 * Shared shapes for long-form, SEO-bearing page copy.
 *
 * Everything here is *content*, authored in `content/services/*.ts` and
 * `content/conditions/*.ts`, and merged into the typed data in
 * `_lib/services.ts` / `_lib/conditions.ts`. Components render from those.
 *
 * Authoring rules (see docs/CONTINUT-DE-REVIZUIT.md):
 * - general, standard-of-care information only; no outcome statistics,
 *   credentials, prices or equipment beyond what `_lib/clinic.ts` declares;
 * - anything the client must confirm is marked `TODO(client)` in a comment,
 *   never inside a rendered string.
 */

export type FaqEntry = { q: string; a: string };

export type ContentSection = {
  /** Keyword-bearing h2, unique across the site. */
  heading: string;
  /** One paragraph per string. */
  body: string[];
  /** Optional bullet list rendered after the paragraphs. */
  list?: string[];
};

export type PageSeo = {
  /** Rendered as an ABSOLUTE <title> (no template suffix). Keep ≤ 60 chars, include "Piatra Neamț". */
  title: string;
  /** Meta description, ≤ 155 chars. */
  description: string;
  keywords: string[];
};

/** Long-form copy for a technique page (`/servicii/[slug]`). */
export type ServiceCopy = {
  seo: PageSeo;
  /** Optional richer h1; defaults to `Service.title`. */
  h1?: string;
  /** Lead paragraph, 60-90 words. */
  intro: string;
  /** 5-7 sections, each 1-3 paragraphs. */
  sections: ContentSection[];
  /** 4-5 Q&A → FAQPage schema + visible accordion. */
  faq: FaqEntry[];
  /** Curated sibling technique slugs → "Tehnici complementare". */
  related: string[];
  /** Condition slugs this technique is used for → "Afecțiuni tratate". */
  conditions?: string[];
  /** Anatomical sites only (feeds schema.org `bodyLocation`). */
  bodyLocation?: string[];
  /** Descriptive alt for the service photo, when one exists. */
  imageAlt?: string;
  /** ISO date of the last medical review; drives MedicalWebPage.lastReviewed + sitemap lastmod. */
  lastReviewed: string;
};

/** A pathology landing page (`/afectiuni/[slug]`). */
export type Condition = {
  slug: string;
  /** "DX.01" … - mirrors the RX.nn service codes. */
  code: string;
  /** Short display name, e.g. "Cancer de sân". */
  name: string;
  /** One-line summary for cards and ItemList. */
  short: string;
  seo: PageSeo;
  h1: string;
  intro: string | string[];
  sections: ContentSection[];
  /** Service slugs used for this condition → "Tehnici folosite". */
  techniques: string[];
  faq: FaqEntry[];
  lastReviewed: string;
  image?: string;
  imageAlt?: string;
};
