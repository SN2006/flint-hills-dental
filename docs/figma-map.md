# Figma map

[Flint Hills Dental design](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental) · File key `nGmr1XPhv1EAKjnfhJzMBI`

The supplied design references identify five public destinations. The desktop and mobile reference widths are 1728px and 393px. Figma metadata was available for eight of the twelve supplied nodes. It supports layer, text, and geometry observations. The plugin's View-seat call limit blocked screenshots, targeted design context, and four page frames. Full-file coverage, styling, and prototype behavior remain unverified.

## Public pages and supplemental frames

| Page or state | Desktop | Mobile | Coverage |
|---|---|---|---|
| Home | [135:1494](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=135-1494) | [312:1923](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=312-1923) | Metadata for both |
| About Us | [180:497](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=180-497) | [382:3536](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=382-3536) | Metadata for both |
| Services | [263:925](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=263-925) | [397:5149](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=397-5149) | Local desktop PDF and mobile PNG. |
| Patient Forms | [210:1102](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=210-1102) | [376:2887](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=376-2887) | Navigation label observed. Both frames blocked. |
| Contact Us | [194:908](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=194-908) | [393:4861](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=393-4861) | Local desktop PDF and mobile PNG. |
| Burger Menu | — | [312:2031](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=312-2031) | Open menu metadata |
| Info Bar variants | [312:1834](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental?node-id=312-1834) | — | Component-set metadata. Each of the three variants measures 393 × 25px. Variant contents and switching behavior are unverified. |

### Home

Section order follows vertical placement. The header sits above the hero content on both designs.

| Desktop, in order | Mobile, in order |
|---|---|
| Hero `135:1498` | Hero `312:1647` |
| Four-item feature strip `135:1525` | — |
| Practice intro and metrics `135:1556`, `135:1565` | Practice intro `327:2206`, then metrics `327:2250` |
| Practice philosophy `135:1594` | Practice philosophy `327:2294` |
| Six service previews `135:1604` | Six service previews `341:2320` |
| Appointment request `135:1627` | Appointment request with photo `343:2431`, `345:2478` |
| Photo band `135:1641` | — |
| Leave a review `135:1646` | Leave a review `345:2482` |
| Senior offer `371:2793` | Senior offer `382:2924` |
| Footer `135:1663` | Footer `367:2719` |

The service previews follow the same order at both widths. They cover preventive care, cosmetic dentistry, same-day crowns, smile transitions, sports guards, and teeth whitening. The metrics, photo band, reviews, and offer are Home-specific in the inspected frames. Separate mobile counterparts for the feature strip and photo band were absent from the frame metadata. Confirm their intended visibility in the visual review.

### About Us

Both versions follow the same sequence. The practice intro includes a group photo, vision and mission, and four practice values. Seven staff profiles follow with biographies, portraits and hobby images, and personal Q&A. The appointment and footer sections close the page.

| Section | Desktop | Mobile |
|---|---|---|
| Practice intro | `188:717` | `382:3278` |
| Dr. Antoinette Cancelada | `169:254` | `382:3303` |
| Brian | `177:360` | `382:3498` |
| Martha | `180:530` | `382:3538` |
| Peter | `367:2513` | `382:3588` |
| Emily | `180:569` | `389:4052` |
| Amara | `184:600` | `389:4580` |
| Jesica | `186:631` | `389:4660` |
| Appointment request | `201:926` | `389:4710` |
| Footer | `430:6470` | `430:6284` |

