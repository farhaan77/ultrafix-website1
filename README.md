# UltraFix website

Complete website for client review, built with Astro, TypeScript, Tailwind CSS, custom CSS and GSAP. Business details and product-specific technical documentation remain provisional, as requested. Enquiries use preview mode until a delivery endpoint is configured.

For a shareable hosted client preview, see `RENDER-DEPLOYMENT.md`. The included `render.yaml` and `.node-version` configure a Render Static Site. Render's assigned URL is detected automatically at build time.

## Run locally

Requires Node.js 22.23.4+; Node.js 24 is used in this environment.

For everyday client review, double-click `../Start-UltraFix.cmd` and keep its window open. The preview runs at `http://127.0.0.1:4321/`. After restarting the computer or stopping the preview process, run the starter again before opening the website.

```powershell
npm.cmd ci
npm.cmd run dev -- --port 4321
```

Open `http://127.0.0.1:4321/`. If another Astro instance owns the same project, stop it with Astro's CLI or run the dev command with `--force` to replace that project's existing instance.

```powershell
npm.cmd run check
npm.cmd test
```

The test command builds the current site and checks the production HTML and browser-side logic using a DOM simulator. It does not perform visual browser testing.

## Pages and interactions

- `/` - approved homepage, revised hands-only imagery, all three adhesive packs, shared header/footer and animations.
- `/products/` - category overview, catalogue and category filters.
- `/products/block-jointer/`
- `/products/ready-mix-plaster/`
- `/products/t-01-tile-adhesive/`
- `/products/t-02-tile-adhesive/`
- `/products/t-03-stone-tile-adhesive/`
- `/about/` - equipment-only company introduction, values, purpose and application areas.
- `/contact/` - contact placeholders, location placeholder, enquiry form and product context.
- Custom 404 page, `robots.txt`, and `sitemap.xml`.

The product template provides image thumbnails, five keyboard-operable information tabs, related products and preselected enquiry links. Search works across all five products. Native dialogs support product search; the contact form validates and safely previews messages without sending them.

## Content updates

- Product records: `src/data/products.ts`.
- Business details: environment variables defined in `.env.example`, consumed by `src/data/site.ts`.
- Layout and shared styles: `src/layouts`, `src/components`, `src/styles`.
- Page-specific content: `src/pages`.
- Photography and packaging: `src/assets`.

Product pack sizes, numerical performance values and certifications have not been invented. Technical document buttons start a product-specific support enquiry until confirmed documents are supplied.

ImageGen created the individual PNG assets. Astro creates responsive WebP versions at build time. The original prompts and manifests are under `../designs/asset-generation/`, including the additional inner-page asset records.

## Connecting real enquiries

Copy `.env.example` to `.env` and fill in the confirmed business details. Set `PUBLIC_ENQUIRY_ENDPOINT` to an HTTPS form-service endpoint that accepts JSON with `name`, `email`, `phone`, `enquiryType`, `product`, `message`, and `source` fields. It must support the website origin through CORS and return a successful HTTP status only when the enquiry is accepted.

The form provides validation, a honeypot, duplicate-submit protection, a timeout, error recovery and a success state. Configure server-side validation, spam protection and rate limiting with the chosen service. Keep private delivery credentials on the service; `PUBLIC_` variables are included in the browser build.

An empty endpoint enables preview mode. The form explicitly states that messages are not sent.

## Public launch when requested

1. Confirm business details, product copy, packaging artwork and technical documents.
2. Connect and verify real enquiry delivery.
3. Set `PUBLIC_SITE_URL` to the final HTTPS origin and `PUBLIC_INDEX_SITE=true` when public indexing is intended.
4. Run code checks, tests and a production build. Deploy `dist/` to the selected static host, with its normal clean-URL and custom-404 support.
5. Verify the public site, HTTPS, form delivery, canonical URLs and social sharing previews.

The current preview remains `noindex, nofollow`, and robots.txt disallows indexing. Canonical URLs and absolute social images are emitted when a site URL is configured. The sitemap uses the local preview origin until that value is provided.

## Verification

See `VERIFICATION.md` for completed checks and remaining browser coverage. Client feedback can now be applied across the complete site without changing the shared design foundation.
