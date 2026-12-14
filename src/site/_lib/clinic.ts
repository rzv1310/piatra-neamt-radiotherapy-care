/*
 * Piatra Neamț clinic details.
 * TODO(client): confirm e-mail, exact coordinates and the installed equipment.
 */
export const clinic = {
  name: "Radioterapie Piatra Neamț",
  street: "Strada Ion Ionescu de la Brad 31H, cabinet nr. 1",
  streetShort: "Strada Ion Ionescu de la Brad 31H",
  postalCode: "610209",
  locality: "Piatra Neamț",
  county: "Neamț",
  country: "RO",
  // Derived from the `maps.embed` URL below (!3d = lat, !2d = lon).
  // TODO(client): confirm the pin marks the entrance.
  coords: { lat: 46.9328203, lon: 26.3999628 },
  maps: {
    address: "https://maps.app.goo.gl/AFpERQPdHds9yvhVA",
    short: "https://maps.app.goo.gl/kkJU7PNaY5WujjZn7",
    embed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2724.4666816848635!2d26.397751611580716!3d46.93286623413922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41d657b9f450dc29%3A0x36354ceed94f5645!2sRadioterapie%20Piatra%20Neamt!5e0!3m2!1sro!2sro!4v1797248373009!5m2!1sro!2sro",
  },
  hours: { days: "Luni - Vineri", time: "08:00 - 18:00" },
  contact: {
    email: "contact@radioterapiepiatraneamt.ro",
    phone: "+40 745 987 084",
    phoneHref: "+40745987084",
  },
  /** Host clinic where Dr. Tudor Ciobanu practices (used for Physician.worksFor / hospitalAffiliation). */
  hostClinic: {
    name: "Centrul Medical Amethyst Piatra Neamț",
    url: "https://amethyst-radiotherapy.ro/centre-amethyst/piatra-neamt/",
  },
  /**
   * Public profiles of this practice (schema.org `sameAs`).
   * TODO(client): add Dr. Ciobanu's Google Business Profile / social pages once live.
   */
  sameAs: [] as string[],
  // TODO(client): confirm the exact equipment installed in Piatra Neamț.
  // Until then these stay generic and no make/model is named in page copy.
  equipment: {
    accelerator: "Elekta Versa HD",
    energy: "fotoni & electroni",
    tps: "Sistem de planificare (TPS)",
    ctSim: "CT de simulare",
    surface: "Surface guidance (SGRT)",
    couch: "Masă robotizată de poziționare",
  },
} as const;
