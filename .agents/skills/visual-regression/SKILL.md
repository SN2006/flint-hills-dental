---
name: visual-regression
description: Compare implemented website pages against approved
  desktop and mobile Figma designs. Use after implementing or
  modifying UI components, page layouts, styles, or responsive behavior.
---

# Visual regression

## Workflow

1. Retrieve the corresponding Figma reference using Figma MCP.
2. Start the application if necessary.
3. Open the implemented page using Playwright.
4. Wait for fonts and images to finish loading.
5. Capture desktop and mobile screenshots.
6. Compare the implementation against the Figma reference.
7. Fix confirmed visual discrepancies.
8. Repeat verification.

## Browser execution

- Prefer the globally installed `playwright-cli` over the `npx`-based wrapper when available.
- On this Windows environment, browser execution inside the Codex sandbox has failed with GPU process access-denied errors. Locally installed Chrome has run successfully outside the sandbox.
- If sandbox execution is blocked, request explicit approval for the necessary browser commands. Report visual verification as **BLOCKED** if approval is denied.
- Retry troubleshooting the known GPU failure only if the execution environment changes. Keep sandboxing and browser security features enabled.
- Save screenshots under `output/playwright/` and close browser sessions after verification.
- Report visual verification as successful only when supported by screenshot evidence.

## Reference viewports

- Desktop: 1728px
- Mobile: 393px

## Additional responsive checks

- 320px
- 375px
- 768px
- 1024px
- 1440px
- 1920px

## Verify

- Typography
- Colors
- Spacing and alignment
- Component dimensions
- Image cropping and proportions
- Responsive layouts
- Horizontal overflow

## Constraints

- Figma is the source of truth.
- Do not redesign the approved interface.
- Do not use reference screenshots as website assets.
- Ignore simulated device status bars.
- Do not hide discrepancies by changing the reference.
- Do not claim visual verification if screenshots are unavailable.

## Output

Report screenshots, identified discrepancies, applied fixes,
and remaining limitations.
