# Open questions and risks

Preliminary architecture planning can proceed with the approved development scope. Each gate below applies to the named feature, design work, or release decision. Suggested owners are roles for planning and can be assigned by the project team.

## Resolved for MVP development

- The site has five static-first pages with developer-maintained content. The [approved development scope](requirements.md#approved-mvp-development-scope) excludes a CMS, an administrative panel, a database, authentication and accounts, a patient portal, and real-time booking.
- Appointment forms request clinic follow-up and require name, phone, email, and message on every layout. Development uses a provider-independent request handler, mocked email, and synthetic data. Production email delivery remains subject to clinic approval.
- Reviews and testimonials are static. Implement approved Figma motion with native browser capabilities where practical and support reduced motion. Exact animation details still need design evidence.

## Proposed MVP defaults

Plan for static downloads without patient uploads, static map artwork with an external directions link, and direct links to approved review and social platforms. Live review integrations are outside these defaults. Analytics can be considered if requested. These defaults provide a basis for planning while the clinic confirms documents, artwork, and destinations. [Proposed MVP defaults](requirements.md#proposed-mvp-defaults)

## Production approvals and release decisions

| ID and priority | Question or approval needed | Suggested owner and impact |
|---|---|---|
| Q2 · **PRODUCTION GATE** | Approve the production email recipient and provider, authorized recipients and access, end-to-end handling and follow-up, privacy requirements, and retention and deletion. Approve the required message field guidance and submission feedback copy. | Clinic operations and privacy decision owner. Gates enabling live requests and email delivery. |
| Q3 · **RELEASE GATE** | Confirm the Patient Forms document list, accessible originals, names, versions, and patient handoff instructions, including whether to print and bring the forms. | Clinic operations and document owner. Gates publishing the download links and instructions. |
| Q4 · **IMPORTANT** | Confirm clinic name, address, phone and fax, hours, terms for cancellation and consultation, offer eligibility and details, service claims, practice metrics, and staff roles and biographies. The desktop info bar shows Monday–Thursday closing at 4:00pm (`135:1722`). The Home desktop and mobile footers show 5:00pm (`135:1673`, `367:2733`). | Clinic content owner. Resolve the hours conflict before publishing clinic details or local search metadata. |
| Q5 · **IMPORTANT** | Approve destinations for appointment CTAs, service tiles, “Explore now,” “Visit & Contact,” directions, review and social platforms, and “See more.” Confirm if “Book an appointment” needs revised copy to set the expectation of clinic follow-up, whether Yelp needs a control, and whether the offer text links to a call. | Design and clinic content owners. Affects interaction and release checks. |
| Q6 · **IMPORTANT** | Provide approved original artwork, photos, fonts, map artwork, and icons. Verify licenses and provenance, including generated-image layers, and secure staff and testimonial publication permissions. | Design and clinic content owners. Gates publication of individual assets and reviews. |
| Q7 · **IMPORTANT** | Approve a 404 treatment and unavailable-resource handling. Determine whether a privacy notice, emergency contact guidance, or other supporting content is needed. Confirm production verification and incident ownership. | Clinic operations, design, and project owners. Applies before release. |
| Q8 · **RELEASE GATE** | Confirm hosting, the production domain and ownership, and support for static delivery and server-side request handling. Review any hosting implications for the approved production data flow. | Project owner and clinic privacy decision owner as applicable. Architecture planning can evaluate options. Final approval gates live hosting and deployment. |

## Remaining Figma access and design questions

- **Q1 · Design coverage.** At discovery, the Figma plugin's View-seat call limit blocked screenshots, targeted design context, Services mobile `397:5149`, Patient Forms desktop and mobile `210:1102` and `376:2887`, and Contact Us mobile `393:4861`. Metadata was available for six public page frames plus the Burger Menu and Info Bar set. The design owner needs to confirm missing layouts, styles, interaction states, and any additional pages. This gates visual implementation and verification where evidence is missing. [Figma map](figma-map.md)
- **Q9 · Animation and interaction details.** Confirm which elements animate, the triggers, durations, easing, and start and end states across desktop and mobile. Confirm the intended reduced-motion behavior, mobile menu transitions, and whether or how the three Info Bar variants switch. The design owner needs to verify these details before final motion implementation and acceptance.
- **Appointment field markers.** Figma metadata shows required marks for name, phone, and email in the inspected mobile forms. The inspected desktop fields omit them. The approved MVP requires consistent indicators and validation for all four fields at both widths. [Design system](design-system.md)

## Risks and follow-up evidence

| Risk | Evidence that resolves it |
|---|---|
| Fidelity gaps between approved frames and production | Complete the blocked frame reads. Record screenshots, node-level visual properties, and approved visibility and state decisions. |
| Sensitive information enters a public form or an external service | Approve the message guidance and complete a data-flow review covering recipients, processors, telemetry, access, and retention. Verify with synthetic submissions before enabling the form. |
| Outdated documents, claims, or clinic details reach patients | Record the source, approving owner, and current version for each release asset and content item. Resolve hours and marketing terms before publication. |
| Missing feedback creates uncertainty about a request or download | Approve the feedback copy and test confirmation, failure and retry, unavailable files, and external-link fallbacks. |

Related discovery records include the [Figma map](figma-map.md), [design system](design-system.md), and [requirements](requirements.md).
