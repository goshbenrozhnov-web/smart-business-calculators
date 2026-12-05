# SmartCalc Hub

**Smart tools. Better decisions.**

A responsive static website for free finance, business, salary and e-commerce calculators.

## Included
- 51 interactive calculators across four categories
- 51 individual calculator landing pages with unique metadata, formulas, related-tool links and SoftwareApplication structured data
- A crawlable directory linking all calculator pages
- Search, popular tools, category browsing, recently used tools and responsive calculator dialogs
- Client-side calculations, breakdowns, copyable results and selectable display currency (no FX conversion)
- About, contact, privacy and terms pages
- Three educational guides with direct calculator links
- Mobile navigation, keyboard shortcut (Ctrl/Cmd + K), reduced-motion support and accessible labels
- No framework, build step, account system or server-side runtime dependency

## Local preview
Open `index.html` in a modern browser or serve the directory with any static HTTP server.

## Netlify deployment
- Build command: leave empty
- Publish directory: `.`
- Production branch: `main`

## Before launch
1. Configure the production domain, then add canonical URLs, final Open Graph URLs and a domain-specific `sitemap.xml`.
2. Replace the contact-page placeholder with a monitored business email.
3. Review the privacy policy and terms against the actual operator, hosting, analytics, advertising, consent tools and target jurisdictions.
4. Configure consent management where required before activating non-essential tracking or personalized advertising.
5. Test every calculator against independently verified examples and relevant local rules.
6. Add original, useful editorial content and apply to an ad network only when the site is ready. Approval and revenue are not guaranteed.

## Calculation scope
Currency is currently displayed in USD. Tax, payroll, VAT, mortgage, loan and investment tools use simplified assumptions and are not jurisdiction-specific professional calculators. Results are informational estimates, not financial, tax, legal or accounting advice.

## Structure
- `index.html` — homepage and calculator experience
- `styles.css` — visual system and responsive layout
- `app.js` — calculator catalogue, inputs and formulas
- `guides/` — educational articles
- `about.html`, `contact.html`, `privacy.html`, `terms.html` — information and trust pages

## License
No open-source license has been added. All rights reserved by the project owner unless a separate license is published.
