---
name: production-readiness
description: Audit a website before release. Check functionality,
  accessibility, SEO, performance, security, and build quality.
---

# Production readiness audit

## Audit scope

- Discover the project stack and its available verification commands from repository files and documentation.
- Mark irrelevant checks as `NOT_APPLICABLE`.
- Mark required but unavailable checks as `BLOCKED` and explain why.
- Install dependencies or introduce tooling during an audit only when explicitly authorized.

## Build quality

- Run the applicable project build, lint, type-check, and test commands.
- Require TypeScript checks only when TypeScript is part of the project.
- Check browser console errors.

## Functionality

- Verify navigation and links.
- Verify mobile navigation.
- Verify forms and validation.
- Verify loading, success and error states.
- Verify document downloads.

## Accessibility

- Check WCAG 2.2 AA requirements.
- Run automated accessibility checks.
- Verify keyboard navigation and focus management.
- Verify labels, contrast and alternative text.

## SEO

- Verify page titles and descriptions.
- Verify canonical URLs.
- Verify sitemap and robots.txt.
- Verify structured data.
- Verify semantic heading hierarchy.

## Performance

- Run Lighthouse against the production build.
- Check image and font optimization.
- Check unnecessary JavaScript.
- Check layout shifts.

## Security and privacy

- Check server-side form validation.
- Check spam protection and rate limiting.
- Check exposed secrets.
- Check dependency vulnerabilities.
- Verify approved patient data handling.
- Do not log sensitive form submissions.

## Output

Classify findings as:

- Critical
- High
- Medium
- Low

Provide evidence and remediation recommendations.

Do not deploy or make unapproved architectural changes.
Do not declare readiness if blocking issues remain.
