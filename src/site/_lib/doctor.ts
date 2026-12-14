/*
 * Verified from Dr. Tudor Ciobanu's public Amethyst profile
 * (https://amethyst-radiotherapy.ro/doctor/dr-tudor-ciobanu/).
 * TODO(client): add UMF graduation details, SRRO/ESTRO membership numbers,
 * and additional public profiles (Google Business Profile, LinkedIn) as available.
 */
export const doctor = {
  name: "Dr. Tudor Ciobanu",
  shortName: "Dr. Ciobanu",
  /** Topics for schema.org `knowsAbout` (derived from the treatments offered). */
  knowsAbout: [
    "Radioterapie oncologică",
    "IMRT / VMAT",
    "Radiochirurgie stereotaxică (SRS)",
    "Radioterapie stereotaxică (SBRT)",
    "Radioterapie ghidată imagistic (IGRT)",
    "DIBH (retenție inspiratorie profundă)",
  ],
  /** Public profiles that confirm the doctor's identity (schema.org `sameAs`). */
  sameAs: [
    "https://amethyst-radiotherapy.ro/doctor/dr-tudor-ciobanu/",
    "https://www.facebook.com/tudor.ciobanu.3",
    "https://www.instagram.com/dr.tudor.ciobanu/",
    "https://www.linkedin.com/in/tudor-ciobanu-39830010a/",
  ] as string[],
  title: "Medic specialist radioterapie",
  specialty: "Radioterapie oncologică",
  /** Signature line, quoted verbatim on the homepage. */
  quote:
    "Fiecare pacient este unic. La fel și planul tău de tratament.",
  /*
   * How the doctor works. Derived from existing site copy (individual
   * planning, team collaboration, step-by-step explanations) and verified
   * public profile facts.
   */
  approach: [
    "Consultația începe cu analiza diagnosticului și a contextului clinic. Discut despre așteptările tale înainte de a stabili planul de radioterapie.",
    "Pentru planificare, colaborez cu fizicienii medicali și cu medicul oncolog curant. Tratamentul este adaptat cazului tău, conform protocoalelor internaționale.",
    "La consultație, la simulare și pe parcursul ședințelor, îmi poți pune orice întrebare despre tratamentul afecțiunii tale.",
  ],
  credentials: {
    specialistSince: 2021,
    training: "Institutul Regional de Oncologie Iași",
    trainingUrl: "https://www.iroiasi.ro/",
    affiliation: "Centrul Medical Amethyst Piatra Neamț",
    clinicalHospital: {
      name: "Spitalul Județean de Urgență Bacău",
      url: "https://www.spitaluljudeteanbacau.ro/compartiment-radioterapie/",
    },
  } as {
    specialistSince?: number;
    training?: string;
    trainingUrl?: string;
    affiliation?: string;
    clinicalHospital?: { name: string; url: string };
    srro?: string;
    estro?: string;
    education?: string;
    experienceYears?: number;
  },
} as const;
