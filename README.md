# Chandra Juris and Associates

A bilingual English/Hindi website for Chandra Juris and Associates in Gwalior, Madhya Pradesh. It is a static site built with semantic HTML, CSS, and vanilla JavaScript for GitHub Pages.

## Technology and project files

- `index.html` — page content, bilingual text, metadata, and the early theme/language preference initializer
- `styles.css` — theme tokens, layout, responsive rules, typography, focus states, and motion preferences
- `script.js` — theme/language controls, mobile navigation, FAQ disclosure motion, active navigation, floating controls, and the footer year
- `404.html` — branded not-found page; its root-relative assets and homepage link assume the configured custom domain
- `favicon.svg` — scales-of-justice brand icon
- `CNAME` — `cjaa.in`, the configured GitHub Pages custom domain
- `robots.txt` and `sitemap.xml` — crawler directives and the canonical homepage URL
- `AGENTS.md` — repository-specific instructions for future coding sessions

There is no package manager, build step, backend, database, contact form, analytics, or third-party tracking code. The page requests its DM Sans, DM Serif Display, and Noto Sans Devanagari fonts from Google Fonts; this is the site's runtime third-party resource dependency.

## Run locally

Open `index.html` directly, or serve the project root with Python:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. This local URL is only for development; production canonical, sitemap, and crawler URLs use `https://cjaa.in/`.

## Architecture and maintenance

### Themes and language

The `data-theme` attribute on `<html>` selects CSS variables in `styles.css`. The small inline initializer in `index.html` applies saved preferences before the page paints when possible. `script.js` owns later changes and stores only `cjaa-theme` (`light`/`dark`) and `cjaa-language` (`en`/`hi`) in local storage. If storage is blocked, the site should still work and use the operating-system theme preference.

Translatable text uses matching `data-en` and `data-hi` attributes; translated accessible names use `data-en-label` and `data-hi-label`. Update both values together and keep `document.documentElement.lang` in sync. The current language switch changes text client-side on the same URL; metadata and search indexing do not have separate English and Hindi routes. Do not add `hreflang` links unless distinct language URLs exist.

### Design and motion

Shared colors, spacing, typography, radii, and motion durations are CSS custom properties near the top of `styles.css`. The `.wrap` class constrains content; full-width section backgrounds belong on the outer section. The Legal Services section follows this pattern, with its centered content inside the outer `.services` section. Keep the footer as a full-width site footer rather than a framed card. Its brand icon is fixed at 52px square and its content reflows at the existing breakpoints.

Motion is intentionally limited: a short hero entrance, a slow scales illustration sway, menu and FAQ transitions, and small control feedback. The hero illustration pauses when hidden, when the document is backgrounded, and when reduced motion is requested. Keep motion interruptible, avoid layout-affecting animation, and preserve the reduced-motion rules.

### Accessibility

The page uses a skip link, landmarks, native `<details>`/`<summary>` FAQ controls, visible focus styles, accessible names for icon controls, and reduced-motion support. Preserve keyboard operation, visible focus, accurate `aria-expanded`/`aria-controls` state, decorative SVG hiding, and language attributes when editing controls or content. Automated checks alone do not establish WCAG conformance.

### Updating content

Update English and Hindi copy together, then check the affected section at narrow and wide widths in both themes. Keep claim-settlement language subject to the facts and applicable law; do not imply guaranteed approval, amounts, compensation, or timelines. Do not add credentials, outcomes, reviews, awards, testimonials, or map locations unless supplied and approved by the owner.

If a firm detail changes, update every matching reference in `index.html`, `404.html`, `README.md`, and relevant metadata. Verify the telephone and WhatsApp destinations before release. Update the canonical URL, `CNAME`, `robots.txt`, and `sitemap.xml` together only when the production domain is intentionally changed.

## GitHub Pages deployment

The repository is configured for a custom-domain site. To deploy:

1. Keep the site files at the repository root and deploy the `main` branch from `/(root)` in **Settings → Pages**.
2. Confirm the custom domain in Pages is `cjaa.in` and that the repository's `CNAME` file contains the same value.
3. Check GitHub Pages' current DNS status and enable **Enforce HTTPS** after its certificate is ready. DNS state can change; verify it in GitHub rather than relying on old status reports.
4. After publishing, open `https://cjaa.in/`, a nested invalid URL (to verify `404.html`), and the sitemap. Test the site on the deployed domain before release.

The homepage's local stylesheet, script, and favicon references are relative. `404.html` uses root-relative paths so they resolve from arbitrary not-found URLs on the configured custom domain. If deploying under a GitHub project subpath instead, revise those 404 paths and the canonical/crawler URLs for that deployment before publishing.

## Validation guidance

This dependency-free project has no bundled test runner. The following checks can be run from the repository root:

```bash
node --check script.js
git diff --check
```

Before publishing, also validate HTML and CSS with a current standards validator and exercise the page in real browsers. Check widths 320, 360, 375, 390, 430, 480, 640, 768, 820, 980, 1024, 1280, 1366, 1440, 1600, 1920, and 2560px; check both themes and languages; inspect the footer and Legal Services background; and test keyboard navigation, mobile menu, FAQ, contact links, reduced motion, storage-disabled behavior, and the 404 page. Use Lighthouse only in a browser and record its environment; do not infer field Core Web Vitals from a local lab run.

## Owner review before publication

The project has not independently verified the professional designation, legal practice information, phone, email, office and court-meeting addresses, hours, or weekly holiday. The website owner should confirm those facts and review public-facing legal wording, disclaimers, and the privacy notice against applicable professional obligations. The page loads fonts from Google Fonts, so the owner should also decide whether the privacy notice adequately explains that external font request or whether the fonts should be self-hosted after checking their licenses and operational tradeoffs.

No live browser, Lighthouse, assistive-technology, real-device, or field Core Web Vitals results are recorded in this repository. A code-level review does not replace those checks or certify legal compliance.
