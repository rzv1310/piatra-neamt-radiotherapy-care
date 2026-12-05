const RO_MONTHS = [
  "ianuarie",
  "februarie",
  "martie",
  "aprilie",
  "mai",
  "iunie",
  "iulie",
  "august",
  "septembrie",
  "octombrie",
  "noiembrie",
  "decembrie",
];

/** "2026-08-15" → "15 august 2026". Pure string work; safe on server and client. */
export function formatRoDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${RO_MONTHS[m - 1]} ${y}`;
}

/** Diacritics-safe slug for in-page anchors (section ids, TOC links). */
export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[șş]/gi, "s")
    .replace(/[țţ]/gi, "t")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64)
    .replace(/-+$/g, "");
}

/** Reserved in-page ids that section anchors must not collide with. */
export const RESERVED_ANCHORS = new Set([
  "main",
  "servicii",
  "despre",
  "proces",
  "echipa",
  "intrebari",
  "programare",
  "locatie",
  "proces",
  "pregatire",
  "mobile-menu",
]);
