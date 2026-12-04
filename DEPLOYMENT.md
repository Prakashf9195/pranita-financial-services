# Deployment — Pranita Financial Services

1. Upload the extracted project files to the root of the GitHub repository (not the ZIP file).
2. In Cloudflare, create a Pages project and connect the GitHub repository.
3. Select the `main` production branch.
4. Choose `Next.js (Static HTML Export)` as the framework preset.
5. Set build command to `npx next build`.
6. Set build output directory to `out`.
7. Deploy and open the `pages.dev` URL shown by Cloudflare.

The website is configured for static export (`output: 'export'`). It does not currently have a working backend. Google Apps Script, Google Sheets, Google Docs import and secure publishing integration will be added in later development steps.

After the first deployment, update the base URL in `app/sitemap.ts` and `app/robots.ts` if Cloudflare assigns a different project URL, then commit and deploy again.
