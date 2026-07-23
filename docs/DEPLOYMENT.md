# Vercel deployment

## 1. Prerequisites

- A Git repository containing the portfolio.
- A Vercel account with access to that repository.
- The final production domain.
- An optional HTTPS contact-form endpoint configured according to
  `docs/CONTACT_FORM_INTEGRATION.md`.
- A Node.js version supported by the pinned Next.js version. Vercel's current
  supported LTS runtime is appropriate; no custom runtime is required.

Before deployment, run:

```bash
npm install
npm run lint
npx tsc --noEmit
npm run build
```

## 2. Git repository setup

Commit source files, `package.json`, `package-lock.json`, public assets,
`.env.example`, and documentation. Do not commit `.env.local`, Vercel's
`.vercel` directory, provider credentials, or production secrets.

## 3. Import the Vercel project

In the Vercel dashboard, choose **Add New → Project**, import the repository, and
select its root directory. The application is a standard Next.js App Router
project and requires no `vercel.json`.

## 4. Framework preset

Use the detected **Next.js** framework preset. Keep the install command at
`npm install` and the output directory under Vercel's automatic Next.js
configuration.

## 5. Build command

Use:

```text
npm run build
```

No runtime filesystem writes or custom server command are required.

## 6. Environment variables

Add these variables for Production and, with the appropriate origins, Preview:

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-production-domain.example
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://your-form-endpoint.example
```

`NEXT_PUBLIC_SITE_URL` is required for the final canonical origin. Omit or leave
the contact endpoint blank only when the documented direct-email fallback is
intended. Public variables are frozen into the deployment at build time, so
redeploy after changing them.

Never store a secret in a `NEXT_PUBLIC_` variable. If a future endpoint requires
a secret, proxy it through a server-side route handler using a separate,
non-public environment variable.

## 7. Custom domain

Add the production domain under **Project Settings → Domains**, complete the DNS
instructions, and choose the canonical host. Update `NEXT_PUBLIC_SITE_URL` to
that exact HTTPS origin and redeploy. Do not include a path or trailing slash.

## 8. Contact endpoint

Follow `docs/CONTACT_FORM_INTEGRATION.md`. The endpoint must accept JSON, perform
server-side validation and abuse controls, and return `2xx` only after accepting
the enquiry. Verify success and failure states on the deployed origin.

## 9. Post-deployment route checks

Open and refresh every public route:

- `/`
- `/work`
- `/work/rode-microphone`
- `/work/autonomous-rover`
- `/work/interior-visualization`
- `/work/exterior-visualization`
- `/work/product-animation`
- `/work/environment`
- `/work/cgi`
- `/work/architectural-animation`
- `/work/anamorphic`
- `/work/commercial`
- `/about`
- `/process`
- `/contact`

Also verify an unknown path renders the custom 404. Test navigation, mobile menu,
video dialogs, gallery lightboxes, comparisons, the rover explorer, reduced
motion, and the contact form.

## 10. Sitemap and robots

Open `/sitemap.xml` and `/robots.txt`. Confirm every URL uses the production
domain, the sitemap contains only the 15 approved public routes, and robots
points to the production sitemap.

## 11. Social previews

Inspect page source or a social-preview validator and confirm the canonical,
Open Graph, and Twitter metadata use the production domain. The default
1200 × 630 image is `/images/arman-shaikh-social.jpg`; still-project and About
routes may use route-specific artwork.

## 12. Rollback

In **Vercel → Deployments**, locate the last known-good production deployment,
open its menu, and choose **Promote to Production**. Restore any environment
variable values used by that deployment if configuration changed, then repeat
the route, form, sitemap, robots, and social-preview checks.
