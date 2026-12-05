# Implementation plan

Implement the approved development scope using [the architecture](architecture.md). Keep changes small enough to review by shared component, page, or request boundary. The commands below are proposed npm script names. Phase 1 establishes the actual commands and records them in the README. Use the architecture's development, pull request, and release verification tiers throughout.

## 1. Project foundation and tooling

- **Scope and dependencies.** With the architecture approved, establish the static-first Astro foundation, strict TypeScript, npm and the verification workflow. Use Context7 and official documentation to verify stable releases, Node and npm versions, package engines and peer ranges before accepting the exact dependency set.
- **Deliverables.** Pinned Node/npm versions, a lockfile, Astro check, ESLint, Prettier, a routine Chromium job in GitHub Actions, a credential-free `.env.example`, and the README. Extend `.gitignore` for dependencies, builds, local environment files, reports, and temporary screenshots. Define where approved visual baselines are committed. Add browser and audit dependencies as their first checks are introduced using the same compatibility procedure.
- **Acceptance and verification.** A clean `npm ci`, `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`, and routine Chromium smoke check pass on the pinned setup. Confirm ignored outputs, lockfile and example-environment handling, and that CI can launch the browser with sandboxing enabled.
- **Blockers and independent work.** Confirm access to the intended GitHub repository before enabling its workflow. Local tooling, scripts and CI configuration can proceed independently of hosting and Figma.

## 2. Design system and local assets

