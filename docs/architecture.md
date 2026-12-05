# Architecture

## Development scope

Build the five public pages in [the approved MVP scope](requirements.md#approved-mvp-development-scope). Developers maintain the content, including static reviews and testimonials. The appointment form requests clinic follow-up. Development and CI exercise it with synthetic data and mocked delivery. The owner authorized an interactive Google Maps embed in the shared footer. Clinic facts, design evidence, hosting, and live intake approvals are tracked in [open questions](open-questions.md).

## Stack and version selection

| Decision | Rationale |
|---|---|
| Astro with static-first rendering and strict TypeScript | Prerender the five pages. Use Astro layouts, components, and file-based routing. Run `astro check` separately from the build. |
| Astro scoped CSS, global CSS, and custom properties | Use scoped rules for components and global CSS for base styles and shared tokens. Implement approved motion with CSS and browser APIs. Tailwind, React, and GSAP are deferred. |
| Zod and the official Astro Node adapter | Validate requests with a server-only schema. Use the adapter in the local and CI mock build for one on-demand endpoint. |
| Playwright and axe-core | Use Playwright Test for browser, API, and visual checks. Use `@axe-core/playwright` for automated accessibility checks in the same suite. |
| ESLint and Prettier | Lint TypeScript and Astro files with compatible parser support. Use Prettier with the Astro plugin for formatting. |
| Lighthouse CI, npm, and GitHub Actions | Run reproducible lab audits and verification jobs from a lockfile. Retain reports as CI artifacts. |
| Vitest deferred | Start with HTTP contract coverage and focused tests of the validation and handler. Add Vitest only if those tests establish a need for a dedicated runner. |

Astro documents static output with an individual on-demand route, and Playwright documents the axe integration. During foundation, treat Astro 7.4 and a patched Node 24 LTS release as starting candidates. Verify current stable releases, Node and npm support, and exact engines and peer dependencies for Astro, TypeScript, `@astrojs/check`, the Astro adapter, and the selected tooling. Record and pin the accepted Node and npm versions, use one npm lockfile, and pin the browser and Lighthouse versions used for verification. A clean install, type check, lint, build and Chromium smoke check are required to accept the dependency set. Repeat the relevant checks when adding the Node adapter and Zod in the appointment phase. [Astro on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/) · [Astro TypeScript](https://docs.astro.build/en/guides/typescript/) · [Node release schedule](https://nodejs.org/en/about/previous-releases) · [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing)

## Routes and shared structure

| Page | Canonical path |
|---|---|
| Home | `/` |
| About Us | `/about-us/` |
| Services | `/services/` |
| Patient Forms | `/patient-forms/` |
| Contact Us | `/contact-us/` |

Use the canonical paths in links, metadata and redirects. Serve Astro's generated `404.html` with HTTP status 404 for unknown paths. Use the shared layout and an approved recovery link. Verify the status through the hosting layer once selected. Q7 tracks the error page treatment. [Astro 404 handling](https://docs.astro.build/en/basics/astro-pages/#custom-404-error-page)

With `trailingSlash: "always"`, Astro's static preview serves the generated recovery page for an unknown path such as `/missing-page/`. For extensionless paths without a trailing slash, including `/about-us` and `/missing-page`, it returns a generic 404. The local smoke suite uses canonical paths and `/missing-page/`.

Once the production host is approved, verify the following against the deployed static artifact. These checks are pending host selection.

- All five canonical paths return HTTP 200 without redirects.
- Slashless variants of known non-root routes redirect to the corresponding canonical path, which returns HTTP 200.
- Unknown paths with and without trailing slashes return HTTP 404 and the custom recovery page at the requested URL.

```text
src/
  pages/                  Public routes, 404, crawl metadata
  layouts/SiteLayout.astro
  components/             Shared header, footer, navigation, controls and appointment form
  sections/               Named page sections where extraction improves readability
  data/                   Typed clinic facts, navigation and other reused static data
  styles/                 Global styles and design tokens
  assets/                 Approved local photographs, fonts, artwork and icons
  server/appointment/     Endpoint, validation, handler and mock sender
public/documents/          Approved patient downloads
tests/                    Focused tests and checked-in visual baselines
.github/workflows/         Verification
```

Create directories when they have an actual consumer. Keep one-off page copy near its markup. Use plain typed modules in `src/data/` for reused information and consider Content Collections only if the content model warrants them. The shared layout owns the document head, skip link, landmarks, header, and footer. Use one clinic-facts module for the name, address, phone, fax, and hours shown in the Info Bar, page body, footer, and structured data. Developers maintain it and the clinic content owner approves changes. Resolve the 4:00 p.m. versus 5:00 p.m. closing-time discrepancy before publishing the hours.

## Design and client behavior

- **Evidence.** Use the Figma map and design system to identify reusable patterns and match available 1728px and 393px references. Where evidence is incomplete, use established patterns and fluid widths, grid and flexbox. Choose breakpoints for content fit, preserve logical reading and focus order, and exclude simulated device status bars. Record significant deviations and developer-designed layouts. [Figma map](figma-map.md) · [Design system](design-system.md#authorized-implementation-decisions)
- **Tokens and assets.** Put approved color, typography, spacing and repeated state values in CSS custom properties. Store licensed fonts, images, artwork and icons locally. Optimize photos with responsive sizes, preserve intrinsic dimensions and approved crops, and prioritize only the initial view's critical assets. Record asset source, rights, crops and publication approval in the existing design-system documentation. Use versioned, accessible approved originals for patient documents. [Astro image guide](https://docs.astro.build/en/guides/images/)
- **Development artwork.** The owner authorized prepared candidates for use from `src/assets/images/` and `src/assets/icons/` in private development. The ordinary Astro build processes them with its local asset pipeline. Builds containing candidate artwork remain private development artifacts until clinic publication approval. Q6 governs release. [Asset inventory](asset-inventory.md#phase-3-local-application-assets)
- **Interactions.** Use normal anchors and `aria-current="page"` for navigation. Keep navigation and clinic contact information usable when optional scripts or external resources fail. Scope scripts to interactions that need them. Maintain the destination matrix with the route and page data. Use a labeled mobile menu trigger, an exposed expanded state, Escape dismissal, and focus return on dismissal without navigation. If the approved menu blocks page interaction, use modal semantics and contain focus while open.
- **Motion.** Use the shared tokens, CSS keyframes and transitions, and one `IntersectionObserver` for opt-in entrances. Server-rendered content stays visible without script or observer support. Preserve focus and native fragments through animations, skip priority imagery, and respect reduced motion. Record the evidence, trigger, scope, timing, easing and endpoints for additions. Verify timing, state and keyboard behavior at both reference widths. [Motion conventions](design-system.md#phase-81-motion-conventions)
- **SEO.** Give each public page a unique title, description, canonical URL, and page heading. Generate the sitemap and `robots.txt` from the approved canonical origin and route list. Use one `Dentist` JSON-LD entity on a canonical page backed by approved, visible facts. Exclude 404, API, and preview routes from the sitemap. Verify that only intended public routes are indexable. [Google local business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business) · [Schema.org Dentist](https://schema.org/Dentist)

## Appointment request

### Rendering and build profiles

Use two build profiles.

| Profile | Output |
|---|---|
| Public static build | All five pages prerender. The appointment area presents an approved contact alternative where appropriate. The artifact contains no appointment endpoint, data-entry controls for appointment requests, or submission script. |
| Local/CI mock build | The public pages still prerender. Register a single on-demand Astro route backed by the official Node adapter. Enable the interactive form for synthetic tests on loopback or an isolated CI network. Give this artifact a separate output directory and keep it out of release publication. |

For protected design review, render the same visual appointment component as a prerendered view within the existing local/CI mock build. Use inert field and button markup, synthetic visual states where approved, and an explicit design-preview label. The view has no editable controls, form action or submission script. If shared remotely, publish only that static view and the assets it references to an access-controlled, noindex preview. Verify the preview has no API, form submission, or third-party collection and cannot be promoted as the public artifact. Ordinary hosted site previews use the static profile with the contact alternative. Apply host-level access protection and `X-Robots-Tag: noindex` to protected previews, and omit preview URLs from public crawl metadata.

An Astro on-demand route keeps the mock same-origin and the page and endpoint tests in one project. Register the route only in the mock profile using Astro's integration API. A static site plus a separate serverless function would preserve the same handler and URL if required by the approved host, with additional routing, environment and deployment work. Choose a production runtime only after Q8. [Astro on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/) · [Astro route registration](https://docs.astro.build/en/reference/integrations-reference/#injectroute-option) · [Astro Node adapter](https://docs.astro.build/en/guides/integrations-guide/node/)

Phase 5 uses Astro 7.4.14, Node adapter 11.1.15 and Zod 4.6.7. `npm run build` uses `astro.config.mjs` and writes `dist/`. `npm run build:mock` selects `astro.mock.config.mjs`, injects the appointment route and client script, disables Astro sessions, and writes `dist-mock/`. Both prerender the five pages. The mock launcher binds to IPv4 loopback, defaults to port 4322 and supplies the trusted origin at runtime. It marks the preview `noindex` and sets a no-store default. The default profile ignores the mock env for activation.

### Contract and user states

`POST /api/appointment-requests` accepts same-origin JSON with exactly four required strings, `name`, `phone`, `email` and `message`. Use persistent labels, consistent required indicators, native constraints and appropriate input types and autocomplete. The server independently trims and validates values with Zod. Initial implementation limits are 120, 40, 254 and 2,000 characters respectively, with a 16 KiB raw body limit enforced while reading. Accept ordinary name and international phone formats. Reject unexpected keys, wrong types, blank values, invalid formats, unsupported media and disallowed origins. [Zod requirements](https://zod.dev/#requirements)

| Status | Response |
|---|---|
| 200 | Mock acceptance with `status: "accepted"` and `mode: "mock"`. The UI confirms test receipt and identifies the simulation. |
| 400, 403, 405, 413, 415 | Malformed JSON, disallowed origin, unsupported method, oversized body or unsupported media type respectively. |
| 422 | Known field identifiers and stable validation codes for accessible feedback. |
| 429 or 503 | Rate limit or temporary processing failure. Include `Retry-After` when the retry interval is known. |

Set `Cache-Control: no-store`. Keep payload values, recipient details and raw exceptions out of responses. Associate validation errors with fields and move focus to the first invalid field or summary. While pending, announce status and synchronously guard against repeated submit events. Enable submission only after the mock script can intercept it. Clear fields and complete the action on acceptance. Preserve values in the current page on failure, announce the recovery path, and allow explicit retry. Avoid automatic retries after an ambiguous timeout. The mock prevents duplicates within one in-flight UI action. Cross-tab and durable deduplication can be evaluated if required for a live workflow.

The mock endpoint uses `invalid_json`, `origin_not_allowed`, `method_not_allowed`, `payload_too_large`, `unsupported_media_type`, `validation_failed` and `temporarily_unavailable` for its own errors. A 405 includes `Allow: POST`. A 422 includes a `fields` map when known fields fail validation. Its codes are `required`, `invalid_type`, `invalid_format` and `too_long`. An unrecognized key or invalid object shape gets the generic validation error without echoing any keys. Astro's built-in cross-origin form protection can reject form-encoded requests before the appointment handler. JSON requests require the exact runtime loopback origin. The handler applies a 10-second body read deadline and the client applies a 15-second confirmation timeout. The mock supports ordinary international phone prefixes, separators and extension notation.

### Minimal delivery and safety controls

Keep the route responsible for HTTP handling. Pass the validated request and server-side recipient to a single mock sender function. The mock resolves in memory with no outbound calls, storage, queue, or email SDK. A test can substitute a sender that records one synthetic call in memory or fails deterministically. Keep the development recipient `slavanedelev@gmail.com` in server-only configuration and require valid mock configuration at runtime. An absent or invalid profile cannot enable intake. Verify the production artifact rejects submissions and presents no mock success path even if mock environment values are present.

Enforce a trusted origin, bounded body size and a request timeout, and keep CORS disabled. Verify the adapter translates these controls into safe responses. Before opening a live endpoint, require host-level rate and burst limits and validate restricted access, denial behavior and retry handling. Log only allowlisted operational metadata such as an opaque request ID, result code and duration. Keep submitted values out of logs, URLs, analytics, traces and diagnostics. Configure host request logging and error reporting accordingly. Q2 gates the production recipient and provider, privacy and handling workflow, authorized access, message guidance, feedback copy, and retention and deletion. Q8 gates the host and its role in the data flow.

## Footer map privacy and security

The shared footer renders the keyless iframe copied from Google Maps’ Share → Embed a map for Flint Hills Dental P.A., 104 S. Desmet Ln, Saint Marys, Kansas 66536. The separate directions link uses a Google Maps URL built from the public clinic name and address. The iframe has no delegated feature permissions and sends no parent-page referrer. The external link also suppresses the referrer. Both appointment profiles render the same static map URL. The public appointment preview remains inert, and the mock sends synthetic appointment submissions only to its existing loopback endpoint. [Google Maps sharing](https://support.google.com/maps/answer/7101463) · [Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started)

The browser can contact `https://www.google.com/maps/embed` as the footer approaches the viewport. The frame can request Google-hosted map scripts, imagery, fonts and service endpoints. Google can receive the visitor's IP address, browser information and actions inside Maps. Google may also read or set cookies subject to browser settings. Directions opens Google Maps, where visitors can supply their starting point. Browser-native lazy loading can begin before the map is visible and may be ignored when JavaScript is disabled. Preserve Google’s in-frame attribution and review the public privacy notice and applicable consent expectations for this third-party integration before release. [Google’s use of information from sites that use its services](https://policies.google.com/technologies/partner-sites)

Live Chrome captures observed requests from the map frame to `www.google.com`, `maps.gstatic.com`, `maps.googleapis.com`, `fonts.googleapis.com` and `fonts.gstatic.com`. This is an observed set for the verification session. Google can change its resource hosts or behavior by browser and region.

For Phase 8.2, allow `https://www.google.com/maps/embed` in the parent page’s CSP `frame-src` for layouts that show the map. Validate that narrow path with the deployed policy and test any provider redirects before widening it. The provider frame loads its own subresources under its own policy. The site does not need Google origins in the parent’s `script-src`, `connect-src`, `img-src` or `font-src` for this integration. Keep the separate protected appointment design preview free of third-party collection under its existing preview policy.

The Playwright suites recognize only the exact clinic embed URL as a child-frame GET navigation and fulfill that request locally. Other external traffic remains subject to each suite’s network assertions. Live Google availability and provider controls are verified separately.

## Hosting and project conventions

| Hosting approach | Trade-offs |
|---|---|
| Managed static CDN with a compatible Astro adapter when approved | One deployment surface for static assets, custom domains, HTTPS, protected previews, environment variables, and a possible endpoint. Netlify and Vercel are candidates. Compare plan terms, bandwidth, function and build usage, preview access, regions and log controls. [Netlify Astro adapter](https://docs.astro.build/en/guides/integrations-guide/netlify/) · [Vercel Astro adapter](https://docs.astro.build/en/guides/integrations-guide/vercel/) |
| Static CDN plus a separately managed function | Allows independent runtime selection. Adds routing, secrets, preview parity, function quotas, and possibly a second processor. Keep the browser endpoint same-origin through host routing. |
| Managed Node behind a CDN | Offers conventional runtime and network controls. Budget for runtime patching, TLS and proxy configuration, preview setup, monitoring and rollback. [Astro Node deployment options](https://docs.astro.build/en/guides/integrations-guide/node/) |

Prefer one managed deployment surface if it meets the project's operational and privacy requirements. Confirm approved domain ownership, HTTPS, region, log access and retention, incident ownership and rollback before launch. Keep provider selection open and keep deployment credentials out of PR jobs.

- Extend `.gitignore` during foundation to cover installed dependencies, build output, environment files, reports, and temporary screenshots such as `output/playwright/`. Keep the lockfile, approved visual baselines and `.env.example` eligible for version control.
- Add a credential-free `.env.example` with variable names and safe placeholders. Validate the build-time site origin and build selection. Read `APPOINTMENT_MOCK_RECIPIENT` at server runtime only for the local/CI mock profile. Keep environment values and credentials out of client assets and logs.
- Use the README for pinned Node/npm versions, build and mock commands, verification commands, and links to the existing design and approval documents. Keep checked-in visual baselines under `tests/` alongside the suite. Put screenshots, diffs and reports in ignored output directories or CI artifacts.

## Verification tiers

| Tier | Scope |
|---|---|
| Development | Run checks relevant to the changed files or behavior. Use focused tests and Chromium checks, and capture the affected design reference or a single-page performance smoke check where useful. |
| Pull request | Run locked installation, type check, lint and format checks, production build, and routine Chromium E2E and axe checks. Verify internal links, 404 status, public mock exclusion and synthetic form behavior. Run visual comparisons for affected approved components and routes. For performance-sensitive changes, use one to three mobile Lighthouse runs on Home and the affected page for early feedback. Keep GitHub Actions permissions minimal and retain failures and reports for review. |
| Release | Verify the exact candidate artifact. Run the full browser and real-device matrix, manual keyboard and screen-reader checks, design comparison, and Lighthouse gates in [N4](requirements.md#n4-lab-verification). Review approved assets, links, documents, security findings, production indexability and host behavior. |

Release requires a successful production build, no type-check or lint errors, all required tests passing, no broken internal links or unhandled application errors, no unapproved visual regressions, no unresolved axe critical or serious findings, and no unresolved critical or high security risks. Confirm keyboard operation, focus management, screen-reader announcements, contrast, zoom and reflow, touch targets, and reduced motion manually. Compare reproduced layouts to matching references for the five pages and the open menu. Review developer-designed layouts for pattern consistency, reflow and accessibility. Review form states in the mock or inert design preview where applicable. Use a pinned browser, operating system, fonts, viewport and motion settings to generate comparable baselines. Review diffs before approving baseline changes.

On Windows, the local visual-regression skill records a GPU process access-denied error inside the Codex sandbox. Prefer the installed `playwright-cli` when available for manual capture. Obtain explicit approval for each necessary browser command that must run outside the Codex sandbox. Keep browser protections enabled, including Chromium sandboxing in Playwright and Chrome sandboxing in Lighthouse. Use permitted CI evidence where it covers the check and mark remaining unavailable checks **BLOCKED**. Save local screenshots under `output/playwright/` and close browser sessions. [Playwright browser launch options](https://playwright.dev/docs/api/class-browsertype#browser-type-launch-option-chromium-sandbox)
