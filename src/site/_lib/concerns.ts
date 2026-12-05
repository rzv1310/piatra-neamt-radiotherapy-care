/*
 * The worries patients actually arrive with, answered up-front on the
 * homepage. Every answer is derived from existing clinic copy (faq.ts,
 * process.ts, services.ts); no new medical claims.
 */
export type Concern = {
  /** The worry, phrased the way patients ask it. */
  q: string;
  /** The short, calm answer (large serif on the page). */
  a: string;
  /** One supporting sentence. */
  detail: string;
};

export const concerns: Concern[] = [
  {
    q: "Doare?",
    a: "Iradierea în sine nu doare.",
    detail:
      "Eventualele reacții locale apar în timp, sunt urmărite la fiecare ședință și tratate pe parcurs.",
  },
  {
    q: "Cât durează?",
    a: "Ședințe scurte, programate.",
    detail:
      "Numărul lor se stabilește la consult, în funcție de diagnostic: de la câteva ședințe la câteva săptămâni.",
  },
  {
    q: "Îmi schimbă viața de zi cu zi?",
    a: "În majoritatea cazurilor, nu.",
    detail:
      "Cei mai mulți pacienți își continuă activitatea obișnuită, într-un ritm rezonabil, pe toată durata tratamentului.",
  },
  {
    q: "Voi înțelege ce mi se întâmplă?",
    a: "Da. Pas cu pas.",
    detail:
      "Înainte de fiecare etapă afli ce urmează, de ce este necesară și la ce să te aștepți.",
  },
];
