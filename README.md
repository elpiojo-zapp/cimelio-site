# Cimelio public site

Source for the future public Cimelio website.

## Current scope

- Home, Support, Privacy and Terms pages.
- Static content only: no account, analytics, form, database, cookies or user uploads.
- Support contact: `support@cimelio.app`.
- Legal pages are implemented in `src/main.tsx` and must stay aligned with the
  app's actual data practices.

## Publishing guardrails

Before any GitHub Pages publication:

1. Complete the final legal review of the privacy notice and terms, including
   the hosting providers and any external AI service introduced in the app.
2. Verify the production build and the public URLs: `/`, `/support`, `/privacy`,
   `/terms`.
3. Configure DNS only with explicit
   owner approval.

No Android application files belong in this project.
