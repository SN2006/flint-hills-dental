# Phase 7 destination record

The project owner confirmed use of the exact destinations supplied in Figma. Destination approval covers link integration. Clinic approval for current document versions and contents, artwork and testimonial publication, clinic claims, and live appointment processing remains open.

On December 5, 2026, the six desktop PDF exports were checked for URI annotations. The visible design layers for all five pages at both reference widths and the open mobile menu were checked for text hyperlinks and URL interactions using read-only Figma MCP requests. Live HTTPS checks used unauthenticated GETs with redirect inspection. Browser tests use local interception for outbound navigation.

## Patient Forms

| Control and destination | Evidence | Verification and limitations |
|---|---|---|
| [New Patient Information Form](https://static1.squarespace.com/static/63ac95d0d805315f7b929d85/t/640b93aee3b3837c09e7d664/1678480303148/New_Patient_Information_Form.pdf) | `Patient Forms.pdf`, Figma `210:1234` and `424:6272` and their labels | HTTPS 200, no redirect, valid two-page PDF. The clinic name and personal and insurance information fields match the purpose. It has a tag tree. Its accessibility and release version still need review. The control opens a new tab as specified in both Figma frames. |
| [Medical History Form](https://static1.squarespace.com/static/63ac95d0d805315f7b929d85/t/640b93c05bbc085386534b3c/1678480321039/Medical_History_Form.pdf) | `Patient Forms.pdf`, Figma `I210:1244;210:1237` and `424:6275` | HTTPS 200, no redirect, valid one-page PDF. The visual heading reads “Flint Hills Dental, PA” and “Eaglesoft Medical History.” The scan has no extractable text or tags and is dated May 31, 2018. Request an accessible, current version from the clinic before release. |
| [Records Release Form](https://static1.squarespace.com/static/63ac95d0d805315f7b929d85/t/640b93daf436401f3dcd9e9a/1678480347541/Records_Release.pdf) | `Patient Forms.pdf`, Figma `I210:1254;210:1247` and `424:6277` | HTTPS 200, no redirect, valid one-page PDF. Extractable text identifies the clinic and release form. There is no PDF tag tree. Accessibility and the release version need clinic review. |
| HIPPA Notice of Privacy Practices | `Patient Forms.pdf`, Figma `I210:1264;210:1257` and `424:6279` | No URI annotation, text hyperlink, or URL interaction on either control. The title is preserved as written. Confirm the suspected “HIPAA” spelling correction and supply the intended notice. |
| Apollonia Plan | `Patient Forms.pdf`, Figma `I438:6695;436:6686` and `424:6281` | No URI annotation, text hyperlink, or URL interaction on either control. Confirm the title and supply the intended document. |

Available controls link directly to the hosted PDFs. The two missing documents have visible unavailable states. The links use referrer suppression and the new-tab control discloses that behavior in its accessible name.

## Reviews, contact and navigation

| Control and destination | Evidence | Verification and limitations |
|---|---|---|
| [Google Review](https://www.google.com/search?hl=ru-US&gl=us&q=Flint+Hills+Dental+P.A.,+104+Desmet+Ln,+St+Marys,+KS+66536&ludocid=13968504319282429039&lsig=AB86z5XJ0C9MPcOfHOymiSuyqa9N#lrd=0x87be5f53ad4f0181:0xc1da18ab8a56bc6f,3) | `Main.pdf`, `Main1300.pdf`, Figma `I135:1662;135:1452` and `I345:2487;135:1452` | The exact HTTPS URL identifies the clinic, Saint Marys address, and Google listing ID. A live GET returned 302 to Google's consent host, then 303 to Google Search and 200 with a JavaScript interstitial. The interactive review composer remains unverified. The stored link retains the design fragment and parameters. |
| [Facebook Review and See more](https://www.facebook.com/people/Flint-Hills-Dental-PA-Saint-Marys-Kansas/61576453133585/?sk=reviews) | `Main.pdf`, `Main1300.pdf`, Figma `I135:1661;135:1455`, `I345:2491;135:1455`, `145:2360`, `345:2496` | HTTPS 200 with the clinic name in the response and no redirect. Both controls use the same Facebook reviews destination. Individual reviews and authenticated posting were outside the check. |
| Clinic phone and offer call action `tel:+17853213455` | Phone annotations in all six desktop exports and Figma, including Home `135:1524` and `135:1668`. Senior offer copy says to call for details. | Valid normalized telephone URI for the displayed clinic number, shared across the Info Bar, Home phone and offer, footer and Contact Us appointment alternative. The offer reuses the evidenced phone destination. No calls were placed. |
| Footer fax `tel:+17853213466` | Fax annotation in all six desktop exports and Figma, including Home `135:1669` and `367:2727` | Valid normalized telephone URI matching the annotation and displayed fax number. No fax or call was sent. |
| Directions | Footer Map artwork in Figma, including Contact Us `430:6578` and `430:6413`. Shared PDF footers have phone/fax annotations. | No external directions destination was found. The Phase 7 Visit & Contact link used `/contact-us/` or `#clinic-contact` on Contact Us. The text address remains available. |
| Yelp and standalone social icons | Yelp appears in Home invitation copy at `135:1651` and `345:2485`. The two review platform controls have the links above. | No Yelp URL or separately linked social icon was found in the inspected frames and annotations. |
| Internal navigation and CTAs | Route and service content data, visible shared navigation, Home and Services sections | Logo and recovery target Home. Primary navigation targets the five canonical routes. Know more uses `/about-us/`, Explore now and service tiles use their existing service fragments, and appointment CTAs retain the internal Contact Us or consultation targets. The browser audit checks site routes and fragment IDs. |

Phase 8.1.1 replaced the provisional directions link with the verified Google Maps destination and added the owner-authorized interactive embed. [Map privacy and security](architecture.md#footer-map-privacy-and-security)

Remaining release decisions are tracked in [open questions](open-questions.md#production-approvals-and-release-decisions).
