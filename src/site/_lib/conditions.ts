import type { Condition } from "./content/types";
import { conditionList } from "./content/conditions";
import { services } from "./services";

export type { Condition } from "./content/types";

const serviceSlugs = new Set(services.map((s) => s.slug));

/* Build-time integrity checks: a typo in a slug fails `bun run build`. */
for (const c of conditionList) {
  for (const t of c.techniques) {
    if (!serviceSlugs.has(t)) {
      throw new Error(
        `conditions: "${c.slug}" references unknown technique slug "${t}"`,
      );
    }
  }
}

export const conditions: Condition[] = conditionList;

export function getCondition(slug: string): Condition | undefined {
  return conditions.find((c) => c.slug === slug);
}

export function conditionsFor(serviceSlug: string): Condition[] {
  return conditions.filter((c) => c.techniques.includes(serviceSlug));
}
