# Website requirements

The site is for prospective and existing patients seeking information about the practice, services, office access, patient forms, and appointment requests. Staff who receive and handle requests are also affected by the workflow. The [Figma map](figma-map.md) records design evidence. The [open questions](open-questions.md) track outstanding production approvals and design verification.

## Approved MVP development scope

- Build a static-first, responsive, multi-page site for Home, About Us, Services, Patient Forms, and Contact Us. Developers maintain all website content, including static reviews and testimonials.
- The MVP excludes a CMS, an administrative panel, a database, authentication, user accounts, a patient portal, and real-time appointment scheduling or booking.
- Appointment forms request clinic follow-up. Name, phone, email, and message are all required.
- Implement animations according to the approved Figma design. Prefer native CSS and browser APIs. Introduce an animation library only when justified. Respect reduced-motion preferences.

These are development scope decisions. Production content, data handling, and delivery require the applicable clinic approvals. Route paths, any supporting pages, the technology stack, and hosting remain open.

## Proposed MVP defaults

- Offer approved static documents for download from Patient Forms. Patient document uploads are outside the proposed MVP.
- Use static map artwork with an external directions link.
- Link directly to approved review and social platforms. Keep testimonials static and omit live review integrations.
- Omit analytics unless requested. If requested, review the proposed setup against privacy requirements before enabling it.

## Functional requirements

