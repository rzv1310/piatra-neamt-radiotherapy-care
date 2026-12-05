import portrait from "@/assets/dr-tudor-ciobanu-1.webp.asset.json";
import hero from "@/assets/dr-tudor-ciobanu-4.webp.asset.json";
/*
 * Photography.
 *
 * Doctor photos: client-provided (Dr. Tudor Ciobanu). Files live in
 * `public/img/`. Every image rendered on the site needs a descriptive,
 * geo-qualified alt — the alts below are the single source of truth.
 * TODO(client): replace with the final approved portraits if these change.
 */
export const photos = {
  doctorPortrait: portrait.url,
  doctorPortraitAlt:
    "Dr. Tudor Ciobanu, medic specialist radioterapie în Piatra Neamț",
  // Wide environmental shot — doctor right-of-centre, clinic negative space on
  // the left. Used full-bleed on the hero.
  doctorHero: hero.url,
  doctorHeroAlt:
    "Dr. Tudor Ciobanu în cabinetul de radioterapie din Piatra Neamț",
};
