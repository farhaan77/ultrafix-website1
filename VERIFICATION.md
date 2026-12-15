# Website verification

## Brochure download form

All five product pages open a form for the visitor’s name and phone number. The production Node.js preview rejected direct download attempts, blank names and invalid numbers. Valid Indian and international examples returned the exact supplied PDF. The server discards the form details after validation. The production build, all 12 integration tests and the Astro checks passed.

The approved T-03 gallery is now used on all five product pages. Each gallery has four images, arrow controls, touch navigation and an image counter. Removed the old thumbnail lists and visible slide captions. The production build and all 12 integration tests pass, and Astro reports zero diagnostics. All five local galleries and their 15 application images load successfully.

## T-03 arrow-and-swipe gallery pilot 14 December 2026

- Replaced only T-03's thumbnail list with a four-image sliding gallery. Added yellow/black 44 px arrow buttons, a compact counter, captions and accessible slide announcements. Native horizontal scrolling and CSS snap points support mobile swipes while preserving vertical page scrolling. Keyboard arrows/Home/End, disabled end controls, resize handling and reduced-motion behavior are supported. There is no autoplay. All images, product data and the other four thumbnail galleries remain unchanged; rollout awaits user approval.
- Production build passes. All 12 integration tests pass, including rapid arrow clicks, boundaries, keyboard input, simulated native swipe positions, resize alignment and reduced motion. Astro/TypeScript reports zero errors, warnings or hints across 35 files. All nine local pages and eighteen checked image responses return HTTP 200.
- Reviewed T-03 in Chrome: the Next arrow changes the slide and caption, and the thumbnail list is absent. Inspected the 390 px mobile layout in Chrome device emulation and performed a touch drag that advanced to the finished-floor slide with its counter and end-control state updated. Restored desktop view and the initial packaging slide for review. This is browser emulation, not a physical-device test.
- Synced both local Render source copies and refreshed the upload ZIP. No commit or push performed.

## Screenshot coverage and packaging data 13 December 2026

- Matched the supplied product screenshots: Block Jointer coverage is Approx. 100–160 sq. ft. at 3 mm thickness, now included in its Product characteristics table; Ready Mix Plaster retains Approx. 17–20 sq. ft./40kg at 10–12 mm; T-01, T-02 and T-03 retain Approx. 45–55 sq ft at 3–4 mm thickness and Approx. 25–30 sq ft at 6–7 mm thickness. Updated Block Jointer's internal coverage metadata too.
- Packaging now displays Pack size and Shelf life for each product: Block Jointer and Ready Mix Plaster 40 kg / 6 months; all three adhesives 20 kg / 12 months. Added the screenshot's manufacture/unopened-pack/dry-storage context under shelf life and kept existing storage guidance. Coverage remains in the tables. Packaging facts wrap on narrow screens.
- Production build and all 11 integration tests pass. Tests check all five pack-size/shelf-life pairs, the updated Block Jointer coverage, existing plaster/tile coverage, and the shelf-life context. Astro/TypeScript reports zero errors, warnings or hints across 34 files. All nine local pages and eighteen checked images return HTTP 200. Native browser visual inspection could not proceed because the foreground window did not report a process id; no browser layout claim is made for this change.
- Synced both local Render source copies and refreshed the upload ZIP. Product images and galleries are unchanged. No commit or push performed.

## Approved product galleries 13 December 2026

- Added all fifteen approved individual images unchanged to src/assets/product-applications/ and assigned three to each matching product using src/data/product-application-images.ts. Each gallery retains its product bag and now has four working thumbnails. The first approved image also replaces the How to use photo. Kept product content, specifications, benefit icons, homepage/category imagery and the existing responsive two-column thumbnail layout.
- Production build and all 11 integration tests pass. Gallery checks verify each product's three filenames, all fifteen distinct URLs, thumbnail selection, alt text/captions, and restoration of the bag view. Astro/TypeScript reports zero errors, warnings or hints across 34 files. All nine local pages and eighteen checked images (fifteen product photos, hero and two logos) return HTTP 200.
- The preview initially had no running server and was restarted. Rechecked the homepage and T-03 after the reported local issue; both responded successfully. Opened T-03 in Chrome, switched to Stone tile laying and visually confirmed the photo, four thumbnails, product copy and buttons load correctly. No new mobile-browser inspection was performed. Requested a fresh in-app preview URL; the Codex open action returned queued.
- Synced both local Render source copies and refreshed the upload ZIP. No commit or push performed.

## T-03 Efficient benefit 30 November 2026

- Replaced T-03's Low Shrinkage benefit with Efficient in the same position. Reused the shared clock/stopwatch icon used by the homepage Efficient pillar, preserving the product card's yellow circle and black icon styling. Other products and benefits are unchanged.
- Production build and all 11 integration tests pass. Astro/TypeScript reports zero errors, warnings or hints across 33 files. Verified the generated Efficient card contains the shared stopwatch SVG path. Refreshed both local Render copies and the upload ZIP; no commit or push performed.

## T-03 plural benefit label 30 November 2026

- Changed only T-03's benefit label from For Stone & Tile to For Stones & Tiles. Its icon, position and other product content are unchanged.
- Production build and all 11 integration tests pass with the updated existing label assertion. Refreshed both local Render copies and the upload ZIP; no commit or push performed.

## Matching adhesive coverage icons 30 November 2026

