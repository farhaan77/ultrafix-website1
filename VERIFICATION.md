# Website verification

## Brochure button and centered logo 18 November 2026

- Replaced the product hero's Explore specifications link with an outlined Download Brochure button and download icon on all five product pages. The enquiry action and specification-section navigation remain available.
- The brochure button is disabled with a coming-soon tooltip while the brochure URL is empty. A real PDF and its public path in `site.brochureUrl` activate the download link; no missing-file link or placeholder document is exposed.
- Measured the supplied logo artwork bounds, including its trademark, at x=83–570 and y=35–148 inside its 614 × 176 px canvas. A proportional CSS translation of −3.176% horizontally and −1.989% vertically balances the white margins in the header and footer. The image file remains unchanged.
- Astro/TypeScript check: 32 files with zero errors, warnings or hints. Production build and all ten existing integration tests pass. All five generated product pages contain the brochure control and omit the old hero specifications link. Live checks confirm nine content pages, six banner images and both logo images return HTTP 200. No additional visual browser coverage is claimed.

## Homepage benefits strip 18 November 2026

- Removed the water/weather benefit from the homepage strip. The four remaining items are long-lasting performance, high bond strength, heavy-duty applications and low maintenance.
- Desktop uses four equal columns with centered content and consistent spacing. Mobile uses a two-by-two grid, left-aligned icons and text, and dividers between rows and columns. Replaced the previous five-column mobile layout and increased its label size for readability.
- Updated the existing homepage integration assertion to expect four benefits.
- Production build and all ten integration tests pass. Live HTTP checks confirm all nine content pages, six banner images and both logo images return HTTP 200. The layout changes are verified in source and production DOM; no additional visual browser coverage is claimed.

## Supplied logo and white rectangular patch 18 November 2026

- Replaced the font-based header and footer wordmarks with the supplied UltraFix PNG. The source file is copied byte-for-byte, retaining its artwork, trademark and margins.
- The logo sits on a white rectangular background with square corners. Its aspect ratio is preserved, with 220 px desktop header, 200 px desktop footer, 190 px tablet and 160 px mobile widths; the footer reduces to 140 px on the narrowest screens.
- The shared logo retains its home link, accessible name and intrinsic dimensions. The header image loads eagerly and the footer image loads lazily.
- Astro/TypeScript check: 32 files with zero errors, warnings or hints. Production build and all ten existing integration tests pass. Live HTTP checks confirm nine content pages, six banner images and both logo images return HTTP 200. No additional visual browser coverage is claimed.

## Construction-focused brand wording 18 November 2026

- Adopted Stronger Bonds. Better Builds. for the homepage headline, page title, shared footer and About page brand line. Homepage pillars use Build / Bond / Finish with matching existing icons.
- Updated homepage, About, catalogue, metadata and product instructions to focus on building, bonding and finishing. The About application cards now use Building, Bonding and Finishing.
- Adjusted desktop and mobile headline sizes for the longer wording while preserving the separate product display column and mobile flow gap.
- Source scans found no instances of the excluded wording under `src` or `public`. The existing metadata test checks all ten generated HTML pages, including their metadata and structured data, and verifies the new shared footer line and homepage headline.
- Astro/TypeScript check: 32 files with zero errors, warnings or hints. Production build and all ten integration tests pass. All nine live content pages and six banner images return HTTP 200, with the same wording check passing on the running preview.
- Font and grid calculations confirm both headline lines fit at 18 viewport widths from 320 to 2560 px. These calculations do not replace visual browser verification.

## Product disclaimer presentation cleanup 18 November 2026

- Removed the technical-data badges from the catalogue and related-product cards, plus the product intro badge, specification notice, fact disclaimer, value-confirmation message and application-guidance notice.
- Specification tables now use consistent Property / Specification headings and omit confirmation badges, row highlighting and internal editorial notes. Quick facts and packaging use standard labels without approval wording.
- Cleaned T-03 summary, feature and instruction copy to remove repeated draft/approval messages. The supplied numerical values and their measurement conditions remain; the Type 3 classification and conditional slip-resistance target have not been converted into certification claims.
- Source-review status and notes remain in internal product metadata and the technical review document. Site-specific installation precautions remain in the guidance.
- Updated the existing integration and live-preview checks to verify the removed notices stay absent while preserving product data, application instructions, gallery behavior and navigation.
- Astro/TypeScript check: 32 files, zero errors, warnings or hints. Production build and all ten integration tests pass. Live HTTP checks confirm all nine content pages and six banner images return HTTP 200, all five galleries retain two images, and the removed notices are absent. No additional visual browser coverage is claimed.

## Live preview recovery and product galleries 18 November 2026

- The running homepage returned HTTP 500 with `ImageNotFound` even though `hero-background.png` existed and the production build passed. Restarting this project's Astro server with `--force --port 4321` cleared the stale asset resolution.
- Added `npm.cmd run check:preview` to check the running server, supplementing production-build tests. All nine content pages and all six homepage banner images now return HTTP 200 with valid image responses.
- Removed the third, Surface preparation gallery item from all five product detail pages. Each gallery now has product packaging and application images, with two equal-width thumbnail columns. Shared application photographs remain available elsewhere on the site.
- The production build and all ten existing integration tests pass, including image selection and gallery state checks. The live preview check confirms exactly two gallery items on each of the five product pages.
- These are production DOM and live HTTP checks; no additional visual browser coverage is claimed.

## Homepage duplicate image and spacing correction 18 November 2026

