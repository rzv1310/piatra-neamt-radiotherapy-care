import type { Metadata } from "../next";
import { clinic } from "./clinic";
import { conditions, getCondition } from "./conditions";
import type { FaqEntry } from "./content/types";
import { doctor } from "./doctor";
import { faqs } from "./faq";
import { photos } from "./images";
import { doctorPath } from "./nav";
import { getService, services } from "./services";

/* -- site-wide constants -- */

export const site = {
  name: "Radioterapie Piatra Neamț",
  shortName: "Radioterapie Piatra Neamț",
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

/** schema.org MedicalSpecialty enumeration member (there is no "RadiationOncologic"). */
const SPECIALTY = "https://schema.org/Oncologic";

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
  return {
    title: input.title,
    description: input.description,
    keywords: input.keywords ? [...input.keywords] : undefined,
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

/* -- JSON-LD builders -- */

const clinicId = `${site.url}/#clinic`;
const websiteId = `${site.url}/#website`;
const physicianId = `${site.url}/#physician`;

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: clinic.street,
    addressLocality: clinic.locality,
    addressRegion: clinic.county,
    postalCode: clinic.postalCode,
    addressCountry: clinic.country,
  };
}

function imageObject(path: string, alt?: string) {
  return {
    "@type": "ImageObject",
    url: abs(path),
    ...(alt ? { caption: alt } : {}),
  };
}

/** Compact reference to a technique, reused in availableService / possibleTreatment. */
function procedureRef(slug: string) {
  const s = getService(slug);
  const url = abs(servicePath(slug));
  return {
    "@type": "RadiationTherapy",
    "@id": `${url}#procedure`,
    name: s?.title ?? slug,
    url,
  };
}

function credentialProps() {
  const c = doctor.credentials;
  const alumniOf = [
    ...(c.education
      ? [{ "@type": "EducationalOrganization", name: c.education }]
      : []),
    ...(c.training
      ? [{ "@type": "Organization", name: c.training, ...(c.trainingUrl ? { url: c.trainingUrl } : {}) }]
      : []),
  ];
  const memberOf = [c.srro, c.estro]
    .filter((x): x is string => Boolean(x))
    .map((name) => ({ "@type": "Organization", name }));
  return {
    ...(alumniOf.length
      ? { alumniOf: alumniOf.length === 1 ? alumniOf[0] : alumniOf }
      : {}),
    ...(memberOf.length ? { memberOf } : {}),
  };
}

/** Host clinic where the doctor practices (referenced via worksFor / hospitalAffiliation). */
function clinicSchema() {
  return {
    "@type": "MedicalClinic",
    "@id": clinicId,
    name: clinic.hostClinic.name,
    url: clinic.hostClinic.url,
    telephone: clinic.contact.phone,
    address: postalAddress(),
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinic.coords.lat,
      longitude: clinic.coords.lon,
    },
    medicalSpecialty: SPECIALTY,
    hasMap: clinic.maps.address,
    areaServed: [
      { "@type": "City", name: clinic.locality },
      { "@type": "AdministrativeArea", name: `Județul ${clinic.county}` },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    // TODO(client): confirm makes/models; these are the generic entries from clinic.ts.
    medicalEquipment: [
      { "@type": "MedicalDevice", name: clinic.equipment.accelerator },
      { "@type": "MedicalDevice", name: clinic.equipment.tps },
      { "@type": "MedicalDevice", name: clinic.equipment.ctSim },
      { "@type": "MedicalDevice", name: clinic.equipment.surface },
      { "@type": "MedicalDevice", name: clinic.equipment.couch },
    ],
    availableService: services.map((s) => procedureRef(s.slug)),
  };
}

function physicianSchema() {
  return {
    "@type": "Physician",
    "@id": physicianId,
    name: doctor.name,
    alternateName: doctor.shortName,
    jobTitle: doctor.title,
    description: doctor.approach[0],
    medicalSpecialty: SPECIALTY,
    image: imageObject(photos.doctorPortrait, photos.doctorPortraitAlt),
    url: abs(doctorPath),
    mainEntityOfPage: abs(doctorPath),
    telephone: clinic.contact.phone,
    email: clinic.contact.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "programări",
      telephone: clinic.contact.phone,
      email: clinic.contact.email,
      availableLanguage: ["ro"],
    },
    address: postalAddress(),
    hasMap: clinic.maps.address,
    areaServed: [
      { "@type": "City", name: clinic.locality },
      { "@type": "AdministrativeArea", name: `Județul ${clinic.county}` },
    ],
    knowsLanguage: ["ro", "en"],
    knowsAbout: [...doctor.knowsAbout],
    worksFor: { "@id": clinicId },
    hospitalAffiliation: [
      { "@id": clinicId },
      ...(doctor.credentials.clinicalHospital
        ? [{ "@type": "Hospital", ...doctor.credentials.clinicalHospital }]
        : []),
    ],
    availableService: services.map((s) => procedureRef(s.slug)),
    ...(doctor.sameAs.length ? { sameAs: [...doctor.sameAs] } : {}),
    ...credentialProps(),
  };
}

function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: site.name,
    description: site.defaultDescription,
    inLanguage: site.language,
    publisher: { "@id": physicianId },
  };
}

