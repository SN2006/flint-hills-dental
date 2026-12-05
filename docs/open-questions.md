# Open questions and risks

Preliminary architecture planning can proceed with the approved development scope. Each gate below applies to the named feature, design work, or release decision. Suggested owners are roles for planning and can be assigned by the project team.

## Resolved for MVP development

- The site has five static-first pages with developer-maintained content. The [approved development scope](requirements.md#approved-mvp-development-scope) excludes a CMS, an administrative panel, a database, authentication and accounts, a patient portal, and real-time booking.
- Appointment forms request clinic follow-up and require name, phone, email, and message on every layout. Development uses a provider-independent request handler, mocked email, and synthetic data. Production email delivery remains subject to clinic approval.
- Reviews and testimonials are static. Clinic publication approval still applies.
- The project owner authorized responsive completion, subtle motion and developer-defined component states where Figma evidence is incomplete. Accessible contrast changes are authorized. Document significant deviations and distinguish Figma-confirmed behavior from developer decisions. [Design system](design-system.md#authorized-implementation-decisions)

## Proposed MVP defaults

Plan for static downloads without patient uploads, static map artwork with an external directions link, and direct links to approved review and social platforms. Live review integrations are outside these defaults. Analytics can be considered if requested. These defaults provide a basis for planning while the clinic confirms documents, artwork, and destinations. [Proposed MVP defaults](requirements.md#proposed-mvp-defaults)

## Production approvals and release decisions

| ID and priority | Question or approval needed | Suggested owner and impact |
|---|---|---|
| Q2 · **PRODUCTION GATE** | Approve the production email recipient and provider, authorized recipients and access, end-to-end handling and follow-up, privacy requirements, and retention and deletion. Approve the required message field guidance and submission feedback copy. | Clinic operations and privacy decision owner. Gates enabling live requests and email delivery. |
| Q3 · **RELEASE GATE** | Both reference widths show the same five Patient Forms labels. The desktop PDF has three candidate download URLs. Confirm the final list, corrected titles, accessible originals, versions and patient handoff instructions, including whether to print and bring the forms. Confirm destinations for the privacy notice and Apollonia Plan. [Asset inventory](asset-inventory.md#documents-and-linked-evidence) | Clinic operations and document owner. Gates publishing download links and instructions. |
| Q4 · **IMPORTANT** | Confirm clinic name, address, phone and fax, hours, terms for cancellation and consultation, offer eligibility and details, service claims, practice metrics, and staff roles and biographies. The desktop Info Bar shows Monday–Thursday closing at 4:00pm (`135:1722`). The Home desktop and mobile footers show 5:00pm (`135:1673`, `367:2733`), which Phase 3 uses consistently as provisional development data. | Clinic content owner. Resolve the hours conflict before publishing clinic details or local search metadata. |
| Q5 · **IMPORTANT** | Approve destinations for appointment CTAs, service tiles, “Explore now,” “Visit & Contact,” directions, review and social platforms, and “See more.” The shared appointment and directions links use `/contact-us/` provisionally. The inspected shared PDF regions contain phone and fax URI annotations and no directions URI. Figma and the Home export show Google and Facebook candidates and a Facebook reviews target for “See more.” Confirm if “Book an appointment” needs revised copy to set the expectation of clinic follow-up, whether Yelp needs a control, and whether the offer text links to a call. | Design and clinic content owners. Affects interaction and release checks. |
| Q6 · **RELEASE GATE** | Selected logo, menu artwork and icons are integrated under development authorization. Confirm brand and icon publication, generated-image provenance, staff and other photographs, manufacturer artwork, map provider rights and attribution, and testimonial permissions. The tooth-mark favicon shares the logo approval. Supply the original mobile appointment photo and confirm the developer-drawn menu and close treatments. The four local font families have verified SIL OFL 1.1 notices. [Asset inventory](asset-inventory.md#phase-3-local-application-assets) | Design and clinic content owners. Gates public deployment of builds containing candidate artwork. |
| Q7 · **IMPORTANT** | Approve a 404 treatment and unavailable-resource handling. Determine whether a privacy notice, emergency contact guidance, or other supporting content is needed. Confirm production verification and incident ownership. | Clinic operations, design, and project owners. Applies before release. |
| Q8 · **RELEASE GATE** | Confirm hosting, the production domain and ownership, and support for static delivery and server-side request handling. Review any hosting implications for the approved production data flow. | Project owner and clinic privacy decision owner as applicable. Architecture planning can evaluate options. Final approval gates live hosting and deployment. |

- **Phase 4.1 provisional content.** The Home introduction uses `/about-us/` for “Know more” and the Hero uses `/contact-us/` for the appointment CTA. Confirm those destinations under Q5. Confirm the family dentistry age detail and all four practice metrics under Q4. Publication approval for the new Home artwork and icons remains under Q6. [Home assets](asset-inventory.md#phase-41-local-application-assets)

- **Phase 4.2 provisional content.** Phase 6.2 connects all six Home “Explore now” links to their corresponding Services sections. Production destination approval under Q5 remains pending. Confirm the transcribed service descriptions and first-appointment guidance under Q4. Q6 covers the service images, the whitening kit artwork, and the Home appointment subject. The remaining standalone mobile photo request concerns About Us, Services and Contact Us. The prepared Home photo covers both of the Home crops. [Phase 4.2 assets](asset-inventory.md#phase-42-local-application-assets)

- **Phase 4.3 provisional content.** Confirm the senior offer terms and eligibility under Q4, the evidenced Google and Facebook links and the telephone action under Q5, and permission to publish the testimonial and rating artwork under Q6. Link tests cover the evidenced URLs and intercepted navigation. Live external destination confirmation remains pending. [Phase 4.3 assets](asset-inventory.md#phase-43-local-application-assets)

## Remaining design evidence

- **Q1 · Design coverage.** Full local references now cover all five pages at both reference widths, plus the open menu. Some crops, typography and effects still lack exact node-level evidence. Developer-designed responsive or state treatments and accessible contrast variants are authorized where needed. [Design system](design-system.md)
- **Q9 · Animation and interaction evidence.** The open menu, current navigation styles and the Info Bar's address, phone and hours variants are evidenced. Scoped Figma queries found no keyframe nodes for the open menu or Info Bar. Phase 3 uses an instant menu, stable header position and manual detail cycling. Compare any additional evidenced prototype behavior when available. [Design system](design-system.md#phase-3-shared-shell)
- **Appointment field markers.** Figma metadata shows required marks for name, phone, and email in the inspected mobile forms. The inspected desktop fields omit them. The approved MVP requires consistent indicators and validation for all four fields at both widths. [Design system](design-system.md)

## Risks and follow-up evidence

| Risk | Evidence that resolves it |
|---|---|
| Fidelity gaps between approved frames and production | Compare directly reproduced designs to the available references. Record significant deviations and review developer-designed treatments for visual consistency, responsive behavior and accessibility. |
| Sensitive information enters a public form or an external service | Approve the message guidance and complete a data-flow review covering recipients, processors, telemetry, access, and retention. Verify with synthetic submissions before enabling the form. |
| Outdated documents, claims, or clinic details reach patients | Record the source, approving owner, and current version for each release asset and content item. Resolve hours and marketing terms before publication. |
| Missing feedback creates uncertainty about a request or download | Approve the feedback copy and test confirmation, failure and retry, unavailable files, and external-link fallbacks. |

Related discovery records include the [Figma map](figma-map.md), [design system](design-system.md), and [requirements](requirements.md).
