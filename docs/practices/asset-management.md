# Asset Management

## Decisions

- Store optimizable images inside src/assets.
- Store directly downloadable files inside public.
- Use Astro's built-in Image component.
- Generate responsive image variants.
- Prioritize the primary hero image.
- Provide meaningful alternative text.
- Respect reduced-motion preferences.

## Rationale

Improve loading performance, accessibility,
maintainability and responsive behavior without
introducing unnecessary dependencies.