- Confirmed the current background PNG contains no packaging. Changed its asset path from `hero-scene.png` to `hero-background.png`, updating homepage and shared social-image imports, to avoid reuse of the previous image URL.
- Moved the product display into `hero-inner` beside the text. Desktop now uses two grid columns with a 48–96 px gap and a heading size that fits its column. Mobile uses normal vertical flow with a 40 px gap.
- Production HTML contains one product display with exactly five images and the new background URL; the old banner path is absent.
- Measured the actual Barlow Condensed 800 Italic font against the grid dimensions at 11 desktop viewport widths from 768 to 2560 px. The heading fits its column throughout; the minimum calculated heading-to-display clearance is approximately 72 px. These are font/grid calculations, not browser-render measurements.
- The production build and all ten integration tests pass. Browser visual verification remains outside the completed coverage described below.

## Supplied product image replacement 18 November 2026

- All five packaging images use the files from `G:/Clients/UltraFix/Product Images`. Original files remain unchanged. Web PNGs retain the exact source pixels after cropping the transparent canvas, with 12 pixels of transparent padding.
- Supplied artwork is used for the homepage banner, homepage range cards, catalogue categories and product cards, product detail galleries, packaging sections, related products and the Contact range display. Product structured-data images use the updated assets.
- The old combined adhesive raster is removed. Both homepage and catalogue range displays contain one Block Jointer image, one Ready Mix Plaster image and all three adhesive images. Homepage banner and Contact display each contain all five packs.
- The old bags were removed from the banner background using the built-in image tool. The supplied packaging is rendered separately in HTML, preserving its artwork.
- Asset checks confirmed the matching image in each of the five product galleries and packaging sections, unchanged original input hashes, exact cropped RGBA pixels and zero old adhesive-group references in production pages.
- Astro/TypeScript check: 31 files, zero errors, warnings or hints. Production build succeeds and all ten integration tests pass.
- Internal-browser review was requested, but the browser-control tool reported that the in-app browser was unavailable. Browser visual review of this update remains unverified. No external browser was used for this update.

## Product content and design update 18 November 2026

- Astro/TypeScript check: 30 files, zero errors, warnings or hints.
- Production build: ten HTML pages, including the custom 404, plus robots.txt and sitemap.xml.
- All ten integration tests pass against the production build.
- T-01, T-02, Ready Mix Plaster and Block Jointer include the supplied technical values, pack sizes, shelf lives, preparation, mixing and application guidance. Ambiguous values are marked for confirmation.
- Product pages now use a gallery, quick facts, sticky anchor navigation, readable specification tables, native expandable application instructions and a packaging/storage section. The main content is available without JavaScript.
- Regression coverage checks product-specific values, flagged rows, four populated application guides, packaging, features/advantages/benefits matrices and the block jointer curing conflict. T-03 has independent source values and is checked to prevent accidental inheritance of other adhesives' ratios.
- Gallery tests check image sources, selected thumbnails, image display mode, captions and accessible status text. Section navigation tests check the active link and hash/history restoration. Product enquiry links retain their context.
- Static integration checks metadata, valid JSON-LD, one h1 per page, unique titles, no duplicate IDs, internal routes and fragment links, image dimensions and asset paths.
- Shared navigation, search, catalogue filters and enquiry validation/preview/transport mocks continue to pass. No real enquiry was sent.
- The T-01 detail page was viewed in the user's Brave browser at the local preview URL. The desktop gallery, introduction, calls to action, quick facts and section navigation rendered successfully.

## T03 content review and update

- Read the complete supplied `Skylark_T03_Tile_Adhesive_Technical_Data.docx`, including all four tables, body notes and draft footer. It explicitly identifies its numerical values and claims as proposed targets.
- Compared the draft with official JSW Tylfix Type 3, SikaCeram-255 Large Tile and ARDEX ENDURA Diamond Star documentation. Findings and source links are recorded in `T03-TECHNICAL-REVIEW.md`. The comparison checks plausibility and does not certify the UltraFix formulation.
- Added 17 working/performance specification entries, quick facts, preparation, mixing, application, precautions, proposed packaging and storage for T-03.
- The original implementation used a provisional-data flag for visible review notices. The later presentation cleanup above removes these notices and retains the status internally. Type 3 remains a target and Type 3T slip resistance remains conditional.
- Tests check the actual T-03 source values, conditional slip/class targets, structured data and catalogue content. They now verify the review notices are absent, following the later presentation cleanup above.
- Production build and Astro/TypeScript checks pass. The ten DOM integration tests pass. Browser visual verification of this T-03 update was stopped by Computer Use because it could not verify the current browser URL on Windows; no further browser inputs were attempted.

## Remaining browser coverage

Prior desktop visual review was limited to the visible T-01 preview. T-03 and the supplied-image update visual checks could not be completed for the reasons above. Mobile/tablet rendering, other browsers, touch interactions, native disclosure keyboard operation, scroll tracking and real-device performance have not been fully exercised in a browser. Responsive styles, native disclosure controls and reduced-motion handling are implemented; DOM tests do not validate rendering.

## Content status

The supplied sheets carry Skylark branding and have been adapted for the UltraFix client preview at the user's request. Their values have not been independently established as UltraFix specifications or certifications. Internal review flags cover ambiguous values, temperature/cladding limits, joint detailing, surface preparation, mixing and curing instructions. The supplied T-03 document is a proposed draft; the presentation cleanup does not change the source status or provide independent performance verification.

Business phone, email and address remain placeholders. Enquiries remain in preview mode until a real endpoint is configured. The site remains excluded from search indexing.

## Render deployment

The source includes `render.yaml`, `.node-version` and `RENDER-DEPLOYMENT.md` for a Render Static Site. Build command: `npm ci && npm run build`; publish directory: `dist`. The current update has been prepared locally; no GitHub push or Render deployment was performed during this update.
