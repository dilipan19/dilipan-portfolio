# Component Architecture

## Principles

- Separation of concerns
- Single responsibility principle
- Component composition
- Data-driven rendering
- Type-safe data modelling
- Progressive enhancement

## Decisions

- Keep portfolio content in portfolio.ts.
- Use Astro components for individual sections.
- Use PortfolioSections.astro for composition.
- Share common section styles using sections.css.
- Keep component-specific styles locally scoped.
- Classify professional and personal projects explicitly.
- Avoid client-side JavaScript unless necessary.

## Trade-offs

Smaller components improve maintainability but introduce
additional files. Shared styles reduce duplication but
must be managed carefully to avoid unintended styling.

## Future Considerations

Extract reusable UI components only when genuine
repetition or complexity justifies the abstraction.
