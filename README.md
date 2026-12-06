# SmartCalc Hub

**Smart tools. Better decisions.**

Responsive, static-first website for finance, business, salary and e-commerce calculators.

## Included
- 52 interactive tools: 51 formula-based calculators across four categories plus a dedicated currency converter.
- Crawlable landing pages for all 51 formula calculators.
- Static homepage links so the calculator catalogue remains discoverable without JavaScript.
- Search, category browsing, recently used tools, calculation breakdowns and copyable results.
- 11 interface languages: English, Russian, Mandarin Chinese, Hindi, Spanish, Arabic, French, Bengali, Portuguese, Indonesian and Urdu.
- Locale-aware number, currency and date formatting, with 25 display currencies.
- Currency converter using Frankfurter reference exchange rates, with a 15-minute browser-session cache and a reference date.
- About, Contact, Privacy and Terms pages, sitemap, robots.txt and a basic security-header configuration file.

## Hosting and deployment
The only target hosting platform for this project is **RelaxDev**. This is a multi-file static HTML/CSS/JavaScript site with calculator pages and shared assets; do not upload only `index.html`, because that would omit the rest of the site.

Recommended RelaxDev setup:
1. Connect the GitHub account in the RelaxDev profile.
2. Create a project and select repository `goshbenrozhnov-web/smart-business-calculators`.
3. Select production branch `main`.
4. Leave stack detection enabled. The project should be detected as static HTML; if the panel asks for manual settings, choose HTML with no build command and the repository root as the site directory.
5. Deploy from the RelaxDev panel. After Git is connected, pushes to the configured branch should trigger new deployments.
6. Check the deployment log and open the HTTPS project domain.

The canonical domain currently configured in the source is `https://smart-business-calculators.relaxdev.ru/`. Keep the project name/domain aligned with this address, or update all canonical tags, Open Graph URLs, `robots.txt` and `sitemap.xml` together if the RelaxDev domain changes.

Do not configure Netlify or Cloudflare Pages for this project. Do not add deployment files for another provider. The GitHub repository contains source code and tests; it does not prove that the RelaxDev project is currently connected or deployed.

## Contact page
The contact page currently displays a notice that submissions are unavailable. No form provider or server-side submission endpoint is configured. Before enabling feedback collection, connect and test a form endpoint that is supported by the chosen RelaxDev setup, then update the Contact page and Privacy Policy to describe the actual data flow.

## Domain changes
If the public domain changes, update canonical links, Open Graph URLs, structured data, `robots.txt`, `sitemap.xml` and the Yandex Webmaster verification method to match the final domain. Keep one verified primary domain and avoid submitting an obsolete hosting-provider subdomain for indexing.

## Analytics and advertising
The shared localization bundle loads Yandex.Metrika (counter ID `114902439`) and Yandex Advertising Network automatic placement (publisher page ID `20595230`). The homepage also contains an ad placement slot. The Privacy Policy describes these integrations. Review consent requirements and regional rules before enabling analytics or personalized advertising for visitors.

The `ads.txt` file contains the current publisher and reseller declarations. Keep it aligned with the advertising accounts actually authorized for the site.

## Before commercial launch
1. Add the site operator's legal identity and a monitored privacy contact channel.
2. Review the Privacy Policy and Terms for the operator's country and target markets.
3. Configure consent management where required before analytics or advertising technologies run.
4. Test all calculator formulas and exchange-rate failure states on the production domain.
5. Verify Yandex ownership on the final RelaxDev domain and submit the matching sitemap.
6. Confirm the hosting provider's cache, custom-domain, HTTPS and security-header behavior.

## Calculation scope
Tools use simplified assumptions and provide informational estimates. Tax, payroll, VAT, mortgage, loan and investment rules vary by jurisdiction. Results are not financial, tax, legal, accounting or investment advice.

## Structure
- `index.html` — homepage and interactive calculator experience
- `app.js` — calculator catalogue, inputs and formulas
- `currency-converter.html` / `currency-converter.js` — reference-rate currency converter
- `i18n.js` — interface translations, language selector and Yandex integrations
- `styles.css` — visual system and responsive layout
- `calculators/` — calculator landing pages and directory
- `guides/` — educational articles
- `contact.html` — contact information and current form-availability notice
- `_headers` — host-specific header rules; only effective if the hosting platform supports this convention
- `robots.txt`, `sitemap.xml`, `ads.txt` — crawler and advertising metadata

No open-source license is included. All rights reserved by the project owner unless a separate license is published.
