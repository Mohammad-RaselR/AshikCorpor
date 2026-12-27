# ASHIK ASSOCIATES — Real Estate & Property Advisory Website

Static production website for **ASHIK ASSOCIATES**, incorporated under the Companies Act (Act XVIII) of 1994 (`Reg. No. C-187926/2022`), headquartered at `53/1 West Jatrabari, Dhaka 1204, Bangladesh`.

## Files

- `index.html` — Primary corporate showcase, real estate service pillars, filterable property portfolio, interactive BDT installment & yield estimator, 4-stage land/JV verification stepper, statutory registration ledger, and consultation brief form.
- `privacy.html` — Corporate privacy policy.
- `terms.html` — Terms of use and property disclosures.
- `styles/main.css` — Deep Emerald, Warm Limestone Ivory, and Heritage Brass design system with responsive breakpoints and print stylesheet.
- `scripts/main.js` — Vanilla ES6+ interactivity (portfolio category filter, BDT EMI/yield calculator, 4-stage process stepper, statutory modal, Dhaka BST clock, inquiry validation & brief preparation).
- `assets/` — Emerald & gold architectural SVG brand mark and favicon.

## Pre-Deployment Checklist

1. Update `SITE_CONFIG.contactEmail` (and optionally `SITE_CONFIG.formEndpoint`) inside `scripts/main.js` and the fallback links across the HTML files.
2. Replace domain placeholders inside `sitemap.xml` before publishing.
