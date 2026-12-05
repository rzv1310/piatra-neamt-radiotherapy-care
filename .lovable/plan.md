# Self-contained images for Netlify

The site uses exactly two CDN-hosted images, both referenced only through `src/site/_lib/images.ts`:
- `dr-tudor-ciobanu-1.webp` (portrait, 50 KB)
- `dr-tudor-ciobanu-4.webp` (homepage hero, 86 KB)

No other `/__l5e/assets-v1/` URLs exist in the code or public files.

## Steps
1. Download both files byte-for-byte (same WebP compression and dimensions) from the preview into `public/images/`.
2. In `images.ts`, replace the two pointer imports with `/images/dr-tudor-ciobanu-1.webp` and `/images/dr-tudor-ciobanu-4.webp`. Alt texts, sizing, cropping and hero alignment stay as they are, since the components only receive a URL.
3. Remove the two `.asset.json` pointer files from the repo. The CDN copies are kept, not deleted, so older previews still work.
4. Add a test that fails if any `__l5e` URL or `.asset.json` import appears in `src/` or `public/`, plus an AGENTS.md rule: images live in `public/images/`, never Lovable CDN, because the site is hosted on Netlify.

## Verification
- Check that the downloaded files match the original sizes (50,252 and 86,368 bytes).
- Load the homepage, doctor page and a treatment page at 390 and 1280 px, confirm both images load from `/images/` and there are no requests to `/__l5e/`.
- Build passes.
