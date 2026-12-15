export const doctorPath = "/dr-tudor-ciobanu";

/** Primary navigation - real pages, rendered server-side in the header. */
export const primaryNav = [
  { href: "/servicii", label: "Tratamente" },
  { href: "/afectiuni", label: "Afecțiuni" },
  { href: doctorPath, label: "Medic" },
  { href: "/radioterapie-decontata-cas", label: "Decontare CAS" },
  { href: "/contact", label: "Contact" },
] as const;

/** Home-page anchors, shown in the mobile drawer and in the footer. */
export const homeAnchors = [
  { href: "/#proces", label: "Parcurs" },
  { href: "/#pregatire", label: "Pregătire" },
  { href: "/#intrebari", label: "Întrebări" },
  { href: "/#locatie", label: "Locație" },
] as const;

export const legalLinks = [
  { href: "/confidentialitate", label: "Politica de confidențialitate" },
  { href: "/termeni", label: "Termeni" },
  { href: "/informare-pacient", label: "Notă de informare pentru pacienți" },
  { href: "/drepturi-pacient", label: "Drepturile pacientului" },
  { href: "/politica-editoriala", label: "Politica editorială" },
] as const;
