/**
 * Renders a schema.org JSON-LD block. `<` is escaped so a stray "</script>"
 * inside content can never break out of the tag (Next.js JSON-LD guide).
 */
export function JsonLd({ data }: { data: object | null | undefined }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
