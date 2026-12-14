export type FaqEntry = { q: string; a: string };

/**
 * Home-page FAQ. Deliberately different in wording and angle from the
 * sibling site's FAQ (duplicate text across two domains competes with
 * itself in search) and from the per-page FAQs in `content/`.
 */
export const faqs: FaqEntry[] = [
  {
    q: "Se simte ceva în timpul iradierii?",
    a: "Iradierea în sine nu doare. Poți auzi aparatul în timp ce se rotește. Pe parcursul tratamentului pot apărea oboseală sau reacții în zona tratată. La fiecare vizită discutăm despre cum te simți și ce putem face pentru a ameliora simptomele.",
  },
  {
    q: "Cât durează un tratament complet?",
    a: "Depinde de diagnostic și de scopul tratamentului: de la o singură ședință, în unele situații paliative, la 3 - 5 ședințe în tehnicile stereotaxice și până la 6 - 7 săptămâni în schemele curative clasice. Schema exactă ți-o explic la consult.",
  },
  {
    q: "Ce documente aduc la primul consult?",
    a: "Buletinul, biletul de trimitere, rezultatul biopsiei și investigațiile imagistice pe care le ai (CT, RMN, PET-CT), scrisorile medicale și lista tratamentelor pe care le iei. Dacă lipsește ceva, îți spun la telefon ce mai e nevoie.",
  },
  {
    q: "Trebuie să mă internez?",
    a: "În mod obișnuit nu. Radioterapia se face ambulatoriu: vii, se face ședința și pleci acasă în aceeași zi. Internarea intervine doar dacă starea generală sau un alt tratament o cer.",
  },
  {
    q: "Pot veni pentru o a doua opinie?",
    a: "Da. Poți veni cu documentele medicale și cu recomandarea primită în altă parte, iar Dr. Tudor Ciobanu îți explică ce opțiuni există, ce presupune fiecare și de ce se propune o variantă sau alta.",
  },
  {
    q: "Vin din alt oraș din județ. Cum se organizează deplasările?",
    a: "Ședințele sunt zilnice, de luni până vineri, și durează câteva minute fiecare. Pentru pacienții din Roman, Târgu Neamț sau Bicaz încercăm să potrivim ora ședinței cu mijloacele de transport, ca drumul să fie cât mai ușor.",
  },
];
