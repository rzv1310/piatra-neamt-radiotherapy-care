import type { ServiceCopy } from "./content/types";
import { serviceCopy } from "./content/services";
import { conditionList } from "./content/conditions";

export type { ContentSection, FaqEntry, PageSeo, ServiceCopy } from "./content/types";

/** Presentation-level data (cards, hero, schema basics). Long-form copy lives in `content/services/*`. */
export type ServiceBase = {
  slug: string;
  code: string;
  title: string;
  short: string;
  summary: string;
  description: string;
  detail: string[];
  indications: string[];
};

/** A service = presentation data + long-form copy, merged below. */
export type Service = ServiceBase & ServiceCopy;

const baseServices: ServiceBase[] = [
  {
    slug: "radioterapie-curativa",
    code: "RX.01",
    title: "Radioterapie curativă",
    short: "Intenție de vindecare",
    summary:
      "Tratament cu intenție de vindecare, planificat individual în funcție de localizare, stadiu și tip histologic, conform protocoalelor internaționale.",
    description:
      "Tratament cu intenție de vindecare, planificat individual în funcție de localizare, stadiu și tip histologic, conform protocoalelor internaționale.",
    detail: [
      "Tratament cu intenție de vindecare.",
      "Planificat individual: localizare, stadiu, tip histologic.",
      "Conform protocoalelor internaționale.",
    ],
    indications: [],
  },
  {
    slug: "radioterapie-paliativa",
    code: "RX.02",
    title: "Radioterapie paliativă",
    short: "Ameliorarea simptomelor",
    summary:
      "Tratamentul urmărește să amelioreze simptomele, de exemplu durerea provocată de presiunea tumorii asupra structurilor din jur.",
    description:
      "Tratamentul urmărește să amelioreze simptomele, de exemplu durerea provocată de presiunea tumorii asupra structurilor din jur.",
    detail: [
      "Reducerea durerii și controlul local al tumorii.",
      "Decompresia structurilor vitale.",
      "Ședințe puține, efect rapid.",
    ],
    indications: [],
  },
  {
    slug: "imrt-vmat",
    code: "RX.03",
    title: "IMRT / VMAT",
    short: "Intensitate modulată",
    summary:
      "IMRT și VMAT sunt tehnici de radioterapie cu intensitate modulată. În cazul VMAT, aparatul se rotește în jurul tău și ajustează continuu fasciculul.",
    description:
      "IMRT și VMAT sunt tehnici de radioterapie cu intensitate modulată. În cazul VMAT, aparatul se rotește în jurul tău și ajustează continuu fasciculul. Doze mari la tumoră, protecție maximă a organelor sănătoase, tratament în câteva minute.",
    detail: [
      "Intensitate modulată; VMAT adaptează fasciculul în arc de 360°.",
      "Doza se concentrează în zona tumorii, astfel încât organele sănătoase din jur să primească o doză cât mai mică.",
      "Tratament efectiv în câteva minute.",
    ],
    indications: ["Prostată", "Cap și gât", "Plămân", "Pelvis", "Ginecologic"],
  },
  {
    slug: "srs",
    code: "RX.04",
    title: "SRS · Radiochirurgia stereotaxică",
    short: "Stereotactic radiosurgery",
    summary:
      "Tratament neinvaziv efectuat într-o singură ședință, cu doză mare și precizie milimetrică. Folosit cel mai frecvent pentru tumori cerebrale sau vertebrale.",
    description:
      "Radiochirurgia stereotaxică (stereotactic radiosurgery): tratament neinvaziv efectuat într-o singură ședință, cu doză mare și precizie milimetrică. Folosit cel mai frecvent pentru tumori cerebrale sau vertebrale.",
    detail: [
      "O singură ședință, doză mare, precizie milimetrică.",
      "Procedură neinvazivă, fără incizie.",
      "Frecvent pentru tumori cerebrale sau vertebrale.",
    ],
    indications: ["Tumori cerebrale", "Tumori vertebrale"],
  },
  {
    slug: "srt-sbrt",
    code: "RX.05",
    title: "SRT / SBRT · Radioterapia stereotaxică",
    short: "Tratament stereotaxic fracționat",
    summary:
      "Tratamentul se administrează de obicei în 3 - 5 ședințe (cel mult 10), cu doze mari la fiecare ședință și precizie milimetrică. Denumirea SBRT se folosește pentru tratamentele stereotaxice extracraniene.",
    description:
      "Radioterapia stereotaxică (stereotactic radiation therapy / stereotactic body radiation therapy): tratament fracționat - de obicei 3-5 ședințe (maxim 10), cu doze mari per ședință și precizie milimetrică. Se aplică la nivel cerebral, vertebral sau extracerebral; denumirea SBRT este folosită specific pentru localizările extracraniene.",
    detail: [
      "3 - 5 ședințe (cel mult 10), cu doze mari la fiecare ședință.",
      "Precizie milimetrică; planificare 4D-CT și verificare CBCT.",
      "SBRT este denumirea radioterapiei stereotaxice extracraniene.",
    ],
    indications: [
      "Plămân",
      "Ficat",
      "Pancreas",
      "Prostată",
      "Coloană vertebrală",
      "Boală oligometastatică",
    ],
  },
  {
    slug: "dibh",
    code: "RX.06",
    title: "DIBH · Tehnica retenției inspiratorii profunde",
    short: "Deep inspiration breath hold",
    summary:
      "Pacienta inspiră profund și își ține respirația aproximativ 20 de secunde în timpul iradierii, iar inima se depărtează de câmpul de tratament. Tehnica poate reduce doza de radiații primită de inimă.",
    description:
      "DIBH (deep inspiration breath hold): pacienta inspiră profund și își ține respirația aproximativ 20 de secunde în timpul iradierii, iar inima se depărtează de câmpul de tratament. Reduce doza cardiacă cu până la 63% față de respirația liberă.",
    detail: [
      "După ce inspiri profund, îți ții respirația aproximativ 20 de secunde.",
      "Inima se depărtează de câmpul de tratament.",
      "Reduce doza cardiacă cu până la 63% față de respirația liberă.",
    ],
    indications: ["Cancer de sân stâng"],
  },
  {
    slug: "igrt",
    code: "RX.07",
    title: "IGRT · Radioterapie ghidată imagistic",
    short: "Image-guided radiation therapy",
    summary:
      "Verificare imagistică 3D (CBCT) înaintea fiecărei ședințe, pentru confirmarea poziției exacte a tumorii. Complementară tuturor tehnicilor de mai sus.",
    description:
      "IGRT (image guided radiation therapy): verificare imagistică 3D (CBCT) înaintea fiecărei ședințe, pentru confirmarea poziției exacte a tumorii. Complementară tuturor tehnicilor de mai sus.",
    detail: [
      "Verificare imagistică 3D (CBCT) înaintea fiecărei ședințe.",
      "Confirmă poziția exactă a tumorii.",
      "Complementară tuturor tehnicilor.",
    ],
    indications: ["Complementară tuturor tehnicilor"],
  },
];

/* -- merge presentation data with long-form copy -- */

const conditionSlugs = new Set(conditionList.map((c) => c.slug));

export const services: Service[] = baseServices.map((base) => {
  const copy = serviceCopy[base.slug];
  if (!copy) {
    throw new Error(
      `services: missing long-form copy for "${base.slug}" (expected app/_lib/content/services/${base.slug}.ts)`,
    );
  }
  return { ...base, ...copy };
});

/* Build-time integrity checks: a typo in a slug fails `bun run build`. */
const serviceSlugs = new Set(services.map((s) => s.slug));
for (const s of services) {
  for (const r of s.related) {
    if (!serviceSlugs.has(r)) {
      throw new Error(`services: "${s.slug}".related has unknown slug "${r}"`);
    }
    if (r === s.slug) {
      throw new Error(`services: "${s.slug}".related must not include itself`);
    }
  }
  for (const c of s.conditions ?? []) {
    if (!conditionSlugs.has(c)) {
      throw new Error(`services: "${s.slug}".conditions has unknown slug "${c}"`);
    }
  }
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function relatedServices(service: Service): Service[] {
  return service.related
    .map((slug) => getService(slug))
    .filter((s): s is Service => Boolean(s));
}