function breadcrumb(pageUrl: string, items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

function faqPage(pageUrl: string, faq: readonly FaqEntry[]) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function medicalWebPage(input: {
  url: string;
  name: string;
  description: string;
  lastReviewed: string;
  aboutId: string;
  image?: string;
}) {
  return {
    "@type": "MedicalWebPage",
    "@id": `${input.url}#webpage`,
    url: input.url,
    name: input.name,
    description: input.description,
    inLanguage: site.language,
    isPartOf: { "@id": websiteId },
    about: { "@id": input.aboutId },
    mainEntity: { "@id": input.aboutId },
    lastReviewed: input.lastReviewed,
    dateModified: input.lastReviewed,
    reviewedBy: { "@id": physicianId },
    author: { "@id": physicianId },
    specialty: SPECIALTY,
    audience: { "@type": "MedicalAudience", audienceType: "Patient" },
    breadcrumb: { "@id": `${input.url}#breadcrumb` },
    ...(input.image ? { primaryImageOfPage: imageObject(input.image) } : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "[data-speakable]"],
    },
  };
}

/** Site-wide graph: WebSite + MedicalClinic + Physician. Inject in layout. */
export function jsonLdSite() {
  return {
    "@context": "https://schema.org",
    "@graph": [websiteSchema(), clinicSchema(), physicianSchema()],
  };
}

/** Home-page-only schema: FAQ. Inject in app/page.tsx. */
export function jsonLdHomeFaq() {
  return {
    "@context": "https://schema.org",
    ...faqPage(`${site.url}/`, faqs),
  };
}

export function jsonLdService(slug: string) {
  const s = getService(slug);
  if (!s) return null;
  const url = abs(servicePath(s.slug));
  const procedureId = `${url}#procedure`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RadiationTherapy",
        "@id": procedureId,
        name: s.title,
        alternateName: s.short,
        url,
        description: s.description,
        procedureType: "https://schema.org/NoninvasiveProcedure",
        ...(s.bodyLocation?.length
          ? { bodyLocation: s.bodyLocation.join(", ") }
          : {}),
        howPerformed: s.detail.join(" "),
        relevantSpecialty: SPECIALTY,
        provider: { "@id": physicianId },
      },
      medicalWebPage({
        url,
        name: s.seo.title,
        description: s.seo.description,
        lastReviewed: s.lastReviewed,
        aboutId: procedureId,
      }),
      breadcrumb(url, [
        { name: "Acasă", path: "/" },
        { name: "Servicii", path: "/servicii" },
        { name: s.title, path: servicePath(s.slug) },
      ]),
      faqPage(url, s.faq),
    ],
  };
}

export function jsonLdCondition(slug: string) {
  const c = getCondition(slug);
  if (!c) return null;
  const url = abs(conditionPath(c.slug));
  const conditionId = `${url}#condition`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalCondition",
        "@id": conditionId,
        name: c.name,
        description: c.short,
        relevantSpecialty: SPECIALTY,
        possibleTreatment: c.techniques.map((t) => procedureRef(t)),
      },
      medicalWebPage({
        url,
        name: c.seo.title,
        description: c.seo.description,
        lastReviewed: c.lastReviewed,
        aboutId: conditionId,
        image: c.image,
      }),
      breadcrumb(url, [
        { name: "Acasă", path: "/" },
        { name: "Afecțiuni", path: "/afectiuni" },
        { name: c.name, path: conditionPath(c.slug) },
      ]),
      faqPage(url, c.faq),
    ],
  };
}

export function jsonLdHub(kind: "servicii" | "afectiuni") {
  const path = `/${kind}`;
  const url = abs(path);
  const items =
    kind === "servicii"
      ? services.map((s) => ({ name: s.title, path: servicePath(s.slug) }))
      : conditions.map((c) => ({ name: c.name, path: conditionPath(c.slug) }));
  const name =
    kind === "servicii"
      ? "Tratamente de radioterapie în Piatra Neamț"
      : "Afecțiuni tratate cu radioterapie în Piatra Neamț";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name,
        inLanguage: site.language,
        isPartOf: { "@id": websiteId },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.name,
            url: abs(it.path),
          })),
        },
      },
      breadcrumb(url, [
        { name: "Acasă", path: "/" },
        { name: kind === "servicii" ? "Tratamente" : "Afecțiuni", path },
      ]),
    ],
  };
}

export function jsonLdPhysicianPage() {
  const url = abs(doctorPath);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#webpage`,
        url,
        name: `${doctor.name} · ${doctor.title}`,
        inLanguage: site.language,
        isPartOf: { "@id": websiteId },
        dateModified: SITE_LASTMOD,
        mainEntity: { "@id": physicianId },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      breadcrumb(url, [
        { name: "Acasă", path: "/" },
        { name: doctor.name, path: doctorPath },
      ]),
    ],
  };
}

export function jsonLdContact() {
  const url = abs("/contact");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#webpage`,
        url,
        name: "Contact & programare",
        inLanguage: site.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": physicianId },
        mainEntity: { "@id": physicianId },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      breadcrumb(url, [
        { name: "Acasă", path: "/" },
        { name: "Contact & programare", path: "/contact" },
      ]),
    ],
  };
}

export function jsonLdLegal(currentPath: string, currentTitle: string) {
  return {
    "@context": "https://schema.org",
    ...breadcrumb(abs(currentPath), [
      { name: "Acasă", path: "/" },
      { name: currentTitle, path: currentPath },
    ]),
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
  "/confidentialitate",
  "/termeni",
  "/informare-pacient",
  "/drepturi-pacient",
] as const;

export function allRoutes(): string[] {
  return sitemapEntries().map((e) => e.path);
}
