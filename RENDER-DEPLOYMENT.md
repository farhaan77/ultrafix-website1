# Deploy the UltraFix client preview on Render

## 1. Upload the extracted project to GitHub

Extract `UltraFix-Render-Upload.zip`. Create a GitHub repository and upload the extracted contents, preserving the `src`, `public` and `scripts` folders.

The repository root must contain `package.json`, `package-lock.json`, `astro.config.mjs` and `render.yaml`. Upload the contents of the archive, rather than the ZIP itself or an additional wrapper folder.

All required photographs, product packaging, code and configuration are included. Build output, installed dependencies, local caches and private environment files are excluded. Render installs dependencies and creates the optimized website from these source files.

## 2. Create a Render Static Site

In the Render Dashboard, select **New > Static Site**, connect the GitHub repository and use these settings:

| Setting | Value |
| --- | --- |
| Name | `ultrafix-client-preview` or another available name |
| Branch | Your uploaded branch, usually `main` |
| Root Directory | Leave blank |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |
| Node.js | 24, selected by the included `.node-version` file |
| Start Command | Not required for a Static Site |

Under Environment, set `PUBLIC_INDEX_SITE=false` for the client preview. You can also set `SKIP_INSTALL_DEPS=true`; the build command already installs the locked dependencies.

Click **Deploy Static Site**. When the deploy succeeds, open the HTTPS `onrender.com` address shown by Render and share that address with the client. This hosted address works independently of your computer and local preview terminal.

## Optional: use the included Blueprint

Instead of manually creating the Static Site, select **New > Blueprint**, connect the same repository and use `render.yaml`. It declares the static build settings, Node version, automatic deployment on commits and asset caching.

Use one setup method for this website; there is no need to create both services.

## Client-preview behavior

- All pages, product filters, galleries, section links, expandable application guides, search and animations are included.
- Business phone, email and address remain placeholders.
- The Contact form sends enquiries through Web3Forms. Set `PUBLIC_ENQUIRY_PREVIEW=true` for a build that previews submissions locally.
- The preview is excluded from search indexing with metadata and robots rules. This is a shareable website, not a password-protected service.
- The site automatically uses Render's `RENDER_EXTERNAL_URL` for hosted metadata and sitemap URLs. No localhost URL needs to be entered in Render.
- Do not add a catch-all rewrite to `/index.html`. Astro builds separate HTML pages for the product, About and Contact routes.

## After client feedback

Update the same source repository and push the changes. With auto-deploy enabled, Render rebuilds the site from that branch. Once business details and an enquiry service are confirmed, use the environment variables described in `.env.example`. A custom domain can override the automatic Render address with `PUBLIC_SITE_URL`.

## Troubleshooting

- If Render cannot find `package.json`, check that the project files are at the repository root and Root Directory is blank.
- If you intentionally place all project files in a `website` subfolder, set Root Directory to `website`; keep Publish Directory as `dist`.
- If a build uses an older Node version, set `NODE_VERSION=24` in the Render environment settings and deploy again.
- Use the Static Site service type. Running `npm run dev` as a Render Web Service is unnecessary for this project.

Official references: [Deploy Astro on Render](https://render.com/docs/deploy-astro), [Static Sites](https://render.com/docs/static-sites), [Node.js versions](https://render.com/docs/node-version), [Blueprint reference](https://render.com/docs/blueprint-spec).
