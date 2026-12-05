# Design system discovery

The observations below come from Figma layer metadata for the frames listed in the [Figma map](figma-map.md). Dimensions and positions are measurements of particular layers. Design-token definitions and visual styles need targeted design context and screenshots.

## Confirmed dimensions and patterns

| Pattern | Desktop reference | Mobile reference |
|---|---|---|
| Reference frame | 1728px across the observed desktop frames | 393px across the observed mobile page frames |
| Content span | 1528px with 100px side insets in Home metrics `135:1565` and the photo band `135:1642` | 333px with 30px side insets in the Home intro `327:2206`, service group `345:2480`, and appointment content `345:2479` |
| Header bars | Info bar 55px, navigation bar 120px on Home `135:1709`, `135:1697` | Info bar 25px, main bar 70px `424:6165`, `424:6162`. The 59px status bar is device chrome. |
| Section spacing | Examples include 50px top inset in the Home services heading and 50px inner inset in the desktop senior offer `135:1606`, `371:2799` | Examples include 25px top inset in the Home service and review headings, and 20px gaps between service cards `341:2322`, `345:2483`, `345:2480` |
| Buttons and links | Home hero CTA 409 × 81px and Services appointment CTA 326 × 61px `135:1514`, `272:1006` | Home hero CTA 231 × 38px, intro CTA 333 × 39px, and form submit 311 × 32px `312:1898`, `327:2243`, `345:2474`. These are visual bounds. Verify hit areas separately. |
| Form geometry | Home form 789px wide, with 377px name and phone fields and full-width email and message rows `135:1630` | Home form frame 333px wide, with four 312px field rows stacked in sequence `345:2473` |
| Icon sizing | Home info bar icons 25px, Home hero calendar 29px, review stars 50px `135:1713`, `135:1515`, `373:2812` | Hero calendar 15px, sample service arrow 24px, open-menu close icon 30px, review stars 32px `312:1895`, `341:2315`, `312:2100`, `345:2505` |

The geometry suggests reusable content spans, dividers, section insets, and primary and secondary button treatments. Confirm where each pattern applies before assigning token names or values.

## Responsive patterns

- **Navigation.** Desktop shows all five destinations inline with a CTA instance. Mobile uses a menu trigger and an open menu with five entries and a close control. Account for status-bar offsets when comparing screenshots with browser viewports.
- **Home hero and content order.** On desktop, the slogan precedes the appointment CTA, and a “Visit & Contact” group appears alongside address and phone details lower in the hero. On mobile, the CTA precedes the slogan and the hero metadata has no matching contact group. The desktop feature strip and standalone photo band have no separate counterparts in the mobile layer tree. The mobile appointment section includes a photo below the form. Confirm image identity before treating it as a relocated desktop image.
- **Columns and cards.** Home metrics and About Us practice values change from four across to two by two. Home service previews change from wide rows to stacked cards. The paired mobile images in the first card are 140 × 140px, compared with 236 × 236px for a desktop image in the same service row. The footer moves from columns to a vertical stack. The review moves from a side-by-side composition to copy, platform buttons, and review card in sequence.
- **About Us and appointment layout.** The About Us group photo moves above the mission and vision on mobile. Staff profiles stay in sequence. Home and About Us stack the form fields on mobile, compared with a paired name and phone row on desktop. The mobile About Us appointment photo appears before the form, compared with the desktop side-by-side layout.
- **Image cropping and scaling.** The Home practice-intro desktop photo layer is 843 × 474px inside a 686 × 263px slot, offset left and up `135:1591`–`135:1592`. The mobile photo layer is 390 × 220px inside a 333 × 128px slot and also offset left and up `327:2217`–`327:2218`. The Contact Us desktop photo similarly extends outside its 657 × 510px slot `194:836`, `201:979`. Verify visible edges, subject position, and approved sources with screenshots.
- **Typography and density.** Mobile headings and labels occupy smaller text boxes and sometimes wrap differently. For example, Home hero heading bounds are 621 × 327px on desktop and 271 × 144px on mobile `135:1502`, `312:1863`. Bounds alone leave font size, weight, and line height unverified.

Proposed behavior between references uses fluid content widths and layout changes at widths where navigation, text, or controls need more room. Preserve reading order, usable control sizes, and approved focal areas. Confirm layout transitions across the [acceptance viewports](requirements.md) before setting breakpoints. Services and Contact Us mobile and both Patient Forms layouts still need their own comparisons.

## Visual properties pending extraction

| Property | Evidence to capture |
|---|---|
| Colors | Exact surface, text, accent, border, and state colors, including opacity and any gradients. Record Figma variables or styles when attached. |
| Typography | Family, weight, size, line height, tracking, and case for headings, body, labels, and buttons across both widths. Record licensed font sources. |
| Shapes and depth | Exact corner radii, borders, dividers, and shadow values. Rounded-rectangle layer types establish the layer shape only. |
| Buttons, links, and controls | Default, current, hover, focus, and pressed treatment where designed. Capture form labels, input boundaries, required marks, disabled and pending treatment, and validation and feedback states where present. |
| Icons and imagery | Confirm fills and strokes, icon source sets, export candidates, crop bounds, overlays, and decorative versus informative usage. |

Resume with screenshots and targeted design context for the header and open menu, Home hero, one service card and CTA, one form at each width, the review block, and the footer. Confirm matched values across further sections before proposing shared tokens.

## Inconsistencies to resolve

- The desktop info bar lists Monday–Thursday closing at 4:00pm. Desktop and mobile footers list 5:00pm `135:1722`, `135:1673`, `367:2733`.
- **Appointment field indicators.** Figma metadata shows asterisks for name, phone, and email in the mobile Home and About Us forms. The inspected desktop labels omit the asterisks. The approved MVP development requirement applies consistent required indicators and validation to name, phone, email, and message on desktop and mobile. [Appointment request handling](requirements.md#appointment-request-handling)
- Desktop nav says “About,” while the mobile menu says “About us.” That difference may be intentional.
- The service preview CTA instances are not all equally visible in layer metadata. For example, mobile smile transitions exposes “Explore now,” while mobile same-day crowns does not expose a corresponding button layer in the retrieved tree. Verify screenshot coverage and intended behavior before applying a uniform CTA rule.
