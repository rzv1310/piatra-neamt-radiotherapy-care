<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Radioterapie Piatra Neamț (ported from a Next.js site)
- Site code lives in `src/site/` (`_components`, `_lib`, `pages`) with relative imports kept from the original; routes in `src/routes/` are thin wrappers. Why: keeps the original structure diffable against the source archive.
- `src/site/next/` shims next/link, next/image, next/navigation and the Metadata type; `src/site/head.ts` turns metadata objects into head(). Why: content files stay unchanged from the original.
- tsconfig has noUncheckedIndexedAccess, noPropertyAccessFromIndexSignature and exactOptionalPropertyTypes off. Why: the ported code was written without them.
- The contact form posts to `/__forms.html` (Netlify Forms) on purpose; the user chose to keep it. Why: the site is meant to be hosted on Netlify.
- Sitemap review dates come only from page-specific content metadata; run `bun scripts/update-sitemap.ts` to synchronize dates in the existing public XML. Why: generic site dates do not establish a page review date.
- Individual medical pages use their content updatedAt for visible review, HTML modified time, sitemap dates and withMedicalPageMetadata's main MedicalWebPage dateModified; preserve supplied datePublished and secondary entities. Why: one page-specific date prevents divergent revision dates without inventing publication history.
- Site text uses only "-", never em/en dashes; `src/test/no-dashes.test.ts` enforces it. Ranges have no spaces ("3-5 ședințe", "08:00-18:00"). Why: the user wants no AI-looking typography.
- Contextual links in article text come from the term list in `src/site/_lib/autolink.ts` (first mention per page, max 5, never self); content strings stay plain. Why: links follow existing wording without editing copy.
- Images live in `public/images/` and are referenced as `/images/...`; never Lovable CDN (`.asset.json`, `/__l5e/`); `src/test/self-hosted-assets.test.ts` enforces it. Why: the site is hosted on Netlify.
- Address text links use `clinic.maps.address`; telephone and email text use the contact fields with tel/mailto. Keep links outside buttons. Why: consistent clickable contact details without invalid nested controls.
- The only JSON-LD is the fixed graphs in `src/site/_lib/*-schema.json`, emitted in their respective route `head()`; no other page has schema. Homepage, doctor, contact, services index, conditions index, all six condition pages, the four legal/information pages, curative, palliative, SRS, SRT/SBRT, DIBH and IGRT graphs are owner-provided; IMRT/VMAT follows the treatment models using only existing page content. Update the corresponding file by hand when its underlying details change. `src/test/home-schema.test.ts` enforces it. Why: the user replaced generated schema with fixed page-specific graphs.
- Keep training and clinical hospital names and URLs in `doctor.credentials`, reused by the credential cards. Why: one source for visible institution links.
- HTML author and reviewedBy tags are selected by page path in buildMetadata and emitted by toHead; publisher is shared via site.metadataPublisher in the root head. Keep these separate from fixed JSON-LD. Why: attribution varies by page without changing owner-provided schemas.
- Informational pages use LegalArticle and legalLinks for footer navigation; the editorial policy uses owner-supplied content, its own recorded update date for sitemap lastmod and its fixed owner-supplied JSON-LD graph. Why: preserve document wording and page-specific provenance.
- Plate's mobileFlow opt-in disables sticky positioning below 768px; use it only for the doctor editorial section and the homepage hero. Why: the owner wants those two to scroll normally on phones, without changing other stacks.

- Keep the homepage mobile headline independently top-positioned below 768px; retain desktop head alignment. Why: mobile title moves without shifting the contact details.
- Anchor the homepage review row to the headline wrapper, below it on mobile and absolutely above it on desktop; animate only the decorative star overlay once with reduced-motion support. Why: reviews must not shift existing content or repeat their animation.
- Use a static Button with local interaction overrides for the homepage appointment CTA and its arrow. Why: this CTA must not animate, without changing other buttons.

- Keep the contact page cards and form in one responsive grid, and synchronize submitted fields with public/__forms.html. Why: mobile ordering needs no duplicate form, and Netlify must register the same fields visitors submit.

- MapEmbed accepts an optional measured height only for the contact map; observe the form card with ResizeObserver in an effect. Keep its width and bottom spacing in the contact page wrapper. Why: the map tracks responsive form states without changing existing location maps.
- Keep CookieConsent positioning on an outer wrapper and motion transforms on the inner panel. Why: entrance animation must not override mobile vertical centering.

- Appointment CTAs and contextual form links target /contact#programare; ContactForm owns the programare id. Keep general Contact navigation at /contact. Why: appointment navigation should land directly on the form without changing general contact navigation.
