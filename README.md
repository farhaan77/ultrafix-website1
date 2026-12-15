# UltraFix website

Complete website for client review, built with Astro, TypeScript, Tailwind CSS, custom CSS and GSAP. All five product pages include supplied product information with consistent headings, specification tables and application guidance. Source-review notes are retained internally; product pages and cards omit disclaimer badges and approval notices as requested. Business contact details remain provisional. Enquiries use preview mode until a delivery endpoint is configured.

For the hosted site, see `RENDER-DEPLOYMENT.md`. The included `render.yaml` and `.node-version` configure a Render Web Service. Render's assigned URL is detected automatically at build time.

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

While the local server is running, check its actual page, banner and logo image responses with:

```powershell
npm.cmd run check:preview
```

This also checks that all five product galleries contain only the packaging and application images. If the running preview retains an unresolved asset import after an image is moved or renamed, restart this project's preview with `npm.cmd run dev -- --force --port 4321`, then repeat the preview check.

## Pages and interactions

- `/` - homepage with supplied packaging for all five products, hands-only imagery, all three adhesive packs, shared header/footer and animations.
- `/products/` - Explore Our Products catalogue and category filters.
- `/products/block-jointer/`
- `/products/ready-mix-plaster/`
- `/products/t-01-tile-adhesive/`
- `/products/t-02-tile-adhesive/`
- `/products/t-03-stone-tile-adhesive/`
- `/about/` - independent brand identity, equipment-only company introduction, values, purpose and application areas. The independent-identity paragraph is also used in the page's search and social-sharing descriptions.
- `/contact/` - phone links, product guidance, and the product enquiry form.
- Custom 404 page, `robots.txt`, and `sitemap.xml`.

The product template provides a two-image gallery (product packaging and application), sticky section links, specification tables, native expandable application guides, packaging and storage information, related products and preselected enquiry links. The old numerical facts strip is removed, with section navigation following the product hero directly. Hero descriptions may be followed by a compact three-icon highlights strip adapted from the supplied reference image; Block Jointer omits this strip. All main sections remain visible without JavaScript. Search works across all five products. Native dialogs support product search; the contact form validates and safely previews messages without sending them.

Homepage range cards and header category links open `/products/?category=<category>#product-range`, selecting the matching products directly in Explore Our Products. The former Find the Right Solution section is removed. Legacy category hash links still select the category and are normalized to the current catalogue URL. Product details begin with Benefits when present, otherwise Specifications; the Overview section and its navigation item are removed from all five product pages.

## Content updates

- Product records: `src/data/products.ts`.
- Descriptions and optional three-icon product highlights: `summary` and `highlights` in `src/data/products.ts`; line icons: `src/components/Icon.astro`. Block Jointer omits the icon strip, its separate Technical specifications table and comparison note, and the Precautions and curing accordion. Product characteristics and its first three application guides remain.
- Product specifications, benefits, preparation, mixing, application and storage: `src/data/product-details.ts`.
- Product detail layout: `src/pages/products/[slug].astro`, `src/components/ProductSpecifications.astro` and `src/styles/product-detail.css`.
- Business details: environment variables defined in `.env.example`, consumed by `src/data/site.ts`.
- Layout and shared styles: `src/layouts`, `src/components`, `src/styles`.
- Page-specific content: `src/pages`.
- Photography and packaging: `src/assets`.
- Product image origins and exact transparent-canvas crops: `src/data/product-image-sources.json`.
- Shared individual/group packaging rendering: `src/components/ProductPack.astro`.

T-01, T-02, Ready Mix Plaster and Block Jointer content is adapted for the UltraFix client preview from the supplied Skylark reference sheets (`t1.jpeg`, `t2.jpeg`, `plater.jpeg`, `joiner.jpeg`). T-03 is adapted from `Skylark_T03_Tile_Adhesive_Technical_Data.docx`, which explicitly identifies all numerical values as proposed drafting targets. Confirm that the reference values apply to the UltraFix products before a public launch. Reference standards are not presented as independently verified certifications.

