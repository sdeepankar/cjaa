# CJAA – Chandra Juris and Associates

A responsive, bilingual (English and Hindi) static website for GitHub Pages, built with semantic HTML, CSS, and vanilla JavaScript.

## Features

- Responsive desktop, tablet, and mobile layouts
- Light and dark themes, with saved preference and operating-system default on first visit
- English and Hindi content with saved language selection
- Accessible keyboard navigation, skip link, focus states, FAQ disclosures, and reduced-motion support
- Practice areas, service process, court locations, FAQs, contact details, privacy notice, and legal disclaimer
- Direct phone, email, and WhatsApp links
- Search metadata, canonical URL, Open Graph tags, favicon, sitemap, robots file, and branded 404 page
- Static implementation with no build step, server, database, form backend, analytics, or third-party tracking

## Preview locally

Open `index.html` in a browser, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create or open the repository under the GitHub account `sdeepankar` and upload the complete project contents to the repository root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, then save.
4. In the custom domain field, enter `cjaa.in`. The repository's `CNAME` file already contains this domain.
5. Wait for GitHub Pages to publish and for its DNS check and TLS certificate provisioning to complete. Enable **Enforce HTTPS** once the option becomes available.
6. Check both `https://cjaa.in` and `https://www.cjaa.in` after deployment.

The DNS records described for this domain have already passed GitHub's DNS check. Do not replace them unless GitHub Pages reports a specific DNS issue. If deployment fails, confirm that `index.html`, `CNAME`, and the other site files are at the selected branch's root; verify the branch and folder in Pages settings; review the repository's Actions/deployment status; then allow time for DNS and certificate provisioning before retrying HTTPS.

## Contact behavior

The website is static and has no configured form service, so it does not present a fake submission form or claim to store or send enquiries. Visitors can contact the office using `tel:+919451036256`, `mailto:contact@cjaa.in`, or WhatsApp at `https://wa.me/919451036256`. The site asks visitors not to send confidential documents or detailed privileged information through an unsecured public channel. A message alone does not create an advocate-client relationship.

The stated office hours are 7:00 PM–9:00 PM; Sunday is the weekly holiday. The office address is Shri Ram Market, Ghatampur, Koteswar Road, Gwalior, Madhya Pradesh. The listed court chamber / meeting location is B-Block, Shaheed Udham Singh Ward, Room No. 5, District & Sessions Court, Gwalior, Madhya Pradesh.

## Confirm before publication

The following details were supplied as draft information and have not been independently verified in this project. The advocate should confirm them before the site is published:

- Business name and professional designation
- Listed practice areas, including claim settlement, insurance disputes, and compensation matters
- Phone, email, both addresses, office hours, and weekly holiday
- Disclaimer and all website wording for applicable Indian legal and professional requirements

No portrait was supplied, so the hero uses an original abstract scales illustration rather than a fabricated photograph. No map link is included because an exact office pin was not supplied. No testimonials, outcomes, awards, or years of experience are claimed. Claim assistance is subject to the facts and applicable law; claim approval, settlement amounts, compensation, and timelines are not guaranteed.

## Project files

- `index.html` — website content and metadata
- `styles.css` — responsive design, theme tokens, and reduced-motion behavior
- `script.js` — theme/language persistence, mobile navigation, scroll effects, and current year
- `favicon.svg` — text-based brand mark
- `404.html` — not-found page
- `CNAME` — custom domain for GitHub Pages
- `robots.txt`, `sitemap.xml` — crawler directives and sitemap

All local asset references are relative so they work from the custom domain and local preview.