- Added a native SVG area-coverage symbol: four outer corners surrounding a tiled square. Good Coverage uses this same icon on T-01, T-02 and T-03, keeping the yellow circle, black strokes and card layout. It differs from the layered icons used for other benefits. All three pages retain their six benefit cards, and T-03 retains the requested For Stone & Tile label.
- Production build and all 11 integration tests pass. Astro/TypeScript reports zero errors, warnings or hints across 33 files. Verified the generated Good Coverage cards on all three routes use the matching new SVG paths. Refreshed both local Render copies and the upload ZIP; no commit or push performed.

## T-02 coverage benefit 30 November 2026

- Replaced T-02's Water Resistant benefit with Good Coverage. Preserved its position and the other five benefit labels. Production build and all 11 integration tests pass with the updated existing label assertion. Synced both local Render copies; no commit or push performed.

## T-01 and T-03 coverage benefits 30 November 2026

- Confirmed T-01 already shows Good Coverage with the layered icon from the supplied reference. Replaced T-03's Water Resistant benefit and droplet with Good Coverage and the matching layered icon. Renamed T-03's For Stone & Vitrified Tiles benefit to For Stone & Tile. Card styling, order, other benefits and T-02 are unchanged.
- Production build and all 11 integration tests pass. Updated the existing T-03 benefit-label expectation. Both local Render copies and the upload ZIP are refreshed; no commit or push performed for this change.

## Hero background replacement 30 November 2026

- Replaced the pale rough wall in the homepage composite with the user's supplied tile-and-trowel background. Visually inspected the edited image: the five bags retain their arrangement and the broad concrete platform remains. Saved the result as src/assets/hero-all-products-dark.png; the previous approved asset is preserved. Both images are 1672 by 941 pixels. Built-in image-generation prompt/provenance is recorded in ../designs/asset-generation/hero-dark-background-2026-11-30.json.
- Homepage and shared social-image imports use the new asset. Hero CSS, content, responsive layout and animation are unchanged; baseline checks also confirm product data and the hero description are unchanged. Existing build/live-preview assertions require the new image URL.
- Production build and all 11 integration tests pass. Astro/TypeScript reports zero errors, warnings or hints across 33 files. All nine local pages and eight checked image responses return HTTP 200, including the new hero. The generated image was visually inspected; no new browser screenshot inspection was performed for this background-only change.
- Updated both local Render source copies and refreshed the upload ZIP. No commit or push performed.

## T-02 benefit card order 30 November 2026

- Moved the complete High Bond Strength card to first position and Non-Skid Formula to second, keeping each original icon with its label. The other four T-02 benefits and all other products are unchanged.
- Production build and all 11 integration tests pass. Existing benefit-order assertions reflect the new order; checked the generated first two cards for their matching SVG icons. Updated local Render source/package copies without committing or pushing.

## T-02 icon swap undone 30 November 2026

- Restored the original T-02 assignments: textured tile for Non-Skid Formula and joined layers for High Bond Strength. Card order, labels, styling and other product data are unchanged.
- Production build passes. Verified both restored SVG paths in the first two generated T-02 benefit cards, with all six cards retained. Updated local Render source/package copies; no commit or push performed for this undo.

## T-02 benefit icon swap 30 November 2026

- Swapped only the glyph assignments for T-02's Non-Skid Formula and High Bond Strength cards. Non-Skid Formula now uses the joined-layer symbol; High Bond Strength uses the textured tile symbol. Preserved labels, card order, yellow/black styling and all other product icons/content.
- Production build passes. Verified the first two T-02 benefit cards in generated HTML contain the swapped SVG paths with their original labels and that all six benefit cards remain. Updated local Render source/package copies without committing or pushing.

## T-03 distinct adhesive-combing photo 30 November 2026

- Replaced T-03's tile-placement photo with a new close-up of one gray-gloved hand combing adhesive onto a vertical wall using a black-handled notched trowel beside a large gray stone tile. This differs from T-01's wooden-handled floor scene and T-02's yellow-handled scene. No full person is shown. The shared photo updates T-03's gallery and application section; other product images, labels, layout and technical data remain unchanged.
- Saved src/assets/t03-adhesive-combing.png with a fresh image URL and retained the previous photo as an unused source. Prompt/provenance for the built-in image-generation result is in ../designs/asset-generation/t03-trowel-application-2026-11-30.json. Inspected the generated photo for distinct composition and hands-only framing.
- Production build and all 11 integration tests pass. Astro/TypeScript reports zero errors, warnings or hints across 33 files. All nine local pages and eight checked image responses return HTTP 200, including the new T-03 image URL. Updated local Render source/package copies without committing or pushing.

## T-01 adhesive-combing application photo 30 November 2026

- Replaced T-01's tile-placement photo with a distinct adhesive-combing photograph in the same style as T-02: one gray-gloved hand, a wooden-handled notched trowel, pale ceramic tiles and a different camera angle. No full person is visible. Kept T-02's original image unchanged and preserved T-01's Tile Adhesive gallery label, layout, product bag and content. The shared photo updates T-01's gallery and application section.
- Saved the generated asset as src/assets/t01-adhesive-application.png with a unique URL to avoid the old image cache; retained the old source image unused. The built-in image-generation prompt/provenance is in ../designs/asset-generation/t01-trowel-application-2026-11-30.json. Inspected the generated photograph for the requested action, distinct composition and hands-only framing.
- Production build and all 11 integration tests pass. Astro/TypeScript reports zero errors, warnings or hints across 33 files. All nine local pages and eight checked images return HTTP 200, including the new T-01 application URL. Updated local Render source/package copies without committing or pushing.

## Approved all-products homepage hero 30 November 2026