- **Phase 2.1 · Design evidence.** Use Figma design-to-code to retrieve relevant nodes and screenshots. Record shared colors, typography, spacing, visual states and motion evidence in the design system.
- **Phase 2.2 · Asset preparation.** Prefer standalone Figma image and SVG exports, then embedded PDF assets. Request original files when the exports are insufficient. Crop raster references only as a last resort and record the reason. Keep licensed and approved assets local and store unapproved candidates in ignored design-reference storage. Verify formats, dimensions, transparency, font weights and licenses, provenance, duplicates and approval status. [Asset inventory](asset-inventory.md)
- **Phase 2.3 · Design system implementation.** Implement scoped styles, shared tokens, evidenced primitives, and semantic contrast variants. Design missing states using established patterns. Record motion triggers, timing, easing, endpoints, viewport scope and reduced-motion behavior, with explicit provenance for Figma-confirmed and developer-defined motion.
- **Acceptance and verification.** Verify visual primitives against matching references where available. Review developer-defined states and layouts for pattern consistency, keyboard behavior, contrast and reflow. Q6 gates candidate publication. Responsive and design-state work can proceed using the authorized decisions. [Design system](design-system.md#authorized-implementation-decisions)

## 3. Shared layout and navigation

- **Scope and dependencies.** After foundation and with relevant evidence from phase 2, review the shared layout and metadata, header and Info Bar, mobile menu, footer, and 404 routing. Use Figma design-to-code, Playwright and visual-regression. Establish the typed clinic-facts source and destination matrix.
- **Deliverables.** Five canonical route entries, semantic landmarks and skip link, shared navigation and footer, current-page state, and a real 404 with approved recovery handling when available.
- **Acceptance and verification.** Verify direct entry, route destinations, status 404, keyboard traversal, visible focus, menu opening and dismissal, Escape, focus return and link activation. Compare the shared layout and open mobile menu to approved 1728px and 393px screenshots, and check reflow at narrower and intermediate widths.
- **Blockers and independent work.** Use the Q1/Q9 evidence for shared states and fill gaps with documented implementation decisions, including Info Bar switching and motion. Q4/Q5/Q7 govern clinic facts, CTA destinations and supporting error-page content decisions. Route, semantic and keyboard work can proceed independently.

## 4. Home page and reusable visual appointment form

- **Scope and dependencies.** With shared layout and Home evidence, review the hero and practice sections, service previews, then appointment placement, review and offer sections. Build the visual appointment component here so phase 5 can attach behavior. Use Figma design-to-code, Playwright and visual-regression.
- **Deliverables.** Responsive Home sections supported by approved evidence and one reusable visual form component with evidenced default styling and all four required indicators. Support inert rendering for protected design review. The visual preview has no editable fields, form action or submission script. The public appointment area uses the approved contact alternative.
- **Acceptance and verification.** Compare both Home reference widths after fonts and images load. Verify reading order, approved crops, CTA placement and evidenced visibility. Review visual form geometry, associated labels in interactive markup, and correct indicators at both widths. Verify the inert view cannot collect or submit values.
- **Blockers and independent work.** Use local Home references for section order, geometry, feature-strip visibility and photo placement. Use documented developer decisions for missing crop or state details. Q4–Q7 govern copy, targets, assets, permissions and fallbacks. Appointment handler work can proceed independently.

| Milestone | Scope and verification |
| --- | --- |
| 4.1 · Hero and Practice Introduction | Hero, desktop feature strip, practice introduction, metrics and philosophy. Verify these sections against local desktop and mobile references, including reflow, accessibility and Hero image delivery. |
| 4.2 · Services and Appointment | Service previews, reusable non-collecting appointment component with the contact alternative, mobile appointment photography and desktop photo band. Verify placement, required indicators and the public build's intake boundary. |
| 4.3 · Reviews, Offer and complete Home verification | Reviews and senior offer. Review coordinated page motion and verify the assembled Home page at both reference widths. |

## 5. Appointment validation, mock endpoint, and form integration

- **Scope and dependencies.** With phase 1 complete, review the schema and handler, then the on-demand endpoint and build isolation. Integrate with the Home component when phase 4 is ready. Use Context7, focused unit or API tests, Playwright and visual-regression. Verify the stable Zod and Node adapter versions against the pinned stack.
- **Deliverables.** Server-only validation, one same-origin mock endpoint, a single mock sender with the documented development recipient, and accessible form feedback. Produce the static public build and a separate local/CI mock build. If protected design review is needed, share only the inert static view and its assets from the mock build.
- **Acceptance and verification.** Run `npm run build`, `npm run build:mock` and the relevant unit and E2E scripts. Check the four required fields, invalid formats, request limits, accepted and failed requests, retries, reduced motion, and one sender call on rapid repeated activation. Verify the recipient remains server-side and the mock makes zero outbound email calls. Exercise the public artifact and preview to confirm neither collects submissions or presents a mock success path.
- **Blockers and independent work.** Handler and contract tests can proceed independently of component styling. Developer-defined visual states are authorized. Q2 gates production feedback copy and live handling. Synthetic mock development can proceed before hosting approval.

## 6. Remaining public pages

- **Scope and dependencies.** After shared layout and the relevant design evidence, review About Us, Services, Patient Forms and Contact Us as separate changes. Reuse the appointment component and mock behavior on evidenced form placements. Use Figma design-to-code, Playwright and visual-regression.
- **6.1 — About Us.** Implement the practice introduction, vision and mission, values, seven staff profiles, and appointment section. Use typed staff data and reuse the Phase 5 form in both build profiles. Compare the local references and audit the group photos and portraits.
- **6.2 — Services.** Implement the Services overview and details. Confirm tile actions and appointment placements from the relevant references.
- **6.3 — Patient Forms.** Implement the evidenced layout and preserve the document publication gate until Phase 7 approvals are recorded.
- **6.4 — Contact Us.** Implement the evidenced appointment placement and clinic contact details using the shared components and existing approval boundaries.
- **Acceptance and verification.** Each page passes direct route, heading, content, reflow and accessibility checks. Compare reproduced layouts at 1728px and 393px where matching references exist. Document significant deviations and verify developer-designed layouts for visual consistency, hierarchy and behavior across widths. Verify approved anchors, form placements and tile actions.
- **Blockers and independent work.** Full local desktop and mobile references now cover all five pages. Use established responsive patterns and documented developer decisions for any remaining gaps. Q3 governs document publication and Q6 governs visual asset publication.

## 7. Approved documents and external links

- **Scope and dependencies.** With relevant page work and approvals, publish the accessible versioned downloads and handoff instructions and approved clinic, review and social destinations. Use Playwright with manual PDF and destination checks.
- **Deliverables.** Document manifest integrated with page data, accessible download labels, and verified destinations with approved fallback handling. The shared footer map is covered by Phase 8.1.1.
- **Acceptance and verification.** Open each exact file, confirm its version, accessibility and availability, and verify instructions with the clinic document owner. Check links and exercise unavailable-resource handling with clinic contact information still usable.
- **Blockers and independent work.** Q3 gates document publication. Q4–Q7 gate facts, destinations, permissions and fallback copy. The manifest structure and link checks can be prepared independently of final assets.

## 8. Motion and production hardening

### Phase 8.1 — Motion & Interaction Polish

- **Deliverables.** Shared motion tokens and one-time content entrances for all five pages. Refine the Home Hero, photography, service cards, staff profiles, compact menu and Info Bar, appointment feedback, review links, offer link and available documents.
- **Acceptance and verification.** Preserve layouts and both appointment profiles. Verify motion in Chromium at desktop and mobile widths, plus keyboard focus, native fragments, reduced motion, JavaScript-disabled access, 200% text resizing and layout stability. Run both builds and existing checks, extend focused browser coverage, and capture before-and-after and in-motion evidence. [Motion conventions](design-system.md#phase-81-motion-conventions)

### Phase 8.1.1 — Footer Map Integration

- **Deliverables.** Replace the provisional panel with the owner-authorized keyless Google Maps sharing iframe. Use the verified clinic listing, preserve the responsive map slot and provide a visible external directions link based on centralized clinic data. Record Google requests, privacy implications and the Phase 8.2 CSP requirement. [Map privacy and security](architecture.md#footer-map-privacy-and-security)
- **Acceptance and verification.** Compare the footer at 1728px and 393px and check intermediate widths. Run deterministic tests for both profiles, request isolation, keyboard focus, lazy loading, stable geometry and fallback with the embed blocked or scripts disabled. Verify the provider controls and destination in a separate live browser check. Record evidence under `output/playwright/phase-8.1.1/`.

### Phase 8.2 — Production Hardening

- **Scope and dependencies.** With candidate pages ready, close accessibility, SEO and performance gaps. Review dependencies, security headers, error and logging behavior, artifact isolation, preview indexability, and hosting readiness. Use production-readiness, Playwright/axe and focused Lighthouse checks.
- **Deliverables.** Hardened static candidate, evidence for the public and preview boundaries, and a resolved checklist for applicable security, accessibility, SEO and reliability findings.
- **Acceptance and verification.** Run the production build and PR-tier checks. Verify headers, preview access and noindex, canonical URLs, sitemap and structured data, internal links, absence of unhandled errors, and absence of the mock endpoint and submission UI from the public artifact. Verify the Google Maps frame against the deployed CSP and confirm the provider and privacy notice requirements before release. Use focused performance measurements on affected routes. [Map privacy and security](architecture.md#footer-map-privacy-and-security)
- **Blockers and independent work.** Domain, TLS, redirects and host telemetry need Q8 evidence. Local build, security, accessibility and performance work can proceed. Live intake controls remain subject to Q2 and Q8.

## 9. Final verification and release preparation

- **Scope and dependencies.** With design, content and operational evidence available, run the full release tier against the exact candidate. Use production-readiness, Playwright, visual-regression, axe and Lighthouse CI. Retain the approved browser/device, visual, accessibility and operational evidence.
- **Deliverables.** Release checklist with links to reports and approvals, any blocked checks with reasons and owners, confirmed operational and incident ownership, and a rollback procedure.
- **Acceptance and verification.** Require the gates in [the architecture](architecture.md#verification-tiers) and [N4](requirements.md#n4-lab-verification). Verify all five pages, open mobile menu, applicable form states in mock verification, documents, links, real 404 behavior and the absence of the mock endpoint in the release build. Run the agreed desktop browsers and real iOS/Android checks, manual keyboard and screen-reader testing, approved visual comparisons, and five valid mobile Lighthouse runs per route. Use the documented Windows browser approval procedure where necessary.
- **Blockers and independent work.** Use available Q1/Q9 evidence for fidelity and motion comparisons and review documented developer decisions where evidence is incomplete. Q3–Q8 gate applicable content, availability and public release decisions. Q2 separately gates live intake. The static release checklist and evidence collection can proceed before those approvals. Deployment remains a separately authorized action.
