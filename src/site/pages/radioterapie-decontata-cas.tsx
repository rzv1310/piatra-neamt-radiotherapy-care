import type { Metadata } from "../next";
import Image from "../next/image";
import Link from "../next/link";
import { Plate } from "../_components/layout/Plate";
import { MapEmbed } from "../_components/sections/MapEmbed";
import { ArrowIcon, Button, btnBase } from "../_components/ui/Button";
import { Breadcrumbs } from "../_components/ui/Breadcrumbs";
import { FaqAccordion } from "../_components/ui/FaqAccordion";
import { Eyebrow } from "../_components/ui/Section";
import { ReviewedBy } from "../_components/ui/ReviewedBy";
import { clinic } from "../_lib/clinic";
import { doctor } from "../_lib/doctor";
import { photos } from "../_lib/images";
import { buildMetadata } from "../_lib/site";

export const CAS_PATH = "/radioterapie-decontata-cas";
export const CAS_LAST_REVIEWED = "2026-12-15";
const phoneDisplay = "0745 987 084";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Radioterapie prin CAS în Piatra Neamț | Dr. Tudor Ciobanu" },
  description: "Află cum poți beneficia de radioterapie decontată prin CAS în Piatra Neamț, ce documente sunt necesare și cum te programezi la Dr. Tudor Ciobanu.",
  path: CAS_PATH,
  type: "article",
  publishedTime: CAS_LAST_REVIEWED,
  modifiedTime: CAS_LAST_REVIEWED,
});

const treatmentGroups = [
  {
    title: "În funcție de scopul tratamentului",
    items: [
      { title: "Radioterapie curativă", href: "/servicii/radioterapie-curativa" },
      { title: "Radioterapie paliativă", href: "/servicii/radioterapie-paliativa" },
    ],
  },
  {
    title: "Tehnici de radioterapie",
    items: [
      { title: "Radioterapie cu intensitate modulată (IMRT/VMAT)", href: "/servicii/imrt-vmat" },
      { title: "Radiochirurgie stereotaxică (SRS)", href: "/servicii/srs" },
      { title: "Radioterapie stereotaxică (SRT/SBRT)", href: "/servicii/srt-sbrt" },
    ],
  },
  {
    title: "Metode de ghidare și control al respirației",
    items: [
      { title: "Radioterapie ghidată imagistic (IGRT)", href: "/servicii/igrt" },
      { title: "Tehnica retenției inspiratorii profunde (DIBH)", href: "/servicii/dibh" },
    ],
  },
] as const;

const treatedConditions = [
  { title: "Cancer de sân", href: "/afectiuni/cancer-san" },
  { title: "Cancer de prostată", href: "/afectiuni/cancer-prostata" },
  { title: "Cancer pulmonar", href: "/afectiuni/cancer-pulmonar" },
  { title: "Cancere de cap și gât", href: "/afectiuni/cancer-cap-gat" },
  { title: "Tumori cerebrale și metastaze cerebrale", href: "/afectiuni/tumori-cerebrale" },
  { title: "Metastaze osoase și boală oligometastatică", href: "/afectiuni/metastaze-oligometastatice-osoase" },
] as const;

const administrativeDocuments = [
  "Actul de identitate.",
  "Cardul național de sănătate sau documentul care îl înlocuiește, după caz.",
  "Biletul de trimitere, atunci când este necesar pentru consultație.",
  "Alte documente solicitate pentru confirmarea eligibilității, dacă este cazul.",
];

const medicalDocuments = [
  "Rezultatul examenului histopatologic al probei prelevate la biopsie sau în timpul operației, dacă este disponibil.",
  "Rezultatele analizelor imunohistochimice, dacă au fost efectuate.",
  "Rapoartele investigațiilor imagistice (CT, RMN, PET-CT) și imaginile disponibile pe CD, pe DVD sau printr-un link.",
  "Scrisorile medicale și biletele de externare.",
  "Raportul intervenției chirurgicale, dacă ai fost operat.",
  "Recomandarea medicului oncolog sau a comisiei oncologice, dacă există.",
  "Documentele privind chimioterapia, imunoterapia ori alte tratamente efectuate.",
  "Documentele privind ședințele anterioare de radioterapie, dacă ai mai urmat acest tratament.",
];

