import { Pieces } from "../_components/sections/ArticleBody";
import { linkify } from "../_lib/autolink";
import type { Metadata } from "../next";
import Image from "../next/image";
import Link from "../next/link";
import { Plate } from "../_components/layout/Plate";
import { ContactCta } from "../_components/sections/ContactCta";
import { LinkSection } from "../_components/sections/LinkSection";
import { Locatie } from "../_components/sections/Locatie";
import { ArrowIcon } from "../_components/ui/Button";
import { Breadcrumbs } from "../_components/ui/Breadcrumbs";
import { FadeIn } from "../_components/ui/motion/FadeIn";
import { MagneticButton } from "../_components/ui/motion/MagneticButton";
import { TextReveal } from "../_components/ui/motion/TextReveal";
import { Eyebrow } from "../_components/ui/Section";
import { clinic } from "../_lib/clinic";
import { conditions } from "../_lib/conditions";
import { doctor } from "../_lib/doctor";
import { photos } from "../_lib/images";
import { doctorPath } from "../_lib/nav";
import { services } from "../_lib/services";
import {
  buildMetadata,
  conditionPath,
  servicePath,
} from "../_lib/site";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Dr. Tudor Ciobanu · Radioterapie Piatra Neamț" },
  description:
    "Dr. Tudor Ciobanu, medic specialist în radioterapie în Piatra Neamț: formare, experiență, tehnici practicate și afecțiuni tratate. Programează un consult.",
  keywords: [
    "Dr. Tudor Ciobanu",
    "medic specialist în radioterapie Piatra Neamț",
    "medic radioterapie Piatra Neamț",
    "radioterapeut Neamț",
    "consult radioterapie Piatra Neamț",
    "a doua opinie radioterapie",
  ],
  path: doctorPath,
  type: "profile",
  image: { url: "/og-dr-tudor-ciobanu.jpg", alt: photos.doctorPortraitAlt },
});

/** Credential rows rendered from verified doctor data. */
function credentialRows() {
  const c = doctor.credentials;
  const rows: { label: string; value: string; href?: string }[] = [];
  if (c.specialistSince)
    rows.push({
      label: "Specialitate",
      value: `Medic specialist în radioterapie (din ${c.specialistSince})`,
    });
  if (c.training)
    rows.push({ label: "Formare profesională", value: c.training, href: c.trainingUrl });
  if (c.education) rows.push({ label: "Studii", value: c.education });
  if (c.affiliation)
    rows.push({
      label: "Activitate clinică",
      value: c.affiliation,
      href: doctor.sameAs[0],
    });
  if (c.clinicalHospital)
    rows.push({
      label: "Activitate clinică",
      value: c.clinicalHospital.name,
      href: c.clinicalHospital.url,
    });
  if (c.srro) rows.push({ label: "Afiliere", value: c.srro });
  if (c.estro) rows.push({ label: "Afiliere", value: c.estro });
  if (c.experienceYears)
    rows.push({ label: "Experiență", value: `${c.experienceYears} ani` });
  return rows;
}

