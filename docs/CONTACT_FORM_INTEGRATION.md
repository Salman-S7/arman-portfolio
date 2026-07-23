# Contact form integration

The contact form validates submissions in the browser and sends JSON only when a
valid endpoint is configured. It never reports success until the endpoint returns
a successful HTTP status.

## Supported setup

Set `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` to an HTTPS endpoint that accepts a JSON
`POST`. A local `http://localhost` or `http://127.0.0.1` endpoint is accepted for
development only. Invalid URLs and non-HTTPS public URLs are treated as
unconfigured.

The payload contains:

- `name`
- `email`
- `company`
- `projectType`
- `budget`
- `timeline`
- `details`
- `website` (honeypot)

The endpoint should validate and sanitize the payload, apply rate limiting and
spam controls, send or persist the enquiry, and return a `2xx` response only
after acceptance. A non-`2xx` response is shown as a submission failure.

## Environment variables

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-domain.example
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://forms.example.com/arman-portfolio
```

`NEXT_PUBLIC_SITE_URL` must be the production HTTPS origin without a path. It is
used for canonical URLs, Open Graph metadata, structured data, `sitemap.xml`,
and `robots.txt`.

Both variables are public build-time configuration. Never put API keys, mail
credentials, signing secrets, or private tokens in a `NEXT_PUBLIC_` variable.
If a provider requires a secret, add a server-side Next.js route handler that
holds the secret in a non-public environment variable and configure the public
form endpoint to that route.

## Local testing

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_SITE_URL=http://localhost:3000`.
3. Leave `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` blank to verify the transparent
   email fallback.
4. To test submission, point the endpoint at an HTTPS test receiver or a local
   HTTP receiver on `localhost`.
5. Restart the development or production server after changing either public
   variable because Next.js inlines `NEXT_PUBLIC_` values at build time.
6. Verify validation errors, the submitting state, confirmed success, a
   non-`2xx` response, and a network failure.

## Production testing

After the Vercel production environment variables are saved, redeploy and:

1. Submit a real test enquiry.
2. Confirm exactly one request and one delivered or stored enquiry.
3. Confirm the form clears only after a successful response.
4. Force a failed response and verify entered data remains available.
5. Temporarily test without the endpoint and verify the form explicitly says
   no message was sent and offers `armanshaikh3d@gmail.com`.
6. Check that no credentials appear in page source, browser bundles, or network
   request headers.

## Unconfigured fallback

When `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` is missing or invalid, the form still
validates the required fields but does not send a request or display fake
success. It clearly reports the unconfigured state and provides a direct
`mailto:armanshaikh3d@gmail.com` fallback.

## Security notes

- The honeypot is only a low-cost first layer; the endpoint must enforce
  server-side validation, rate limits, payload-size limits, and spam controls.
- Treat all submitted text as untrusted. Do not interpolate it into HTML without
  escaping.
- Configure CORS to allow only the deployed portfolio origin when the endpoint
  is hosted elsewhere.
- Do not log full enquiry payloads unless the storage and retention policy is
  intentional.
- Keep provider secrets server-side and rotate them if they are ever exposed.