const steps = [
  {
    title: "Soliciți o programare",
    body: <>Mă poți suna la <a className="font-semibold text-teal-deep underline-offset-4 hover:underline" href={`tel:${clinic.contact.phoneHref}`}>{phoneDisplay}</a> sau poți completa <Link className="font-semibold text-teal-deep underline-offset-4 hover:underline" href="/contact#programare">formularul</Link> pentru a fi contactat în vederea programării.</>,
    extra: "Poți solicita o consultație și dacă ai primit deja o recomandare de radioterapie într-un alt centru medical.",
  },
  {
    title: "Vii la consultația de radioterapie",
    body: "Analizez documentele medicale, investigațiile și tratamentele pe care le-ai urmat. Discutăm despre motivele pentru care ți se recomandă radioterapia, beneficiile așteptate și posibilele efecte secundare.",
    extra: "Îți explic dacă radioterapia este potrivită în cazul tău și ce alte opțiuni există.",
  },
  {
    title: "Se verifică documentele pentru decontare",
    body: "Dacă radioterapia este indicată, centrul în care se efectuează tratamentul verifică documentele necesare și condițiile de acces la serviciile decontate prin CAS.",
  },
  {
    title: "Se efectuează CT-ul de simulare",
    body: "Stabilim poziția în care vei sta în timpul ședințelor de radioterapie. Imaginile obținute sunt folosite pentru identificarea zonei care trebuie tratată și a organelor pe care trebuie să le protejăm.",
  },
  {
    title: "Se pregătește planul individual de tratament",
    body: "Eu și echipa de fizicieni medicali stabilim cum se distribuie doza de radiații și verificăm planul înainte de prima ședință.",
  },
  {
    title: "Începi ședințele de radioterapie",
    body: "Vii la centru conform programului stabilit. Pe parcursul tratamentului, urmăresc modul în care tolerezi iradierea și discutăm despre eventualele reacții adverse.",
    extra: "La final, primești recomandări pentru perioada următoare și pentru controalele medicale.",
  },
] as const;

const durationFactors = [
  "diagnosticul și stadiul bolii;",
  "urgența tratamentului;",
  "disponibilitatea investigațiilor necesare;",
  "timpul necesar recuperării după operație;",
  "calendarul celorlalte tratamente oncologice;",
  "complexitatea planului de radioterapie;",
  "disponibilitatea programărilor în centru.",
];

export const casFaqs = [
  {
    q: "Radioterapia este gratuită pentru pacienții cu cancer?",
    a: "Pentru pacienții eligibili, serviciile de radioterapie incluse în Programul Național de Oncologie sunt decontate integral prin CNAS. Eventualele servicii suplimentare care nu sunt incluse în decontare trebuie verificate înainte de efectuarea lor.",
  },
  {
    q: "Cât costă o ședință de radioterapie prin CAS?",
    a: "Dacă tratamentul tău este inclus în programul de decontare, nu plătești individual fiecare ședință de radioterapie acoperită prin program.",
  },
  {
    q: "Consultația inițială de radioterapie este decontată?",
    a: "Consultația în ambulatoriu este decontată prin CAS în condițiile aplicabile furnizorului și în baza documentelor necesare.",
  },
  {
    q: "Pot veni fără bilet de trimitere?",
    a: "Poți solicita o programare și dacă nu ai încă bilet de trimitere. Înainte de consultație, verificăm ce documente sunt necesare în funcție de serviciul solicitat și de modalitatea de plată.",
  },
  {
    q: "Pot beneficia de radioterapie prin CAS într-o clinică privată?",
    a: "Da. Centrele medicale private care au contract cu sistemul public de asigurări pentru serviciile respective pot efectua tratamente de radioterapie decontate pentru pacienții eligibili.",
  },
  {
    q: "Radioterapia stereotaxică este decontată prin CAS?",
    a: "Radioterapia stereotaxică este inclusă între serviciile prevăzute în cadrul subprogramului național de radioterapie. Indicația medicală, eligibilitatea și disponibilitatea procedurii se verifică pentru fiecare pacient în parte.",
  },
  {
    q: "Trebuie să mă internez pe toată durata radioterapiei?",
    a: "De regulă, radioterapia externă se efectuează în regim de spitalizare de zi. Vii la ședință și te poți întoarce acasă în aceeași zi, dacă starea generală îți permite.",
  },
  {
    q: "Pot face radioterapie în Piatra Neamț dacă am fost operat în alt oraș?",
    a: "Da. Adu raportul intervenției chirurgicale, rezultatul examenului histopatologic, scrisoarea medicală și investigațiile disponibile. Pe baza acestora, stabilim dacă radioterapia este indicată și când poate începe.",
  },
  {
    q: "Ce fac dacă nu figurez ca asigurat în sistemul CNAS?",
    a: "Contactează centrul medical și casa de asigurări pentru verificarea situației tale. Pentru pacienții oncologici există prevederi speciale privind accesul la servicii medicale. Nu amâna solicitarea unei evaluări din cauza unei neclarități administrative.",
  },
  {
    q: "Pot solicita o a doua opinie înainte să încep radioterapia?",
    a: "Da. Poți veni cu recomandarea primită și cu dosarul medical. Îți explic de ce a fost propus tratamentul, ce alternative există și ce presupune fiecare variantă. Condițiile de plată ale consultației pentru a doua opinie se confirmă la programare.",
  },
] as const;