- Applied the exact approved hero preview from designs/previews/hero-all-products-review-2026-11-30.png as src/assets/hero-all-products.png; SHA-256 checks confirm identical bytes. The five bags and requested broad concrete platform now appear as one image. Removed the separate hero bag images, foreground platform and duplicate diagonal overlay. Existing headline, description, pillars, buttons and entrance animation remain. Product page data and original bag assets are unchanged. Shared social-preview imagery uses the approved composite too.
- Desktop contains the full approved image against the right/bottom of the hero. Mobile places its image viewport after the text in normal flow, crops the empty left area and keeps the five bags together. Updated existing homepage/live-preview assertions for one composite instead of separate background, bags and platform. Astro generates four responsive WebP variants, approximately 48–267 KB.
- Production build and all 11 integration tests pass. Astro/TypeScript reports zero errors, warnings or hints across 33 files. Restarted the stopped local preview; all nine content pages and eight checked image responses, including the new hero, return HTTP 200.
- Checked image/font/CSS geometry at 18 widths from 320 to 2560 px: calculated minimum desktop headline-to-bag clearance is 49.4 px, and all five bag bounds remain inside the mobile image viewport. These are geometry checks, not browser measurements. Chrome visual review was blocked because Computer Use could not confidently determine the current browser URL; no further browser inputs were attempted. The approved image itself was visually inspected in the prior preview turn.

## T-03 technical specifications heading 29 November 2026

- Renamed T-03's Working properties table heading and associated caption to Technical specifications. All rows and values remain unchanged.
- Production build and all 11 integration tests pass. Updated the existing T-03 check to verify the new table heading. Synced local Render source/package copies without committing or pushing.

## Adhesive open time 29 November 2026

- Set Open time to Approx. 15–20 minutes at 25°C for T-01, T-02 and T-03 using a shared value. Updated T-02's matching internal quick fact. Reconciled the different old T-03 values in the source and Render copies with the explicitly requested replacement; other product values are unchanged.
- Production build and all 11 integration tests pass. Existing all-product assertions verify the exact Open time value on all three adhesive tables. Synced local Render source/package copies without committing or pushing.

## T-03 setting-time label 29 November 2026

- Renamed T-03's Setting row to Setting time, retaining the Approximately 24 hours value and all other product content.
- Production build and all 11 integration tests pass. Updated the existing T-03 row assertion for the new label. Synced local Render source/package copies without committing or pushing.

## Approximate coverage wording 29 November 2026

- Added Approx. to each adhesive coverage line (45–55 sq ft at 3–4 mm and 25–30 sq ft at 6–7 mm) and Ready Mix Plaster's 17–20 sq. ft./40kg at 10–12 mm coverage. Matching internal quick facts/packaging data inherit the same wording, and Block Jointer's stored 85 to 110 sq.ft. coverage is also prefixed. Coverage numbers, units, thickness conditions and table ordering are unchanged. Coverage remains removed from the Packaging sections.
- Production build and all 11 integration tests pass. Existing all-product checks verify that every rendered numeric coverage line starts with Approx., with exact adhesive line values and retained plaster coverage checked. Updated local Render source/package copies; no Git commit or push performed.

## T-01 one-hour pot life 29 November 2026

- Changed only T-01's pot life to Approx. 1 hour, depending on climate conditions, including its matching internal quick fact. T-02/T-03 remain at approximately 1–2 hours; Block Jointer/Ready Mix Plaster remain at approximately one hour.
- Production build and all 11 integration tests pass. Existing all-product assertions check T-01's new value and the other four products' unchanged ranges. Updated local Render source/package copies without committing or pushing.

## Pot life values across all products 29 November 2026

- Updated Block Jointer and Ready Mix Plaster to Approx. 1 hour, depending on climate conditions. Updated T-01, T-02 and T-03 to Approx. 1–2 hours, depending on climate conditions. Matching internal quick facts use the same ranges and climate condition wording.
- Aligned Ready Mix Plaster's mixing guide with the new approximately one-hour pot life, removing the conflicting 60–90 minute guidance and its obsolete table review note. Other working properties, coverage, packaging and imagery remain unchanged.
- Production build and all 11 integration tests pass. Existing all-product checks verify the exact pot-life value on each of the five pages and the consistent plaster mixing guidance. All nine local pages and 14 checked image responses return HTTP 200.

## T-01 slip-resistance table row removed 29 November 2026

- Removed the Slip resistance row from T-01's specification table. Retained its benefit icon/label, other table values, coverage ordering and TYPE 1 class. Other product pages are unchanged.
- Production build and all 11 integration tests pass. Updated the existing adhesive table checks for absence of the removed row and value, retaining the class assertion. Synced local Render source/package copies only; no Git commit or push was performed, following the user's hold instruction.

## Plaster coverage and T-03 bed row cleanup 29 November 2026

- Ready Mix Plaster now shows only 17–20 sq. ft./40kg at 10–12 mm. Removed its 20–25 sq. ft. at 6–10 mm and 14–16 sq. ft. at 12–15 mm ranges, and updated the corresponding internal coverage value. Coverage remains absent from the Packaging section.
- Removed Recommended bed from T-03's Working properties table. Retained its application instructions and other rows; the table now has eight entries with Coverage second-last and Class last.
- Production build and all 11 integration tests pass. Existing checks verify the remaining plaster coverage, absence of the removed ranges and T-03 row, and preserved table ordering. All nine local pages and 14 checked image responses return HTTP 200.

## Adhesive class and setting labels 29 November 2026

