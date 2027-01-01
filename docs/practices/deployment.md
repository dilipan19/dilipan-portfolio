# Production Deployment

## Hosting Platform

Cloudflare Workers Static Assets — Free plan.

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

## Deployment Command

npx wrangler deploy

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

- Visitor analytics
- Custom domain when required
- Production monitoring
- Automated browser regression tests
