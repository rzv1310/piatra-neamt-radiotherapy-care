/**
 * Contextual internal links: the first mention of each term in an article
 * becomes a link to its page. Text stays unchanged; pages never link to themselves.
 */
export const LINK_TERMS: ReadonlyArray<{ pattern: RegExp; href: string }> = [
  { pattern: /Cum verifici dacă tratamentul poate fi decontat prin CAS/u, href: "/radioterapie-decontata-cas" },
  { pattern: /Condiții de decontare a radioterapiei/u, href: "/radioterapie-decontata-cas" },
  { pattern: /Ce acte îți trebuie pentru radioterapia prin CAS/u, href: "/radioterapie-decontata-cas" },
  { pattern: /Decontarea radioterapiei pentru cancerul de sân/u, href: "/radioterapie-decontata-cas" },
  { pattern: /Radioterapie pentru cancerul de prostată prin CAS/u, href: "/radioterapie-decontata-cas" },
  { pattern: /Cum poți beneficia de radioterapie prin CAS/u, href: "/radioterapie-decontata-cas" },
  { pattern: /Condiții de decontare prin CAS/u, href: "/radioterapie-decontata-cas" },
  { pattern: /Decontarea tratamentului de radioterapie/u, href: "/radioterapie-decontata-cas" },
  { pattern: /Radioterapie decontată prin CAS/u, href: "/radioterapie-decontata-cas" },
  { pattern: /tratamentul afecțiunii tale/u, href: "/afectiuni" },
  { pattern: /Dr\. Tudor Ciobanu/u, href: "/dr-tudor-ciobanu" },
  { pattern: /DIBH/u, href: "/servicii/dibh" },
  { pattern: /IMRT\/VMAT|IMRT|VMAT/u, href: "/servicii/imrt-vmat" },
  { pattern: /IGRT/u, href: "/servicii/igrt" },
  { pattern: /SRT\/SBRT|SBRT/u, href: "/servicii/srt-sbrt" },
  { pattern: /radiochirurgi[a-zăâîșț]*|SRS/u, href: "/servicii/srs" },
  { pattern: /radioterapi[ae] paliativ[ăa]/iu, href: "/servicii/radioterapie-paliativa" },
  { pattern: /radioterapi[ae] curativ[ăa]/iu, href: "/servicii/radioterapie-curativa" },
  { pattern: /cancer(?:ul)? de s[âa]n/iu, href: "/afectiuni/cancer-san" },
  { pattern: /cancer(?:ul)? de prostat[ăa]/iu, href: "/afectiuni/cancer-prostata" },
  { pattern: /cancer(?:ul)? pulmonar/iu, href: "/afectiuni/cancer-pulmonar" },
  { pattern: /tumori(?:le)? de cap și gât|cancer(?:ul|ele)? de cap și gât/iu, href: "/afectiuni/cancer-cap-gat" },
  { pattern: /(?:metastaze(?:le)?|tumori(?:le)?) cerebrale/iu, href: "/afectiuni/tumori-cerebrale" },
  { pattern: /metastaze(?:le)? osoase|oligometastat[a-zăâîșț]*/iu, href: "/afectiuni/metastaze-oligometastatice-osoase" },
];

export const MAX_TERM_LINKS = 5;

export type Piece = string | { text: string; href: string };

/** Splits text into plain and linked pieces, consuming hrefs from `used`. */
export function linkify(text: string, currentPath: string, used: Set<string>): Piece[] {
  let best: { index: number; text: string; href: string } | null = null;
  for (const t of LINK_TERMS) {
    if (t.href === currentPath || used.has(t.href) || used.size >= MAX_TERM_LINKS) continue;
    const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${t.pattern.source})(?![\\p{L}\\p{N}])`, t.pattern.flags);
    const m = re.exec(text);
    if (m && (!best || m.index < best.index)) best = { index: m.index, text: m[0], href: t.href };
  }
  if (!best) return [text];
  used.add(best.href);
  const before = text.slice(0, best.index);
  const after = text.slice(best.index + best.text.length);
  return [...(before ? [before] : []), { text: best.text, href: best.href }, ...linkify(after, currentPath, used)];
}