- Changed T-01's Class value from TYPE to TYPE 1 and removed the obsolete incomplete-class note. Removed T-02's Shelf time row. Renamed T-03's Setting / light traffic row to Setting, removed its highlighted setting-time note, and removed Shelf life from that table. Retained the approximately 24-hour setting value and final Class / Type 3 row. Coverage is again second-last on all three adhesive tables. The user's empty third removal item was not interpreted as another change.
- Production build and all 11 integration tests pass. Updated existing checks for TYPE 1, removed shelf rows, the note-free Setting row, nine T-03 table entries and Coverage/Class ordering. Astro/TypeScript reports zero errors, warnings or hints across 33 files. All nine local pages and 14 checked image responses return HTTP 200.

## Icons without human figures 29 November 2026

- Replaced the slipping-person icon used by T-01 Slip Resistance and T-02 Non-Skid Formula with a textured tile/grip symbol. Replaced the flexed-arm strength icon on T-02/T-03 with joined tile layers, and the people icon on About Us with a conversation symbol. Kept existing labels, yellow circles, dark strokes, sizing and card layout. Original product images are unchanged.
- Production build passes. Verified the replacement SVG paths on T-01, T-02, T-03 and About Us, and checked all generated HTML pages for absence of the three removed human-shaped glyphs. All nine local pages and 14 checked image responses return HTTP 200. No new browser visual review was performed.

## Adhesive table cleanup 28 November 2026

- Removed the highlighted Tensile adhesion and Shear adhesion rows from T-01 and T-02, plus the highlighted Slip resistance row from T-02. Retained T-01's unmarked slip-resistance row and the remaining product values.
- Removed T-03's entire Performance targets table and its technical footnote. Within Working properties, removed the water-ratio subnote (4.8–5.4 litres per 20 kg) and Maturing period row, and added Class / Type 3 directly after Shelf life. The mixing guide outside the table remains unchanged. Coverage remains immediately before Shelf life, now third-last because of the new final Class row.
- Production build and all 11 integration tests pass. Existing checks verify removed content, retained T-01 slip data, T-03's single ten-row table, the Class row directly after Shelf life, absence of the water-ratio subnote, and retained mixing instructions. Astro/TypeScript reports zero errors, warnings or hints across 33 files. Restarted the stopped local preview; all nine pages and 14 checked image responses return HTTP 200.

## Ready Mix Plaster coverage by thickness 27 November 2026

- Replaced Ready Mix Plaster's coverage with three lines: 20–25 sq. ft. at 6–10 mm, 17–20 sq. ft. at 10–12 mm, and 14–16 sq. ft. at 12–15 mm. Standardized the supplied sq. fit typo to sq. ft. and retained the existing table position. Updated matching internal coverage data; coverage remains absent from the Packaging section. Other product values remain unchanged.
- Production build and all 11 integration tests pass. Existing Ready Mix Plaster specification checks verify all three supplied coverage/thickness ranges. The shared multiline specification style displays them on separate lines.

## Adhesive coverage by thickness 27 November 2026

- Replaced T-01, T-02 and T-03 coverage with the supplied two ranges: 45–55 sq ft at 3–4 mm thickness and 25–30 sq ft at 6–7 mm thickness. Each specification/working-properties table has exactly one Coverage row, placed second-last. Preserved each table's existing heading and remaining row order. Added line-break styling so the two conditions display separately.
- Corresponding internal adhesive coverage values use the same text to avoid stale ranges. The Packaging sections remain free of coverage; Ready Mix Plaster and Block Jointer data are unchanged.
- Production build and all 11 integration tests pass. Existing all-product checks verify both coverage lines, a single Coverage entry and its second-last position in each adhesive table. Astro/TypeScript reports zero errors, warnings or hints across 33 files. All nine local pages and 14 checked images return HTTP 200.

## T-01 and T-02 reference standard rows removed 27 November 2026

- Removed the Reference standard row from T-01 and Reference standards row from T-02. Other specification rows, product content and T-03 classification data remain unchanged.
- Production build and all 11 integration tests pass. Updated the existing product specification checks to verify these rows and their standard values are absent from the T-01/T-02 tables while the remaining technical values are retained.

## Packaging section without coverage 27 November 2026

- Renamed the shared product section to Packaging and removed its coverage value, icon and thickness note on all five product pages. Retained bag size, storage guidance, product imagery and the yellow Enquire About Supply button. Existing coverage rows in specification tables and internal data remain unchanged; the removed shelf-life fact display was not restored.
- Production build and all 11 integration tests pass. Existing all-product checks verify the Packaging heading, absence of coverage within this section and retained bag sizes. All nine local pages and 14 checked image responses return HTTP 200.

## Grounded homepage product arrangement 27 November 2026

- Reduced the rear Block Jointer and Ready Mix Plaster images from 36% to 30% of the display width (about 17% smaller), lowered their bases and placed them together behind the three adhesive bags. The two rows now share a photographic concrete platform with a rear support; their base positions align with the pictured horizontal surfaces. Tightened bag shadows from a 12 px offset to 2 px to remove the floating appearance. Preserved all five original packaging PNGs, hero copy, separate layout columns and group entrance animation.
- Replaced the gradient/noise CSS plinth with src/assets/hero-concrete-platform.png, a transparent photographic concrete asset generated with the built-in image tool. Prompt/provenance is saved in ../designs/asset-generation/hero-concrete-platform-2026-11-27.json. Added the platform to the existing live-image check and the homepage structure assertions.
- Production build and all 11 integration tests pass. Astro/TypeScript reports zero errors, warnings or hints across 33 files. All nine local content pages and 14 checked image responses return HTTP 200, including the platform and the five supplied hero bags.
- Rechecked font/grid geometry at 18 viewport widths from 320 to 2560 px: heading clearance inside its column remains at least 45.7 px; about 58% of each rear bag remains visible above the front row. Calculated rear/front bag contact points fall on the photographed support surfaces at image y=529/863 px. These are source/image geometry checks, not browser-rendered layout measurements. Chrome visual review was blocked when Computer Use could not confidently determine the browser URL; no further browser inputs were attempted.

