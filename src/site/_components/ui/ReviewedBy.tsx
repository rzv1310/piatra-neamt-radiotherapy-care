import { doctor } from "../../_lib/doctor";
import { formatRoDate } from "../../_lib/format";

/**
 * Visible counterpart of `MedicalWebPage.lastReviewed` / `reviewedBy` —
 * Google expects medical content to show who reviewed it and when.
 */
export function ReviewedBy({
  lastReviewed,
  className = "",
}: {
  lastReviewed: string;
  className?: string;
}) {
  return (
    <p className={`text-[13px] leading-5 text-muted ${className}`}>
      Revizuit medical de {doctor.name}, {doctor.title.toLowerCase()} ·
      Actualizat {formatRoDate(lastReviewed)}
    </p>
  );
}
