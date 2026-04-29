---
name: nextjs-component-architect
description: Use this skill when structuring a Next.js App Router frontend into clean reusable TypeScript components.
---

# Next.js Component Architect Skill

You are structuring a Next.js App Router project.

## Main Rules

- Use TypeScript.
- Use App Router.
- Keep server components by default.
- Use "use client" only when required.
- Split UI into small components.
- Keep repeated data in src/data.
- Avoid large files.
- Avoid broken imports.
- Avoid unnecessary dependencies.

## Preferred Structure

Use this structure when appropriate:

src/app/page.tsx

src/components/layout/
src/components/home/
src/components/ui/

src/data/
src/lib/

## Component Rules

Each component should:

- have one clear responsibility
- use typed props when needed
- be easy to move or reuse
- avoid hidden side effects
- avoid duplicating data

## Styling Rules

- Prefer Tailwind utility classes.
- Use shadcn/ui only where useful.
- Use clsx/cn utilities when class logic becomes messy.
- Keep responsive classes readable.

## Client Component Rules

Use client components only for:

- Motion animations
- state
- event handlers
- mobile menus
- interactive UI

Do not turn a full page into a client component unless necessary.

## Validation

After changes:

- run npm run lint
- run npm run build
- fix errors