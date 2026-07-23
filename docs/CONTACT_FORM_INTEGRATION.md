# Contact form integration

The Phase 2B contact form does not claim to send a message unless a production
endpoint is configured.

## Required environment variable

Set `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` to an HTTPS endpoint that accepts a
JSON `POST` request. The submitted payload contains:

- `name`
- `email`
- `company`
- `projectType`
- `budget`
- `timeline`
- `details`
- `website` (honeypot)

The endpoint must return a successful HTTP status only after it has safely
accepted the enquiry. Secrets, mail-provider credentials and private API keys
must remain on the endpoint and must not be exposed through a
`NEXT_PUBLIC_` variable.

Without this variable, the form validates the entered fields, clearly reports
that no message was sent, and presents a direct email fallback.

Set `NEXT_PUBLIC_SITE_URL` to the deployed HTTPS origin so canonical metadata,
`sitemap.xml` and `robots.txt` use the production address. Local development
falls back to `http://localhost:3000`.
