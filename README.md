# Pranita Financial Services — Public Website (Phase 1)

A responsive public website built with Next.js and configured for static export to Cloudflare Pages. It includes Home, Services, About, Contact, a Blog listing and three starter educational article pages.

## Current website features
- Corporate-style responsive design
- Services: Mutual Funds, Bonds & NCDs, PMS & AIF, Financial Planning, Portfolio Review and NPS
- Blog landing page with starter categories and article cards
- Static article detail pages with page-specific metadata
- Sitemap and robots routes
- Enquiry form placeholder (backend connection is not yet implemented)
- Investment-risk and general-information disclosures

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To create the static production export:

```bash
npm run build
```

The deployable website is generated in `out/`.

## Cloudflare Pages deployment

- GitHub repository root: `/`
- Framework preset: `Next.js (Static HTML Export)`
- Production branch: `main`
- Build command: `npx next build`
- Build output directory: `out`

Cloudflare Pages will provide a public `*.pages.dev` address. The sitemap and robots routes currently use the planned address `https://pranita-financial-services.pages.dev`; update these if the actual Pages project name differs.

## Blog publishing plan

The three articles in `lib/blog.ts` are starter editorial examples. The later Google Docs + Apps Script workflow will replace or extend this data and generate static article pages during publishing. The public site should not call Google Sheets or Apps Script on every article view.

## Not yet implemented

- Google Docs folder scanning and import
- Apps Script backend and Google Sheets database
- Admin authentication and dashboard
- Enquiry storage and email notifications
- Automated GitHub/Cloudflare publishing
- Real featured-image upload pipeline

Do not collect PAN, Aadhaar, account numbers, passwords or other sensitive KYC/financial information through the public enquiry form. Verify business identity, contact information, regulatory permissions and all legal disclosures before public launch.
