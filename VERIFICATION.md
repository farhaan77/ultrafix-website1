# Website verification

## Passed

- Astro/TypeScript check: 28 files, zero errors, warnings or hints.
- Production build: ten HTML pages, including the custom 404, plus robots.txt and sitemap.xml. All images are local and optimized into responsive WebP variants; fonts are self-hosted.
- Static integration: one h1 per page; unique titles; description and social metadata; valid JSON-LD; no duplicate IDs; valid internal routes and fragment links; all images, responsive variants and preloaded fonts exist.
- Shared navigation: menu state, navigation closing, Escape and focus restoration; product search filtering and valid detail-page links.
- Catalogue: all/category filters, product counts, pressed states, incoming category links and browser-history state restoration.
- All five product pages: gallery source updates, thumbnail states, keyboard tabs, one visible panel and product-specific enquiry links.
- Enquiry preview: URL product/type preselection, required and whitespace validation, safe text rendering, editing and zero outgoing requests.
- Configured form transport: mocked error, retry, success, disabled controls while pending, duplicate-submit prevention, retained input on failure and reset after success. No real messages were sent during testing.
- Honeypot rejection before submission.
- Seven integration tests pass against the production build.
- HTTP checks: all nine content routes, robots.txt and sitemap.xml return 200. An unknown route returns the custom 404 with status 404.
- Common JavaScript bundle: approximately 45 KB gzip. Shared CSS is approximately 8 KB gzip, with inner-page CSS approximately 4 KB gzip and About/Contact CSS approximately 3 KB gzip. These are file-size checks, not real-device performance measurements.

## Remaining coverage

No supported browser integration is available in this session. Desktop/tablet/mobile visual review, native focus trapping, touch behavior, animation timing, cross-browser layout and real-device performance have not been verified in a browser. Responsive styles, keyboard behavior and reduced-motion handling are implemented; the DOM tests do not claim to validate rendering.

## Delivery scope

The user requested local client review with placeholder business information. Real contact details, technical documents, public hosting, domain configuration and actual enquiry delivery remain configurable for the later public launch. No public deployment was performed.

## Render deployment package

The source package includes `render.yaml`, `.node-version` and `RENDER-DEPLOYMENT.md` for a Render Static Site. A build with a simulated `RENDER_EXTERNAL_URL` verifies automatic hosted canonical, social-image and sitemap URLs, with all seven integration tests passing. Linux optional native dependencies are recorded in the lockfile. The generated YAML parses successfully and matches the intended static build settings. Deployment to an actual Render account has not been performed.
