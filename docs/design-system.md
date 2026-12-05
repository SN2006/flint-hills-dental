# Design system evidence

Phase 2.1 records visual evidence. Phase 2.3 implements the shared CSS foundation described below. The [approved Figma file](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental) governs design decisions. The [Figma map](figma-map.md) records the original discovery. Asset sources and approvals are tracked in the [asset inventory](asset-inventory.md).

## Reference coverage

Paths are relative to [design-reference/](../design-reference/). Each PDF is one page. PDF dimensions are MediaBox coordinates in points and match the 1728-wide frame geometry numerically where identified. The PDFs carry no raster export multiplier.

| Local reference | Dimensions and scale | Frame match and coverage |
| --- | --- | --- |
| `desktop/Main.pdf` | 1728 × 7958 pt, 1:1 with desktop frame coordinates | Home `135:1494`. Header, hero, feature strip, services, form, photo band, review, offer and footer. |
| `desktop/Main1300.pdf` | 1300 × 5986.921875 pt, 75.2315% of Main | Scaled Home composition. Separate Figma node ID unknown. |
| `desktop/About Us.pdf` | 1728 × 8364 pt, 1:1 by width | About Us `180:497`. Practice intro, values, seven staff profiles, form and footer. |
| `desktop/Out Services.pdf` | 1728 × 12758 pt, 1:1 by width | Services `263:925`. The filename says “Out Services.” The page heading and section order match the recorded Our Services frame. |
| `desktop/Patient Forms.pdf` | 1728 × 1713 pt, 1:1 with current frame | Patient Forms `210:1102`. Intro, forms illustration, five controls, offer and footer. |
| `desktop/Contact Us.pdf` | 1728 × 1378 pt, 1:1 by width | Contact Us `194:908`. Request and consultation copy, form, group photo and footer. |
| `mobile/Main Mobile.png` | 1572 × 29528 raster px, verified 4× → 393 × 7382 frame px | Home `312:1923`. Width, fixed header landmark positions and targeted hero and review screenshots agree. |
| `mobile/Burger Menu.png` | 1572 × 3408 raster px, verified 4× → 393 × 852 frame px | Open menu `312:2031`. Header and menu positions match the targeted Figma context. |
| `mobile/about-us.png` | 393 × 8877 px, 1× | About Us `382:3536`. Full Figma MCP screenshot. |
| `mobile/services.png` | 393 × 14251 px, 1× | Services `397:5149`. Full Figma MCP screenshot. |
| `mobile/patient-forms.png` | 393 × 2220 px, 1× | Patient Forms `376:2887`. Full Figma MCP screenshot. |
| `mobile/contact-us.png` | 393 × 1796 px, 1× | Contact Us `393:4861`. Full Figma MCP screenshot. |
| `staff/Amara.png` | 6912 × 3168 raster px, consistent with 4× → 1728 × 792 | Desktop staff section in About Us, likely `184:600`. |
| `staff/Brian.png` | 6912 × 3412 raster px, consistent with 4× → 1728 × 853 | Desktop staff section in About Us, likely `177:360`. |
| `staff/Emily.png` | 6912 × 3392 raster px, consistent with 4× → 1728 × 848 | Desktop staff section in About Us, likely `180:569`. |
| `staff/Jesica.png` | 6912 × 3476 raster px, consistent with 4× → 1728 × 869 | Desktop staff section in About Us, likely `186:631`. |
| `staff/Martha.png` | 6912 × 3624 raster px, consistent with 4× → 1728 × 906 | Desktop staff section in About Us, likely `180:530`. |
| `staff/Peter.png` | 6912 × 3408 raster px, consistent with 4× → 1728 × 852 | Desktop staff section in About Us, likely `367:2513`. |

**Main1300 is a proportional export.** The expected height after scaling is 5986.9213 pt. A 133 pt feature-band height becomes 100.058 pt, and a 100 pt horizontal inset becomes 75.231 pt. All 116 text tag values and all 18 embedded JPEG payloads match as sets with counts. The export provides no evidence for a 1300px breakpoint.

**Missing local references.** The separate primary dentist profile PNG, form feedback states, standalone Info Bar variant exports, 404 design and prototype recording are absent. The About Us PDF and the full mobile screenshot cover the primary dentist profile.

**Freshness.** Figma appears in the producer entries of all six PDFs and the software tags of the eight Phase 2.1 PNGs. The PDF creation timestamps span 2026-12-05 05:03:02–05:03:33 UTC. The local exports carry no Figma revision identifier. The four Phase 2.2 mobile screenshots were retrieved directly by frame ID.

## Evidence and measurement conventions

