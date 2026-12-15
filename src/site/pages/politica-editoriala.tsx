import type { Metadata } from "../next";
import Link from "../next/link";
import { LegalArticle } from "../_components/sections/LegalArticle";
import { clinic } from "../_lib/clinic";
import { buildMetadata } from "../_lib/site";
import { editorialSources, type ExternalSource } from "../_lib/external-sources";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Politica editorială | Radioterapie Piatra Neamț" },
  description: "Află cum sunt redactate, verificate și actualizate informațiile medicale de pe Radioterapie Piatra Neamț și care este rolul Dr. Tudor Ciobanu.",
  path: "/politica-editoriala",
  type: "article",
  modifiedTime: "2026-12-15",
});

function EditorialSourceLink({ source }: { source: ExternalSource }) {
  return (
    <a
      href={source.href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className="text-teal-deep underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
    >
      {source.label}
    </a>
  );
}

export default function Page() {
  return (
    <LegalArticle title="Politica editorială" path="/politica-editoriala" updated="15 decembrie 2026">
      <p>Atunci când primești un diagnostic oncologic, informațiile pe care le găsești online pot influența felul în care înțelegi boala și opțiunile de tratament. De aceea, considerăm că ai dreptul să știi cine redactează aceste informații, pe ce surse se bazează și cine le verifică.</p>
      <p>Pe această pagină îți explicăm cum realizăm și actualizăm conținutul medical publicat pe radioterapiepiatraneamt.ro.</p>
      <h2>1. Scopul informațiilor medicale</h2>
      <p>Prin materialele publicate pe Radioterapie Piatra Neamț, ne propunem să ajutăm pacienții oncologici și familiile acestora să înțeleagă mai bine:</p>
      <ul>
        <li>rolul radioterapiei în tratamentul cancerului;</li>
        <li>situațiile în care poate fi recomandată radioterapia;</li>
        <li>diferențele dintre tehnicile de iradiere;</li>
        <li>etapele planificării și administrării tratamentului;</li>
        <li>posibilele reacții adverse și modalitățile de gestionare a acestora;</li>
        <li>pregătirea pentru consultație și pentru ședințele de radioterapie.</li>
      </ul>
      <p>Urmărim ca informațiile să fie corecte din punct de vedere medical, relevante pentru pacienți și formulate într-un limbaj ușor de înțeles, inclusiv pentru persoanele fără pregătire medicală.</p>
      <h2>2. Cine redactează și verifică informațiile medicale</h2>
      <p>Materialele sunt redactate de echipa care administrează conținutul site-ului Radioterapie Piatra Neamț și sunt supuse verificării medicale înainte de publicare.</p>
      <p>Revizuirea medicală este realizată de <Link href="/dr-tudor-ciobanu">Dr. Tudor Ciobanu</Link>, medic specialist în radioterapie, cu experiență în evaluarea pacienților oncologici, planificarea tratamentelor și monitorizarea acestora pe parcursul radioterapiei.</p>
      <p>În cadrul procesului de revizuire, medicul verifică:</p>
      <ul>
        <li>corectitudinea informațiilor medicale;</li>
        <li>concordanța cu recomandările și ghidurile clinice relevante;</li>
        <li>prezentarea indicațiilor și limitelor tratamentului;</li>
        <li>descrierea beneficiilor și a posibilelor efecte adverse;</li>
        <li>utilizarea corectă a terminologiei medicale;</li>
        <li>claritatea explicațiilor adresate pacienților.</li>
      </ul>
      <p>Materialele medicale sunt publicate după verificarea și aprobarea conținutului de către medic.</p>
      <p>Pe paginile care prezintă în detaliu afecțiuni și tratamente sunt menționate numele medicului care a efectuat revizuirea și data ultimei actualizări.</p>
      <h2>3. Sursele de informare medicală</h2>
      <p>Pentru documentarea și verificarea materialelor medicale, acordăm prioritate ghidurilor de practică clinică, recomandărilor societăților profesionale, publicațiilor științifice și resurselor educaționale ale instituțiilor medicale recunoscute.</p>
      <p>Printre sursele de referință se numără:</p>
      <table className="w-full table-fixed border-collapse text-left text-[13px] leading-6 sm:text-[15px]">
        <thead><tr><th scope="col" className="border-b border-line p-2 align-top font-semibold text-ink">Organizație</th><th scope="col" className="border-b border-line p-2 align-top font-semibold text-ink">Domeniu de referință</th></tr></thead>
        <tbody>
          <tr><td className="border-b border-line p-2 align-top wrap-break-word"><EditorialSourceLink source={editorialSources.ESTRO} /></td><td className="border-b border-line p-2 align-top wrap-break-word">Radioterapie și oncologie</td></tr>
          <tr><td className="border-b border-line p-2 align-top wrap-break-word"><EditorialSourceLink source={editorialSources.ASTRO} /></td><td className="border-b border-line p-2 align-top wrap-break-word">Ghiduri și recomandări de radioterapie</td></tr>
          <tr><td className="border-b border-line p-2 align-top wrap-break-word"><EditorialSourceLink source={editorialSources.ESMO} /></td><td className="border-b border-line p-2 align-top wrap-break-word">Ghiduri europene de tratament oncologic</td></tr>
          <tr><td className="border-b border-line p-2 align-top wrap-break-word"><EditorialSourceLink source={editorialSources.NCCN} /></td><td className="border-b border-line p-2 align-top wrap-break-word">Ghiduri de practică clinică în oncologie</td></tr>
          <tr><td className="border-b border-line p-2 align-top wrap-break-word"><EditorialSourceLink source={editorialSources.NCI} /></td><td className="border-b border-line p-2 align-top wrap-break-word">Informații despre cancer și opțiunile de tratament</td></tr>
          <tr><td className="border-b border-line p-2 align-top wrap-break-word"><EditorialSourceLink source={editorialSources.IAEA} /></td><td className="border-b border-line p-2 align-top wrap-break-word">Utilizarea radiațiilor în medicină și radioprotecție</td></tr>
          <tr><td className="border-b border-line p-2 align-top wrap-break-word"><EditorialSourceLink source={editorialSources.PubMed} /></td><td className="border-b border-line p-2 align-top wrap-break-word">Literatură medicală și studii științifice</td></tr>
          <tr><td className="border-b border-line p-2 align-top wrap-break-word"><EditorialSourceLink source={editorialSources.OMS} /></td><td className="border-b border-line p-2 align-top wrap-break-word">Sănătate publică și informații epidemiologice</td></tr>
        </tbody>
      </table>
      <p>Selectăm sursele în funcție de subiectul fiecărui material, de actualitatea informațiilor și de relevanța acestora pentru practica medicală.</p>
      <p>Atunci când există mai multe opțiuni terapeutice sau recomandări diferite, urmărim să prezentăm contextul în care acestea pot fi luate în considerare.</p>
      <h2>4. Utilizarea inteligenței artificiale</h2>
      <p>În procesul editorial utilizăm și instrumente de inteligență artificială pentru organizarea informațiilor, redactarea unor versiuni preliminare, simplificarea terminologiei medicale și îmbunătățirea clarității textelor.</p>
      <p>Conținutul astfel realizat este verificat și editat de echipa editorială, iar informațiile medicale sunt revizuite și aprobate de Dr. Tudor Ciobanu înainte de publicare.</p>
      <p>Inteligența artificială nu stabilește diagnostice, indicații terapeutice sau planuri individuale de tratament pentru pacienții noștri.</p>
      <p>Responsabilitatea pentru conținutul publicat aparține persoanelor implicate în redactarea, verificarea și aprobarea acestuia.</p>
      <h2>5. Cum actualizăm informațiile medicale</h2>
      <p>Radioterapia este un domeniu în continuă evoluție. Rezultatele studiilor clinice, dezvoltarea tehnologiilor și modificarea ghidurilor medicale pot conduce la schimbări ale recomandărilor terapeutice.</p>
      <p>Revizuim materialele medicale atunci când:</p>
      <ul>
        <li>sunt publicate recomandări clinice relevante;</li>
        <li>apar dovezi științifice care pot modifica informațiile prezentate;</li>
        <li>se schimbă tehnicile sau serviciile medicale disponibile;</li>
        <li>identificăm informații incomplete, neclare sau depășite;</li>
        <li>primim sesizări justificate din partea cititorilor sau a profesioniștilor din domeniul medical.</li>
      </ul>
      <p>Data ultimei actualizări este afișată pe paginile medicale, pentru ca cititorii să poată aprecia cât de recente sunt informațiile prezentate.</p>
      <h2>6. Independența editorială și transparența</h2>
      <p>Radioterapie Piatra Neamț este un site de informare medicală și de prezentare a activității profesionale a Dr. Tudor Ciobanu, prin intermediul căruia pacienții pot solicita o consultație de radioterapie.</p>
      <p>Prezentăm tehnicile de tratament, echipamentele medicale și opțiunile terapeutice în contextul utilizării lor clinice.</p>
      <p>Menționarea unui producător de echipamente medicale, a unei tehnologii sau a unei instituții medicale nu implică, în sine, existența unei relații de sponsorizare sau a unei recomandări comerciale.</p>
      <p>Urmărim să prezentăm într-un mod echilibrat beneficiile, limitările și riscurile tratamentelor descrise, fără promisiuni de vindecare sau garanții privind rezultatele individuale.</p>
      <h2>7. Corectarea erorilor și semnalarea informațiilor inexacte</h2>
      <p>Depunem eforturi pentru ca informațiile publicate să fie corecte și actualizate. Cu toate acestea, pot apărea erori, omisiuni sau formulări care necesită clarificări.</p>
      <p>Dacă identifici o informație pe care o consideri incorectă, incompletă sau depășită, te rugăm să ne scrii la:</p>
      <p><a href={`mailto:${clinic.contact.email}`}>contact@radioterapiepiatraneamt.ro</a></p>
      <p>Pentru a putea analiza cât mai ușor sesizarea, îți recomandăm să incluzi:</p>
      <ul>
        <li>adresa paginii la care te referi;</li>
        <li>fragmentul de text semnalat;</li>
        <li>motivul pentru care consideri că informația necesită o corectare;</li>
        <li>o sursă de referință, dacă este disponibilă.</li>
      </ul>
      <p>Sesizările care privesc conținutul medical sunt analizate împreună cu medicul responsabil de revizuire. Dacă se confirmă existența unei erori, informația este corectată.</p>
      <p>Te rugăm să nu incluzi în sesizările editoriale documente medicale sau date personale sensibile.</p>
      <h2>8. Limitele informațiilor medicale publicate</h2>
      <p>Informațiile disponibile pe acest site au caracter educativ și informativ.</p>
      <p>Chiar și în cazul unor pacienți cu același diagnostic, recomandările de tratament pot fi diferite în funcție de stadiul bolii, rezultatul histopatologic, investigațiile imagistice, tratamentele anterioare și starea generală de sănătate.</p>
      <p>Indicația de radioterapie, tehnica utilizată, doza administrată și numărul de ședințe se stabilesc individual, în urma evaluării medicale.</p>
      <p>Pentru recomandări adaptate situației tale, discută cu medicul curant sau solicită o consultație de radioterapie.</p>
      <h2>9. Responsabilitatea editorială</h2>
      <p>Publicație: Radioterapie Piatra Neamț</p>
      <p>Website: <a href="https://radioterapiepiatraneamt.ro/">radioterapiepiatraneamt.ro</a></p>
      <p>Responsabil pentru revizuirea medicală: <Link href="/dr-tudor-ciobanu">Dr. Tudor Ciobanu</Link></p>
      <p>Specialitate: Radioterapie</p>
      <p>Adresă: <a href={clinic.maps.address} target="_blank" rel="noopener noreferrer">cabinet nr. 1, Strada Ion Ionescu de la Brad 31H, 610209 Piatra Neamț</a>, județul Neamț</p>
      <p>Telefon: <a href={`tel:${clinic.contact.phoneHref}`}>0745 987 084</a></p>
      <p>E-mail: <a href={`mailto:${clinic.contact.email}`}>contact@radioterapiepiatraneamt.ro</a></p>
      <p>Prezenta politică editorială poate fi actualizată pentru a reflecta modificările procesului de redactare, verificare și publicare a informațiilor medicale.</p>
    </LegalArticle>
  );
}
