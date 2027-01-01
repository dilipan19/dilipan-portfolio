# Quality Assurance

## Objective

Ensure the portfolio is functional, responsive,
accessible and performant before production deployment.

## Build Verification

- Prettier formatting check
- Astro and TypeScript diagnostics
- Production build
- Production preview

## Responsive Testing

Test viewport widths:

- 320px
- 375px
- 425px
- 768px
- 1024px
- 1440px
- 1920px

## Functional Testing

- Navigation and anchor links
- Theme switching and persistence
- Resume download
- Contact links
- Interactive visualizations

## Contact and analytics release checks

- Test the [email menu](browser-integrations.md) by touch and keyboard. Check Tab,
  arrows, Escape, outside dismissal, clipboard permission denial and success.
  Open each provider signed in and signed out. Verify the recipient, subject and
  blank body without sending. Check both résumé links suggest the same filename.
- Check required fields, malformed email, whitespace and message limits.
  Mock pending, rejected, offline and accepted requests. Double-submit while
  pending. Check retry preserves values and only acceptance resets the form.
  With permission, send one live test and verify recipient, Reply-To and timestamp.
- Use a production build. Verify no GA4 requests before opt-in, after declining
  or with a privacy signal. Check event counts and parameters against the
  [event table](analytics-and-monitoring.md). Revisit sections and switch tabs.
  Reject analytics after accepting and test with Google blocked. Inspect requests
  for personal data. Confirm Cloudflare still reports production traffic.

## Accessibility Testing

- Semantic HTML
- Keyboard navigation
- Visible focus indicators
- Colour contrast
- Alternative text
- Reduced-motion preferences

## Performance Testing

- Chrome Lighthouse
- Mobile and desktop audits
- Core Web Vitals assessment

## Release Criteria

- No build errors
- No critical functional defects
- No horizontal overflow
- No unresolved critical accessibility issues

## Future Improvements

- Automated end-to-end testing
- CI-integrated quality checks
- Production performance monitoring