| ID and interaction | Figma evidence | Proposed behavior | Decision required |
|---|---|---|---|
| F1 · Primary navigation and logo | Five ordered entries in desktop and open mobile navigation. Logo appears in both headers. | Link to each approved public page, expose the current page, and link the logo to Home. Preserve bookmarked and directly entered URLs. | Canonical paths and any path redirects. |
| F2 · Mobile menu and info bar | Menu trigger, open state, close icon, and three info bar variants. | Use a labeled trigger that exposes expanded state. Close via the close control, Escape, or destination selection. On dismissal without navigation, return focus to the trigger. If the menu blocks page interaction, keep focus within it while open. | Menu presentation, whether the header sticks, and info bar variant contents and switching. |
| F3 · Appointment and discovery CTAs | Home appointment, About Us preview, and service previews. Desktop Services shows an overview tile group and repeated appointment buttons. | Propose a consistent request destination for appointment CTAs, About Us for “Know more,” and relevant Services sections for “Explore now.” Track every control and destination in a link matrix. | Whether individual service CTAs open a local request section, Contact Us, or an approved workflow. Confirm tile and “Visit & Contact” behavior. |
| F4 · Contact and directions | Address, phone, fax, hours, and a map appear in inspected frames. | Make the phone usable for click-to-call. Use the proposed static map artwork and an accessible external directions link alongside the text address. Keep contact information available if an external destination fails. | Approved contact details, office hours, map artwork and destination, and any additional official contact links. |
| F5 · Appointment request | Visible forms use name, phone, email, message, and submit. Inspected mobile forms show required marks on name, phone, and email. About Us, desktop Services, and Contact Us show consultation and cancellation copy. | Apply the approved development behavior in [Appointment request handling](#appointment-request-handling). | Production workflow and privacy approvals, message guidance, feedback copy, and cancellation or consultation terms. |
| F6 · Patient documents | Patient Forms appears in both menus. Page and document controls are unverified. | Use the proposed download-only approach. Link to the approved current versions with descriptive, accessible labels and format and file size where useful. Provide approved instructions for obtaining or returning forms outside the website. | Exact document list, versions, version owner, and handoff instructions. |
| F7 · Reviews and senior offer | Home has a testimonial excerpt, “See more,” five stars, mobile Google and Facebook controls, Yelp in copy, and a senior offer with a call instruction. | Publish static approved testimonials and use direct review and social links. Provide static expansion or a source link only if that action is approved. If the offer includes a call action, use the verified clinic number. | Destination URLs, publication permissions and approved copy, “See more,” Yelp treatment, and offer eligibility and terms. |

### Appointment request handling

- **Approved development behavior.** Submitting requests clinic follow-up. The success state confirms receipt of the request. Require name, phone, email, and message in every layout. Use persistent labels, consistent required indicators, and consistent validation on desktop and mobile. Provide accessible validation, pending, success, and recoverable failure states.
- **Development configuration.** Use a mocked email sender and configure `slavanedelev@gmail.com` as the development recipient. Keep the recipient and email configuration server-side and keep request handling independent of the eventual email provider. Use synthetic submissions only. The mock sends zero real emails. Keep real patient data collection disabled in development.
- **Production intent and approval.** The intended delivery channel is email. Clinic approval is required for the production recipient, provider, privacy requirements, and actual data-handling workflow before enabling real submissions or email delivery. Keep submitted values out of logs, analytics, URLs, and error traces in every environment.
- **Proposed message guidance for clinic approval.** “Use this field for general scheduling details. Please leave out symptoms, diagnoses, medical history, and other sensitive information.”

### Functional acceptance

- **F1–F4.** Test every published navigation, CTA, and contact link against the approved destination matrix. Check direct entry to each public page. On mobile, test opening and dismissing the menu by pointer and keyboard, choosing a destination, and returning focus after dismissal. Verify that the business address remains available with external resources blocked.
- **F5.** At both reference widths, verify that all four fields show required indicators and that leaving any one blank prevents submission with an associated, accessible error. With synthetic data and a mock sender, test invalid input, pending and accepted requests, failure and retry, and rapid repeated submission. Verify that feedback is announced, success follows acceptance, and repeated attempts for a single action avoid duplicate requests. Check that the mock receives the configured development recipient server-side and makes no outbound email calls.
- **F6–F7.** Check each published document and external destination. Verify document title, file availability and accessibility, and that the opened file is the approved release version. Check the approved review behavior with keyboard and pointer, and confirm permission before publishing the testimonial.

## Non-functional requirements and acceptance

| ID and area | Requirement | Acceptance check |
|---|---|---|
| N1 · Visual fidelity | Match the approved reference layout, hierarchy, imagery, and states. Use approved originals and licensed fonts. | Compare screenshots for the five pages and open mobile menu at the approved 1728px desktop and 393px mobile widths as applicable. Exclude simulated device chrome from browser comparisons. Review spacing, typography, artwork, cropping, controls, and visibility. Resolve discrepancies or obtain explicit approval for deviations. |
| N2 · Responsive and browser compatibility | Support a fluid layout across narrow, intermediate, and wide screens. Proposed matrix covers the current and previous major desktop releases of Chrome, Edge, Firefox, and Safari at launch, plus Safari on iOS and Chrome on Android. | At 320, 393, 768, 1024, and 1728 CSS px, check for horizontal overflow, clipped content, or unusable controls. Verify core navigation, links, forms, and document actions on the agreed browser matrix and on iOS and Android. |
| N3 · Accessibility | Target WCAG 2.2 AA. Use semantic landmarks and headings, appropriate text alternatives, visible and unobscured focus, accessible forms, and reduced-motion support. | Combine automated checks with manual keyboard and screen-reader checks. Verify menu and form announcements, zoom and reflow, contrast, and target size, including the WCAG minimum of 24 × 24 CSS px or a permitted exception. Verify accessibility of published documents. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| N4 · Performance | Use responsive images, stable media dimensions, optimized licensed fonts, and limited client-side JavaScript. | On each of the five canonical public pages, the median of five valid mobile Lighthouse runs before release must meet all four category scores out of 100. Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, and SEO ≥ 95. See [N4 lab verification](#n4-lab-verification). |
| N5 · SEO and local visibility | Give indexable public pages unique titles and descriptions, canonical URLs, and page-specific headings. Keep visible business details consistent with approved local-business structured data. | Verify production indexability and crawlable navigation, sitemap entries for canonical public URLs, and valid structured data with the approved clinic name, address, phone, and hours. [Google local business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business) |
| N6 · Security and privacy | Require HTTPS, trusted-boundary validation, abuse controls, and restricted access for approved request handling. Approve the data flow, retention and deletion rules, access roles, and any processor before accepting live requests. Base public privacy statements on the actual approved workflow. | Test with synthetic data. Confirm that submitted values stay out of URLs, analytics, logs, and error traces and reach only approved destinations. Test invalid and repeated traffic, denied access, and handling under the approved retention policy. Record the data-flow approval as release evidence. |
| N7 · Maintainability | Developers maintain the static content. Keep shared business facts and reusable presentation consistent. Record ownership for clinic details, forms, assets, and policy text. | Trace all repeated contact and hours displays to an approved source. Verify clear content ownership and review procedures for updating public facts and document versions. |
| N8 · Reliability | Keep public navigation and clinic contact details usable when optional external services fail. Monitor availability and operational failures without collecting submission contents. | Verify direct URLs, a 404 response and useful recovery link, unavailable resource handling, and form failure recovery. Confirm alert ownership and that monitoring contains operational metadata only. |
| N9 · Motion | Implement approved Figma motion using native CSS or browser APIs where practical. Document the justification for any animation library. Respect reduced-motion preferences. | Compare motion triggers, timing, easing, and end states against approved design evidence at both reference widths where applicable. With reduced motion enabled, verify that nonessential motion is removed or reduced and that content and controls remain usable. |

Acceptance is evaluated against approved content, design references, and workflow decisions. Record skipped or blocked checks with their reason and owner at release review.

### N4 lab verification

Serve the production build with release settings in an isolated lab. Pin Lighthouse and Chrome versions, the runner image, mobile emulation, and CPU and network throttling. Run sequentially with clean browser storage and no competing browser jobs. Retain all reports and the test configuration. Assert the median score for each category on each page independently. Repeat invalid harness runs under the same conditions and report blocked verification if five valid runs cannot be obtained. [Lighthouse CI configuration](https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md#assertions)

Report field Core Web Vitals separately. When sufficient approved field data is available, target p75 LCP ≤ 2.5 s, INP ≤ 200 ms, and CLS ≤ 0.1 for mobile and desktop. The release lab gate uses the Lighthouse results. [Core Web Vitals](https://web.dev/articles/vitals)
