import Link from "../../next/link";
import { ArrowIcon, btnBase, btnVariants } from "../ui/Button";
import { Eyebrow } from "../ui/Section";

export function DecontareCas() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <Eyebrow>Decontare CAS</Eyebrow>
      <div className="mt-5 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <h2 className="max-w-3xl font-serif text-h2 leading-[1.1] text-ink">Poți beneficia de radioterapie decontată prin CAS în Piatra Neamț</h2>
        <div>
          <p className="text-[16px] leading-8 text-muted">Dacă ai primit o recomandare pentru radioterapie, tratamentul poate fi decontat integral prin Programul Național de Oncologie, în funcție de indicația medicală și de eligibilitate.</p>
          <p className="mt-4 text-[16px] leading-8 text-muted">Află ce documente trebuie să pregătești, cum se face programarea și ce etape ai de parcurs până la prima ședință.</p>
          <Link href="/radioterapie-decontata-cas" className={`${btnBase} ${btnVariants.primary} mt-7`}>
            Află cum poți beneficia de radioterapie prin CAS<ArrowIcon />
          </Link>
        </div>
      </div>
    </div>
  );
}