Phase 6.1 used the local `About Us.pdf` and `mobile/about-us.png` exports for content, layout and crop verification. The existing prepared artwork covered both widths. Desktop and mobile comparison details are recorded with the implementation. [About Us design decisions](design-system.md#phase-61-about-us-implementation)

### Services, Patient Forms, and Contact Us

- **Services desktop.** Overview with seven service tile instances and a logo tile `288:1397`, preventive care `272:929`, restorative dentistry `247:1614`, same-day crowns `263:702`, cosmetic dentistry `279:1080`, smile transitions `281:1132`, sports guards `281:1205`, teeth whitening `283:1265`, appointment request `434:6610`, and footer `430:6505`. Detailed sections combine procedure copy and imagery with treatments, numbered steps, or related content where shown. The local mobile export supplies the seven overview tiles and the full detail copy, including all six restorative treatments. Phase 6.2 uses native section links for the tiles and routes the in-page booking controls to the shared consultation appointment section. The reference does not establish prototype destinations.
- **Patient Forms.** Both menus show a Patient Forms destination. Section order, document names and counts, download controls, and patient instructions remain unverified.
- **Contact Us.** The desktop header precedes the consultation title, cancellation copy, form `194:817` and adjacent photo `194:816`. The mobile export places a different team photo between the title and cancellation copy, above the stacked form. The footer `430:6575` supplies the address, phone, fax, hours, map and copyright. [Local reference coverage](design-system.md#reference-coverage)

## Navigation, shared components, and states

The navigation order is Home, About Us, Services, Patient Forms, and Contact Us. Desktop labels the second item “About” at `135:1704`. The open mobile menu uses “About us” at `312:2104`. Route paths, CTA targets, and prototype navigation are unverified.

| Component and purpose | Usage and Figma nodes | Responsive behavior and visible states |
|---|---|---|
| Site header and primary navigation | Shared pattern on inspected pages. Home references `135:1697`, `424:6162`, `312:2031`. Other desktop headers `191:775`, `288:1398`, `194:838`. | Desktop logo, inline navigation and CTA instance. Mobile logo and menu icon in the page frame, five links and close icon `312:2100` in the open menu. Active, hovered, focused, and pressed styles remain unverified. |
| Info bar for clinic details | Desktop references `135:1709`, `191:787`, `288:1411`, `194:851`. Mobile instances include `424:6165`, `382:3293`, `312:2079`. | Desktop groups address, phone, and hours. The component set contains variants `312:1833`, `312:1832`, `312:1831`. Timing, selection, and contents remain open. Phone status bars such as `424:6166` and `312:2068` are device chrome. |
| CTAs for appointments and discovery | Home hero `135:1514` / `312:1898`, intro control `135:1593` / `327:2243`, service example `135:1617` / `341:2313`, Services appointment example `272:1006`. | Calendar and arrow icons appear with labels where exposed by metadata. Mobile exposes “Know more” and “Explore now.” The regular button layouts are evidenced. Additional styling and destination states remain open. |
| Service preview and detail patterns | Home `135:1604` / `341:2320`, Services overview `288:1397`, detail example `272:929`. | Home uses numbered desktop rows and stacked mobile cards with paired photos. Services uses a desktop tile grid and illustrated detail sections. Phase 6.2 links each tile to its service on the same page. |
| Divided information grids and staff profiles | Home metrics `135:1565` / `327:2250`, About values `188:747` / `389:4824`–`389:4832`, staff examples `169:254` / `382:3303`. | Four columns become a two-by-two grid. Staff content stays in the same sequence, with narrower photo and text arrangements on mobile. Metadata supports visible content and supplies no expansion state for profiles. |
| Appointment form, capture request details | Home `135:1630` / `345:2473`, About `201:928` / `389:4739`, Services `434:6612`, Contact `194:817`. | Name, phone, email, message, and submit. Desktop pairs name and phone. Mobile stacks fields and marks name, phone, and email with asterisks. Default layout is evidenced. Validation, pending, success, and failure are pending. |
| Review links and testimonial | Home `135:1646` / `345:2482`. Mobile platform instances `345:2487`, `345:2491`. | Desktop places a review card alongside the copy and controls. Mobile stacks copy, Google and Facebook controls, and a review card. Five stars and “See more” appear in the excerpt. An expanded state and a dedicated Yelp control remain unverified. |
| Promotional panel | Home `371:2793` / `382:2924`. | Desktop divides the message and offer amount. Mobile uses a compact panel. Confirm whether the call instruction has a clickable target. |
| Footer, clinic details and directions | Home `135:1663` / `367:2719`, About `430:6470` / `430:6284`, Services `430:6505`, Contact `430:6575`. | Desktop arranges logo, details, hours, and map in columns. Mobile stacks them above copyright. The map interaction and contact link targets are unverified. |

Potential missing page or state coverage includes 404, a privacy notice, appointment outcomes, and unavailable document or external-resource fallbacks. These are open requirements, as are any additional public pages beyond the five supplied destinations.

## Production asset inventory

| Asset | Example placements and nodes | Outstanding evidence |
|---|---|---|
| Clinic logo and brand artwork | Header `135:1700` / `424:6163`, footer `135:1686` / `367:2721`, mobile hero mark `312:1877` | Approved originals and permitted use |
| Home photography | Hero `135:1501` / `312:1853`, intro `135:1592` / `327:2218`, philosophy `135:1603` / `327:2302`, desktop band `135:1644` | Originals, rights, and approved crops |
| Staff and clinic imagery | Team `188:725` / `389:4816`, portrait example `170:267` / `382:3478`, hobby example `170:269` / `382:3479`, appointment `201:941`, `201:979`, `343:2434` | Staff approval, source files, and provenance, including layers named as generated images, such as `177:357` |
| Service photography | Home example `135:1625` / `339:2311`–`339:2312`, Services `272:938`, `283:1273`, `283:1294` | Approved originals, rights, and whether paired crops use the same source |
| Icons | Calendar `135:1515` / `312:1895`, pin `135:1713`, phone `135:1717`, clock `135:1721`, arrow `341:2315`, menu `424:6164`, close `312:2100`, stars `373:2812` / `345:2505`, review platform controls `345:2487` / `345:2491` | Approved drawings or source set and license |
| Map and external destinations | Map `135:1695` / `367:2751`, directions and review destinations | Approved artwork and destination URLs. Identify any third-party resources before approval. |
| Fonts and patient documents | Text examples `135:1502` / `312:1863`. Patient Forms references `210:1102` / `376:2887`. | Font families, weights, licensed webfont files, document titles, accessible originals, and version owners |

Keep approved production assets local and record each asset's source, rights, and approval. Temporary Figma export URLs are for retrieval only. Discovery did not export the asset collection.