const tableOfContents = [
  { label: "Cât costă radioterapia?", href: "#costuri" },
  { label: "Cine poate beneficia?", href: "#eligibilitate" },
  { label: "Documente necesare", href: "#documente" },
  { label: "Bilet de trimitere", href: "#bilet-trimitere" },
  { label: "Etapele tratamentului", href: "#etape" },
  { label: "Întrebări frecvente", href: "#intrebari" },
  { label: "Adresă și program", href: "#locatie" },
  { label: "Programare", href: "#programare" },
] as const;

const sources = [
  {
    label: "Casa Națională de Asigurări de Sănătate - Programul Național de Oncologie",
    href: "https://cnas.ro/wp-content/uploads/2024/06/PROGRAMUL-NATIONAL-DE-ONCOLOGIE.pdf",
  },
  {
    label: "Amethyst - Condiții de decontare prin CNAS",
    href: "https://amethyst-radiotherapy.ro/pacienti/decontare-cnas/",
  },
  {
    label: "Amethyst Piatra Neamț - Radioterapie și decontare CNAS",
    href: "https://amethyst-radiotherapy.ro/centre-amethyst/piatra-neamt/radioterapie/",
  },
] as const;

function ContentSection({
  id,
  index,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  index: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-14 scroll-mt-24 border-t border-line pt-12 sm:mt-16 sm:pt-14">
      <Eyebrow index={index}>{eyebrow}</Eyebrow>
      <h2 className="mt-4 max-w-4xl font-serif text-[clamp(1.8rem,1.35rem+1.7vw,2.8rem)] leading-[1.12] text-ink">{title}</h2>
      <div className="mt-6 max-w-3xl space-y-5 text-[16px] leading-8 text-muted">{children}</div>
    </section>
  );
}