## T-03 large-format application photo 27 November 2026

- Replaced T-03's small stone-tile application photo with a generated large-format beige tile being fitted to combed adhesive on a vertical wall. Only gray-gloved hands and cropped wrists are visible. Preserved the existing image layout, gallery controls, captions, category overlay and supplied product bags. The shared T-03 photo is used in its gallery, application section and other existing photo placements.
- Saved the new asset as src/assets/t03-large-format-application.png and updated its import and alt text. The distinct filename avoids reuse of the old browser-cached image URL. Retained the previous photo as an unused source asset. The built-in image-generation prompt and provenance are recorded in ../designs/asset-generation/t03-large-format-tile-2026-11-27.json.
- Production build and all 11 integration tests pass; Astro/TypeScript reports zero errors, warnings or hints across 33 files. All nine local content pages and 13 checked images return HTTP 200, including the new T-03 application URL. Inspected the generated photograph for large tile scale and hands-only framing; no new browser visual review was performed.

## Yellow supply enquiry buttons 27 November 2026

- Changed Enquire About Supply in the shared product packaging section to the existing yellow button style, including dark text, standard padding, hover feedback and keyboard focus styling. Retained each product's enquiry destination and context.
- Production build passes. Verified that all five generated product pages render the supply enquiry link with the shared button and button-yellow classes.

## Block Jointer application introduction removal 27 November 2026

- Removed the remaining How to use introduction paragraph beginning Review the preparation from Block Jointer. The section heading and all three application guides remain unchanged; other product pages already omitted this paragraph.
- Production build passes. Checked the generated Block Jointer HTML for absence of the exact removed sentence and presence of the application heading.

## Block Jointer square-feet coverage 27 November 2026

- Changed Block Jointer's coverage value to 85 to 110 sq.ft., removing the square-metre range and parentheses. Retained its existing joint-thickness note and all other products' coverage values.
- Production build and all 11 integration tests pass. The local Block Jointer page returns HTTP 200 with the updated coverage and without the removed metric range.

## Remaining product coverage values 27 November 2026

- Updated Ready Mix Plaster to 15 to 20 sq. ft., T-01 to 45 to 55 sq. ft., and T-02/T-03 to 40 to 60 sq. ft. Each Packaging & Coverage section now displays bag size and the supplied coverage, following the Block Jointer layout. Updated corresponding specification rows and internal quick facts to avoid conflicting ranges. Preserved bag sizes, storage instructions, other technical values and Block Jointer coverage.
- Production build and all 11 integration tests pass; Astro/TypeScript reports zero errors, warnings or hints across 33 files. Existing checks verify the supplied coverage in packaging and specifications. Restarted the stopped preview and verified HTTP 200 responses with the exact coverage text on all four updated pages.

## Block Jointer coverage update 27 November 2026

- Changed Block Jointer's displayed coverage to 8 to 10 m² (85 to 110 sq.ft.), retaining the existing 3 mm joint-thickness note. Other products and packaging fields are unchanged.
- Production build and all 11 integration tests pass. The local Block Jointer page returns HTTP 200 and includes the exact updated coverage text.

## Adhesive content cleanup and packaging headings 27 November 2026

- Removed the Benefits introduction, How to use introduction and Precautions accordion from T-01, T-02 and T-03. Each adhesive retains its preparation, mixing and installation guides, all six benefits, gallery, technical tables and packaging facts. The Block Jointer application introduction remains unchanged.
- Renamed the packaging heading to Packaging & Coverage on all five product pages. This is a heading change; existing pack sizes, shelf-life displays, coverage values and storage instructions remain as previously configured.
- Production build and all 11 integration tests pass. Existing all-product checks verify the new heading and removed adhesive content; retained technical and packaging values still pass. Astro/TypeScript reports zero errors, warnings or hints across 33 files. All nine local content pages and 13 checked images return HTTP 200.

## Ready Mix Plaster content removals 27 November 2026

- Removed only Ready Mix Plaster's secondary Technical specifications table, the Benefits introduction paragraph, the How to use introduction paragraph, and the Curing accordion shown in the supplied screenshots. Retained the Product characteristics table, all six benefit cards, preparation/mixing/application guides, gallery and packaging content. Other products retain their existing content.
- Production build and all 11 integration tests pass. Updated existing assertions for the removed sections and three remaining Ready Mix Plaster guides, with retained product characteristics and mixing values checked. Astro/TypeScript reports zero errors, warnings or hints across 33 files. All nine local content pages and 13 checked image responses return HTTP 200.

## All product benefit cards 27 November 2026

- Applied the Block Jointer benefit-card treatment to Ready Mix Plaster, T-01, T-02 and T-03: six native line icons on yellow circles, with black card borders and a responsive six/three/two-column grid. Benefit labels and icon subjects follow each supplied PNG reference. Replaced Ready Mix Plaster's benefits table and removed the other products' old three-icon hero strips to avoid duplicate benefits.
- Imported only benefit labels/icon subjects from the new references. Existing product descriptions, technical values, application instructions, packaging and coverage remain unchanged, including Block Jointer's existing coverage section.
- Production build and all 11 integration tests pass. Existing all-product checks now verify each set of six benefits, rendered SVG icons, Benefits navigation, absence of the old table/hero strip, and retained technical data. Astro/TypeScript reports zero errors, warnings or hints across 33 files.
- Restarted the stopped local preview. All nine content pages and 13 checked image responses return HTTP 200. Chrome visual review could not run: Computer Use stopped when it could not confidently determine the current browser URL on Windows. No further browser inputs were attempted; this update has no new browser-rendered visual verification.