- **Figma context** identifies properties returned by the plugin and checked against screenshots or the relevant local reference. Generated wrapper styles can misrepresent mixed text. For example, both hero screenshots and the PDF show a coral middle line where generated inner paragraphs all specify navy. The visible text runs use Bricolage Grotesque. The zero-size wrapper and its font are export artifacts.
- **Figma metadata** records frame bounds, layer names and placement. The Phase 2.2 screenshots now provide full visual coverage of all five mobile pages. Use visible labels when layer names are repeated.
- **PDF vectors and tagged text** give geometry, RGB values, content and available link annotations. The files use outlined lettering and Type 3 glyphs. PDF font operators, bounding boxes and baseline distances are insufficient to establish source font sizes, CSS line-height or letter spacing. The local Windows renderer omitted soft-masked content. Inspection copies with those masks disabled recovered the compositions for review, with crop edges, overlays and opacity treated as approximate. Measurements come from the original vectors, PNGs or Figma properties.
- **PNG samples** use the original raster. Divide the 4× Home and menu exports by 4 for frame coordinates. The new mobile captures are already 1×. Mobile references include a 59px simulated status bar. Adjust browser comparisons for that offset and exclude the device chrome from the website.

Phase 2.1 Figma MCP context covered the desktop header, both Home heroes, the Home practice intro, the mobile form and review block, the mobile service CTA, the open menu and the Info Bar variants. In Phase 2.2 the View-seat limit returned after the four full mobile screenshots and some standalone image requests. [Asset inventory](asset-inventory.md)

## Representative component measurements

Desktop dimensions below use Figma geometry unless marked PDF. Mobile values use Figma geometry or normalized raster. CTA dimensions describe visual bounds. Hit areas and reflow need independent browser verification.

| Component | Desktop | Mobile |
| --- | --- | --- |
| Header and Info Bar | Info Bar 55px and navigation 120px. Home nav `135:1697` has 50px link gaps, 1px top and bottom coral borders, a gradient from cream at 32.692% to cool gray-blue, and a 326 × 61px outline CTA. Address, phone and hours are visible together. | Info Bar 25px and navigation 70px below the simulated status bar. Logo and menu trigger replace inline links and header CTA. Open menu `312:2031` has a 120 × 60px logo layer, 30px close icon, 230px-wide link group and 30px gaps. Its hero backdrop uses 45% image opacity. |
| Hero and primary CTA | Hero copy starts on the 100px line. Three lines of 110px heading with coral emphasis, then location, slogan, 409 × 81px CTA and the contact group. CTA uses action navy, pink label, 1px coral border and 10px corners. | Three lines of 48px heading, location stacked, CTA before slogan. Artwork spans 393 × 698px below the header. The 231 × 38px CTA uses a horizontal gradient from `#D8DFEE` at 85% opacity to `#F7EDEB` at 31.25%, a 0.5px coral border and 7px corners. Desktop contact group and feature strip are absent in the mobile snapshot. |
| Section headings and body | The Home intro heading is 64px and the adjacent body is 24px at the inspected node. Navy type, coral heading emphasis and solid cream surface recur across PDF sections. Home metrics and About Us values use four columns with coral rules. | The review heading is 36px and supporting copy is 14px. The layout stacks title, imagery and copy in the Home intro. Home metrics and About Us values use two columns per metadata and the Home raster. |
| Service previews and secondary CTA | Six numbered rows with side-by-side title, copy, outline CTA and paired square photos. Sample image 236 × 236px. The Home PDF shows all six CTAs. | Six outlined cards at about 333px wide, with about 20px vertical gaps and paired 140 × 140px images. The first two cards are about 335px tall. All six captions show “Explore now,” including same-day crowns. The sampled CTA is about 291 × 39px with 0.5px coral border, 7px corners and 24px arrow. |
| Appointment form | Home form `135:1630` is 789px wide. Name and phone have 377px fields, followed by full-width email and message. The PDF shows underlines, coral field labels and a filled submit button. | Home `345:2473` is 333px wide with a 0.5px coral outer border, 10px corners, 20px row gap and 10px inline / 20px block padding. Four 312px underline rows stack, with 0.5px navy rules. Submit is 311 × 32px. The photo below the form matches the desktop photo-band subject and composition visually. About Us, Services and Contact Us metadata place the photo before the mobile form. |
| Review and offer | Review copy and Google/Facebook controls sit beside the warm card, approximately 594 × 414 pt in the derived PDF render. Offer text and amount sit side by side. | Copy, Google/Facebook controls and the 333 × 260px card stack. Card `345:2495` has a 1px coral border, 10px corners and five stars in a 188 × 32px group. PNG shows about 50px between card and offer. The offer stacks its copy and amount. |
| Footer | Logo, contact, office hours and map in columns with vertical coral rules and a full-width copyright rule. Patient Forms map slot is 466 × 261px `436:6631`. | Logo, contact, hours, map and copyright stack with horizontal coral rules. Main PNG shows about 30px gutters and a 332 × 213px map, consistent with mobile footer geometry on the other retrieved nodes. |
| Patient Forms | Five 340 × 56px controls laid out in two columns with the illustration alongside. PDF annotations attach to the first three controls. The other two controls have visible labels. | The screenshot confirms a 333 × 221px image slot and five 333 × 56px rows with 10px gaps. All five labels match the desktop export, including the displayed spelling “HIPPA Notice of Privacy Practices.” The schematic layer names repeat “Medical History Form.” Final labels and destinations remain under Q3. |

## Proposed tokens

Names are implementation proposals. Values marked **High** are confirmed for the cited Figma nodes or corroborated by the exports. **Medium** values describe local measurements or a proposed convention that still needs validation. Component-specific examples stay scoped to their cited usage.

