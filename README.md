# C P Chaudhary — Advocate & Legal Consultant

A static, bilingual (English and Hindi) professional information website built with HTML, CSS and vanilla JavaScript. Designed for GitHub Pages.

## Included

- Responsive layout for mobile, tablet and desktop
- Light and dark theme toggle (saved in the visitor's browser)
- English and Hindi language toggle (saved in the visitor's browser)
- Direct phone link: `tel:+919140122386`
- WhatsApp links to `+91 91401 22386`
- Email link to `mailto:contact@cjaa.in`
- Practice areas, court information, FAQs, disclaimer and privacy notice
- Branded favicon, metadata, sitemap, robots.txt and 404 page
- No admin panel, database, login, enquiry form or backend

## Files

- `index.html` — main website
- `styles.css` — layout, themes and responsive styling
- `script.js` — theme, language, mobile navigation and scroll effects
- `favicon.svg` — site icon
- `404.html` — branded not found page
- `robots.txt` and `sitemap.xml` — basic search engine files

## Preview locally

Open `index.html` in a browser. For a local web server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish using GitHub Pages

1. Create a GitHub repository, for example `cjaa-website`.
2. Upload all files from this folder to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. After GitHub Pages publishes the site, enter `cjaa.in` as the custom domain in Pages settings.
7. At your domain registrar, configure the DNS records shown by GitHub Pages. Commonly, the apex domain uses GitHub Pages A records and `www` uses a CNAME to the GitHub Pages host. Follow the exact current values shown by GitHub.
8. Enable **Enforce HTTPS** after DNS verification.
9. Set one domain version as canonical and redirect the other through GitHub Pages' custom domain behavior/DNS configuration.

Do not share GitHub, registrar, email or hosting passwords in chat.

## Before going live

- Confirm the accuracy of all professional and enrollment details.
- Have the advocate review the disclaimer, privacy notice and all website wording.
- Confirm that the content and presentation comply with applicable Bar Council of India professional-conduct rules.
- Add an approved professional photograph and final logo if desired.
- Add a real Google Maps share link only after confirming the exact office pin. No map link is currently embedded because one was not supplied.
- Social profiles are omitted because none were supplied.
- The articles section currently says that articles will be added after review.
- The privacy notice assumes no analytics, advertising pixels, cookies or third-party forms have been added. Update it if that changes.

## Contact links

The website contains these direct contact methods:
- Phone: `+91 91401 22386`
- WhatsApp: `+91 91401 22386`
- Email: `contact@cjaa.in`

The website does not store or submit appointment requests. WhatsApp opens a prefilled message that the visitor can review and send.