## New supplied logo and black benefit borders 26 November 2026

- Changed the six Block Jointer benefit-card borders to black, retaining yellow icon circles and dark symbols. The border override is scoped to Block Jointer.
- Replaced the shared header/footer logo with the supplied new logo.jpeg, including the trademark and Fix Right Build Strong tagline. Kept the JPEG bytes unchanged and used a CSS artwork viewport to hide the large blank canvas and page border. Preserved the white patch's previous 614:176 ratio and responsive widths.
- Visually checked the black card borders and centered header/footer artwork in Chrome. The production build and all 11 tests pass; Astro/TypeScript reports zero errors, warnings or hints across 33 files. All nine content pages and 13 checked image responses, including both new logo instances, return HTTP 200.

## Block Jointer benefit icon colors 26 November 2026

- Changed Block Jointer's six benefit icon circles to the same brand yellow background and dark ink symbols as the yellow buttons. Scoped the color override to Block Jointer's product identifier; the card layout, labels and other product styling are preserved.
- Production build passes. Restarted the stopped local preview and checked Block Jointer and Ready Mix Plaster responses and product identifiers, with all six benefit circles present only on Block Jointer.

## Responsive source and font audit 26 November 2026

- Reviewed the shared header/footer, homepage, catalogue, product details, About and Contact breakpoints. Existing rules provide stacked mobile layouts, a mobile menu, responsive images, wrapping filters and scrollable product navigation/tables.
- Rechecked the hero with the actual Barlow fonts at 18 viewport widths from 320 to 2560 px. Calculated heading clearance is at least 45.7 px and approximately 77% of the rear product bags remains visible above the front row. These are font/CSS calculations, not browser-rendered measurements.
- Improved narrow related-product cards: below 600 px they now use a single column with readable typography and room for the yellow View Product button. Added shrinkable form-grid tracks, labels/controls, card copy and product-layout grid children to reduce intrinsic-width overflow risks.
- Initial internal-browser access was unavailable. After the user's request to continue in Google Chrome, completed native Chrome visual checks using its responsive device toolbar at 320, 390, 768 and 1440 px widths. Reviewed homepage hero/cards, catalogue/filtering, Block Jointer benefits/coverage/related cards/footer, T-03 gallery/actions/technical tables, About content and Contact form across representative sizes. Checked menu opening, product filtering and gallery switching with visible results.
- Related cards and form fields fit the reviewed narrow layouts after the adjustments. Added a scroll offset to the related-products heading so direct anchor navigation clears the sticky product navigation. Chrome viewport emulation is not a test on physical iOS/Android hardware.
- Visually rechecked the corrected heading at 320 px and restored Chrome's normal desktop view after testing. Final production build and all 11 integration tests pass; Astro/TypeScript checks report zero errors, warnings or hints across 33 files.

## Product heading trademark size 26 November 2026

- Reduced the product-title trademark to 40% of the brand prefix font size and raised it to sit near the top of the name, with a small gap. It retains regular weight and upright styling. The proportional rule applies to all five product headings across viewport sizes without changing the brand name or logo artwork.
- Production build and all 11 integration tests pass, including product galleries and branding checks.

## Regular-weight trademark styling 26 November 2026

- Isolated the ™ glyph in product title prefixes and bold brand labels with a shared text component. The mark uses regular-weight, upright Barlow text while the brand retains its original heading weight and style. Plain-text metadata and supplied artwork are preserved.
- Production build and all 11 tests pass. Astro/TypeScript reports zero errors, warnings or hints across 33 files. The live Block Jointer page returns HTTP 200 and includes the separately styled trademark markup.

## UltraFix trademark text 26 November 2026

- Added the typographic ™ symbol to UltraFix and ULTRAFIX mentions throughout page text, product prefixes and descriptions, footer, search heading, enquiry success response, image descriptions, accessible labels, metadata and structured brand names.
- Preserved supplied logo/packaging artwork and technical identifiers, including routes, asset paths and external URLs. Extended the existing all-page checks for trademarked text, footer copyright, page titles and duplicate marks.
- Production build and all 11 integration tests pass. Astro/TypeScript reports zero errors, warnings or hints across 32 files. Restarted the stopped local preview; all nine content pages and 13 checked image responses return HTTP 200.

## Product card button backgrounds 26 November 2026

- Changed homepage Explore Products and catalogue/related View Product actions to the existing yellow button styling, with dark text, rounded corners, hover feedback and keyboard focus outlines. Added compact card sizing and retained each action's destination and card alignment.
- Production build and all 11 integration tests pass. Live HTTP checks confirm three yellow card buttons on the homepage and five on the catalogue, with both pages returning HTTP 200.

## Block Jointer application thickness 26 November 2026

- Updated the Application guide under How to use from a 2–3 mm layer to a 3–6 mm layer, as requested.
- Verified the running Block Jointer page returns HTTP 200, includes the updated application sentence, and omits the previous application sentence.

## Block Jointer benefits introduction 26 November 2026

