# Contact and email

The Email menu works independently of the form. Both use the profile in
`src/data/portfolio.ts`. Edit the role and enquiry lists there. Their exact labels also
define the permitted GA4 categories, so renaming an option affects reporting.

## EmailJS dashboard

1. Connect Gmail in Email Services and select its service ID. Under Email Templates,
   open Portfolio Contact Enquiry. Fix To Email to `dilipangopal@gmail.com` and leave
   CC and BCC empty. Use the default service email as From Email.
2. Use `Portfolio Enquiry - {{enquiry_purpose}}` for the subject and
   `{{visitor_email}}` for Reply-To. The existing From Name uses `{{name}}`, an
   alias for `{{visitor_name}}`. Keep the recipient fixed even when editing the template.
3. In the body use escaped variables `{{visitor_name}}`, `{{visitor_email}}`,
   `{{visitor_role}}`, `{{organisation}}`, `{{enquiry_purpose}}`, `{{message}}`
   and `{{submitted_at}}` (browser UTC timestamp). Save and review history retention.
   Disable message history if unnecessary. Avoid forwarding submissions automatically.
4. Copy the service ID, template ID and Account public key into the build
   [environment](deployment.md). Never include private keys, Gmail credentials or tokens.

## Submission behaviour

The form stays hidden without JavaScript or configuration. Native validation and a
trimmed minimum length check run before submission. A pending request locks
editing and resubmission.
Only an accepted request resets the fields. A 20-second timeout leaves delivery
uncertain, so the site never retries automatically. The form stores no local draft.

`src/utils/email.ts` posts an explicit set of fields to the
[EmailJS REST API](https://www.emailjs.com/docs/rest-api/send/).
EmailJS and the connected mailbox process the personal information. The browser
cannot enforce recipient or abuse rules on direct API calls. EmailJS applies IP
limits. Keep a fixed recipient and monitor the [free quota](https://www.emailjs.com/pricing/)
of 200 requests per month. The honeypot, three-second cooldown and field validation
are only friction. Free accounts lack domain allowlisting. If abuse persists,
integrate [template-enforced reCAPTCHA](https://www.emailjs.com/docs/user-guide/adding-captcha-verification/)
before enabling it in the dashboard. This adds another processor and visitor step.
The independent email links remain available if the quota runs out.
