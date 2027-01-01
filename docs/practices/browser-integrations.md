# Browser integrations

Use native links for actions that should work without JavaScript. EmailMenu uses
a details disclosure so Tab and Enter work without a widget library. JavaScript
adds Escape, arrow keys, outside dismissal and copy feedback. Clipboard writes
require a secure context and permission. If unavailable, select the displayed
address and copy manually.

Gmail uses `su` for the subject. Personal Outlook and Microsoft 365 use
`subject` on separate mail hosts. Only the default application uses `mailto:`.
Web links open a new tab without access to the opener. The provider controls
sign-in, account choice, redirects and whether it preserves draft fields.
A click never confirms sending.

Hero and Contact use the same native download link and filename from the profile.
Replace `public/resume.pdf` to update both. Browser settings determine whether
to prompt, open or save. See [QA](quality-assurance.md) for release checks.