| Semantic name | Value | Source and evidence | Confidence and usage |
| --- | --- | --- | --- |
| `color-text` | `#1A2B40` | Figma `135:1502`, `345:2486`; Main PDF vectors and mobile PNG | High. Primary text, selected controls and mobile field rules. |
| `color-text-muted` | `#626F77` | Figma `135:1511`, `312:1876`; Main PDF | High. Slogan and secondary text where shown. |
| `color-accent` | `#FC6B6E` | Figma `345:2483`, `135:1697`; Main PDF and mobile PNG | High. Heading emphasis, borders, rules and icons. Contrast review is required for text and functional boundaries. |
| `color-surface` | `#F9F2EF` | Figma `135:1556`, `345:2482`; Main PDF and mobile PNG | High. Main content surface and light-on-dark labels. |
| `color-surface-cool` | `#E4E7EF` | Figma `135:1697`, `312:1834`, `312:2031` | High. Cool end of header and mobile menu gradients. Preserve the observed component-specific stop positions. |
| `color-action-fill` | `#1E2D3F` | Figma `135:1514`, `80:425`; Main PDF | High. Desktop filled hero CTA and filled Know More variant. Mobile submit and review controls use `color-text` for their fill. |
| `color-on-action-pink` | `#FFB2B3` | Figma `135:1516`; Main PDF vectors | High. Pink label on the desktop hero CTA. Compare the similar desktop form label before reusing this value there. |
| `color-surface-review` | `#FFEEE7` | Figma `345:2495` and mobile PNG interior | High. Review quotation card. |
| `color-surface-offer` | `#FCECE8` sampled | Mobile Home PNG interior | Medium. Repeated offer treatment seen on Home and Patient Forms. Confirm source fill and opacity. |
| `font-sans`, `font-serif-control`, `font-serif-support` | Bricolage Grotesque, Cormorant Garamond, Cormorant Infant | Figma `135:1502`, `135:1516`, `312:1782` | High. Sans body and headings, serif controls and menu, serif supporting copy and controls. See usage below and verify licensed files before bundling. |
| `space-control-gap`, `space-stack-gap`, `space-section-inset` | 15px, 20px, 25px mobile / 50px desktop where shown | Figma `135:1568`, `345:2486`, `345:2473`, `345:2483`; Original metadata `135:1606`, `371:2799`; mobile card gaps | High at sampled locations. Small copy/icon gaps, stacked form and card gaps, and repeat section insets. |
| `content-gutter`, `content-width-reference` | 100px / 1528px at 1728px. 30px / 333px at 393px. | Metadata `135:1565`, `135:1642`, `327:2206`, `345:2473`; PDF vectors and PNG | High at references. Fluid width between references is a proposed implementation convention. A global maximum and breakpoints remain unverified. |
| `radius-control-compact`, `radius-card`, `radius-control` | 7px, 10px, 13px | Figma `312:1898`, `341:2313`, `345:2474`; `345:2473`, `345:2495`, `135:1514`; `135:1708`, `80:425`, `345:2491` | High. Compact CTAs, review/form shells and desktop hero CTA, and standard outline/filled or platform controls, respectively. |
| `border-fine`, `border-default` | 0.5px, 1px | Figma `345:2473`, `341:2313`, `312:2066`; `135:1697`, `135:1514`, `345:2495` | High. Thin mobile outlines and rules, plus standard nav, CTA and review borders. Assess device rendering and contrast. |
| Repeated shadow and motion tokens | No verified values | Static exports and selected Figma contexts; Info Bar and menu keyframe queries | Unverified. Softness in imagery and gradient overlays does not establish a reusable CSS shadow. |

### Typography by role

Values are Figma context properties for the cited text runs. “Normal” records the source's automatic line height. A dash indicates missing tracking evidence. Bricolage Grotesque runs sampled in context use optical size 14 and width 100. Radley Regular is used for the decorative mobile review quotation `345:2498` at 64px with a 22px line box and −5.12px tracking, a component-specific treatment.

| Proposed role | Family and weight | Size / line-height / tracking | Figma evidence |
| --- | --- | --- | --- |
| `type-hero` | Bricolage Grotesque Regular 400 | Desktop 110px / 0.99 / 1.10px. Mobile 48px / 0.99 / 0.48px. | `135:1502`, `312:1863` |
| `type-section-heading` | Bricolage Grotesque Regular 400 | Desktop 64px / 0.99 / 0.64px. Mobile 36px / 0.99 / 0.36px. | Desktop intro `135:1561`, mobile review `345:2483` |
| `type-body` | Bricolage Grotesque Regular 400 | Desktop 24px / normal / 0.24px. Mobile 14px / normal / 0.14px. | Desktop intro `135:1558`, mobile review `345:2486`. Desktop metrics also use Light 300 at 20px / 1.2 / 0.20px `135:1571`. |
| `type-hero-eyebrow`, `type-slogan` | Bricolage Grotesque Light 300; Cormorant Infant Semibold Italic 600 | Eyebrow 20px / normal / 1.40px desktop, 14px / normal / 0.98px mobile. Slogan 28px / normal / 0.84px desktop, 14px / normal / 0.42px mobile. | `135:1504`, `312:1872`, `135:1511`, `312:1876` |
| `type-nav`, `type-mobile-menu` | Desktop Cormorant Infant Medium 500 with Cormorant Garamond Bold 700 for current page. Mobile Cormorant Garamond Semibold 600 or Bold 700 for current page. | Desktop 28px / normal / —. Mobile 24px / 1.3 / 0.96px, uppercase. | `135:1703`–`135:1707`, `312:2048`–`312:2049`, `312:2104` |
| `type-action` | Cormorant Garamond or Cormorant Infant Semibold 600 | Garamond 24px desktop hero and 14px mobile hero/service/submit. Infant 20px desktop outline and 14px mobile review controls. Normal / —. | `135:1516`, `312:1896`, `341:2314`, `345:2475`, `135:1708`, `345:2487` |
| `type-info-bar`, `type-form-label` | Cormorant Infant Medium 500; Bricolage Grotesque Regular 400 | Mobile Info Bar 12px / normal / —. Mobile form 14px / 0.99 / 0.14px. | `312:1782`, `343:2455`, `345:2471` |

