export type FaqEntry = { q: string; a: string };

/**
 * Home-page FAQ. Deliberately different in wording and angle from the
 * sibling site's FAQ (duplicate text across two domains competes with
 * itself in search) and from the per-page FAQs in `content/`.
 */
export const faqs: FaqEntry[] = [
  {
    q: "Se simte ceva în timpul iradierii?",
    a: "Nu. Ședința nu doare și nu se simte în niciun fel - auzi doar aparatul care se rotește. Reacțiile apar treptat, după primele săptămâni, doar în zona tratată, și le urmărim la fiecare vizită.",
  },
  {
    q: "Cât durează un tratament complet?",
    a: "Depinde de diagnostic și de scopul tratamentului: de la o singură ședință, în unele situații paliative, la trei-cinci ședințe în tehnicile stereotaxice și până la șase-șapte săptămâni în schemele curative clasice. Schema exactă ți-o explicăm la consult.",
  },
  {
    q: "Ce documente aduc la primul consult?",
    a: "Buletinul, biletul de trimitere, rezultatul biopsiei și investigațiile imagistice pe care le ai (CT, RMN, PET-CT), scrisorile medicale și lista tratamentelor pe care le iei. Dacă lipsește ceva, îți spunem la telefon ce mai e nevoie.",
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
