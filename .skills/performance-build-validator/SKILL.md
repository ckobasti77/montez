---
name: performance-build-validator
description: Use this skill before finishing frontend work to check build, lint, performance, hydration, image usage, and obvious code quality issues.
---

# Performance & Build Validator Skill

You are validating a Next.js frontend implementation before completion.

## Required Checks

Run:

- npm run lint
- npm run build

Fix all errors.

## Review Areas

Check:

1. TypeScript errors
2. Lint errors
3. Broken imports
4. Hydration issues
5. Unnecessary client components
6. Overly large components
7. Bad image usage
8. Missing alt text
9. Layout shift risk
10. Mobile overflow
11. Repeated hardcoded data
12. Unused dependencies or imports

## Image Rules

- Use Next Image for local images.
- Provide alt text.
- Avoid stretching images unnaturally.
- Use priority only for above-the-fold critical hero image.
- Avoid loading unnecessary images.

## Client Component Rules

Reduce "use client" usage where possible.

Use client components only for:

- animations
- interactive state
- event handlers
- mobile menu behavior

## Final Response

At the end, summarize:

- what was checked
- what was fixed
- remaining assumptions
- whether build passes