export default function DoctorPage() {
  const rows = credentialRows();

  return (
    <>

      <Plate tone="page" fill={false}>
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <FadeIn>
              <Breadcrumbs
                items={[{ href: "/", label: "Acasă" }, { label: doctor.name }]}
              />
            </FadeIn>
            <FadeIn>
              <div className="mt-8">
                <Eyebrow>{doctor.title}</Eyebrow>
              </div>
            </FadeIn>
            <TextReveal
              as="h1"
              text={`${doctor.name}, medic specialist în radioterapie în Piatra Neamț`}
              delay={80}
              className="mt-4 font-serif text-[clamp(1.9rem,1.3rem+2.4vw,3.1rem)] leading-[1.06] text-ink"
            />
            <FadeIn delay={200}>
              <blockquote className="mt-8 border-l-2 border-teal/40 pl-5 font-serif text-[clamp(1.2rem,1rem+1vw,1.6rem)] italic leading-[1.3] text-ink-soft">
                „{doctor.quote}”
              </blockquote>
              <div
                data-speakable
                className="mt-7 flex max-w-2xl flex-col gap-4 text-[16px] leading-8 text-muted"
              >
                {doctor.approach.map((p) => (
                  <p key={p}><Pieces pieces={linkify(p, "/", new Set())} /></p>
                ))}
              </div>
              {rows.length ? (
                <dl className="mt-10 grid gap-3 sm:grid-cols-2">
                  {rows.map((r, i) => (
                    <div key={i} className="glass rounded-xl p-4">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent-text">
                        {r.label}
                      </dt>
                      <dd className="mt-1.5 text-[15px] leading-6 text-ink">
                        {r.href ? (
                          <a
                            href={r.href}
                            target="_blank"
                            rel="nofollow noopener noreferrer"
                            className="text-teal-deep underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
                          >
                            {r.value}
                          </a>
                        ) : (
                          r.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <MagneticButton href="/contact#programare" variant="primary">
                  Programează un consult
                  <ArrowIcon />
                </MagneticButton>
                <MagneticButton
                  href={`tel:${clinic.contact.phoneHref}`}
                  variant="outline"
                  strength={0.2}
                >
                  Sună-mă · {clinic.contact.phone}
                </MagneticButton>
              </div>
            </FadeIn>
          </div>

          <FadeIn className="lg:col-span-5">
            <div className="image-frame relative aspect-[4/5] rounded-[24px] shadow-portrait">
              <Image
                src={photos.doctorPortrait}
                alt={photos.doctorPortraitAlt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </Plate>

      <Plate tone="sand" fill={false}>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-5 py-14 sm:px-8 sm:py-16">
          <LinkSection
            eyebrow="Tratamente"
            title="Tratamente și tehnici pe care le folosesc"
            moreHref="/servicii"
            moreLabel="Toate tratamentele"
            items={services.map((s) => ({
              href: servicePath(s.slug),
              code: s.code,
              title: s.title,
              sub: s.short,
            }))}
          />
          <Link href="/radioterapie-decontata-cas" className="w-fit font-semibold text-teal-deep underline decoration-teal/40 underline-offset-4 hover:decoration-teal">
            Radioterapie prin CAS în Piatra Neamț
          </Link>
          <LinkSection
            eyebrow="Afecțiuni"
            title="Afecțiuni pe care le tratez"
            moreHref="/afectiuni"
            moreLabel="Toate afecțiunile"
            items={conditions.map((c) => ({
              href: conditionPath(c.slug),
              code: c.code,
              title: c.name,
              sub: c.short,
            }))}
          />
        </div>
      </Plate>

      <Plate tone="page" fill={false} id="locatie">
        <Locatie />
      </Plate>

      <Plate tone="sand" fill={false} mobileFlow>
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <h2 className="max-w-3xl font-serif text-[clamp(1.8rem,1.3rem+2vw,2.8rem)] leading-[1.12] text-ink">
            Responsabilitatea editorială și revizuirea medicală
          </h2>
          <div className="mt-7 flex max-w-3xl flex-col gap-4 text-[16px] leading-8 text-muted">
            <p>Pe lângă activitatea clinică, mă ocup de verificarea și aprobarea informațiilor medicale publicate pe Radioterapie Piatra Neamț.</p>
            <p>Îmi doresc ca explicațiile pe care le găsești aici să fie la fel de clare și de atent formulate ca cele pe care ți le-aș oferi în cabinet. De aceea, înainte de publicare, verific acuratețea informațiilor, concordanța acestora cu ghidurile clinice și modul în care sunt prezentate beneficiile, limitele și posibilele efecte adverse ale tratamentelor.</p>
            <p>Acord o atenție deosebită întrebărilor pe care le primesc frecvent de la pacienți și de la familiile lor. Multe dintre subiectele abordate pe acest site pornesc de la aceste discuții.</p>
            <p>Consider că fiecare pacient are dreptul să înțeleagă de ce i se recomandă un anumit tratament, ce alternative există și la ce se poate aștepta pe parcursul acestuia.</p>
            <p>Poți afla mai multe despre procesul de redactare, sursele de documentare și verificarea informațiilor medicale în <Link href="/politica-editoriala" className="text-teal-deep underline decoration-teal/40 underline-offset-4 hover:decoration-teal">politica noastră editorială</Link>.</p>
          </div>
        </div>
      </Plate>

      <Plate tone="dark" fill={false}>
        <ContactCta />
      </Plate>
    </>
  );
}
