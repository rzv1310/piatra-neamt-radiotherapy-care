import { medicalPageSources } from "./external-sources";

export type SchemaEntity = Record<string, unknown>;
export type SchemaWithGraph = { "@graph": SchemaEntity[] };

/** Extend only the principal page entity; keep publication dates and supplied graphs intact. */
export function withMedicalPageMetadata(schema: SchemaWithGraph, path: string, updatedAt: string): SchemaWithGraph {
  const result = withMedicalPageCitations(schema, path);
  const webpageId = `https://radioterapiepiatraneamt.ro${path}#webpage`;
  return {
    ...result,
    "@graph": result["@graph"].map((entity) => entity["@id"] === webpageId
      ? { ...entity, dateModified: updatedAt }
      : entity),
  };
}

export function withMedicalPageCitations(schema: SchemaWithGraph, path: string): SchemaWithGraph {
  const sources = medicalPageSources[path];
  if (!sources) throw new Error(`No medical sources configured for ${path}`);

  const webpageId = `https://radioterapiepiatraneamt.ro${path}#webpage`;
  let matched = false;
  const graph = schema["@graph"].map((entity) => {
    if (entity["@id"] !== webpageId) return entity;

    const type = entity["@type"];
    const isMedicalWebPage = type === "MedicalWebPage"
      || (Array.isArray(type) && type.includes("MedicalWebPage"));
    if (!isMedicalWebPage) return entity;

    matched = true;
    return { ...entity, citation: sources.map((source) => source.href) };
  });

  if (!matched) throw new Error(`MedicalWebPage not found for ${path}`);
  return { ...schema, "@graph": graph };
}