function DocumentList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="rounded-2xl border border-line bg-sand p-6 sm:p-7">
      <h3 className="font-serif text-[22px] text-ink">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-7 text-muted">
            <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CasPage() {
  return (
    <>
      <Plate tone="page" fill={false} mobileFlow>
        <article className="mx-auto w-full max-w-6xl px-5 pb-12 pt-6 sm:px-8 sm:pb-16 sm:pt-8">
          <header className="border-b border-line pb-10">
            <Eyebrow>Decontare CAS</Eyebrow>
            <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.2rem,1.55rem+3vw,4rem)] max-md:text-[clamp(1.95rem,calc(1.55rem+3vw-4px),4rem)] leading-[1.04] text-ink">Radioterapie decontată prin CAS în Piatra Neamț</h1>
            <div className="mt-7 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div className="space-y-5 text-[17px] leading-8 text-muted">
                <p data-speakable><strong className="font-bold">Te îngrijorează costurile tratamentului?</strong> În Piatra Neamț, pacienții <span className="hidden md:inline">eligibili </span>pot beneficia de radioterapie decontată integral prin Casa de Asigurări de Sănătate, în cadrul Programului Național de Oncologie.</p>
              </div>
              <div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:w-fit md:flex-col">
                  <Button href={`tel:${clinic.contact.phoneHref}`}>Sună pentru programare<ArrowIcon /></Button>
                  <a
                    href={`https://wa.me/${clinic.contact.phoneHref.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnBase} bg-whatsapp text-ink hover:bg-whatsapp-hover`}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="shrink-0" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41" /></svg>
                    Scrie-mi pe WhatsApp
                  </a>
                </div>
                <p className="mt-4 text-[13px] leading-5 text-muted">{clinic.hours.days}, {clinic.hours.time}</p>
              </div>
            </div>
          </header>

          <nav aria-label="Cuprins" className="mt-10 rounded-2xl border border-line bg-sand p-6 sm:p-8">
            <h2 className="font-serif text-[24px] text-ink">Cuprins</h2>
            <ol className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {tableOfContents.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-[15px] font-semibold leading-7 text-teal-deep underline decoration-teal/40 underline-offset-4 transition-colors hover:decoration-teal">
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-10">
            <Breadcrumbs items={[{ href: "/", label: "Acasă" }, { label: "Radioterapie decontată prin CAS" }]} />
            <ReviewedBy lastReviewed={CAS_LAST_REVIEWED} className="mt-4" />
          </div>

          <ContentSection id="costuri" index="01" eyebrow="Costurile tratamentului" title="Cât costă radioterapia în Piatra Neamț?">
            <p>Dacă ți s-a recomandat radioterapie, probabil te întrebi cât va costa tratamentul, mai ales dacă ședințele se întind pe mai multe săptămâni.</p>
            <p>În Piatra Neamț, tratamentul de radioterapie poate fi efectuat fără ca pacientul eligibil să plătească ședințele de iradiere, prin decontarea serviciilor în cadrul Programului Național de Oncologie.</p>
            <p>Pentru ședințele decontate integral, nu plătești în avans. Centrul decontează serviciile direct cu casa de asigurări de sănătate.</p>
            <p>Consultațiile, investigațiile suplimentare și alte servicii medicale pot avea condiții diferite de decontare. Întreabă la programare ce servicii sunt decontate și cât costă celelalte.</p>
            <div className="rounded-2xl border border-line bg-sand p-6 sm:p-8">
              <h3 className="font-serif text-[24px] text-ink">Pe scurt</h3>
              <ul className="mt-5 space-y-4 text-[15px] leading-7">
                <li><strong className="text-ink">Ședințe de radioterapie</strong> - decontate integral pentru pacienții eligibili, în cadrul programului.</li>
                <li><strong className="text-ink">Numărul de ședințe</strong> - stabilit în funcție de diagnostic și de indicația medicală.</li>
                <li><strong className="text-ink">Internare peste noapte</strong> - de regulă, nu este necesară.</li>
                <li><strong className="text-ink">Pacienți din alte județe</strong> - pot solicita tratament în Piatra Neamț.</li>
              </ul>
            </div>
          </ContentSection>

          <ContentSection id="eligibilitate" index="02" eyebrow="Eligibilitate" title="Cine poate beneficia de radioterapie gratuită prin CAS?">
            <p>Radioterapia decontată prin CAS se adresează pacienților cu afecțiuni oncologice pentru care există o indicație medicală de iradiere și care îndeplinesc condițiile de acces la program.</p>
            <p>În cadrul consultației, analizez diagnosticul, rezultatul biopsiei, investigațiile imagistice și tratamentele pe care le-ai urmat până în acel moment.</p>
            <p>În funcție de situația ta, radioterapia poate fi recomandată:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>după o intervenție chirurgicală, pentru reducerea riscului de recidivă;</li>
              <li>înaintea unei operații, în anumite situații oncologice;</li>
              <li>ca tratament principal, cu intenție curativă;</li>
              <li>în asociere cu alte tratamente oncologice;</li>
              <li>pentru ameliorarea durerii sau a altor simptome provocate de boală.</li>
            </ul>
            <p>Dacă ai deja o recomandare de la medicul oncolog sau de la chirurg, adu-o la consultație. Dacă ai nelămuriri, putem analiza împreună dosarul medical pentru a vedea dacă radioterapia este potrivită pentru tine.</p>
            <p>Vezi <Link href="/afectiuni" className="font-semibold text-teal-deep underline-offset-4 hover:underline">afecțiunile pentru care se poate recomanda radioterapia</Link></p>
          </ContentSection>

          <ContentSection index="03" eyebrow="Servicii medicale" title="Ce tipuri de radioterapie pot fi decontate?">
            <p>Tehnica de radioterapie este aleasă în funcție de localizarea tumorii, dimensiunea acesteia, organele aflate în apropiere și obiectivul tratamentului.</p>
            <p>În Piatra Neamț sunt disponibile mai multe tehnici de radioterapie externă, inclusiv tehnici moderne de iradiere cu intensitate modulată și tratamente stereotaxice.</p>
            <div role="group" aria-label="Tipuri de radioterapie" className="space-y-6">
              {treatmentGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="font-serif text-[20px] leading-tight text-ink">{group.title}</h3>
                  <ul aria-label={group.title} className="mt-3 list-disc space-y-3 pl-5">
                    {group.items.map((treatment) => (
                      <li key={treatment.href}>
                        <Link href={treatment.href} className="font-semibold text-teal-deep underline-offset-4 hover:underline">{treatment.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p>Înainte să începi tratamentul, întreabă centrul dacă procedura recomandată este disponibilă și dacă poate fi decontată în cazul tău.</p>
            <p><Link href="/servicii" className="inline-flex items-center gap-2 font-semibold text-teal-deep underline-offset-4 hover:underline">Vezi toate tratamentele și tehnicile de radioterapie<ArrowIcon /></Link></p>
          </ContentSection>

          <ContentSection id="documente" index="04" eyebrow="Documente necesare" title="Ce acte trebuie să aduci pentru radioterapia prin CAS?">
            <p>Poți începe prin a pregăti documentele pe care le-ai primit de la medicii care te-au diagnosticat sau te-au tratat până acum.</p>
            <p>Nu este nevoie să le ordonezi într-un anumit fel. Important este să am suficiente informații pentru a înțelege evoluția bolii și tratamentele efectuate.</p>
            <div className="grid max-w-none gap-5 lg:grid-cols-2">
              <DocumentList title="Documente administrative" items={administrativeDocuments} />
              <DocumentList title="Documente medicale" items={medicalDocuments} />
            </div>
            <div className="rounded-2xl border border-line bg-cream p-6 sm:p-8">
              <h3 className="font-serif text-[24px] text-ink">Nu ai toate documentele?</h3>
              <p className="mt-3">Sună înainte să faci un drum până la cabinet. Îți spun ce acte să aduci la prima consultație și pe care le poți aduce ulterior.</p>
              <Button className="mt-5" href={`tel:${clinic.contact.phoneHref}`}>Sună la {phoneDisplay}</Button>
            </div>
          </ContentSection>

          <ContentSection id="bilet-trimitere" index="05" eyebrow="Biletul de trimitere" title="Este necesar un bilet de trimitere pentru radioterapie?">
            <p>Depinde de serviciul medical pentru care te programezi.</p>
            <p>Pentru consultația de radioterapie în ambulatoriu, decontată prin CAS, este necesar, de regulă, un bilet de trimitere eliberat de medicul de familie sau de un medic specialist aflat în contract cu casa de asigurări.</p>
            <p>Pentru radioterapia efectuată prin Programul Național de Oncologie, în regim de spitalizare de zi, clinica nu solicită bilet de internare.</p>
            <p>Recomandarea medicală, documentele care confirmă diagnosticul și verificarea eligibilității rămân importante pentru stabilirea tratamentului.</p>
            <p>Dacă nu știi ce tip de trimitere trebuie să ceri sau ai deja un bilet și vrei să afli dacă este potrivit, contactează cabinetul înainte de programare.</p>
          </ContentSection>

          <ContentSection id="etape" index="06" eyebrow="Etapele tratamentului" title="Cum începi radioterapia decontată prin CAS în Piatra Neamț?">
            <ol className="max-w-none space-y-4">
              {steps.map((step, index) => (
                <li key={step.title} className="grid gap-4 rounded-2xl border border-line bg-sand p-5 sm:grid-cols-[52px_1fr] sm:p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-teal-deep font-serif text-[17px] text-paper">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-serif text-[21px] leading-tight text-ink">{step.title}</h3>
                    <p className="mt-3 text-[15px] leading-7 text-muted">{step.body}</p>
                    {"extra" in step ? <p className="mt-3 text-[15px] leading-7 text-muted">{step.extra}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </ContentSection>

          <ContentSection index="07" eyebrow="Durata" title="Cât durează până începi radioterapia prin CAS?">
            <p>Înțeleg că, după primirea diagnosticului, fiecare zi de așteptare poate fi dificilă. Mulți pacienți vor să afle încă de la primul telefon când ar putea începe tratamentul.</p>
            <p>Intervalul dintre consultație și prima ședință depinde de mai mulți factori:</p>
            <ul className="list-disc space-y-2 pl-5">{durationFactors.map((factor) => <li key={factor}>{factor}</li>)}</ul>
            <p>În timpul consultației, îți explic ce etape mai sunt necesare în cazul tău și când ar fi indicat să începi tratamentul.</p>
            <p>Dacă medicul ți-a recomandat să începi urgent radioterapia, spune-mi acest lucru când mă contactezi.</p>
          </ContentSection>

          <ContentSection index="08" eyebrow="Afecțiuni tratate" title="Pentru ce tipuri de cancer se poate recomanda radioterapia?">
            <p>Radioterapia poate face parte din tratamentul mai multor afecțiuni oncologice, în diferite etape ale bolii.</p>
            <ul className="grid max-w-none gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {treatedConditions.map((condition) => (
                <li key={condition.href}>
                  <Link href={condition.href} className="flex h-full items-center justify-between gap-4 rounded-xl border border-line bg-sand px-5 py-4 font-serif text-[18px] leading-snug text-ink transition-colors hover:border-teal/50 hover:text-teal-deep">
                    {condition.title}<ArrowIcon className="shrink-0 text-teal" />
                  </Link>
                </li>
              ))}
            </ul>
            <p>Lista nu cuprinde toate situațiile în care radioterapia poate fi indicată. Dacă diagnosticul tău nu apare în listă, poți solicita o evaluare pentru a afla dacă radioterapia te poate ajuta.</p>
          </ContentSection>

          <ContentSection index="09" eyebrow="Pacienți din alte localități" title="Pot face radioterapie în Piatra Neamț dacă sunt asigurat în alt județ?">
            <p>Da. Poți solicita tratament în Piatra Neamț chiar dacă ești asigurat la o casă de asigurări de sănătate din alt județ.</p>
            <p>Dacă ai primit diagnosticul sau ai fost operat în Iași, Bacău, Suceava, Cluj-Napoca ori București, poți veni cu documentele medicale primite acolo pentru evaluarea indicației de radioterapie.</p>
            <p>Pentru pacienții din Roman, Târgu Neamț, Bicaz, Roznov și din celelalte localități ale județului Neamț, efectuarea tratamentului mai aproape de casă poate reduce timpul și cheltuielile asociate deplasărilor.</p>
            <p>Dacă depinzi de transportul public sau de ajutorul unui membru al familiei, spune-mi acest lucru la consultație. Încercăm să ținem cont de posibilitățile tale de deplasare atunci când stabilim programul ședințelor.</p>
          </ContentSection>
        </article>
      </Plate>

      <Plate tone="sand" fill={false} mobileFlow>
        <section id="intrebari" className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
          <Eyebrow index="10">Întrebări frecvente</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-serif text-h2 leading-[1.1] text-ink">Întrebări frecvente despre radioterapia decontată prin CAS</h2>
          <div className="mt-10"><FaqAccordion items={casFaqs} name="faq-radioterapie-decontata-cas" /></div>
        </section>
      </Plate>

      <Plate tone="page" fill={false} mobileFlow>
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow index="11">Medicul tău</Eyebrow>
              <h2 className="mt-4 font-serif text-h2 text-ink">{doctor.name}</h2>
              <p className="mt-2 font-serif text-[20px] text-teal-deep">{doctor.title}</p>
              <div className="mt-6 space-y-5 text-[16px] leading-8 text-muted">
                <p>La prima consultație, vreau să înțeleg prin ce ai trecut până acum, ce tratamente ai urmat și ce întrebări au rămas fără răspuns.</p>
                <p>Știu că, pe lângă diagnostic, te pot preocupa costurile tratamentului, drumurile zilnice și timpul pe care îl vei petrece departe de familie.</p>
                <p>Discutăm și despre aceste lucruri. Îți explic ce presupune tratamentul recomandat, cum se poate organiza și ce informații trebuie să verifici pentru a beneficia de serviciile decontate prin CAS.</p>
              </div>
              <Link href="/dr-tudor-ciobanu" className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-deep underline-offset-4 hover:underline">Mai multe despre Dr. Tudor Ciobanu<ArrowIcon /></Link>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-portrait">
              <Image src={photos.doctorPortrait} alt={photos.doctorPortraitAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </section>

          <section id="locatie" className="mt-16 scroll-mt-24 border-t border-line pt-14">
            <Eyebrow index="12">Locație</Eyebrow>
            <h2 className="mt-4 max-w-3xl font-serif text-h2 leading-[1.1] text-ink">Unde poți face radioterapie prin CAS în Piatra Neamț?</h2>
            <p className="mt-6 max-w-3xl text-[16px] leading-8 text-muted">Consultațiile cu Dr. Tudor Ciobanu au loc în Piatra Neamț, iar tratamentele de radioterapie decontate prin CNAS se efectuează în cadrul Centrului Medical Amethyst Piatra Neamț, furnizor aflat în contract cu sistemul public de asigurări de sănătate.</p>
            <div className="mt-9 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
              <div className="rounded-2xl border border-line bg-sand p-6 sm:p-8">
                <h3 className="font-serif text-[26px] text-ink"><Link href="/" className="transition-colors hover:text-teal-deep">Radioterapie Piatra Neamț</Link></h3>
                <dl className="mt-6 space-y-5 text-[15px] leading-7">
                  <div><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-accent-text">Adresă</dt><dd className="mt-1"><a href={clinic.maps.address} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:underline">{clinic.street}<br />{clinic.postalCode} {clinic.locality}, județul {clinic.county}</a></dd></div>
                  <div><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-accent-text">Program telefonic</dt><dd className="mt-1 text-muted">{clinic.hours.days}, {clinic.hours.time}</dd></div>
                  <div><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-accent-text">Telefon</dt><dd className="mt-1"><a href={`tel:${clinic.contact.phoneHref}`} className="font-semibold text-ink underline-offset-4 hover:underline">{phoneDisplay}</a></dd></div>
                  <div><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-accent-text">E-mail</dt><dd className="mt-1 break-words"><a href={`mailto:${clinic.contact.email}`} className="text-ink underline-offset-4 hover:underline">{clinic.contact.email}</a></dd></div>
                </dl>
                <Button className="mt-7" href={clinic.maps.address}>Deschide în Google Maps<ArrowIcon /></Button>
              </div>
              <div className="overflow-hidden rounded-[10px]"><MapEmbed src={clinic.maps.embed} height={420} /></div>
            </div>
          </section>
        </div>
      </Plate>

      <Plate tone="dark" fill={false} mobileFlow>
        <section id="programare" className="mx-auto w-full max-w-3xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
          <Eyebrow index="13" tone="soft">Programare</Eyebrow>
          <h2 className="mt-6 font-serif text-h2 leading-[1.08] text-paper">Ai primit o recomandare pentru radioterapie și vrei să afli dacă tratamentul poate fi decontat?</h2>
          <div className="mt-6 space-y-5 text-[16px] leading-8 text-paper/72">
            <p>Sună-mă sau trimite o solicitare de programare. Îți spun ce documente să pregătești pentru consultație și care sunt pașii următori.</p>
            <p>Poți lua legătura cu mine și dacă soliciți informații pentru un părinte, pentru partenerul tău sau pentru un alt membru al familiei.</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={`tel:${clinic.contact.phoneHref}`} variant="light">Sună la {phoneDisplay}<ArrowIcon /></Button>
            <Button href="/contact#programare" variant="outline">Vreau să fiu sunat</Button>
          </div>
        </section>
      </Plate>

      <Plate tone="page" fill={false} mobileFlow>
        <section className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8 sm:py-16">
          <h2 className="font-serif text-[28px] leading-tight text-ink">Surse și informații suplimentare</h2>
          <ul className="mt-6 space-y-3">
            {sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="nofollow noopener noreferrer" className="text-[15px] leading-7 text-teal-deep underline decoration-teal/40 underline-offset-4 hover:decoration-teal">{source.label}</a>
              </li>
            ))}
          </ul>
          <p className="mt-7 border-t border-line pt-6 text-[14px] leading-7 text-muted">Informațiile privind decontarea serviciilor medicale se pot modifica în funcție de reglementările în vigoare și de condițiile contractuale ale furnizorului. Eligibilitatea și documentele necesare se confirmă înainte de efectuarea serviciilor.</p>
        </section>
      </Plate>
    </>
  );
}
