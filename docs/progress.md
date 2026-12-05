# Implementation progress

## Completed phases

- Phase 1 delivered the pinned Astro Foundation, five canonical routes, custom 404 and Chromium smoke tests.
- Phase 2.1 recorded the Figma design evidence. Phase 2.2 prepared licensed fonts, private candidate assets and complete mobile reference coverage. Phase 2.3 integrated the shared CSS, local fonts and focus, contrast and container tokens.
- Phase 3 delivered the shared header, responsive navigation, user-controlled Info Bar, modal mobile menu, footer and brand favicon. The existing page placeholders and canonical routes remain in place.

## Phase 3 checkpoint · Complete

- **Implementation milestones.** Centralized design-derived clinic facts and navigation. Used the repeated 5:00 p.m. closing time provisionally, verified phone and fax URI annotations, and linked both shared CTAs to Contact Us. Integrated the development-authorized logo, menu backdrop and icons, plus the 64px tooth-mark favicon. Added keyboard focus management, reduced motion and script-free navigation.
- **Local verification.** `npm ls --all`, Astro check, lint, formatting, build and all eight fresh-build Chromium tests passed with Node 24.23.0 and npm 11.21.3. Verified canonical routes, custom 404, keyboard controls, all representative widths, text resizing and local asset requests. The isolated build produced six HTML pages without `design-reference/`. The artifact check excluded the blocked map, patient documents, secrets and intake.
- **Visual comparison.** Compared the header, Info Bar, footer and open menu at reference sizes, using cropped local reference regions. Checked intermediate widths through 1440px. Corrected inline footer spacing and softened the menu artwork where needed for contrast. The least favorable sampled coral pairing was 4.78:1. Captures are under `output/playwright/phase-3/`.
- **Remaining verification.** Remote CI, real-device and deployed host behavior are pending. Full release accessibility and performance audits apply once the pages are implemented.
- **Release blockers.** Clinic brand and icon publication, menu artwork provenance, business facts, hours and link destinations need approval. The Google Maps artwork and patient documents stay outside the build. Builds with candidate artwork are private development artifacts. [Open questions](open-questions.md) · [Asset inventory](asset-inventory.md#phase-3-local-application-assets)
- **Next step.** Phase 4 can begin with the Home hero and practice sections. Use the existing shell, compare the local Home references and consult the inventory before importing Home assets.
