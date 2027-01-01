# Analytics and Production Monitoring

## Analytics Platform

Keep Cloudflare Web Analytics for aggregate traffic and performance. Check the
Cloudflare dashboard for the existing beacon before adding any script. GA4
supplements it with explicitly defined interaction events.

## GA4 configuration

In Admin → Data streams, open the production web stream. Disable Enhanced
Measurement before enabling GA4 on the site. Automatic outbound links can
include email addresses and automatic forms and downloads can double count.
Keep user-provided data collection, advertising features and Google signals off.
Use the stream measurement ID in the [build configuration](deployment.md).
Do not install a second tag.

In Admin → Custom definitions, register the parameters below as event-scoped
dimensions for reporting. Mark `contact_form_submitted` as a key event in
Admin → Events. Use Realtime or Tag Assistant with DebugView to verify.

| Event                    | Parameters                      | What it measures                           |
| ------------------------ | ------------------------------- | ------------------------------------------ |
| email_menu_opened        | section_id                      | Disclosure opened                          |
| email_provider_selected  | email_provider                  | Compose link clicked                       |
| email_address_copied     | section_id                      | Clipboard write resolved                   |
| resume_download_clicked  | link_location                   | Hero or contact link clicked               |
| contact_form_started     | section_id                      | First input per enquiry                    |
| contact_form_submitted   | role_category, purpose_category | Provider accepted                          |
| contact_form_failed      | error_category                  | Provider, rate limit or connection failure |
| portfolio_section_viewed | section_id                      | Once per section per page load             |
| social_link_clicked      | social_platform                 | Profile link clicked                       |

The section observer requires half the smaller of viewport and section height
for one continuous second in a visible tab. It does not measure attention.
Clicks cannot confirm saves or sending. Provider acceptance cannot confirm delivery.

## Consent and coverage

The footer offers opt-in on production builds. Local storage remembers the choice
under `portfolio-analytics`. Declining or withdrawing stops further event dispatch.
DNT or Global Privacy Control suppresses GA4. No earlier interactions are replayed.
First visits can therefore be undercounted. The contact form works without analytics.
Use only predefined categories. Never log form payloads, link URLs, raw errors,
email addresses or free text. Page URL overrides omit query strings and fragments.

## Objectives

- Understand visitor traffic.
- Identify referral sources.
- Analyse device and geographic distribution.
- Monitor real-world website performance.
- Support future product improvement decisions.

## Key Metrics

- Visits
- Page views
- Referral sources
- Device distribution
- Largest Contentful Paint (LCP)
- Interaction to Next Paint (INP)
- Cumulative Layout Shift (CLS)

## Monitoring Strategy

- GitHub Actions for code quality and build verification.
- Cloudflare deployment logs for deployment monitoring.
- Cloudflare Web Analytics for real user monitoring.
- Manual production smoke tests for release verification.

## Privacy

- Avoid unnecessary personal data collection.
- Use aggregated visitor analytics.
- Avoid unnecessary tracking libraries.

## Future Improvements

- Individual project engagement tracking
- Automated uptime monitoring
- Client-side error monitoring