T-03 includes working properties and performance targets, four application guides, packaging and storage. Its source-review status remains in the internal `provisional` metadata, and `reviewNotes` retain editorial concerns without rendering them on product pages. Specification rows marked `confirm` retain their review notes internally; the table omits their badges, highlighting and editorial notes. Quick facts, table headings and packaging labels use the same presentation across all five products. The Type 3 class remains a target and the slip-resistance value remains conditional. Comparison with official JSW, Sika and ARDEX ENDURA sources supports plausibility, not verification of this formulation. See `T03-TECHNICAL-REVIEW.md` for sources and findings.

Ambiguous source values retain internal review flags, including the T-01 class, T-02 tensile adhesion units, plaster working time/strength units/sand parameter, and block jointer strength units/sand parameter. Application-specific guidance for cladding, joints, preparation depth, mixing and block jointer curing remains with the installation instructions. The original extraction document is retained outside the website source in the workspace's `output/doc` folder. Technical data sheet links start product-specific support enquiries until approved downloadable sheets are supplied.

The five product packaging images now come from the supplied `../Product Images` folder. Web copies trim only the large transparent canvas and retain all visible RGBA pixels. The source mapping, original file hashes and crop bounds are recorded in `src/data/product-image-sources.json`. Original files in the supplied folder remain unchanged. Astro creates responsive WebP variants at build time.

Homepage product cards, contact range displays and product pages render the individual supplied packaging files. The homepage hero uses src/assets/hero-all-products-dark.png, a background edit of the approved all-products composite: the pale wall is replaced with the supplied gray tile, combed adhesive and gloved trowel backdrop. The five-bag arrangement and broad concrete platform are retained. Astro creates responsive WebP variants. Original packaging PNGs remain unchanged. Packaging origins are recorded in `../designs/asset-generation/product-image-replacement-2026-11-18.json`.

All five product pages use the fifteen approved photographs from the December 13 collection. Each gallery contains its product bag plus three matching photos of application or finished work. The first application photo also appears in How to use. `src/data/product-application-images.ts` defines the image sets, alt text and screen reader labels. Astro generates WebP gallery images and responsive guidance images from the source PNGs in `src/assets/product-applications/`. Prompts and image hashes are in `../designs/application-images/`.

All product pages use the shared gallery in `ProductCarousel.astro`. Visitors can use the yellow arrows, swipe on touch screens or navigate with the keyboard. An image counter shows their place in the gallery, and screen readers announce the current image.

The banner uses the distinct hero-all-products-dark.png asset path to prevent reuse of the previous pale-wall banner URL. Desktop contains the complete image against the right/bottom of the hero while retaining the existing text column. Mobile places the image after the text in normal flow with a 24 px gap; its viewport crops the empty left part of the composition to keep all five bags visible. The image keeps its natural aspect ratio.

The five bags and broad concrete platform are part of one composite, so the hero no longer positions individual bags or a separate platform over a background. The original approved preview is retained in ../designs/previews/hero-all-products-review-2026-11-30.png and src/assets/hero-all-products.png. The background-edit prompt and provenance are in ../designs/asset-generation/hero-dark-background-2026-11-30.json. Shared social previews use the updated hero too. Hero CSS, copy, group entrance animation and reduced-motion handling are retained.

The homepage headline is **High-Performance Construction Solutions**, with a lighter first line and bold Construction / Solutions lines. Its eyebrow reads **Built for Modern Construction**, and the hero pillars are **Reliable / Durable / Efficient**. The existing hero description and all product descriptions are retained. **Stronger Bonds. Better Builds.** appears on the About page.

The header and footer use the supplied UltraFix logo and Fix Right Build Strong tagline in the existing white rectangular patch via `src/components/Logo.astro`. The new JPEG is retained unchanged at `src/assets/ultrafix-logo-tagline.jpeg`; CSS displays its artwork bounds without the large empty canvas or outer page border, preserving the patch proportions on desktop, tablet and mobile. The prior PNG is retained as an unused source asset. The logo links home and has accessible text.

The footer displays `© [current year] UltraFix. All Rights Reserved.` and **A Brand of Skylark Associates.** together in one centered line, wrapping when needed on smaller screens. The text beside the logo reads **Built for Modern Construction**. The company name links to `https://www.skylarkgroup.co/` in a new tab. A browser-side year function corrects cached build HTML on load, schedules the New Year rollover and refreshes when the page regains focus or visibility, so a new deployment is not required for the year to advance. The component's server-rendered fallback also uses the build's current year. All product pages use the heading **Packaging**.

