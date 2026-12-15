export type ExternalSource = {
  label: string;
  href: string;
};

export const SOURCES_DISCLAIMER = "Informațiile prezentate au caracter informativ și nu înlocuiesc consultația medicală. Indicația de radioterapie, tehnica utilizată, durata tratamentului și numărul de ședințe se stabilesc individual, în funcție de diagnostic și de situația clinică a fiecărui pacient. Recomandările medicale și condițiile de decontare se pot modifica în funcție de evoluția ghidurilor clinice și a reglementărilor în vigoare.";

export const medicalPageSources: Record<string, readonly ExternalSource[]> = {
  "/servicii/radioterapie-curativa": [
    { label: "National Cancer Institute - Radioterapia în tratamentul cancerului", href: "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy" },
    { label: "National Cancer Institute - Radioterapia externă în tratamentul cancerului", href: "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam" },
    { label: "EBCTCG - Efectele radioterapiei asupra riscului de recidivă și mortalității după chirurgia conservatoare a sânului", href: "https://pubmed.ncbi.nlm.nih.gov/22019144/" },
  ],
  "/servicii/radioterapie-paliativa": [
    { label: "ASTRO - Ghid clinic privind radioterapia paliativă a metastazelor osoase simptomatice", href: "https://pubmed.ncbi.nlm.nih.gov/38788923/" },
    { label: "National Cancer Institute - Radioterapia în tratamentul cancerului și ameliorarea simptomelor", href: "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy" },
    { label: "ASTRO - Ghid clinic privind radioterapia metastazelor cerebrale", href: "https://pubmed.ncbi.nlm.nih.gov/35534352/" },
  ],
  "/servicii/imrt-vmat": [
    { label: "National Cancer Institute - Tehnici de radioterapie externă", href: "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam" },
    { label: "Studiul PARSPORT - Radioterapia cu intensitate modulată comparativ cu radioterapia convențională", href: "https://pubmed.ncbi.nlm.nih.gov/21236730/" },
    { label: "ASTRO - Ghid clinic privind radioterapia cancerului orofaringian HPV pozitiv", href: "https://pubmed.ncbi.nlm.nih.gov/39078350/" },
  ],
  "/servicii/srs": [
    { label: "ASTRO - Ghid clinic privind radioterapia metastazelor cerebrale", href: "https://pubmed.ncbi.nlm.nih.gov/35534352/" },
    { label: "ASCO, SNO și ASTRO - Ghid pentru tratamentul metastazelor cerebrale", href: "https://pubmed.ncbi.nlm.nih.gov/34932393/" },
    { label: "Radiosurgery Society - Recomandări privind radiochirurgia stereotaxică în tratamentul metastazelor cerebrale", href: "https://pubmed.ncbi.nlm.nih.gov/38292892/" },
  ],
  "/servicii/srt-sbrt": [
    { label: "ASTRO - Radioterapia stereotaxică în cancerul pulmonar fără celule mici în stadiu incipient", href: "https://pubmed.ncbi.nlm.nih.gov/28596092/" },
    { label: "ASTRO și ESTRO - Ghid clinic privind tratamentul cancerului pulmonar oligometastatic", href: "https://pubmed.ncbi.nlm.nih.gov/37294262/" },
    { label: "Studiul SABR-COMET - Rezultatele pe termen lung ale radioterapiei stereotaxice în boala oligometastatică", href: "https://pubmed.ncbi.nlm.nih.gov/32484754/" },
  ],
  "/servicii/dibh": [
    { label: "ESTRO-ACROP - Recomandări privind utilizarea tehnicilor de retenție a respirației în radioterapie", href: "https://pubmed.ncbi.nlm.nih.gov/37301263/" },
    { label: "Smyth et al. - Reducerea dozei de radiații la nivelul inimii prin tehnica DIBH în radioterapia sânului stâng", href: "https://pubmed.ncbi.nlm.nih.gov/26229669/" },
    { label: "ESTRO-ACROP - Ghid privind radioterapia ghidată prin monitorizarea suprafeței corpului", href: "https://pubmed.ncbi.nlm.nih.gov/35661677/" },
  ],
  "/servicii/igrt": [
    { label: "ASTRO - Recomandări privind calitatea și siguranța radioterapiei ghidate imagistic", href: "https://pubmed.ncbi.nlm.nih.gov/36585312/" },
    { label: "National Cancer Institute - Tehnici de radioterapie externă și ghidaj imagistic", href: "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam" },
    { label: "ESTRO-ACROP - Recomandări privind ghidarea radioterapiei prin monitorizarea suprafeței corpului", href: "https://pubmed.ncbi.nlm.nih.gov/35661677/" },
  ],
  "/afectiuni/cancer-san": [
    { label: "ASTRO - Ghid clinic privind iradierea întregului sân", href: "https://pubmed.ncbi.nlm.nih.gov/29545124/" },
    { label: "Studiul FAST-Forward - Radioterapia cancerului de sân într-o săptămână comparativ cu trei săptămâni", href: "https://pubmed.ncbi.nlm.nih.gov/32580883/" },
    { label: "EBCTCG - Efectele radioterapiei asupra riscului de recidivă și mortalității după chirurgia conservatoare a sânului", href: "https://pubmed.ncbi.nlm.nih.gov/22019144/" },
  ],
  "/afectiuni/cancer-prostata": [
    { label: "Studiul ProtecT - Rezultatele la 15 ani după monitorizare, chirurgie sau radioterapie pentru cancerul de prostată", href: "https://pubmed.ncbi.nlm.nih.gov/36912538/" },
    { label: "National Cancer Institute - Opțiuni de tratament pentru cancerul de prostată", href: "https://www.cancer.gov/types/prostate/patient/prostate-treatment-pdq" },
    { label: "ASTRO - Ghid clinic privind radioterapia hipofracționată în cancerul de prostată localizat", href: "https://pubmed.ncbi.nlm.nih.gov/42946126/" },
  ],
  "/afectiuni/cancer-pulmonar": [
    { label: "ASTRO - Radioterapia stereotaxică în cancerul pulmonar fără celule mici în stadiu incipient", href: "https://pubmed.ncbi.nlm.nih.gov/28596092/" },
    { label: "ASTRO și ASCO - Recomandări privind radioterapia cancerului pulmonar fără celule mici în stadiul III", href: "https://pubmed.ncbi.nlm.nih.gov/37080641/" },
    { label: "ASTRO și ESTRO - Ghid clinic privind tratamentul cancerului pulmonar oligometastatic", href: "https://pubmed.ncbi.nlm.nih.gov/37294262/" },
  ],
  "/afectiuni/cancer-cap-gat": [
    { label: "ASTRO - Ghid clinic privind radioterapia cancerului orofaringian HPV pozitiv", href: "https://pubmed.ncbi.nlm.nih.gov/39078350/" },
    { label: "Studiul PARSPORT - Protejarea glandelor salivare prin radioterapie cu intensitate modulată", href: "https://pubmed.ncbi.nlm.nih.gov/21236730/" },
    { label: "National Cancer Institute - Radioterapia externă în tratamentul cancerului", href: "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam" },
  ],
  "/afectiuni/tumori-cerebrale": [
    { label: "EANO - Ghid privind diagnosticul și tratamentul glioamelor difuze la adulți", href: "https://pubmed.ncbi.nlm.nih.gov/33293629/" },
    { label: "ASTRO - Ghid clinic privind radioterapia metastazelor cerebrale", href: "https://pubmed.ncbi.nlm.nih.gov/35534352/" },
    { label: "ASCO, SNO și ASTRO - Ghid pentru tratamentul metastazelor cerebrale", href: "https://pubmed.ncbi.nlm.nih.gov/34932393/" },
  ],
  "/afectiuni/metastaze-oligometastatice-osoase": [
    { label: "ASTRO - Ghid clinic privind radioterapia metastazelor osoase simptomatice", href: "https://pubmed.ncbi.nlm.nih.gov/38788923/" },
    { label: "Studiul SABR-COMET - Rezultatele pe termen lung ale radioterapiei stereotaxice în boala oligometastatică", href: "https://pubmed.ncbi.nlm.nih.gov/32484754/" },
    { label: "ASTRO și ESTRO - Recomandări privind tratamentul cancerului pulmonar oligometastatic", href: "https://pubmed.ncbi.nlm.nih.gov/37294262/" },
  ],
};

export const editorialSources = {
  ESTRO: { label: "ESTRO - European Society for Radiotherapy and Oncology", href: "https://www.estro.org/" },
  ASTRO: { label: "ASTRO - American Society for Radiation Oncology", href: "https://www.astro.org/" },
  ESMO: { label: "ESMO - European Society for Medical Oncology", href: "https://www.esmo.org/" },
  NCCN: { label: "NCCN - National Comprehensive Cancer Network", href: "https://www.nccn.org/" },
  NCI: { label: "NCI - National Cancer Institute", href: "https://www.cancer.gov/" },
  IAEA: { label: "IAEA - International Atomic Energy Agency", href: "https://www.iaea.org/" },
  PubMed: { label: "PubMed - National Library of Medicine", href: "https://pubmed.ncbi.nlm.nih.gov/" },
  OMS: { label: "Organizația Mondială a Sănătății (OMS)", href: "https://www.who.int/" },
} satisfies Record<string, ExternalSource>;
