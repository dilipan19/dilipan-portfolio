# Search Engine Optimization

## Implemented Practices

- Descriptive page titles
- Meta descriptions
- Semantic HTML
- Document language declaration
- Canonical URL generation
- Open Graph metadata
- Twitter Card metadata
- Custom favicon
- Social sharing image
- Robots.txt
- Responsive design
- Accessible content

## Technical Decisions

- Manage metadata inside BaseLayout.astro.
- Pass page-specific metadata using Astro props.
- Derive production URLs from Astro.site.
- Avoid unnecessary SEO dependencies.

## Social previews

The homepage passes one title and description to `BaseLayout.astro` for the HTML,
Open Graph and Twitter/X tags. The layout uses `en_IN` for Indian English and
resolves the canonical and image URLs against the production site.

Open Graph and the X large-image card share `public/og-image.png` (1735 × 906)
and its alt text. The hero portrait is independent. When replacing the preview,
update its dimensions, MIME type and alt text in the layout. After building,
check that `dist/og-image.png` matches the source and that `dist/index.html`
contains one copy of each tag with absolute production URLs.

## Future Improvements

- Automatic sitemap generation
- Structured data
- Google Search Console integration
- Search performance monitoring
- Page-specific metadata for projects and articles