- Removed the paragraph beginning From material preparation to the finished surface from Block Jointer's Benefits heading. The six icon cards and section heading remain; the paragraph stays on other product pages where the Benefits section is present.
- Production build passes. Live HTTP checks return 200 for Block Jointer and Ready Mix Plaster and confirm the paragraph is absent from Block Jointer but retained on Ready Mix Plaster.

## Block Jointer benefit cards and coverage 26 November 2026

- Replaced the Block Jointer benefits table with the six supplied benefit labels, using circular line icons and a responsive six/three/two-column card grid. Retained its Benefits navigation anchor and the previously removed hero strip stays absent.
- Renamed its packaging section to Packaging & Coverage and replaced the shelf-life display with approximately 24–28 sq. ft. for 3 mm joint thickness. Retained bag size and storage instructions; other product layouts and values are unchanged.
- Updated existing integration checks for the supplied benefit labels, coverage value and joint-thickness condition, absence of shelf life, and retained product content.
- Production build and all 11 integration tests pass. Astro/TypeScript reports zero errors, warnings or hints across 32 files. Local preview checks confirm all nine content pages and 13 checked image responses return HTTP 200.

## Block Jointer section removals 26 November 2026

- Removed the three-icon hero highlights, the five-row Technical specifications table and its comparison note, and the Precautions and curing accordion shown in the client's screenshots. Product characteristics, the other three guides, gallery, packaging and related products remain.
- Added spacing between the description and actions when highlights are absent. Kept the source curing discrepancy in internal review notes instead of a visible note referring to removed guidance. Other products retain their current sections and highlights.
- Updated existing content checks to verify the requested omissions while checking retained characteristics, guides and the other products' icon strips.
- Production build and all 11 integration tests pass. Astro/TypeScript reports zero errors, warnings or hints across 32 files. Restarted the stopped local preview; all nine content pages and 13 checked image responses return HTTP 200.

## T-01 cached image URL correction 22 November 2026

- Investigated the running T-01 page rather than only the source files. The page had the new Tile Adhesive label and alt text, and its raw image bytes matched the selected photo. Downloaded and inspected the optimized response: it also showed the new white ceramic tile photo, but the unchanged URL was served with public, max-age=31536000 and could remain cached in the browser.
- Renamed the image to t01-ceramic-application.png and updated its import, giving the gallery, thumbnail and How to use image fresh URLs. The generated photo's bytes and the supplied packaging artwork are preserved.
- Verified the running page now references the new filename, the optimized image responds with HTTP 200, and its served source matches the selected photo's SHA-256. No references to the prior filename remain in current page/data/script sources. The production build and all 11 integration tests pass.

## T-01 tile imagery and gallery label 22 November 2026

- Changed only the T-01 image-area label to Tile Adhesive through a product-specific gallery label. Category filters and the other products' image labels retain their existing names.
- Replaced the T-01 application photo with a close-up of white glazed ceramic floor tile installation, showing gloved hands only. The shared product photo updates both its application gallery view and How to use image; the supplied packaging artwork is retained.
- Inspected the generated photo for tile appearance, framing and hands-only composition. Astro/TypeScript reports zero errors, warnings or hints across 32 files; the production build and all 11 integration tests pass. Local checks confirm nine content pages and 13 checked image responses return HTTP 200.

## About Us sentence removal 22 November 2026

- Removed the sentence identifying UltraFix as a brand of Skylark Associates from the About Us introduction and its search and social-sharing descriptions. The independent-brand paragraph and remaining introduction copy are preserved.
- The production build and all 11 integration tests pass. Local checks confirm nine content pages and 13 checked image responses return HTTP 200.

## Restrained website animation 22 November 2026

- Refined the existing GSAP entrance sequence to 500 ms text reveals with 55 ms staggering and a separate 700 ms product display entrance. The homepage product arrangement moves as a group; gallery imagery uses the same restrained entrance on all product pages.
- Added one-time reveals to the homepage advantages, catalogue and related-product grids, product specification introductions and packaging content. Desktop card groups use at most 180 ms of stagger; mobile uses shorter travel with no row delay. Technical tables and installation instructions remain immediately available.
- Added animated navigation underlines and a 2 px button lift for precise hover pointers. Normalized homepage and About card lifts to 4 px. Existing reduced-motion support disables entrance effects, removes card movement and uses immediate transitions. No new dependencies, looping effects or parallax were added.
- Astro/TypeScript reports zero errors, warnings or hints across 32 files. The production build and all 11 integration tests pass, covering navigation, search, filtering, galleries, forms and the footer year. Local checks confirm nine content pages and 13 checked image responses return HTTP 200. Visual browser review remains unavailable through the internal browser connection; these results verify compilation, behavior and served assets rather than visual animation quality.

## Centered footer and packaging heading 22 November 2026

- Combined copyright and brand attribution into one centered paragraph. The desktop grid keeps the text centered independently of the Back to top link, with natural text wrapping and a centered Back to top link at narrower widths.
- Changed the text beside the footer logo to Built for Modern Construction. Preserved the automatic year and the external company link behavior.
- Replaced Pack it right / Store it right with Packaging & Storage in the shared template for all five product pages.
- Astro/TypeScript reports zero errors, warnings or hints across 32 files; the production build and all 11 integration tests pass. Local checks confirm nine content pages and 13 checked image responses return HTTP 200. Internal browser access returned Browser is not available: iab, so browser visual verification was unavailable.

## Footer copyright and automatic year 22 November 2026

