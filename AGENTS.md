# AGENTS.md

## Project overview

Flint Hills Dental is a production-oriented, responsive dental clinic website based on an existing Figma design.

Design source:
https://www.figma.com/design/nGmr1XPhv1EAKjnfhJzMBI/Dental

The primary goals are:

- Visual fidelity to the approved design.
- Responsive behavior across screen sizes.
- Maintainable and reusable code.
- Accessibility, performance, SEO, security, and privacy.
- Reliable production behavior.

## Development workflow

- Inspect the existing repository before making changes.
- Follow approved requirements and architecture decisions.
- Plan complex or cross-cutting changes before implementation.
- Keep changes focused on the requested task.
- Avoid unrelated refactoring and speculative functionality.
- Ask for clarification when important business or architectural decisions are missing.
- Preserve existing user changes.
- Do not commit, push, or deploy unless explicitly requested.

## Design implementation

- Treat Figma as the source of truth for approved visual design.
- Use the Figma design-to-code skill when implementing design-based UI.
- Retrieve only the relevant frames and components for the current task.
- Treat Figma-generated code as reference material, not production-ready source code.
- Reuse existing components and design tokens.
- Do not introduce unapproved visual redesigns.
- Do not implement simulated device UI as website content.
- Use original approved assets whenever available.
- Store required assets locally. Never rely on expiring Figma asset URLs in production.
- Verify asset and font licensing before production use.

## Responsive design

- Use flexible, responsive layouts.
- Preserve the approved desktop and mobile designs.
- Reference viewport widths are 1728px and 393px.
- Support intermediate viewport widths and smaller screens.
- Avoid separate desktop and mobile implementations when a shared responsive component is sufficient.
- Prevent unintended horizontal overflow.

## Code quality

- Prefer simple, explicit, and maintainable solutions.
- Follow established project architecture and conventions.
- Reuse shared components without introducing unnecessary abstractions.
- Keep business content separate from reusable presentation components where practical.
- Avoid unnecessary dependencies.
- Use Context7 or official documentation when library APIs or configuration are uncertain.
- Match documentation to the versions installed in the project.
- Do not leave unfinished code, silent placeholders, or broken functionality without reporting them.

## Accessibility and SEO

- Target WCAG 2.2 AA.
- Use semantic HTML and accessible interactive elements.
- Support keyboard navigation and visible focus indicators.
- Provide accessible labels and appropriate alternative text.
- Preserve logical heading hierarchy.
- Ensure public pages have appropriate SEO metadata.
- Optimize images, fonts, and client-side JavaScript.
- Respect reduced-motion preferences.

## Security and privacy

- Never commit secrets, credentials, or personal patient data.
- Use synthetic data for development and testing.
- Validate untrusted input at the appropriate trust boundary.
- Do not log sensitive form submissions.
- Do not introduce third-party patient data processing without approval.
- Do not invent medical claims, patient testimonials, credentials, or business information.
- Do not claim regulatory compliance without supporting evidence.
- Keep Codex sandbox and browser security protections enabled by default.
- Execute individual commands outside the Codex sandbox only after explicit approval for those commands.
- Never disable sandboxing globally or bypass approvals.
- Keep browser security features enabled even during approved execution outside the Codex sandbox.

## Skills and tools

Use relevant skills according to the task:

- `figma:figma-design-to-code` for design implementation.
- `playwright` for browser interaction and UI debugging.
- `visual-regression` for visual verification.
- `security-best-practices` for dedicated security reviews.
- `production-readiness` for release audits.

Do not invoke unrelated skills unnecessarily.

Use the Figma plugin for design retrieval. Do not modify the source design unless explicitly authorized.

## Verification

- Discover and use the actual project build, lint, type-check, and test commands.
- Run relevant checks after implementation.
- Verify UI changes in a browser when possible.
- Use visual-regression for design-sensitive changes.
- Verify relevant desktop and mobile states.
- Do not update visual baselines merely to hide regressions.
- Never claim successful verification without evidence.
- Report skipped or blocked checks explicitly.

## Task completion

At the end of each implementation task, report:

- Summary of changes.
- Important implementation decisions.
- Verification performed and results.
- Remaining issues, assumptions, or blockers.

Keep completion reports concise and evidence-based.
