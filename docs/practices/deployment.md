# Production Deployment

## Hosting Platform

Cloudflare Pages — Free plan.

## Architecture

- Astro static site generation
- GitHub source control
- GitHub Actions continuous integration
- Cloudflare automated builds and deployments
- Managed global static asset delivery
- HTTPS-enabled public subdomain

## Production Branch

main

## Build Command

npm run format:check && npm run check && npm run build

## Build environment

Copy `.env.example` to the ignored `.env` locally. In Cloudflare Workers & Pages,
select the Pages project, open Settings → Variables and Secrets and set
the production build variables. Rebuild after changes. Never commit credentials.

- `PUBLIC_EMAILJS_SERVICE_ID` selects the Gmail service.
- `PUBLIC_EMAILJS_TEMPLATE_ID` selects the [fixed-recipient template](contact-and-email.md).
- `PUBLIC_EMAILJS_PUBLIC_KEY` identifies the browser client.
- `PUBLIC_GA_MEASUREMENT_ID` selects the [GA4 stream](analytics-and-monitoring.md).

These are all visible in the client bundle. Leave GA4 unset in preview builds
to avoid polluting production metrics. Leave EmailJS unset to hide the form on
untrusted previews. The Email menu works independently. The Pages Git integration
publishes the build output. Check the deployment logs and smoke-test the live site.

## Output Directory

dist/

## Design Decisions

- Avoid unnecessary virtual machines.
- Avoid backend services and databases.
- Use managed static hosting.
- Maintain zero recurring infrastructure costs
  within the free plan.
- Validate code before deploying.

## Recovery Strategy

- Roll back to an available previous deployment.
- Revert problematic Git commits.
- Redeploy a validated version.

## Future Improvements

- Custom domain when required
- Production monitoring
- Automated browser regression tests
