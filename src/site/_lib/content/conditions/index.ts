import type { Condition } from "../types";
import { cancerCapGat } from "./cancer-cap-gat";
import { cancerProstata } from "./cancer-prostata";
import { cancerPulmonar } from "./cancer-pulmonar";
import { cancerSan } from "./cancer-san";
import { metastazeOligometastaticeOsoase } from "./metastaze-oligometastatice-osoase";
import { tumoriCerebrale } from "./tumori-cerebrale";

/** Ordered list of pathology pages (`/afectiuni/[slug]`). */
export const conditionList: Condition[] = [
  cancerSan,
  cancerProstata,
  cancerPulmonar,
  cancerCapGat,
  tumoriCerebrale,
  metastazeOligometastaticeOsoase,
];
