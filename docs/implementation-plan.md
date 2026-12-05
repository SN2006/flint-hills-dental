# Implementation plan

Implement the approved development scope using [the architecture](architecture.md). Keep changes small enough to review by shared component, page, or request boundary. The commands below are proposed npm script names. Phase 1 establishes the actual commands and records them in the README. Use the architecture's development, pull request, and release verification tiers throughout.

## 1. Project foundation and tooling

- **Scope and dependencies.** With the architecture approved, establish the static-first Astro foundation, strict TypeScript, npm and the verification workflow. Use Context7 and official documentation to verify stable releases, Node and npm versions, package engines and peer ranges before accepting the exact dependency set.
- **Deliverables.** Pinned Node/npm versions, a lockfile, Astro check, ESLint, Prettier, a routine Chromium job in GitHub Actions, a credential-free `.env.example`, and the README. Extend `.gitignore` for dependencies, builds, local environment files, reports, and temporary screenshots. Define where approved visual baselines are committed. Add browser and audit dependencies as their first checks are introduced using the same compatibility procedure.
- **Acceptance and verification.** A clean `npm ci`, `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, and routine Chromium smoke check pass on the pinned setup. Confirm ignored outputs, lockfile and example-environment handling, and that CI can launch the browser with sandboxing enabled.
- **Blockers and independent work.** Confirm access to the intended GitHub repository before enabling its workflow. Local tooling, scripts and CI configuration can proceed independently of hosting and Figma.

## 2. Design system and local assets

- **Scope and dependencies.** After foundation, use Figma design-to-code to retrieve only the relevant nodes and screenshots when approved evidence is available. Extract shared colors, typography, spacing and visual states. Establish scoped styles and shared tokens. Use the existing design-system documentation for asset provenance and the approved motion inventory.
- **Deliverables.** Approved CSS custom properties, reusable primitives with evidenced consumers, and local approved fonts and assets with recorded source, rights, crops and approval. The motion inventory records triggers, timing, easing, start and end states, viewport scope and reduced-motion behavior.
- **Acceptance and verification.** Build and inspect assets locally. Check approved typography, image dimensions and crops, font weights, alt text intent, and source records. Verify visual primitives at reference sizes when screenshots are available.
- **Blockers and independent work.** Q1 gates exact visual values and Q6 gates asset publication. Inventory, evidence requests, provenance tracking and the CSS structure can proceed on their own.

## 3. Shared layout and navigation

- **Scope and dependencies.** After foundation and with relevant evidence from phase 2, review the shared layout and metadata, header and Info Bar, mobile menu, footer, and 404 routing. Use Figma design-to-code, Playwright and visual-regression. Establish the typed clinic-facts source and destination matrix.
- **Deliverables.** Five canonical route entries, semantic landmarks and skip link, shared navigation and footer, current-page state, and a real 404 with approved recovery handling when available.
- **Acceptance and verification.** Verify direct entry, route destinations, status 404, keyboard traversal, visible focus, menu opening and dismissal, Escape, focus return and link activation. Compare the shared layout and open mobile menu to approved 1728px and 393px screenshots, and check reflow at narrower and intermediate widths.
- **Blockers and independent work.** Q1/Q9 gate visual states, Info Bar switching and motion. Q4/Q5/Q7 gate facts, CTA destinations, and error treatment. Route and semantic work and keyboard behavior can proceed separately.

## 4. Home page and reusable visual appointment form

- **Scope and dependencies.** With shared layout and Home evidence, review the hero and practice sections, service previews, then appointment placement, review and offer sections. Build the visual appointment component here so phase 5 can attach behavior. Use Figma design-to-code, Playwright and visual-regression.
- **Deliverables.** Responsive Home sections supported by approved evidence and one reusable visual form component with evidenced default styling and all four required indicators. Support inert rendering for protected design review. The visual preview has no editable fields, form action or submission script. The public appointment area uses the approved contact alternative.
- **Acceptance and verification.** Compare both Home reference widths after fonts and images load. Verify reading order, approved crops, CTA placement and evidenced visibility. Review visual form geometry, associated labels in interactive markup, and correct indicators at both widths. Verify the inert view cannot collect or submit values.
- **Blockers and independent work.** Metadata supports Home section order and some geometry. Screenshots and owner confirmation are needed for exact styles, form states, crops and mobile visibility of the feature strip and photo band. Q4–Q7 govern copy, targets, assets, permissions and fallbacks. Evidence-backed structure can proceed. Appointment handler work may start after foundation while visual evidence is pending.

## 5. Appointment validation, mock endpoint, and form integration

- **Scope and dependencies.** With phase 1 complete, review the schema and handler, then the on-demand endpoint and build isolation. Integrate with the Home component when phase 4 is ready. Use Context7, focused unit or API tests, Playwright and visual-regression. Verify the stable Zod and Node adapter versions against the pinned stack.
- **Deliverables.** Server-only validation, one same-origin mock endpoint, a single mock sender with the documented development recipient, and accessible form feedback. Produce the static public build and a separate local/CI mock build. If protected design review is needed, share only the inert static view and its assets from the mock build.
- **Acceptance and verification.** Run `npm run build`, `npm run build:mock` and the relevant unit and E2E scripts. Check the four required fields, invalid formats, request limits, accepted and failed requests, retries, reduced motion, and one sender call on rapid repeated activation. Verify the recipient remains server-side and the mock makes zero outbound email calls. Exercise the public artifact and preview to confirm neither collects submissions or presents a mock success path.
- **Blockers and independent work.** Handler and contract tests can proceed independently of component styling. Q1 gates visual form states and Q2 gates feedback copy and live handling. Synthetic mock development can proceed before hosting approval.

## 6. Remaining public pages

- **Scope and dependencies.** After shared layout and the relevant design evidence, review About Us, Services, Patient Forms and Contact Us as separate changes. Reuse the appointment component and mock behavior on evidenced form placements. Use Figma design-to-code, Playwright and visual-regression.
- **Deliverables.** About Us practice and staff sections, Services overview and details, Patient Forms layout where evidenced, and Contact Us with the evidenced request placement and approved clinic details. Review repeated staff and service patterns before extracting shared components.
- **Acceptance and verification.** Each page passes direct route and heading checks, responsive reflow and content checks, and desktop/mobile reference comparison. Verify approved anchors, form placements and tile actions. Track verification blocked by unavailable references.
- **Blockers and independent work.** Services mobile `397:5149`, both Patient Forms frames `210:1102` and `376:2887`, and Contact Us mobile `393:4861` block visual implementation for those frames. About Us has metadata at both widths, with exact styling still subject to screenshots. Route wiring, staff and service data, and evidenced semantic structure can proceed. Q3 governs actual document publication.

## 7. Approved documents and external links

- **Scope and dependencies.** With relevant page work and approvals, publish the accessible versioned downloads and handoff instructions, approved map artwork, and approved clinic, review and social destinations. Use Playwright with manual PDF and destination checks.
- **Deliverables.** Document manifest integrated with page data, accessible download labels, static map plus directions link, and verified destinations with approved fallback handling.
- **Acceptance and verification.** Open each exact file, confirm its version, accessibility and availability, and verify instructions with the clinic document owner. Check links and exercise unavailable-resource handling with clinic contact information still usable.
- **Blockers and independent work.** Q3 gates document publication. Q4–Q7 gate facts, destinations, permissions and fallback copy. The manifest structure and link checks can be prepared independently of final assets.

## 8. Production hardening

- **Scope and dependencies.** With candidate pages ready, close accessibility, SEO and performance gaps. Review dependencies, security headers, error and logging behavior, artifact isolation, preview indexability, and hosting readiness. Use production-readiness, Playwright/axe and focused Lighthouse checks.
- **Deliverables.** Hardened static candidate, evidence for the public and preview boundaries, and a resolved checklist for applicable security, accessibility, SEO and reliability findings.
- **Acceptance and verification.** Run the production build and PR-tier checks. Verify headers, preview access and noindex, canonical URLs, sitemap and structured data, internal links, absence of unhandled errors, and absence of the mock endpoint and submission UI from the public artifact. Use focused performance measurements on affected routes.
- **Blockers and independent work.** Domain, TLS, redirects and host telemetry need Q8 evidence. Local build, security, accessibility and performance work can proceed. Live intake controls remain subject to Q2 and Q8.

## 9. Final verification and release preparation

- **Scope and dependencies.** With design, content and operational evidence available, run the full release tier against the exact candidate. Use production-readiness, Playwright, visual-regression, axe and Lighthouse CI. Retain the approved browser/device, visual, accessibility and operational evidence.
- **Deliverables.** Release checklist with links to reports and approvals, any blocked checks with reasons and owners, confirmed operational and incident ownership, and a rollback procedure.
- **Acceptance and verification.** Require the gates in [the architecture](architecture.md#verification-tiers) and [N4](requirements.md#n4-lab-verification). Verify all five pages, open mobile menu, applicable form states in mock verification, documents, links, real 404 behavior and the absence of the mock endpoint in the release build. Run the agreed desktop browsers and real iOS/Android checks, manual keyboard and screen-reader testing, approved visual comparisons, and five valid mobile Lighthouse runs per route. Use the documented Windows browser approval procedure where necessary.
- **Blockers and independent work.** Q1/Q9 gate fidelity and motion acceptance. Q3–Q8 gate applicable content, availability and public release decisions. Q2 separately gates live intake. The static release checklist and evidence collection can proceed before those approvals. Deployment remains a separately authorized action.