The homepage benefits strip highlights long-lasting performance, high bond strength, heavy-duty applications and low maintenance. It uses four equal columns on desktop and a two-by-two grid with aligned icons, readable labels and dividers on mobile.

The Download Brochure button on each product page opens a form requiring name, phone number and marketing consent. The download endpoint validates the complete phone number using `libphonenumber-js`, with India as the default for numbers entered without a country code. It serves the PDF from `private/brochures/ultrafix-brochure.pdf` after validation. The server discards the form submission after validation. To update the brochure, replace that file and rebuild the service.

## Connecting real enquiries

Copy `.env.example` to `.env` and set `PUBLIC_ENQUIRY_ENDPOINT` to an HTTPS form-service endpoint that accepts JSON with `name`, `email`, `phone`, `product`, `message`, `marketingConsent`, and `source` fields. The `product` string contains `All` when every option is selected, a comma-separated list for a subset, or an empty string when the checklist is cleared. Require the boolean value `true` for `marketingConsent`. The endpoint must support the website origin through CORS and return a successful HTTP status only when the enquiry is accepted. Set `PUBLIC_BUSINESS_PHONE` to override the phone links and `PUBLIC_BUSINESS_EMAIL` to update the email in the site's organization metadata.

The form provides validation, a honeypot, duplicate-submit protection, a timeout, error recovery and a success state. Configure server-side validation, spam protection and rate limiting with the chosen service. Keep private delivery credentials on the service; `PUBLIC_` variables are included in the browser build.

An empty endpoint enables preview mode. The form explicitly states that messages are not sent.

## Public launch when requested

1. Confirm business details, product copy, packaging artwork and technical documents.
2. Connect and verify real enquiry delivery.
3. Set `PUBLIC_SITE_URL` to the final HTTPS origin and `PUBLIC_INDEX_SITE=true` when public indexing is intended.
4. Run code checks, tests and a production build. Run `npm start` from the project root on a Node.js web service so the brochure endpoint can read the private PDF.
5. Verify the public site, HTTPS, form delivery, canonical URLs and social sharing previews.

The current preview remains `noindex, nofollow`, and robots.txt disallows indexing. Canonical URLs and absolute social images are emitted when a site URL is configured. The sitemap uses the local preview origin until that value is provided.

## Verification

Brand text uses **UltraFix™**, including uppercase labels, product title prefixes, descriptions, footer copyright, search, enquiry responses, accessible labels and metadata. The supplied logo and packaging already contain their trademark artwork and are preserved. URLs, filenames and route slugs are unchanged.

All five product detail pages use six benefit cards with yellow icon circles, dark line symbols and black card borders. The T-01, T-02, T-03 and Ready Mix Plaster labels and icon subjects follow the supplied catalogue references; their previous three-icon hero strips are removed. The Packaging section shows pack size, shelf life and storage guidance; coverage stays in the specification tables. T-01, T-02 and T-03 show coverage as the second-last row of their specification/working-properties table, followed by Class: Approx. 45–55 sq ft at 3–4 mm thickness and Approx. 25–30 sq ft at 6–7 mm thickness, displayed on separate lines. Block Jointer coverage is Approx. 100–160 sq. ft. at 3 mm thickness, and Ready Mix Plaster coverage is Approx. 17–20 sq. ft./40kg at 10–12 mm. Packaging shows 40 kg and 6 months for both masonry products, and 20 kg and 12 months for T-01, T-02 and T-03. Shelf life runs from manufacture in original unopened packs stored in dry conditions. Pot life is Approx. 1 hour, depending on climate conditions for Block Jointer, Ready Mix Plaster and T-01, and Approx. 1–2 hours, depending on climate conditions for T-02 and T-03.

Motion uses the existing GSAP setup: a short staggered text entrance, a separate subtle product-display entrance, and one-time section reveals. Desktop product and About cards stagger by 60 ms; smaller screens use shorter travel and no row delay. Navigation underlines and 2 px button lifts add restrained feedback, with card lifts capped at 4 px. There are no looping effects or parallax. Reduced-motion preferences disable entrance motion and animated hover movement; content remains visible without JavaScript.

See `VERIFICATION.md` for completed checks and remaining browser coverage. Client feedback can now be applied across the complete site without changing the shared design foundation.