- Added the requested copyright and bold brand attribution to the shared footer. Skylark Associates links to `https://www.skylarkgroup.co/` with `target="_blank"` and `rel="noopener noreferrer"`.
- The build renders its current year as fallback. Browser code refreshes the year on load, schedules the New Year change with a capped daily timer, and refreshes on focus, page restoration and visibility changes.
- Added a behavioral check for correcting cached 1999 markup, transitioning from 2030 to 2031 on an open page, and refreshing to 2032 after focus returns. Existing all-page footer assertions now cover the requested copyright and attribution.
- Corrected the About page relationship sentence to UltraFix is a brand of Skylark Associates. The same correction flows to its description, Open Graph and Twitter metadata; the independent-brand paragraph remains below it.
- Astro/TypeScript check passed across 32 files with zero errors, warnings or hints. Production build and all 11 integration tests pass, including the year rollover check. Live preview checks confirm nine content pages and all 13 checked image responses return HTTP 200.

## About Us brand relationship 22 November 2026

- Added the supplied two-paragraph statement to the About Us introduction, with UltraFix emphasized in the first paragraph. It identifies the Skylark Group brand relationship, Skylark Associates as operator, and UltraFix's own brand identity, products, services and support.
- The same supplied text feeds the About page's description, Open Graph description and Twitter description through the shared layout. Existing construction-focused introduction text remains below it.
- Verified both rendered paragraphs and all three description meta tags against the supplied wording. Production build and all ten integration tests pass; live checks confirm nine content pages and 13 checked image responses return HTTP 200.

## Catalogue-inspired homepage hero 22 November 2026

- Rebuilt the product arrangement with two larger Block Jointer / Ready Mix Plaster bags behind three smaller adhesive bags, using the individual supplied PNGs. A concrete-style CSS base supports the group; neither reference screenshot is embedded in the website.
- Changed the hero headline to High-Performance Construction Solutions, with a light introductory line and two bold upright lines. Added Built for Modern Construction as the eyebrow and changed the three hero labels to Reliable, Durable and Efficient with matching existing icons.
- The hero description and product descriptions are preserved. The synchronization guard compares the original hero description markup and product-data hash before updating deployment copies.
- Measured the actual Barlow fonts and CSS geometry at 18 viewport widths from 320 to 2560 px. Both heading lines and the lead fit their copy column with at least 45.7 px internal clearance; approximately 77% of each rear bag remains visible above the front row. These are font/layout calculations, not browser-render measurements.
- Astro/TypeScript check: 32 files with zero errors, warnings or hints. Production build and all ten integration tests pass. Live checks confirm nine content pages and all 13 checked image requests return HTTP 200. Internal browser control returned `Browser is not available: iab`, so a visual browser layout check could not be completed.

## Reference descriptions and product icon highlights 22 November 2026

- Replaced all five shared product summaries with the supplied reference image's descriptions. Catalogue cards, related products, page metadata and structured descriptions use the same copy. Homepage Block Jointer and Ready Mix Plaster copy is also aligned.
- Replaced the hero tick-mark lists with three circular line-icon highlights per product, using the reference labels. Added chain, crack, trowel, waves, tile grid, badge, non-skid, weight and stone-texture icons to the existing SVG icon system.
- The compact strip sits beneath the product description and above the enquiry/brochure actions. Three equal columns, dividers, proportional circles and 14 px labels support desktop and mobile. The former numerical facts strip stays removed.
- Rendered and inspected a contact sheet of all 15 highlights from the actual SVG paths and product labels. Astro/TypeScript checks report zero errors, warnings or hints across 32 files. Production build and all ten existing integration tests pass; live checks confirm nine content pages and 13 checked image responses return HTTP 200. The icon contact sheet is asset QA, not a visual browser layout test.

## Removed product quick-facts strip 22 November 2026

- Removed the four-column facts strip from all five product detail pages and deleted its desktop, tablet and mobile styles.
- Section navigation now follows the product hero directly. Reduced the hero's bottom padding to 40 px on desktop and 28 px on mobile to balance the spacing.
- Updated the existing product-content assertions to require the strip to be absent. Specification, packaging and application coverage remain part of those checks.
- Production build and all ten integration tests pass, including absence of the strip on all five product pages. Live checks confirm nine content pages and all 13 checked image requests return HTTP 200.

## Product layout and photography feedback 22 November 2026

- Raised the rear Block Jointer and Ready Mix Plaster packs from 29% to 42% of display height. Increased the display height with a 1.28 aspect ratio to contain the raised row and preserve the mobile text-to-display gap.
- Removed Find the Right Solution from the catalogue. Homepage range images, Explore Products links and header category links now target the matching filtered products at `#product-range`. Legacy category hash URLs remain supported.
- Removed Overview and its navigation item from all five product pages. Active-section restoration now uses the first remaining section, Benefits or Specifications.
- Generated three distinct application photographs with the built-in image tool. Inspected the results for the requested hands-only composition: T-01 ceramic tile alignment, T-02 adhesive combing and T-03 natural stone wall setting. Each is used in its product gallery and How to use section. Supplied bag artwork remains unchanged.
- Updated the existing integration checks for category navigation, removed sections, section restoration and distinct application images. The live preview checker now requests all five product application images as well as the homepage banner and logo assets.
- Astro/TypeScript check: 32 files, zero errors, warnings or hints. Production build and all ten integration tests pass. Live checks confirm nine content pages and 13 image responses (six banner, two logo and five application images) return HTTP 200. The local preview had stopped and was restarted for review.
- All five source application photographs were inspected for hands/work-surface framing. The browser-control inventory exposed no internal preview browser, so a visual browser layout check could not be completed. Build, DOM interaction and live HTTP checks do not measure rendered layout.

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
