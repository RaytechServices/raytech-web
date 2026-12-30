# raytech-web

Public sales site for **Raytech Services, LLC**.

**Own repository.** Source of truth on GitHub → deploy on **Vercel**.

## Current brief

**Start here:** [`docs/PROMPTS/GROK-BUILD-BRIEF-PHASE1.md`](docs/PROMPTS/GROK-BUILD-BRIEF-PHASE1.md)

| Path | Purpose |
|------|---------|
| `docs/PROMPTS/` | Approved Phase 1 brief and pointers |
| `src/lib/site.ts` | Shared contact details, CTA label, and Field Notes URL |
| `src/app/` | Live Next.js site |

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run typecheck
npm run build
```

## Contact form email

The `/contact` form posts to `/api/contact`. The recipient is fixed on the server as `services+websitecontact@raytech.co`.

Set these in Vercel environment variables (never commit secrets):

- `RESEND_API_KEY` — Resend API key
- `CONTACT_FROM_EMAIL` — from-address on a domain verified in Resend, for example `Raytech website <website@raytech.co>`

Until those are set, the form returns a clear error and asks the visitor to email `adam@raytech.co`.

## Contact

Shared values live in `src/lib/site.ts`.

- Phone: `{{PHONE}}` until routing is confirmed
- Email: `adam@raytech.co`
- Mailing address: `401 4th St #1544, Shelbyville, KY 40065`
- Field Notes: `https://trbfieldnotes01.apps.grok.bot`

## Deploy on Vercel

Import **`raytech-web`** from GitHub. Framework: **Next.js**. Every push to `main` updates production; pull requests get preview URLs.

Do not merge Phase 1 until Adam reviews the preview.