## Observed states and unresolved source details

- **Info Bar and mobile menu.** Figma confirms three clipped 393 × 25px Info Bar variants with address, phone, and hours shown respectively in `312:1833`, `312:1832`, `312:1831`. Local Home and menu show the address variant. Scoped motion queries returned no keyframe nodes for the Info Bar set or open menu. Prototype reactions, switching trigger, frequency, timing, easing and reduced-motion behavior remain open.
- **Navigation and buttons.** The desktop Home link is bold with a coral underline. The open mobile menu current item is bold coral. Know More exposes outline and filled variants `80:422`, `80:425`. These states establish appearances. Their hover, focus and pressed mapping, menu modality, sticky behavior and scroll-triggered effects remain unverified. PDF annotations and Figma links provide candidate phone and review destinations, including a Facebook reviews target for “See more.” Publication approval remains open.
- **Forms and content.** The static form shows the default fields and omits the mobile asterisk on Message. The inspected Figma material provides no pending, invalid, success or failure treatments. The Info Bar's 4:00pm Monday–Thursday closing conflicts with the footer's 5:00pm.
- **Contrast and responsiveness.** Coral on cream measures about 2.54:1, and coral on the cool gradient endpoint measures about 2.27:1. The reference widths establish visual targets. Breakpoint positions are unspecified.
- **Source properties and assets.** Verify crops, shared style bindings, unmapped text roles and shadow or prototype properties where evidence is available. Q6 tracks originals, licensing and publication approval. [Open questions](open-questions.md) · [Asset inventory](asset-inventory.md)

## Authorized implementation decisions

