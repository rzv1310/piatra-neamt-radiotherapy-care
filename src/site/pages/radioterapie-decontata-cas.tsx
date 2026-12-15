import type { Metadata } from "../next";
import Image from "../next/image";
import Link from "../next/link";
import { Plate } from "../_components/layout/Plate";
import { MapEmbed } from "../_components/sections/MapEmbed";
import { ArrowIcon, Button } from "../_components/ui/Button";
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

const treatments = [
  {
    title: "Radioterapie curativă",
    href: "/servicii/radioterapie-curativa",
    description: "Tratament cu intenție de vindecare sau de control pe termen lung al bolii, administrat singur sau în asociere cu alte tratamente oncologice.",
  },
  {
    title: "Radioterapie paliativă",
    href: "/servicii/radioterapie-paliativa",
    description: "Tratament pentru ameliorarea simptomelor provocate de cancer, precum durerea asociată metastazelor osoase. În anumite situații, poate fi suficientă o singură ședință.",
  },
  {
    title: "Radioterapie IMRT / VMAT",
    href: "/servicii/imrt-vmat",
    description: "Tehnici care permit adaptarea distribuției dozei de radiații la forma zonei tratate, cu scopul de a proteja cât mai mult țesuturile sănătoase din apropiere.",
  },
  {
    title: "Radiochirurgie stereotaxică SRS",
    href: "/servicii/srs",
    description: "Tratament de înaltă precizie pentru anumite leziuni intracraniene, realizat fără incizie chirurgicală.",
  },
  {
    title: "Radioterapie stereotaxică SRT / SBRT",
    href: "/servicii/srt-sbrt",
    description: "Tratament administrat într-un număr redus de ședințe, pentru pacienți atent selecționați, în funcție de caracteristicile și localizarea leziunilor.",
  },
  {
    title: "Radioterapie ghidată imagistic IGRT",
    href: "/servicii/igrt",
    description: "Tehnică prin care verificăm poziția zonei de tratament cu ajutorul imaginilor obținute înaintea iradierii, conform planului terapeutic.",
  },
  {
    title: "DIBH - Tehnica retenției inspiratorii profunde",
    href: "/servicii/dibh",
    description: "Tehnică de control al respirației utilizată, printre altele, pentru reducerea dozei de radiații primite de inimă în timpul tratamentului cancerului de sân stâng.",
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
  "Rezultatul biopsiei sau al examenului histopatologic.",
  "Rezultatele analizelor imunohistochimice, dacă au fost efectuate.",
  "Investigațiile imagistice disponibile - CT, RMN, PET-CT.",
  "Imaginile investigațiilor, pe CD, DVD sau prin link de acces.",
  "Scrisorile medicale și biletele de externare.",
  "Raportul intervenției chirurgicale, dacă ai fost operat.",
  "Recomandarea medicului oncolog sau a comisiei oncologice, dacă există.",
  "Documentele privind chimioterapia, imunoterapia ori alte tratamente efectuate.",
  "Documentele tratamentelor anterioare de radioterapie, dacă ai mai fost iradiat.",
];

const steps = [
  {
    title: "Soliciți o programare",
    body: <>Suni la <a className="font-semibold text-teal-deep underline-offset-4 hover:underline" href={`tel:${clinic.contact.phoneHref}`}>{phoneDisplay}</a> sau completezi <Link className="font-semibold text-teal-deep underline-offset-4 hover:underline" href="/contact">formularul de programare</Link>.</>,
    extra: "Poți solicita o consultație și dacă ai primit deja o recomandare de radioterapie într-un alt centru medical.",
  },
  {
    title: "Vii la consultația de radioterapie",
    body: "Analizez documentele medicale, investigațiile și tratamentele pe care le-ai urmat. Discutăm despre indicația de radioterapie, beneficiile pe care le putem urmări și posibilele efecte secundare.",
    extra: "Îți explic dacă radioterapia este potrivită în cazul tău și ce alte opțiuni există.",
  },
  {
    title: "Se verifică documentele pentru decontare",
    body: "Dacă radioterapia este indicată, centrul în care se efectuează tratamentul verifică documentele necesare și condițiile de acces la serviciile decontate prin CAS.",
  },
  {
    title: "Se efectuează CT-ul de simulare",
    body: "Stabilim poziția în care vei efectua ședințele de radioterapie. Imaginile obținute sunt folosite pentru identificarea zonei care trebuie tratată și a organelor pe care trebuie să le protejăm.",
  },
  {
    title: "Se pregătește planul individual de tratament",
    body: "Împreună cu echipa de fizicieni medicali, stabilesc distribuția dozei de radiații și verificăm planul înainte de prima ședință.",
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
    a: "Consultația în ambulatoriu poate fi decontată prin CAS în condițiile aplicabile furnizorului și în baza documentelor necesare. La programare, poți verifica dacă consultația solicitată la Dr. Tudor Ciobanu se poate efectua prin CAS sau în regim privat și care este eventualul tarif.",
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
    href: "https://amethyst-radiotherapy.ro/centre-amethyst/piatra-neamt/",
  },
] as const;

function ContentSection({
  index,
  eyebrow,
  title,
  children,
}: {
  index: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-14 border-t border-line pt-12 sm:mt-16 sm:pt-14">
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
        <article className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <Breadcrumbs items={[{ href: "/", label: "Acasă" }, { label: "Radioterapie decontată prin CAS" }]} />

          <header className="mt-8 border-y border-line py-10">
            <Eyebrow>Decontare CAS</Eyebrow>
            <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.2rem,1.55rem+3vw,4rem)] leading-[1.04] text-ink">Radioterapie decontată prin CAS în Piatra Neamț</h1>
            <div className="mt-7 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div className="space-y-5 text-[17px] leading-8 text-muted">
                <p data-speakable>Ai primit o recomandare pentru radioterapie și te îngrijorează costurile tratamentului? În Piatra Neamț, pacienții eligibili pot beneficia de radioterapie decontată integral prin Casa de Asigurări de Sănătate, în cadrul Programului Național de Oncologie.</p>
                <p>Îți explic ce documente sunt necesare, cum se face programarea și ce pași ai de parcurs până la prima ședință de tratament.</p>
              </div>
              <div>
                <ReviewedBy lastReviewed={CAS_LAST_REVIEWED} />
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button href={`tel:${clinic.contact.phoneHref}`}>Sună pentru programare<ArrowIcon /></Button>
                  <Button href="/contact" variant="ghost">Trimite o solicitare de programare</Button>
                </div>
                <p className="mt-4 text-[13px] leading-5 text-muted">{phoneDisplay} · {clinic.hours.days}, {clinic.hours.time}</p>
              </div>
            </div>
          </header>

          <ContentSection index="01" eyebrow="Costurile tratamentului" title="Cât costă radioterapia în Piatra Neamț?">
            <p>Una dintre primele întrebări pe care și le pune un pacient după ce primește recomandarea de radioterapie este dacă își va permite tratamentul. Mai ales atunci când află că ar putea avea nevoie de câteva săptămâni de ședințe.</p>
            <p>În Piatra Neamț, tratamentul de radioterapie poate fi efectuat fără ca pacientul eligibil să plătească ședințele de iradiere, prin decontarea serviciilor în cadrul Programului Național de Oncologie.</p>
            <p>Decontarea se realizează direct între furnizorul de servicii medicale și casa de asigurări de sănătate. Pentru serviciile acoperite integral prin program, nu trebuie să achiți tratamentul în avans și să soliciți ulterior recuperarea banilor.</p>
            <p>Consultațiile, investigațiile suplimentare și alte servicii medicale pot avea condiții diferite de decontare. De aceea, este bine să verifici aceste aspecte înainte de programare.</p>
            <div className="rounded-2xl border border-line bg-sand p-6 sm:p-8">
              <h3 className="font-serif text-[24px] text-ink">Pe scurt</h3>
              <ul className="mt-5 space-y-4 text-[15px] leading-7">
                <li><strong className="text-ink">Ședințe de radioterapie</strong> - decontate integral pentru pacienții eligibili, în cadrul programului.</li>
                <li><strong className="text-ink">Numărul de ședințe</strong> - stabilit în funcție de diagnostic și de indicația medicală.</li>
                <li><strong className="text-ink">Internare peste noapte</strong> - de regulă, nu este necesară.</li>
                <li><strong className="text-ink">Locul tratamentului</strong> - Piatra Neamț, Strada Ion Ionescu de la Brad 31H.</li>
                <li><strong className="text-ink">Pacienți din alte județe</strong> - pot solicita tratament în Piatra Neamț.</li>
              </ul>
            </div>
          </ContentSection>

          <ContentSection index="02" eyebrow="Eligibilitate" title="Cine poate beneficia de radioterapie gratuită prin CAS?">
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
            <p>Dacă ai deja o recomandare de la medicul oncolog sau de la chirurg, adu-o la consultație. Dacă încă nu știi dacă ai nevoie de radioterapie, putem discuta această posibilitate pe baza documentelor medicale pe care le ai.</p>
            <p>Vezi <Link href="/afectiuni" className="font-semibold text-teal-deep underline-offset-4 hover:underline">afecțiunile pentru care se poate recomanda radioterapia</Link></p>
          </ContentSection>

          <ContentSection index="03" eyebrow="Servicii medicale" title="Ce tipuri de radioterapie pot fi decontate?">
            <p>Tehnica de radioterapie este aleasă în funcție de localizarea tumorii, dimensiunea acesteia, organele aflate în apropiere și obiectivul tratamentului.</p>
            <p>În Piatra Neamț sunt disponibile mai multe tehnici de radioterapie externă, inclusiv tehnici moderne de iradiere cu intensitate modulată și tratamente stereotaxice.</p>
            <div className="grid max-w-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {treatments.map((treatment) => (
                <Link key={treatment.href} href={treatment.href} className="group flex h-full flex-col rounded-2xl border border-line bg-sand p-5 transition-colors hover:border-teal/50">
                  <span className="font-serif text-[20px] leading-tight text-ink transition-colors group-hover:text-teal-deep">{treatment.title}</span>
                  <span className="mt-3 text-[14px] leading-6 text-muted">{treatment.description}</span>
                </Link>
              ))}
            </div>
            <p>Disponibilitatea și condițiile de decontare pentru procedura recomandată se confirmă individual, înainte de începerea tratamentului.</p>
            <p><Link href="/servicii" className="inline-flex items-center gap-2 font-semibold text-teal-deep underline-offset-4 hover:underline">Vezi toate tratamentele și tehnicile de radioterapie<ArrowIcon /></Link></p>
          </ContentSection>

          <ContentSection index="04" eyebrow="Documente necesare" title="Ce acte trebuie să aduci pentru radioterapia prin CAS?">
            <p>Poți începe prin a pregăti documentele pe care le-ai primit de la medicii care te-au diagnosticat sau te-au tratat până acum.</p>
            <p>Nu este nevoie să le ordonezi într-un anumit fel. Important este să am suficiente informații pentru a înțelege evoluția bolii și tratamentele efectuate.</p>
            <div className="grid max-w-none gap-5 lg:grid-cols-2">
              <DocumentList title="Documente administrative" items={administrativeDocuments} />
              <DocumentList title="Documente medicale" items={medicalDocuments} />
            </div>
            <div className="rounded-2xl border border-line bg-cream p-6 sm:p-8">
              <h3 className="font-serif text-[24px] text-ink">Nu ai toate documentele?</h3>
              <p className="mt-3">Sună înainte să faci un drum până la cabinet. Îți spun ce documente sunt importante pentru prima consultație și ce poate fi completat ulterior.</p>
              <Button className="mt-5" href={`tel:${clinic.contact.phoneHref}`}>Sună la {phoneDisplay}</Button>
            </div>
          </ContentSection>

          <ContentSection index="05" eyebrow="Biletul de trimitere" title="Este necesar un bilet de trimitere pentru radioterapie?">
            <p>Depinde de serviciul medical pentru care te programezi.</p>
            <p>Pentru consultația de radioterapie în ambulatoriu, decontată prin CAS, este necesar, de regulă, un bilet de trimitere eliberat de medicul de familie sau de un medic specialist aflat în contract cu casa de asigurări.</p>
            <p>Pentru tratamentul de radioterapie efectuat prin Programul Național de Oncologie, în regim de spitalizare de zi, centrul Amethyst precizează că nu solicită bilet de internare.</p>
            <p>Recomandarea medicală, documentele care confirmă diagnosticul și verificarea eligibilității rămân importante pentru stabilirea tratamentului.</p>
            <p>Dacă nu știi ce tip de trimitere trebuie să ceri sau ai deja un bilet și vrei să afli dacă este potrivit, contactează cabinetul înainte de programare.</p>
          </ContentSection>

          <ContentSection index="06" eyebrow="Etapele tratamentului" title="Cum începi radioterapia decontată prin CAS în Piatra Neamț?">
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
            <p>Dacă ai primit o recomandare de radioterapie cu caracter urgent, menționează acest lucru atunci când soliciți programarea.</p>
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
            <p>Lista nu cuprinde toate situațiile în care radioterapia poate fi indicată. Dacă diagnosticul tău nu se regăsește aici, poți solicita o evaluare pentru a afla dacă acest tratament poate avea un rol în cazul tău.</p>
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
        <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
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

          <section className="mt-16 border-t border-line pt-14">
            <Eyebrow index="12">Locație</Eyebrow>
            <h2 className="mt-4 max-w-3xl font-serif text-h2 leading-[1.1] text-ink">Unde poți face radioterapie prin CAS în Piatra Neamț?</h2>
            <p className="mt-6 max-w-3xl text-[16px] leading-8 text-muted">Consultațiile cu Dr. Tudor Ciobanu au loc în Piatra Neamț, iar tratamentele de radioterapie decontate prin CNAS se efectuează în cadrul Centrului Medical Amethyst Piatra Neamț, furnizor aflat în contract cu sistemul public de asigurări de sănătate.</p>
            <div className="mt-9 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
              <div className="rounded-2xl border border-line bg-sand p-6 sm:p-8">
                <h3 className="font-serif text-[26px] text-ink"><Link href="/" className="transition-colors hover:text-teal-deep">Radioterapie Piatra Neamț</Link></h3>
                <dl className="mt-6 space-y-5 text-[15px] leading-7">
                  <div><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-sage">Adresă</dt><dd className="mt-1"><a href={clinic.maps.address} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:underline">{clinic.street}<br />{clinic.postalCode} {clinic.locality}, județul {clinic.county}</a></dd></div>
                  <div><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-sage">Program telefonic</dt><dd className="mt-1 text-muted">{clinic.hours.days}, {clinic.hours.time}</dd></div>
                  <div><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-sage">Telefon</dt><dd className="mt-1"><a href={`tel:${clinic.contact.phoneHref}`} className="font-semibold text-ink underline-offset-4 hover:underline">{phoneDisplay}</a></dd></div>
                  <div><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-sage">E-mail</dt><dd className="mt-1 break-words"><a href={`mailto:${clinic.contact.email}`} className="text-ink underline-offset-4 hover:underline">{clinic.contact.email}</a></dd></div>
                </dl>
                <Button className="mt-7" href={clinic.maps.address}>Deschide în Google Maps<ArrowIcon /></Button>
              </div>
              <div className="overflow-hidden rounded-[10px]"><MapEmbed src={clinic.maps.embed} height={420} /></div>
            </div>
          </section>
        </div>
      </Plate>

      <Plate tone="dark" fill={false}>
        <section className="mx-auto w-full max-w-3xl px-5 py-20 sm:px-8 sm:py-24">
          <Eyebrow index="13" tone="soft">Programare</Eyebrow>
          <h2 className="mt-6 font-serif text-h2 leading-[1.08] text-paper">Ai primit o recomandare pentru radioterapie și vrei să afli dacă tratamentul poate fi decontat?</h2>
          <div className="mt-6 space-y-5 text-[16px] leading-8 text-paper/72">
            <p>Sună-mă sau trimite o solicitare de programare. Îți spun ce documente să pregătești pentru consultație și care sunt pașii următori.</p>
            <p>Poți lua legătura cu mine și dacă soliciți informații pentru un părinte, pentru partenerul tău sau pentru un alt membru al familiei.</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={`tel:${clinic.contact.phoneHref}`} variant="light">Sună la {phoneDisplay}<ArrowIcon /></Button>
            <Button href="/contact" variant="outline">Solicită o programare online</Button>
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
