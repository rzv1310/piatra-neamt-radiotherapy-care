import type { ServiceCopy } from "../types";
import { dibh } from "./dibh";
import { igrt } from "./igrt";
import { imrtVmat } from "./imrt-vmat";
import { radioterapieCurativa } from "./radioterapie-curativa";
import { radioterapiePaliativa } from "./radioterapie-paliativa";
import { srs } from "./srs";
import { srtSbrt } from "./srt-sbrt";

/** Long-form copy keyed by service slug. Merged into `services` in `_lib/services.ts`. */
export const serviceCopy: Record<string, ServiceCopy> = {
  "radioterapie-curativa": radioterapieCurativa,
  "radioterapie-paliativa": radioterapiePaliativa,
  "imrt-vmat": imrtVmat,
  srs,
  "srt-sbrt": srtSbrt,
  dibh,
  igrt,
};