- **Responsive layouts.** Reproduce approved layouts where references support a direct comparison. Fill gaps using mobile Home, the open menu, available mobile metadata, desktop designs and shared patterns. Choose breakpoints for content fit. Preserve hierarchy, visual identity, logical reading and focus order, and reflow without horizontal overflow. Document significant deviations and label developer-designed layouts in visual review. Compare directly reproduced layouts to the matching 1728px or 393px reference. Review developer-designed layouts for pattern consistency, reflow and accessibility at reference and intermediate widths even when a matching screenshot is unavailable.
- **States.** Design missing hover, focus-visible, active, disabled, invalid, pending, success and recoverable failure treatments using the established visual language. Require and consistently mark all four appointment fields. Use accessible feedback, keyboard operation and recovery with synthetic test data and mocked email delivery. [Appointment requirements](requirements.md#appointment-request-handling)
- **Contrast.** Keep decorative accent colors and introduce semantic variants where text, focus indicators, interactive controls or functional boundaries need higher contrast. Verify each relevant pairing against its actual background and state at WCAG 2.2 AA.
- **Motion.** Implement Figma-confirmed behavior where evidenced. Add subtle developer-defined transitions or entrances where they support usability. Prefer CSS transitions, keyframes and native browser APIs such as `IntersectionObserver`. Record the evidence or developer decision, trigger, viewport scope, duration, easing, endpoints and reduced-motion behavior. Avoid layout shifts, excessive motion and delays in navigation or access to content.

These are authorizations for implementation. Clinic release approvals remain under [open questions](open-questions.md).

## Phase 2.3 CSS foundation

`SiteLayout.astro` imports `src/styles/global.css`, which imports `tokens.css` and `fonts.css`. The global stylesheet sets cream and navy defaults, uses the sans family, preserves native link underlines and control behavior, and sets responsive image sizing. Base body type is 1rem with 1.5 line-height and headings use 1.15 line-height for readability. The tighter Figma heading line-height is available to scoped roles. Component-specific styling belongs in the relevant Astro components.

### Implemented tokens

| Group | CSS custom properties | Values |
| --- | --- | --- |
| Observed palette | `--color-text`, `--color-text-muted`, `--color-accent` | `#1A2B40`, `#626F77`, `#FC6B6E` |
| Observed surfaces | `--color-surface`, `--color-surface-cool`, `--color-surface-review`, `--color-surface-offer` | `#F9F2EF`, `#E4E7EF`, `#FFEEE7`, `#FCECE8` (sampled) |
| Observed action palette | `--color-action-fill`, `--color-on-action-pink` | `#1E2D3F`, `#FFB2B3` |
| Functional color variants | `--color-accent-text`, `--color-text-muted-on-cool`, `--color-control-border` | `#A83F45`, `#58656D`, `#BD4E55`, developer-defined |
| Functional color aliases | `--color-on-action`, `--color-focus-ring`, `--color-focus-halo` | Cream surface, navy text and cream surface, respectively |
| Font stacks | `--font-sans`, `--font-serif-control`, `--font-serif-support`, `--font-quote` | Bricolage Grotesque with a system sans fallback. Cormorant Garamond, Cormorant Infant and Radley use Georgia and generic serif fallbacks. |
| Compact / wide hero | `--font-size-hero-compact`, `--font-size-hero-wide` | 3rem / 6.875rem (48px / 110px) |
| Compact / wide section heading | `--font-size-section-compact`, `--font-size-section-wide` | 2.25rem / 4rem (36px / 64px) |
| Compact / wide body roles | `--font-size-body-compact`, `--font-size-body-wide` | 0.875rem / 1.5rem (14px / 24px) |
| Reused type details | `--line-height-heading-tight`, `--letter-spacing-text` | 0.99 and 0.01em for evidenced sans roles |
| Control and stack spacing | `--space-control-gap`, `--space-stack-gap` | 0.9375rem and 1.25rem (15px and 20px) |
| Section insets | `--space-section-inset-compact`, `--space-section-inset-wide` | 1.5625rem / 3.125rem (25px / 50px) |
| Borders | `--border-fine`, `--border-default` | 0.5px and 1px |
| Radii | `--radius-control-compact`, `--radius-card`, `--radius-control` | 0.4375rem, 0.625rem, 0.8125rem (7px, 10px, 13px) |
| Container | `--content-gutter`, `--content-max` | `clamp(1rem, 0.5871rem + 5.2434vw, 6.25rem)`, 95.5rem (1528px) |
| Motion | `--motion-duration-*`, `--motion-easing-*`, `--motion-distance*`, `--motion-stagger`, `--motion-lift` | Shared tokens for control feedback, the compact menu and content entrances. [Phase 8.1 motion conventions](#phase-81-motion-conventions) |

Pixel equivalents assume a 16px root. Use the role-specific family, weight, tracking and line-height evidence in the typography table for action, navigation, slogan and quote styles. Shared role tokens leave component breakpoints and text wrapping to the component.

### Local fonts and responsive conventions

| CSS family | Declared weights and styles | Binary version |
| --- | --- | --- |
| Bricolage Grotesque | Normal 200, 300, 400, 700, 800 | 1.001 |
| Cormorant Garamond | Normal 600 and 700 | 4.001 |
| Cormorant Infant | Normal 500 and 600, italic 600 | 4.001 |
| Radley | Normal 400 | 1.003 |

All 11 declarations use local Latin WOFF2 binaries and `font-display: swap`. The Bricolage binaries are static instances of optical size 14 and width 100. Their `STAT` metadata and source CSS identify ExtraLight as 200 even though its `OS/2` weight class is 250. Use the explicit face weights. The browser requests the faces it uses, and future components can make preload decisions based on rendering needs. The unmodified SIL OFL 1.1 notices are distributed with the build under `/font-licenses/`. [Font provenance](asset-inventory.md#local-fonts)

`.content-container` centers the available width after two fluid gutters and caps it at 95.5rem. At a 16px root its inline gutter is 30px at 393px and 100px at 1728px. The 1rem gutter floor, interpolation, and wide cap are implementation conventions. Apply the class to content inside full-width surfaces. The placeholder navigation and main share the container and maintain their existing source order. The shared stylesheet uses relative text sizes and leaves breakpoint decisions to components.

### Contrast and keyboard treatment

The measured values below are luminance contrast ratios for opaque colors. Use 4.5:1 for normal text and 3:1 for functional boundaries and focus indicators. Check the actual adjacent colors of future image overlays, transparent surfaces and interactive states. [WCAG 2.2 contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG 2.2 non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

| Foreground or boundary | Cream | Cool | Review | Offer |
| --- | ---: | ---: | ---: | ---: |
| Main text and navy focus outline | 12.97:1 | 11.60:1 | 12.73:1 | 12.51:1 |
| Functional coral text | 5.48:1 | 4.90:1 | 5.38:1 | 5.29:1 |
| Original muted text | 4.67:1 | 4.18:1 | 4.59:1 | 4.51:1 |
| Muted variant on cool | 5.43:1 | 4.85:1 | — | — |
| Functional coral boundary | 4.33:1 | 3.87:1 | 4.25:1 | 4.17:1 |
| Decorative coral | 2.54:1 | 2.27:1 | 2.50:1 | 2.45:1 |

Use the darker coral variant when coral conveys text and the functional boundary variant when a coral rule identifies a control. Use the cool muted variant on the cream-to-cool gradient. On action navy, cream text and pink text reach 12.63:1 and 8.17:1, respectively. On the main navy surface they reach 12.97:1 and 8.38:1.

The skip link appears on focus and moves keyboard focus to the existing main landmark. The shared focus treatment pairs a 2px navy outline with a 2px cream halo so one edge has contrast on the evidenced light and dark surfaces. Forced colors use the system highlight outline. Phase 2.3 originally shipped static pages with a timing token for future controls.

## Phase 3 shared shell

- **Reference treatment.** The desktop header follows the 55px Info Bar and 120px logo/navigation/CTA band in Main PDF. The mobile reference has a 25px Info Bar, 70px logo band and 698px of open-menu artwork at the 393 × 793 usable frame. The first 59px of the local export are simulated device chrome. The open menu uses the extracted artwork and storefront wordmark at 45% opacity.
- **Responsive layout.** The desktop navigation fits from 72rem (1152px at the default font size), where logo, links and CTA fit at their compact sizes. Gaps and sizes grow toward the 1728px reference. Header groups can wrap when text is enlarged. The footer uses the measured four columns from that width and stacks below it. The mobile header has 44px menu and close controls. It renders inline navigation as a fallback when menu enhancement is unavailable.
- **Interaction.** The mobile menu occupies the viewport and uses native modal dialog semantics. Opening it focuses Close. Escape and Close restore focus to the trigger. Tab and Shift+Tab wrap at the modal boundaries. Selecting a link follows normal navigation. Resizing to desktop closes the dialog and moves focus to the current or first desktop nav link. The dialog can scroll when its contents need room and blocks background interaction and scrolling while open.
- **Info Bar and motion.** Address is the initial mobile detail. The added chevron cycles address, phone and weekday hours on request, preserves the selection between header and dialog, and announces the requested change. The visible phone variant is callable. The bar reserves space for the variants. The menu and Info Bar change instantly. The desktop CTA uses the shared 150ms color transition and the reduced-motion duration. The header scrolls with the page.
- **Accessible and provisional treatments.** Functional coral replaces the lighter decorative coral for active text, contact glyphs and control boundaries. The mobile current link adds an underline to its bold weight and `aria-current`. The footer directions card keeps the reference footprint with an unillustrated Contact Us link. Both that link and the desktop appointment CTA use `/contact-us/`. The displayed 5:00 p.m. Monday–Thursday close follows the footer evidence pending clinic confirmation. [Open questions](open-questions.md) · [Asset inventory](asset-inventory.md#phase-3-local-application-assets)

The local Chromium comparison measured 55px + 120px for the desktop Info Bar and navigation, and 25px + 70px for mobile at 393px. The Info Bar grows to about 36px at 320px to fit the address. Navigation fits on one row at 1152px, 1440px and 1728px. The rendered footer height is about 406px at 1728px and 802px at 393px. The stacked directions panel caps its width at 466px at intermediate sizes.

## Phase 4.1 Home implementation

- **Hero.** The compact scene uses the portrait artwork and puts the appointment link above the slogan. At 640px the landscape scene and a protective cream gradient take over, with the slogan above the link. At 1152px the wide CTA and contact group appear. The reference-width desktop scene uses the prepared artwork at its original aspect ratio, cropped above the visible area by the same amount as the overlapping header in the reference. The simulated mobile status bar is excluded from the visible comparison.
- **Practice.** The introduction stacks below 768px. The metrics use two columns below 992px and four above. The feature strip appears at 1152px. Below it, the introduction shows “Family Dentistry · For Ages 5+” so the design-derived age information stays visible. The other tiles contain service themes and promotional labels. All claims remain provisional. The philosophy uses stacked, two-column and three-column layouts as the title, image and body gain room.
- **Accessibility and motion.** Heading emphasis and metric labels use the functional coral token. Wide and compact Hero slogan text uses the muted-on-cool token over the artwork. Both Home CTA borders use the shared 150ms hover transition and the reduced-motion token. Page-wide scroll motion is deferred to Phase 4.3.
- **Integration.** The wide Info Bar uses slightly smaller type near 1152px to prevent a verified fallback-font wrap while the local serif loads. The 1728px type size stays at 20px.

## Phase 4.2 Home implementation

- **Service previews.** One ordered list and repeated card template carry the six design titles, descriptions and image pairs. Compact cards round the image corners and place the link below the pictures. Two columns of cards fit from 736px when text and container size permit. At 1152px the list uses numbered desktop rows, a narrower outline CTA and square image pairs. The numbers and arrow are decorative. Each “Explore now” link includes the service name in its accessible name and links to its corresponding Services section as of Phase 6.2. The card titles use the closest existing Bricolage Grotesque weight to the Figma Medium face.
- **Appointment layout.** Home owns the heading, supporting copy and photograph. The shared `AppointmentForm.astro` presentation is sized by its own container. At 512px of available inline space, it uses parallel name and phone columns and full-width email and message rows. The compact panel uses the outlined card visible in the mobile reference. All four labels have asterisks and appear in a list named “Required appointment fields.”
- **Public appointment preview.** The card contains static field labels and a disabled `type="button"` Submit. A visible explanation and Contact Us link follow the card. The link is the preview's only keyboard action. The component has no browser form, editable fields, form action or submission script. The space added by the contact note is an accessibility and privacy decision.
- **Developer-defined control states.** The component starts with the evidenced navy action and underlined fields. It uses the shared focus-visible ring and fast hover transition. Future interactive fields can use the field wrapper for focus and the deeper coral underline for `aria-invalid="true"`. Disabled controls have muted styling. A future busy group can use `aria-busy="true"` for dashed pending styling. Feedback can use `.appointment-feedback` with `data-status="success"` for the cool surface or `data-status="error"` for the warm error surface. Phase 5 must supply explicit feedback text, programmatic associations, status announcements and retry behavior in the isolated mock profile. The public preview must stay non-collecting.
- **Appointment photo.** One lazy responsive image follows the preview. It uses the bottom crop on mobile, a shallower crop at intermediate widths, and the 1528 × 378px band with a 10% black overlay at the desktop reference width. The photo and service images use low fetch priority. Phase 4.1 Hero delivery stays in place. [Asset inventory](asset-inventory.md#phase-42-local-application-assets)

## Phase 4.3 Home implementation

- **Reviews.** One static excerpt with author attribution and an accessible five-star rating follows the two platform links in reading order. At 1152px the testimonial sits to the right of the invitation. The two platform controls use the evidenced PDF and Figma links, and “See more” follows the evidenced Facebook reviews target. They open in the current tab with referrers disabled. Yelp appears in the evidenced copy. The links use the shared arrow, focus ring and 150ms foreground transition.
- **Senior offer.** The amount and details stack below the heading and eligibility copy. At 1152px the amount moves to the right of a vertical rule. Functional coral applies to the eligibility and amount. The underlined call instruction points to the existing clinic phone. Offer terms and the telephone action remain provisional.
- **Motion.** On supporting browsers, Home section H2s and the appointment photo translate upward 6px over their viewport entry range with `ease-out`. These developer-defined CSS animations preserve content opacity and layout dimensions. Reduced motion and unsupported browsers use the static position. The Hero and footer retain their existing behavior.

## Phase 5 appointment states

The public profile retains the inert visual component. The mock profile uses the same underlines, typography and compact or wide field layout. Persistent labels sit above the active controls. The message field is vertically resizable. The mock turns autocomplete off to discourage prefilling real contact details.

Field errors appear with the underlined field and are associated with the control. Validation focuses the first invalid field. A live status outside the busy card announces submission and its result. Completion focuses the result or the first rejected field. The busy state disables the controls, and a recoverable failure allows the user to retry with their current entries.

The 393px open menu keeps the reference artwork crop and link cadence. A cream overlay softens the artwork behind the links in wider or shorter compact viewports. Sampling the darkest rendered background in each link text box at 320px, 393px, 768px and 1024px gave worst-case ratios of 4.78:1 for functional coral and 11.30:1 for navy. The two-tone keyboard focus treatment from Phase 2.3 remains in place. [WCAG 2.2 contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Phase 6.1 About Us implementation

- **Practice.** The mobile order is introduction, group photo, vision, mission and a two-by-two grid of values. The practice photo moves to the right at 768px. From 960px the values form one row. The displayed title uses the reference’s desktop and mobile capitalization.
- **Staff.** The compact profiles place title and role above the photo pair, followed by the biography and stacked Q&A. From 960px the photos and three short answers sit to the left of the biography. Martha’s and Jesica’s final answers use the full row. Each portrait pair has its own focal settings and shares a 425:460 frame ratio. Rendered copy uses the installed Bricolage Grotesque weights and the existing italic Cormorant Infant face. The local font metrics produce some wrapping and weight differences. [Asset inventory](asset-inventory.md#phase-61-local-application-assets)
- **Appointment.** Compact screens show the group photo between the heading and cancellation notice. From 960px the photo sits alongside the form and cancellation copy. The shared form uses its existing 512px container threshold for the two-column fields. The public contact alternative adds vertical space, and the isolated mock adds synthetic-use instructions and active, persistent field labels. The message field uses the same required marker as the other fields. The About Us controls use the `about-appointment` ID prefix.
- **Accessibility and motion.** The page has a single H1, regional H2s and seven profile H3s. Portrait and companion photos each have a descriptive alternative. The two cream surfaces use functional coral for text. On the mobile Q&A surface, coral reached 5.01:1 and navy reached 11.85:1. Muted text on cream reached 4.67:1. Body copy uses start alignment on narrow screens. Supporting browsers use the Home entry motion for the staff title, appointment heading and appointment photo, with a static reduced-motion state. The shared Directions panel accounts for the main footer artwork difference.

## Phase 6.2 Services implementation

- **Overview and links.** The desktop PDF obscures the overview heading behind the shared header. The page places “What we do” and its visible H1 above the grid. Desktop shows two rows of three links followed by a centered service and decorative logo. Mobile stacks the seven links. Each service link uses a native fragment, a focusable destination and a small scroll margin. In-page booking links target the consultation section. The Home previews use the same service IDs.
- **Detail compositions.** Preventative Care overlaps its checkup card and photo on wide screens. Restorative Dentistry presents its four phases and a desktop button group for selecting a treatment. The six treatment descriptions are all visible on mobile and with JavaScript unavailable. Crowns uses the outlined CEREC cards. Cosmetic Dentistry pairs the photo with the treatments. Smile Transitions overlaps the paired photos on desktop and shows them side by side on mobile. The dark Sports Guards section and the two-column Whitening layout preserve the reference order and contrasts. The main Services copy uses the installed fonts, and their metrics give some headings and paragraphs different wrapping and weights.
- **Accessibility.** The page uses the shared focus indicator and functional coral text on cream and pale cards, with light pink on navy. Compact copy uses start alignment. The responsive grid accommodates 200% root text size. Design numerals remain visible, while ordered lists and phase labels provide structural context. The selected desktop treatment button exposes its pressed state and panel relationship. Links follow native scrolling, and the shared reduced-motion token removes the hover transition.
- **Appointment.** The shared consultation component places the photo between the heading and cancellation notice on mobile and beside the form on desktop. The Services desktop photo aligns to the bottom of the form column. Public renders include the Contact Us alternative, which adds height beyond the reference. The isolated mock owns user input and uses the existing local endpoint. The shared footer's Directions panel accounts for the largest artwork deviation. [Asset inventory](asset-inventory.md#phase-62-local-application-assets)

## Phase 6.3 Patient Forms

The page retains the five reference labels, including “HIPPA Notice of Privacy Practices” for clinic confirmation under Q3. Phase 7 gives the three verified PDFs full-width underlined links and retains individual unavailable labels for the two controls without a design URL. The introductory copy is preserved from the reference and the shared senior offer follows the document list. [Destination record](phase-7-links.md#patient-forms)

## Phase 6.4 Contact Us implementation

- The consultation title is the page H1. Compact layouts place the group photo between the title and cancellation notice. From 960px the storefront group portrait sits beside the form, with its bottom near the Submit button. A responsive picture selects one photo from local WebP derivatives. The shared footer provides the clinic address, phone, fax and hours.
- The form uses the shared `contact-appointment` ID prefix and four required fields in the mock profile. Both profiles offer the clinic phone directly on this route. Other appointment placements continue to link to Contact Us. The header booking CTA and footer Visit & Contact link jump to focusable appointment and contact sections when used on Contact Us.
- The design comparison excludes simulated mobile status chrome. Functional coral, the required markers, the availability note and the existing provisional Directions panel are visible differences. The shared office hours follow the documented provisional 5:00 p.m. close. [Open questions](open-questions.md) · [Asset inventory](asset-inventory.md#phase-64-private-development-assets)

## Phase 8.1 motion conventions

The Figma frames establish the visual states, including the open compact menu and three Info Bar variants. Scoped keyframe queries returned no tracks for the sampled Hero, menu, Info Bar, service previews, staff profile, appointment controls, Senior Offer and Patient Forms. The review query reached the Figma seat call limit. The following motion is developer-defined and supersedes the earlier Home and About Us scroll-linked translation.

| Effect | Trigger and scope | Timing and endpoints |
|---|---|---|
| Hero copy | Home at all widths, on initial entry without a fragment | Heading, slogan and appointment link start 90ms apart. Each takes 580ms with `cubic-bezier(0.22, 1, 0.36, 1)`, rising 24px from 70% to full opacity. The eager Hero artwork stays static. |
| Content and photography | Opted-in sections across all five pages as they first enter the viewport | Content rises 16px in 560ms. Photography rises 24px in 620ms. Both start at 55% opacity and use the Hero entrance easing. Service cards in the same observer batch have 0, 90 or 180ms delays. |
| Compact menu | Native dialog opens or closes below 72rem | 300ms with `cubic-bezier(0.2, 0.65, 0.3, 1)`. A vertical clip and 12px slide reveal or retract the opaque panel. Browsers without discrete dialog transitions use the native immediate state change. |
| Compact Info Bar | User advances the clinic detail | The newly selected detail fades in and rises 4px in 200ms with `ease-out`. The outgoing variant becomes unavailable immediately. The grid retains the size of all variants. |
| Links and cards | Hover, press or keyboard focus on existing CTAs, review links, the offer phone link and available documents | 200ms with `ease-out`. Applicable controls rise up to 3px on hover and move 1.5px on press. Review link arrows move 3px. Text, underline and surface changes complement the existing focus indicator and navigation. |
| Appointment feedback | Field focus, validation, pending and result in the mock profile | 200ms with `ease-out` for field and status colors. The first visible status enters from 4px below at 75% opacity. Pending keeps its text and dashed button, with success and error using their existing cool and warm surfaces. |

Use explicit `data-reveal` markers on content groups or photographs and `data-reveal-group` on lists that need staggering. A shared `IntersectionObserver` watches below-the-fold content and unobserves each target on entry. Content renders at full opacity by default, including with missing JavaScript or observer support. Initial viewport content and priority images outside the Home copy entrance remain static. Focus and native fragment targets take precedence over a running reveal. Keep the dialog, focus restoration, Info Bar announcements, live form status and public contact alternative usable independently of animation.

Under reduced motion, entrances and dialog movement are omitted and interactive states switch immediately. Design or layout changes require their own approval. Verify motion using browser timelines as well as settled screenshots at 393px and 1728px.
