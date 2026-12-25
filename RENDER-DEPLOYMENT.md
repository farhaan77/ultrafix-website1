# Deploy the UltraFix client preview on Render

## 1. Upload the extracted project to GitHub

Extract `UltraFix-Render-Upload.zip`. Create a GitHub repository and upload the extracted contents, preserving the `src`, `public` and `scripts` folders.

The repository root must contain `package.json`, `package-lock.json`, `astro.config.mjs` and `render.yaml`. Upload the contents of the archive, rather than the ZIP itself or an additional wrapper folder.

All required photographs, product packaging, code and configuration are included. Build output, installed dependencies, local caches and private environment files are excluded. Render installs dependencies and creates the optimized website from these source files.

## 2. Create a Render Web Service

Select **New > Web Service** in Render and connect the GitHub repository. The brochure needs a Node.js service to validate submissions and return the PDF. Existing Render Static Sites need a separate Web Service before switching the live address.

| Setting | Value |
| --- | --- |
| Name | `ultrafix-web` or another available name |
| Branch | Your uploaded branch, usually `main` |
| Root Directory | Leave blank |
| Build Command | `npm ci && npm run build` |
| Node.js | 24, selected by the included `.node-version` file |
| Start Command | `npm start` |

Under Environment, set `HOST=0.0.0.0` and `PUBLIC_INDEX_SITE=false` for the client preview. Render supplies the port. Set `SKIP_INSTALL_DEPS=true` to use the locked dependency install in the build command.

Deploy the Web Service, then open its HTTPS `onrender.com` address. Check the product pages and the brochure form before pointing a custom domain to the new service.

## Optional: use the included Blueprint

To create the Web Service from configuration, select **New > Blueprint** and connect the repository. `render.yaml` declares the Node.js runtime, build and start commands, and deployment behavior.

Use one setup method for this website; there is no need to create both services.

## Client-preview behavior

- All pages, product filters, galleries, section links, expandable application guides, search and animations are included.
- The Contact page shows both phone numbers, an email link, product guidance and the enquiry form.
- The Contact form sends enquiries through Web3Forms. Set `PUBLIC_ENQUIRY_PREVIEW=true` for a build that previews submissions locally.
- The preview is excluded from search indexing with metadata and robots rules.
- The brochure requires a name, valid phone number and marketing consent. The site discards the submitted form data after validation.
- The site automatically uses Render's `RENDER_EXTERNAL_URL` for hosted metadata and sitemap URLs. No localhost URL needs to be entered in Render.
- Do not add a catch-all rewrite to `/index.html`. Astro builds separate HTML pages for the product, About and Contact routes.

## After client feedback

Update the same source repository and push the changes. With auto-deploy enabled, Render rebuilds the site from that branch. Once business details and an enquiry service are confirmed, use the environment variables described in `.env.example`. A custom domain can override the automatic Render address with `PUBLIC_SITE_URL`.

## Troubleshooting

- If Render cannot find `package.json`, check that the project files are at the repository root and Root Directory is blank.
- If the project is in a `website` subfolder, set Root Directory to `website` so the service can locate the brochure.
- If a build uses an older Node version, set `NODE_VERSION=24` in the Render environment settings and deploy again.
- For brochure errors, check the health of the Node.js service and confirm the deployed source includes `private/brochures/ultrafix-brochure.pdf`.

See [Render Web Services](https://render.com/docs/web-services), [Node.js versions](https://render.com/docs/node-version) and the [Blueprint reference](https://render.com/docs/blueprint-spec).
