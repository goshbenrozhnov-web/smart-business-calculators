# SmartCalc Hub

**Smart tools. Better decisions.**

Responsive, static-first site for finance, business, salary and e-commerce calculators.

## Included
- 52 interactive tools: 51 formula-based calculators across four categories plus a dedicated currency converter; all 51 formula calculators have crawlable landing pages.
- Static links to all tools in homepage HTML, so the catalogue remains discoverable without JavaScript.
- Search, category browsing, recently used tools, calculation breakdowns and copyable results.
- 11 language choices: English, Russian, Mandarin Chinese, Hindi, Spanish, Arabic, French, Bengali, Portuguese, Indonesian and Urdu. Russian translations cover the main interface, calculator landing-page instructions and formulas, guides, About, Contact, Privacy and Terms. The other non-English packs currently focus on core interface and calculator controls.
- Locale-aware number, currency and date formatting. Visitors can choose from 25 display currencies, including RUB, USD, EUR, GBP, CNY and INR; the preference is remembered on that device. In the formula calculators, this selector changes display formatting only and does not convert the underlying amounts.
- Dedicated currency converter using Frankfurter reference exchange rates for the same set of 25 popular currencies. Rates are retrieved on demand, cached for 15 minutes per browser session and shown with their reference date. Bank and payment-provider rates may differ. The first visit can follow the browser language (or a site-wide default can be set by changing the `DEFAULT_LANGUAGE` constant in `i18n.js` to `auto` or any supported language code); a visitor's manual choice is remembered on that device.
- Contact page, About, Privacy, Terms, sitemap, robots.txt and basic security headers.

## Cloudflare Pages deployment
The site is static HTML, CSS and JavaScript. Connect the GitHub repository and use:
- Production branch: `main`
- Framework preset: `None`
- Build command: leave blank
- Build output directory: `.`
- Root directory: `/`

The site is served from the repository root. New commits to `main` should trigger production deployments.

## Contact form note
The contact form currently uses Netlify Forms. Cloudflare Pages does not process Netlify Forms submissions. Before relying on the contact form after migration, connect it to a Cloudflare Worker/API endpoint or another form service and test delivery.

## Domain change
The current canonical URLs and sitemap use `https://smart-business-calculators.relaxdev.ru`. When connecting a custom domain, update canonical links, `robots.txt`, `sitemap.xml` and this README to use the new HTTPS domain.

## Before monetization
1. Add the real operator/business identity and a monitored privacy contact channel where required.
2. Review the Privacy Policy and Terms for the operator's country, target markets and actual hosting settings.
3. Configure consent management before activating analytics or personalized advertising where required.
4. Review translations in target markets and extend localized editorial content for the other 9 non-English language packs.
5. Apply to an advertising network only after the site is ready. Approval and revenue are not guaranteed.

## Calculation scope
Tools use simplified assumptions and provide informational estimates. Tax, payroll, VAT, mortgage, loan and investment rules vary by jurisdiction. Results are not financial, tax, legal, accounting or investment advice.

## Structure
- `index.html` — homepage and interactive calculator experience
- `app.js` — calculator catalogue, inputs and formulas
- `currency-converter.html` / `currency-converter.js` — reference-rate currency converter
- `i18n.js` — interface translations, browser-language detection, date/number/currency formatting and language selector
- `styles.css` — visual system and responsive layout
- `calculators/` — calculator landing pages and directory
- `guides/` — educational articles
- `contact.html` / `contact-success.html` — contact form flow (requires a non-Netlify handler on Cloudflare)
- `_headers`, `robots.txt`, `sitemap.xml` — deployment and SEO

No open-source license is included. All rights reserved by the project owner unless a separate license is published.


Cloudflare Pages project: `smartcalc-hub` (production branch: `main`).
