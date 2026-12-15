import { doctor } from "../../_lib/doctor";
import { formatRoDate } from "../../_lib/format";
import Link from "../../next/link";

/**
 * Visible counterpart of `MedicalWebPage.lastReviewed` / `reviewedBy` -
 * Google expects medical content to show who reviewed it and when.
 */
export function ReviewedBy({
  lastReviewed,
  updatedAt,
  className = "",
}: {
  lastReviewed?: string;
  updatedAt?: string;
  className?: string;
}) {
  const date = updatedAt ?? lastReviewed;
  if (!date) throw new Error("Medical review date is required");
  return (
    <p className={`text-[13px] leading-5 text-muted ${className}`}>
      Revizuit medical de <Link href="/dr-tudor-ciobanu">{doctor.name}</Link>, {doctor.title.toLowerCase()} ·{" "}
      Actualizat {updatedAt ? "la " : ""}{formatRoDate(date)} · <Link href="/politica-editoriala">Politica editorială</Link>
    </p>
  );
}
