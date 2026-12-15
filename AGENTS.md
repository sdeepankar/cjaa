# Repository guidance

## Project constraints

- Preserve the dependency-free static architecture: semantic HTML, CSS, and vanilla JavaScript compatible with GitHub Pages. Do not add a framework, backend, build system, analytics, or package dependency without a clear user request.
- Keep the complete firm name, the scales illustration and CJAA watermark, the gold accent palette, and the existing editorial design. Make focused fixes; do not redesign unrelated sections.
- Preserve all legal and contact information, disclaimers, and claim-settlement qualifiers. Do not invent credentials, outcomes, reviews, guarantees, addresses, or other professional representations. Flag wording that needs owner or professional review instead of silently rewriting it.
- Do not commit, push, publish, or change DNS unless the user explicitly asks.

## Bilingual content

- Every visible content change must be supplied in both English and Hindi using paired `data-en` and `data-hi` values where the current language switch is used.
- Keep `<html lang>` correct when the language changes. Keep accessible names, link labels, and control feedback bilingual where applicable.
- Preserve Noto Sans Devanagari fallbacks and check translated copy for wrapping at narrow widths. The site currently has one URL with client-side language switching; do not add `hreflang` or claim separate-language indexing without separate routes.

## Layout and responsive behavior

- Put full-bleed backgrounds on the outer section and constrain its contents with the existing centered `.wrap` pattern. Keep Legal Services edge-to-edge like the FAQ surface. Keep the footer as a full-width footer, not a rounded card.
- Preserve the footer brand icon at 52px square (`flex: 0 0 52px`) and maintain the separate branding, content, and bottom rows as the layout reflows.
- For layout changes, inspect English and Hindi in light and dark themes at 320, 360, 375, 390, 430, 480, 640, 768, 820, 980, 1024, 1280, 1366, 1440, 1600, 1920, and 2560px where browser tooling is available. Include intermediate widths, zoom, and long-content cases when practical. Report any sizes or browsers that could not be tested.
- Use the existing design tokens and breakpoints where possible. Avoid viewport-width background hacks, overflow masking, and unrelated responsive overrides.

## Motion and interaction

- Be selective with animation. Keep the existing motion purposeful, short, interruptible, and compatible with reduced-motion preferences. Do not add decorative movement during maintenance work.
- When relevant, consult the installed Emil Kowalski skills: `emil-design-eng` for interaction polish; `break-ui` and `mobile-native` for responsive stress checks; `animation-performance`, `review-animations`, `remove-animations`, `interrupt-ui`, `find-animation-opportunities`, and `improve-animations` for motion work. Respect read-only audit boundaries unless the user's implementation request authorizes edits. Use `learn-taste` only to record explicit user-approved design preferences, not inferred taste.
- Prefer transform and opacity for motion; do not animate layout unless there is a clear reason. Do not use broad `transition: all`. Preserve the hero illustration's offscreen, hidden-tab, and reduced-motion pause behavior.
- Keep keyboard and pointer behavior in sync. Mobile navigation must retain Escape dismissal, outside-click dismissal, accurate expanded state, and sensible focus return. Preserve native FAQ disclosure semantics and rapid interaction handling.

## Accessibility and privacy

- Preserve semantic landmarks, the skip link, native FAQ controls, visible focus indicators, descriptive control names, decorative SVG `aria-hidden` treatment, and dynamic document language.
- Check reduced-motion behavior, keyboard access, focus visibility, contrast, touch target size, zoom, safe-area spacing, and content obstruction when changing UI.
- Store only the existing theme and language preferences. Keep storage optional and handle unavailable storage gracefully.
- Do not add third-party scripts, tracking, cookies, or unsafe DOM insertion. If external resources or data behavior change, review the privacy notice with the owner; do not silently change legal/privacy wording.

## GitHub Pages and SEO

- Keep `index.html` at the repository root and preserve the custom domain in `CNAME`. Coordinate canonical metadata, `robots.txt`, and `sitemap.xml` if the production domain changes.
- Keep the root-relative CSS, favicon, and homepage links in `404.html` working for arbitrary missing paths on the configured custom domain. Verify project-subpath assumptions before changing deployment architecture.
- Do not add structured data or social claims that are not visible and confirmed. Do not add `hreflang` references to nonexistent language URLs.
- Avoid localhost URLs, machine-specific paths, case-sensitive filename mistakes, and dependencies on a local server in deployed assets.

## Validation and reporting

- Run `node --check script.js` and `git diff --check` after code changes. Use available HTML/CSS validators and link/ID checks without adding dependencies solely for a one-off audit.
- When browser tooling is available, inspect the required responsive widths, both themes and languages, navigation, preferences, FAQ, contact destinations, floating controls, reduced motion, storage failure, 404, and section background continuity. Do not say browser, Lighthouse, accessibility, or device checks passed unless they were actually run.
- Distinguish code inspection from rendered/manual checks, Lighthouse lab results from real-user field metrics, and automated accessibility checks from WCAG conformance.
- Report modified files, checks run, results, and remaining owner or environment dependencies. Do not commit, push, or deploy as part of validation.
