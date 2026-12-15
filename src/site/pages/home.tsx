import type { Metadata } from "../next";
import { Plate } from "../_components/layout/Plate";
import { ContactCta } from "../_components/sections/ContactCta";
import { Despre } from "../_components/sections/Despre";
import { DecontareCas } from "../_components/sections/DecontareCas";
import { Faq } from "../_components/sections/Faq";
import { Hero } from "../_components/sections/Hero";
import { Ingrijorari } from "../_components/sections/Ingrijorari";
import { Locatie } from "../_components/sections/Locatie";
import { Pregatire } from "../_components/sections/Pregatire";
import { Proces } from "../_components/sections/Proces";
import { Servicii } from "../_components/sections/Servicii";
import { services } from "../_lib/services";
import { buildMetadata, site } from "../_lib/site";

export const metadata: Metadata = {
  ...buildMetadata({
    title: site.defaultTitle,
    description: site.defaultDescription,
    path: "/",
    type: "website",
  }),
  title: { absolute: "Radioterapie oncologică în Piatra Neamț cu Dr. Tudor Ciobanu" },
};

/*
 * Plate order tells the patient's story: the doctor (hero), the worries
 * answered (înainte de toate), the journey (parcurs, with the equipment as a
 * footnote), the doctor again in his own words (despre), then the treatments,
 * practicalities and contact.
 */
export default function Home() {
  return (
    <>
      <Plate tone="photo" mobileFlow>
        <Hero />
      </Plate>
      <Plate tone="sand">
        <Ingrijorari />
      </Plate>
      <Plate tone="dark" id="proces">
        <Proces />
      </Plate>
      <Plate tone="sand" id="despre">
        <Despre />
      </Plate>
      <Servicii
        services={services.map((s) => ({
          slug: s.slug,
          code: s.code,
          title: s.title,
          short: s.short,
          summary: s.summary,
          indications: [...s.indications],
        }))}
      />
      <Plate tone="sand" fill={false} mobileFlow>
        <DecontareCas />
      </Plate>
      <Plate tone="page" id="pregatire">
        <Pregatire />
      </Plate>
      <Plate tone="sand" id="intrebari">
        <Faq />
      </Plate>
      <Plate tone="page" id="locatie">
        <Locatie />
      </Plate>
      <Plate tone="dark">
        <ContactCta />
      </Plate>
    </>
  );
}
