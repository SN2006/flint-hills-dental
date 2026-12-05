# Asset inventory

Phase 2.2 prepared local assets from the approved design and Phase 2.1 references. The owner prioritized standalone Figma exports, then embedded PDF assets. Request original files when the exports are insufficient and use raster crops as a last resort. [Figma design](https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental) · [Phase 2.1 references](design-system.md#reference-coverage)

| Status | Count | Meaning |
| --- | ---: | --- |
| APPROVED | 11 | Licensed webfont binaries ready for local self-hosting. |
| CANDIDATE | 54 | Private image and icon files awaiting provenance, rights and release decisions. |
| BLOCKED | 1 | Private map image available. Provider permission and attribution approval are pending. |
| NOT_AVAILABLE | 2 | Clean standalone mobile menu and close icons remain unavailable. |

The counts describe the Phase 2.2 inventory. Font notices, page references and separately governed patient documents are outside these counts. The source paths below are relative to the Git-ignored `design-reference/assets/`. Phase 3 copies authorized shared candidates into the application as listed below. The licensed fonts are in `src/assets/fonts/` and their release notices are in `public/font-licenses/`. Q6 tracks publication decisions. [Open questions](open-questions.md)

## Phase 3 local application assets

The project owner authorized these candidates for development and storage in the private project repository. The standard Astro build includes their generated derivatives. Treat that build as a private development artifact until clinic publication approval is recorded. Keep the original Figma compositions, extraction references, blocked Google Maps image and patient documents out of the application and public distribution.

| Asset and use | Application path | Source and provenance | Development / publication |
| --- | --- | --- | --- |
| Clinic logo in header, footer and open-menu storefront treatment | `src/assets/images/brand-logo.png` | Byte-identical copy of the 1774 × 887 transparent Figma fill below. Astro generates responsive WebP files. | Authorized / CANDIDATE. Clinic brand approval pending. |
| Mobile menu illustration | `src/assets/images/hero-mobile.png` | Byte-identical copy of the 941 × 1672 portrait Figma fill, including menu node `312:2165`. Astro generates responsive WebP files. | Authorized / CANDIDATE. Composite provenance and publication approval pending. |
| Header appointment calendar | `src/assets/icons/icon-calendar-navy.svg` | Byte-identical PDF vector derivative. The rendered path inherits the control foreground. | Authorized / CANDIDATE. Icon rights pending. |
| Address, phone, and clock icons | `src/assets/icons/icon-pin.svg`, `src/assets/icons/icon-phone.svg`, `src/assets/icons/icon-clock.svg` | Byte-identical PDF vector derivatives. The pin is shared with the footer directions area. Paths inherit the functional coral foreground. | Authorized / CANDIDATE. Icon rights pending. |
| Favicon | `src/assets/images/brand-favicon.png` | 64 × 64 transparent PNG from the tooth mark in the approved-for-development logo. Cropped and resized without changing the source logo. | Authorized / CANDIDATE. Same clinic brand approval as the logo. |
| Open menu, close menu and Info Bar advance cues | Inline paths in `src/components/SiteHeader.astro` and `src/components/InfoBar.astro` | Simple developer-drawn SVG lines. Menu and close geometry follows the local mobile references. | Authorized / shared layout review pending. |

## Phase 4.1 local application assets

The prepared sources below inherit the Phase 3 private development authorization. Imported files are byte-identical copies. Astro produces the WebP variants at build time. The practice and philosophy framing is applied in CSS. Q6 continues to govern public publication. [Open questions](open-questions.md#production-approvals-and-release-decisions)

| Home use | Prepared source and evidence | Application path | Development / publication |
| --- | --- | --- | --- |
| Wide Hero | `hero-desktop.png`, Figma `135:1501`, Main PDF image 79 | `src/assets/images/hero-desktop.png` | Authorized / CANDIDATE. Composite provenance and crop approval pending. |
| Compact Hero and storefront mark | `hero-mobile.png`, Figma `312:1853`. `brand-logo.png`, Figma `312:1877`. | Reused `src/assets/images/hero-mobile.png` and `src/assets/images/brand-logo.png` | Authorized / CANDIDATE. Composite provenance and brand approval pending. |
| Practice introduction | `home-practice.png`, Figma `135:1592` and `327:2218`, Main PDF image 93 | `src/assets/images/home-practice.png` | Authorized / CANDIDATE. Image provenance and crop approval pending. |
| Philosophy | `home-philosophy.png`, Figma `327:2302`, Main PDF image 55 | `src/assets/images/home-philosophy.png` | Authorized / CANDIDATE. Image provenance and crop approval pending. |
| Desktop feature strip | `feature-people.svg`, `feature-tooth.svg`, `feature-sparkles.svg`, `feature-heart.svg`, Main PDF vectors for `135:1525` | Same filenames in `src/assets/icons/` | Authorized / CANDIDATE. Icon rights pending. |
| CTA and contact icons | `icon-calendar-pink.svg` and `icon-arrow-coral.svg` from Main PDF. Calendar navy, pin and phone reuse the Phase 3 vectors. | New `src/assets/icons/icon-calendar-pink.svg` and `src/assets/icons/icon-arrow-coral.svg`. Reused `icon-calendar-navy.svg`, `icon-pin.svg` and `icon-phone.svg` in the same directory. | Authorized / CANDIDATE. Icon rights pending. |

## Phase 4.2 local application assets

The Home candidates below use the Phase 3 private development authorization. The imports are byte-identical to their prepared sources. Astro generates local responsive WebP files. Q6 governs publication. [Open questions](open-questions.md#production-approvals-and-release-decisions)

| Home use | Prepared source and evidence | Application path | Development / publication |
| --- | --- | --- | --- |
| Preventative Care pair | Main PDF 85 and 75 | `src/assets/images/service-preventive-model.jpg`, `src/assets/images/service-preventive-smile.jpg` | Authorized / CANDIDATE. Image rights and provenance pending. |
| Cosmetic Dentistry pair | Main PDF 89 and 59 | `src/assets/images/service-cosmetic-tooth-shade.jpg`, `src/assets/images/service-cosmetic-shade-guide.jpg` | Authorized / CANDIDATE. Image rights and provenance pending. |
| Same day crowns pair | Main PDF 71 and 99 | `src/assets/images/service-crowns-restoration.jpg`, `src/assets/images/service-crowns-treatment.jpg` | Authorized / CANDIDATE. Image rights and provenance pending. |
| Smile transitions pair | Main PDF 51 and 67, identical to Services PDF 4617 and 4651 | `src/assets/images/service-smile-aligner.jpg`, `src/assets/images/service-smile-result.jpg` | Authorized / CANDIDATE. Image rights and provenance pending. |
| Sports Guard pair | Main PDF 43 and 35. Image 43 is identical to Services PDF 4625. | `src/assets/images/service-sports-mouthguard.jpg`, `src/assets/images/service-sports-clear-guard.jpg` | Authorized / CANDIDATE. Image rights and provenance pending. |
| Teeth whitening pair | Main PDF 47 and 63. Image 47 also appears in Services PDF as 4605 and Figma `283:1273`. | `src/assets/images/service-whitening-kit.png`, `src/assets/images/service-whitening-exam.jpg` | Authorized / CANDIDATE. Image rights, provenance and manufacturer artwork permission pending. |
| Mobile appointment photo and desktop band | `home-appointment.png`, Main PDF 29 and Figma desktop fill `135:1644`. Mobile wrapper `345:2478` shows the corresponding crop of fill `343:2434`. | `src/assets/images/home-appointment.png` | Authorized / CANDIDATE. Confirm image provenance and subject permission. |
| Explore now arrow | Existing Main PDF derivative used in the Phase 4.1 introduction. The path inherits the service link foreground to match the navy reference. | Reused `src/assets/icons/icon-arrow-coral.svg` | Authorized / CANDIDATE. Icon rights pending. |

The 1448 × 1086 Home source provides the 333 × 157px mobile crop and the 1528 × 378px desktop band through CSS. Generated widths cap at the intrinsic size. The desktop reference frame displays the source about 6% wider than its intrinsic width. The separately prepared 323 × 255px group-photo crop belongs to the About Us, Services and Contact Us appointment sections and remains private reference material pending a standalone original.

## Phase 4.3 local application assets

| Home use | Prepared source and application path | Development / publication |
| --- | --- | --- |
| Five-star testimonial artwork | Main PDF vectors for `373:2812`, matched to mobile `345:2505`. Byte-identical copy of `icon-review-stars.svg` at `src/assets/icons/icon-review-stars.svg`. | Authorized / CANDIDATE. Icon rights and testimonial permission pending. |
| Review link arrow | Reused `src/assets/icons/icon-arrow-coral.svg` for the Google and Facebook controls. | Authorized / CANDIDATE. Icon rights pending. |

The review quotation uses the existing local Radley face. The senior offer uses local type and a CSS divider. The footer keeps the provisional Directions panel while the map artwork remains blocked.

## Phase 6.1 local application assets

The About Us page uses 16 byte-identical copies of prepared sources in `src/assets/images/`. Source hashes match and the imported files are distinct. Astro generates responsive WebP files for private development. Q6 governs public publication and subject consent. [Open questions](open-questions.md#production-approvals-and-release-decisions)

| About Us use | Application assets | Crop and source limits |
| --- | --- | --- |
| Practice introduction | `team-practice.png`, 1536 × 1024 | One source for the nearly 4:3 mobile and desktop frames. CSS keeps all six people visible and trims the sides. |
| Appointment | `team-appointment.jpg`, 1536 × 1024 | The prepared JPEG matches the subjects and poses in both About Us references. CSS frames it separately at both widths. The 323 × 255 Contact Us comparison crop remains in the private design references. |
| Seven staff profiles | The 14 `staff-*-portrait.jpg` and `staff-*-companion.jpg` files in the [staff source table](#staff-portraits-and-companion-imagery) | The embedded JPEGs range from 888 to 1536px wide. The portrait slots crop landscape photos and some companions substantially. Peter’s tighter headshot uses roughly 690px of its intrinsic width, which limits high-density sharpness. Brian’s illustrated companion and Jesica’s target scene retain the supplied compositions within their portrait slots. |

Original clinic photo masters and permission records are pending. Keep the candidate artwork and reference comparisons private.

## Phase 6.2 local application assets

The Services page adds five prepared images at byte-identical application paths in `src/assets/images/`. Sizes and source PDF objects are in the [Services imagery table](#services-imagery). Each remains a publication candidate under Q6.

| Services use | Asset | Implementation |
| --- | --- | --- |
| Preventative Care | `services-preventive-smile.jpg` | Responsive heart-shaped smile crop. The lead image is the only Services artwork with high fetch priority. |
| Restorative Dentistry | `services-preventive-treatment.jpg` | Responsive chairside crop from the portrait source. The prepared filename is historical. |
| Same-Day Crowns | `services-crown-restoration.jpg` | Landscaped crown illustration as shown in the detail references. |
| Cosmetic Dentistry | `services-cosmetic-shade-guide.jpg` | Portrait on desktop and a square crop on mobile. |
| Teeth Whitening | `services-whitening-product.jpg` | Square boxed Opalescence product. Manufacturer permission is pending for both whitening artworks. |

Services reuses the Home source files for the two Smile Transitions photos, sports guard, and whitening advertisement. It also reuses the brand mark, calendar and arrow artwork, and the About Us team appointment JPEG. The smaller mobile team crop remains private. All photos use local responsive WebP with CSS crop boxes and lazy loading below the lead artwork. Desktop and mobile framing use the same local master per composition. PDF-derived crops have finite detail at high pixel densities. Clinic content, brand, patient or staff likenesses, source provenance and publication rights remain subject to approval. [Open questions](open-questions.md#production-approvals-and-release-decisions)

## Sources and extraction

- **Figma fill** means the largest source image delivered by the standalone layer download tool, copied byte for byte. It preserves the intrinsic canvas. The designer's original files and third-party rights have yet to be established. For each of nine retrieved subjects, Figma also returned a lower-resolution version. Only the full-resolution copy is retained.
- **PDF object** means an embedded image derivative. PDFBox decoded each candidate with its associated soft mask and verified opacity. For opaque candidates, the original DCT/JPEG stream is stored byte for byte. Main logo object 39 and soft mask 37 verify the transparent treatment. The full-resolution Figma logo already carries that transparency. PDF page crops, gradients, opacity and overlays are separate from the intrinsic asset canvases.
- **PDF vector** means paths isolated from `Main.pdf` at the coordinates below, then translated into an SVG viewBox with their original fill colors. SVG dimensions describe the extracted path bounds rounded outward. Use the Figma control geometry for placement and padding.
- **Raster crop** applies only to the shared mobile appointment photo. The available PNG preserves the visible subject for private review at 1×. The standalone layer and its uncropped canvas remain outstanding.

## Brand, Home and shared imagery

Images in this table are opaque except for the logo.

| Asset and local filename | Intended use | Source and shared usage | Dimensions | Status and next evidence |
| --- | --- | --- | --- | --- |
| `brand-logo.png` | Header, footer, Services logo tile and storefront mark overlay | Figma fills `135:1700`, `312:1877`, `312:2067` share the same source hash. Footer `135:1686` / `367:2721`. All desktop PDFs also share the logo payload, e.g. Main 39 with mask 37. | 1774 × 887 PNG, transparent | CANDIDATE. Obtain clinic brand-use approval and preferred master artwork. |
| `hero-desktop.png` | Desktop Home tooth and storefront backdrop | Figma fill `135:1501`. Main 79. | 4096 × 2648 PNG | CANDIDATE. Confirm composite provenance and crop. |
| `hero-mobile.png` | Mobile Home hero and open menu backdrop | Figma fills `312:1853` / `312:2165` share the same source hash. The logo and menu opacity are separate treatments. | 941 × 1672 PNG | CANDIDATE. Confirm composite provenance and both crops. |
| `home-practice.png` | Home practice intro, desktop and mobile | Figma fills `135:1592` / `327:2218` share a source hash. Main 93. | 1672 × 941 PNG | CANDIDATE. Confirm art provenance and responsive focal area. |
| `home-philosophy.png` | Home philosophy image of an aligner under running water | Figma fill `327:2302`. Main 55. | 1086 × 1448 PNG | CANDIDATE. Confirm photographic or generated-image provenance. |
| `home-appointment.png` | Person holding a dental model in the Home desktop photo band and mobile appointment section | Figma fill `135:1644`. Main 29. Mobile reference `343:2434` matches visually. | 1448 × 1086 PNG | CANDIDATE. Confirm shared mobile source, crop, overlay and subject permission. |
| `team-practice.png` | About Us practice intro group photo | Figma fills `188:725` / `389:4816` share a source hash and match About Us PDF 93. | 1536 × 1024 PNG | CANDIDATE. Confirm approved photo, focal area and depicted staff consent. |
| `team-appointment.jpg` | Desktop About Us and Services appointment group photo | About Us PDF 25 and Services PDF 4599 share the same JPEG payload. | 1536 × 1024 JPEG | CANDIDATE. Confirm approved photo and subject consent. |
| `team-storefront.jpg` | Desktop Contact Us group photo in front of clinic | Contact Us PDF 25. Desktop appointment imagery references `201:941` / `201:979`. | 1536 × 1024 JPEG | Integrated for private development in Phase 6.4. Publication approval pending. |
| `team-appointment-mobile-crop.png` | Private mobile appointment comparison | Interior crop from `mobile/contact-us.png`, frame `393:4861`, x35 y361 at 1×, excluding the surrounding border. Phase 6.1 matched the About Us mobile scene to the prepared `team-appointment.jpg` through direct comparison. | 323 × 255 PNG, opaque | CANDIDATE. Limited resolution and crop flexibility. Retained as a reference. |
| `patient-forms-illustration.png` | Patient Forms still life of printed forms | Figma fill `210:1219`. Patient Forms PDF 30 and mobile `376:2862` match visually. | 1254 × 1254 PNG | CANDIDATE. Clinic must verify sample content and publication rights. |
| `footer-map.jpg` | Footer directions artwork | Main 19 with mask 17. Same JPEG in Main1300 24, About Us 19, Services 4593, Patient Forms 24 and Contact Us 15. Figma `135:1695` / `367:2751`. | 878 × 564 JPEG | BLOCKED. Contains Google attribution, map terms and rendered zoom controls. Obtain authorized artwork, required attribution and an approved directions URL. Keep the candidate private. |

## Services imagery

All rows are **CANDIDATE**, opaque and stored at intrinsic size. Confirm provenance, release rights, subjects, products and intended crops. Home uses square pairs on both reference widths. Home examples include `135:1625`, `339:2311`, `339:2312`. Services references include `272:938`, `283:1273`, `283:1294`. Compare use-specific crops against the relevant frame.

| Asset and local filename | Intended use | Source and reuse | Dimensions |
| --- | --- | --- | --- |
| `service-preventive-model.jpg` | Home preventive, dental model visualization | Main 85 | 1254 × 1254 JPEG |
| `service-preventive-smile.jpg` | Home preventive, smile | Main 75. Services 4655 is a distinct portrait composition. | 1254 × 1254 JPEG |
| `service-cosmetic-tooth-shade.jpg` | Home cosmetic, dental shade matching | Main 89 | 1254 × 1254 JPEG |
| `service-cosmetic-shade-guide.jpg` | Home cosmetic, shade guide fan | Main 59. Services 4661 is a distinct portrait composition. | 1254 × 1254 JPEG |
| `service-crowns-restoration.jpg` | Home same-day crowns, crown illustration | Main 71. Services 4635 is a distinct landscape composition. | 1254 × 1254 JPEG |
| `service-crowns-treatment.jpg` | Home same-day crowns, chairside treatment | Main 99 | 1254 × 1254 JPEG |
| `service-smile-aligner.jpg` | Home and Services smile transitions, aligner fitting | Main 51 = Services 4617 | 1254 × 1254 JPEG |
| `service-smile-result.jpg` | Home and Services smile transitions, smile close-up | Main 67 = Services 4651 | 1254 × 1254 JPEG |
| `service-sports-mouthguard.jpg` | Home and Services sports guards, gloved hand and mouthguard | Main 43 = Services 4625 | 1254 × 1254 JPEG |
| `service-sports-clear-guard.jpg` | Home sports guards, clear appliance | Main 35 | 1254 × 1254 JPEG |
| `service-whitening-kit.png` | Home and Services whitening kit art | Figma fill `283:1273`. Main 47 = Services 4605. Manufacturer permission pending. | 1254 × 1254 PNG |
| `service-whitening-exam.jpg` | Home whitening, mirror and smile | Main 63 | 1254 × 1254 JPEG |
| `services-preventive-smile.jpg` | Services preventative care, smile imagery | Services 4655 | 1122 × 1402 JPEG |
| `services-preventive-treatment.jpg` | Services restorative section, chairside treatment | Services 4645 | 941 × 1672 JPEG |
| `services-cosmetic-shade-guide.jpg` | Services cosmetic, shade guide fan | Services 4661 | 1122 × 1402 JPEG |
| `services-crown-restoration.jpg` | Services same-day crowns, landscape crown illustration | Services 4635 | 1448 × 1086 JPEG |
| `services-whitening-product.jpg` | Services whitening, boxed product | Services 4613. Manufacturer permission pending. | 1254 × 1254 JPEG |

## Staff portraits and companion imagery

All files are **CANDIDATE**, opaque JPEG derivatives of the indicated `About Us.pdf` objects. These pairs show portraits and the companion image used within each profile. The six `staff/*.png` compositions and the full mobile screenshot provide placement references. Confirm every subject, crop, original source, image provenance and publication permission with the clinic. Brian's companion layer `177:357` is labeled as generated in Figma. Verify the source or generation terms and check third-party subjects or artwork in the other companion images.

| Profile | Portrait / companion local filenames | PDF objects and dimensions | Desktop / mobile Figma profile |
| --- | --- | --- | --- |
| Dr. Antoinette Cancelada | `staff-cancelada-portrait.jpg` / `staff-cancelada-companion.jpg` | 57 / 111, both 1536 × 1024 | `169:254` / `382:3303` |
| Brian | `staff-brian-portrait.jpg` / `staff-brian-companion.jpg` | 99 at 1536 × 1024 / 87 at 888 × 1770 | `177:360` / `382:3498` |
| Martha | `staff-martha-portrait.jpg` / `staff-martha-companion.jpg` | 117 / 81, both 1536 × 1024 | `180:530` / `382:3538` |
| Peter | `staff-peter-portrait.jpg` / `staff-peter-companion.jpg` | 75 at 1140 × 1380 / 51 at 1038 × 1560 | `367:2513` / `382:3588` |
| Emily | `staff-emily-portrait.jpg` / `staff-emily-companion.jpg` | 105 / 63, both 1536 × 1024 | `180:569` / `389:4052` |
| Amara | `staff-amara-portrait.jpg` / `staff-amara-companion.jpg` | 69 / 43, both 1536 × 1024 | `184:600` / `389:4580` |
| Jesica | `staff-jesica-portrait.jpg` / `staff-jesica-companion.jpg` | 37 at 1536 × 1024 / 31 at 941 × 1672 | `186:631` / `389:4660` |

## Icons and decorative assets

The 12 SVGs are **CANDIDATE** PDF derivatives with transparent backgrounds. Figma exposed vector references in Phase 2.1. The View-seat limit prevented obtaining standalone vector assets in Phase 2.2. Verify icon ownership, licenses, mobile geometry where relevant, and whether each icon needs an accessible label. Coordinates are the top-left of each extracted viewBox in Main PDF page points.

| Asset and local filename | Intended use | Figma evidence / PDF position | SVG size |
| --- | --- | --- | --- |
| `icon-calendar-pink.svg` | Filled Home hero CTA | `135:1515`, mobile `312:1895` / 142, 880 | 23 × 23 |
| `icon-calendar-navy.svg` | Desktop header outline CTA | Header `135:1697` / 1326, 103. Calendar geometry repeated with another fill. | 23 × 23 |
| `icon-pin.svg` | Address, Info Bar and contact | `135:1713` / 100, 17. Repeated in desktop hero. | 19 × 21 |
| `icon-phone.svg` | Phone, Info Bar and contact | `135:1717` / 896, 17. Repeated in desktop hero. | 21 × 21 |
| `icon-clock.svg` | Hours, Info Bar | `135:1721` / 1118, 16 | 23 × 23 |
| `icon-arrow-navy.svg` | Service and outline CTA | `341:2315` / 767, 3576 | 21 × 11 |
| `icon-arrow-coral.svg` | Review platform CTA | `345:2487` / `345:2491` / 860, 6854. The other desktop review CTA repeats the same arrow. | 21 × 11 |
| `icon-review-stars.svg` | Five-star review group | `373:2812` / `345:2505` / 1099, 6812. Desktop group dimensions. | 288 × 42 |
| `feature-people.svg` | Home feature strip | `135:1525` / 99, 1161 | 54 × 44 |
| `feature-tooth.svg` | Home feature strip | `135:1525` / 516, 1153 | 50 × 60 |
| `feature-sparkles.svg` | Home feature strip | `135:1525` / 935, 1153 | 66 × 60 |
| `feature-heart.svg` | Home feature strip | `135:1525` / 1396, 1156 | 54 × 54 |

- **NOT_AVAILABLE** `icon-menu` (`424:6164`) and `icon-close` (`312:2100`). Full references show both. A clean standalone vector with a confirmed license is still needed. The raster pixels are composited with the header background.
- Separators, heading rules, gradients and overlays are styling evidence at `135:1697`, `312:1834`, `312:1898`, `312:2031` and in PDF paths and shading. The review quote is Radley text. Exclude Figma device chrome and its system fonts from website assets.

## Local fonts

All 11 files are **APPROVED** for local self-hosting under SIL Open Font License 1.1. The font filenames below are relative to `src/assets/fonts/`. Files are unmodified Latin WOFF2 distribution binaries. Phase 2.3 moved the unmodified notices to `public/font-licenses/` for distribution with the static build. PDF Type 3 glyphs, Figma wrapper fonts and simulated device fonts supply no site webfonts.

| Family and evidenced use | Files and styles | Binary version and distribution | Retained notice |
| --- | --- | --- | --- |
| Bricolage Grotesque, headings and sans copy | `bricolage-grotesque-{200,300,400,700,800}.woff2`, normal | 1.001, Google Fonts v9. Static files requested individually at `opsz=14`, `wdth=100`. The WOFF2 `STAT` table confirms both coordinates and the five requested weights. [Upstream](https://github.com/ateliertriay/bricolage) · [Google Fonts](https://fonts.google.com/specimen/Bricolage+Grotesque) | `bricolage-grotesque-OFL.txt` |
| Cormorant Garamond, buttons and mobile navigation | `cormorant-garamond-{600,700}-normal.woff2` | 4.001, Fontsource package 5.3.0. [Upstream](https://github.com/CatharsisFonts/Cormorant) · [Fontsource](https://fontsource.org/fonts/cormorant-garamond) | `cormorant-garamond-OFL.txt` |
| Cormorant Infant, supporting UI, selected buttons and slogan | `cormorant-infant-{500,600}-normal.woff2`, `cormorant-infant-600-italic.woff2` | 4.001, Fontsource package 5.3.0. [Upstream](https://github.com/CatharsisFonts/Cormorant) · [Fontsource](https://fontsource.org/fonts/cormorant-infant) | `cormorant-infant-OFL.txt` |
| Radley, decorative quotation `345:2498` | `radley.woff2`, 400 normal | 1.003, Google Fonts v24. [Upstream](https://github.com/googlefonts/RadleyFont) · [Google Fonts](https://fonts.google.com/specimen/Radley) | `radley-OFL.txt` |

Use explicit weight descriptors when implementing the local faces and retain the accompanying notices with distributed copies. In Google's Bricolage ExtraLight binary the `OS/2` weight class reports 250, while the source CSS and `STAT` both specify 200. All five Bricolage files lack variable axes because the coordinates were fixed during distribution.

## Duplicate and reference checks

- Confirmed 19 identical JPEG stream groups across the local PDFs using SHA-256, with 31 extra source copies avoided. Shared payloads include the footer map and logo, the About Us and Services desktop appointment photo, and four reused Home/Services images. The scaled Home PDF adds no unique image payload. Original reference documents were retained.
- Downloaded each unique full-resolution Figma fill once for the prepared assets. Shared fills include the brand logo, mobile hero/menu background, practice intro and team image. The nine lower-resolution renditions and equivalent PDF derivatives were omitted from the final assets.
- Saved and decoded full 1× PNGs under `design-reference/mobile/` for About Us `382:3536` (393 × 8877), Services `397:5149` (393 × 14251), Patient Forms `376:2887` (393 × 2220), and Contact Us `393:4861` (393 × 1796). Mobile Home and the open menu were already present. [Reference coverage](design-system.md#reference-coverage)

## Documents and linked evidence

- **Patient documents.** Both widths display New Patient Information Form, Medical History Form, Records Release Form, “HIPPA Notice of Privacy Practices” as spelled in the design, and Apollonia Plan. The desktop PDF has annotations for the first three candidate files, named `New_Patient_Information_Form.pdf`, `Medical_History_Form.pdf`, and `Records_Release.pdf`. Document downloads were outside phase scope. Q3 governs actual files, accessibility, version, final titles, destinations and handoff.
- **Reviews and social links.** Home PDF annotations and Figma `345:2487`, `345:2491`, `345:2496` identify Google and Facebook destination candidates, including the Facebook “See more” destination. Q5 governs links and Q6 governs testimonial publication.

## Phase 6.3 private development asset

- `src/assets/images/patient-forms-illustration.png` is the prepared 1254 × 1254 Patient Forms still life, used with responsive WebP derivatives. The source remains a private development candidate; clinic review of the sample content and publication rights is required before release.

## Phase 6.4 private development assets

- `src/assets/images/team-storefront.jpg` is a byte-identical copy of the prepared 1536 × 1024 desktop photograph. Astro generates 768px, 1106px and 1536px WebP widths. CSS frames the crop from the full source.
- The compact layout reuses `src/assets/images/team-appointment.jpg` and its existing responsive derivatives. The separate comparison crop and the blocked footer map stay in the private design references. Photo provenance, depicted staff consent and publication rights remain subject to Q6. [Open questions](open-questions.md#production-approvals-and-release-decisions)
