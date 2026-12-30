# raytech.co — Grok Build brief, Phase 1

> **APPROVED Phase 1 — Adam, 2026-12-29 6:59 PM ET**

**Repo:** RaytechServices/raytech-web (Next.js 15, hosted on Vercel). **Site:** https://raytech.co, served at https://www.raytech.co.
**Delivery:** Create a branch, open a pull request, and **do not merge or deploy to production**. Report the PR URL and the preview URL.

This brief replaces the old site-flow briefs in `docs/PROMPTS/`. It is self-contained. Paths starting with `src/`, `public/` or `docs/` are in the repo.

## 1. Scope

Make the homepage clearly 2027, correct the spelling, contact details and contrast, fix mobile navigation, add a contact form, add basic search metadata, and link to Field Notes.

| # | Change | Audit Phase 1 item | Files |
|---|---|---|---|
| 1 | Remove Adam's personal cell from the public repo docs. Replace the old briefs with this one | 1 | `docs/PROMPTS/MANUS-HANDOFF.md`, `docs/PROMPTS/SITE-FLOW.md`, `docs/PROMPTS/INDEX.md`, `docs/PROMPTS/README.md` |
| 2 | Spelling, contrast, text wordmark, mobile menu and contact button | 2 | `src/app/layout.tsx`, `src/app/globals.css`, `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx`, all pages |
| 3 | Remove the `/quiz` "Prototype helpers · fictional examples (A–E)" panel | 3 | `src/app/quiz/QuizApp.tsx` |
| 4 | Add robots.txt, sitemap.xml, llms.txt, canonical tags and LocalBusiness schema | 4 | `src/app/robots.ts`, `src/app/sitemap.ts`, `public/llms.txt`, `src/app/layout.tsx` |
| 5 | Redesigned split hero with the real team photo | 5 | `src/app/page.tsx` |
| 6 | Homepage reorder with generic offer blocks and a real-people photo strip | 6 | `src/app/page.tsx` |
| 7 | `/contact` with a short form | 7 | New `src/app/contact/page.tsx` and `src/app/api/contact/route.ts` |
| 8 | Phone placeholder and corrected mailing address | 8 | `src/lib/site.ts`, all pages including legal pages |
| 9 | Link to Raytech Field Notes from the raytech.co nav and footer | Additional | `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx` |

## 2. Fixed content and contact details

Put all contact details and shared labels in one config file, `src/lib/site.ts`. Every component, page, metadata entry and schema reads from it.

```ts
// src/lib/site.ts
export const PHONE = "{{PHONE}}"; // swap this single value once Adam confirms routing

const digits = PHONE.replace(/\D/g, "");
export const PHONE_HREF: string | null = /^\+?[\d\s().-]+$/.test(PHONE) && (digits.length === 10 || (digits.length === 11 && digits.startsWith("1")))
  ? "tel:+1" + digits.slice(-10)
  : null;

export const EMAIL = "adam@raytech.co";
export const ADDRESS = "401 4th St #1544, Shelbyville, KY 40065";
export const CTA_LABEL = "Get help with your tech";
export const CTA_HREF = "/contact";
export const CONTACT_FORM_RECIPIENT = "services+websitecontact@raytech.co";
export const FIELD_NOTES_URL = "https://trbfieldnotes01.apps.grok.bot";
```

Migrate existing imports of `PHONE`, `PHONE_HREF`, `ADDRESS`, `LEGAL_ADDRESS` and `EMAIL_HREF`. Point `LEGAL_ADDRESS` at `ADDRESS`, and update `EMAIL_HREF` to the "Raytech" spelling. TypeScript must handle `PHONE_HREF` being null.

### Name
- Spell it **Raytech**, with a lowercase t, everywhere: "Raytech Services" and "Raytech Field Notes". This includes titles, meta descriptions, Open Graph and Twitter tags, alt text, mailto subjects, README and docs.
- The variant with a capital T is no longer used. Don't change URLs, email addresses, the GitHub owner name, or other case-sensitive identifiers that must keep working.

### Main button
- Every main call-to-action button, on every page, reads **Get help with your tech** and links to **`/contact`**, which is the contact form.
- On mobile, the header contact button uses the same text and destination. If space is tight, let the mobile header wrap or keep the button directly under the wordmark row; don't shorten or change the wording.
- On `/contact`, the form submit button also reads **Get help with your tech** and submits the form. Other main buttons on that page link to `/contact#contact-form`.
- Shared header and footer components follow this rule on every page. The church journal's own booking flow is a separate existing feature; leave that flow as it is and list it in the PR notes. Keep functional controls (menu, quiz navigation, legal links) and secondary navigation links as they are.
- Never put a mailto link behind a main button.

### Phone
- Use a single `PHONE` constant in `src/lib/site.ts`. Set its initial value to the literal placeholder `{{PHONE}}`. This replaces the number currently shown on the live site.
- While the placeholder is set, render the plain text `{{PHONE}}`, with no `tel:` or `sms:` link, and omit the phone from structured data and llms.txt.
- Derive any `tel:` href from the same constant, so swapping in a real number is a one-line change.
- Do not add any actual phone number now. The planned website number goes in only after Adam confirms its routing. Never use Adam's personal cell.
- Don't use "Call or text", "text us", or similar wording.

### Address and email
- Mailing address, everywhere an address is shown: **401 4th St #1544, Shelbyville, KY 40065**. Label it "Mailing address".
- Never show Adam's physical office address on any page, in schema, or in the repo.
- Public email alternative: **adam@raytech.co**.

### Content rules
- Calm, plain-spoken, local. No hype.
- No testimonials, client quotes, or visible testimonial slots.
- No prices, no price sheet, no fixed low website price, no church discounts, and no 24/7 support claims.
- Real people and real photos only. No stock photos and no generated people.
- No internal revenue figures or private client information.

## 3. Design tokens

Replace the relevant tokens in `src/app/globals.css`.

```css
:root {
  --paper: #f3efe6;
  --paper-deep: #e8e1d4;
  --card: #fffcf7;
  --line: #d9d0c2;
  --ink: #1c1915;              /* text and deep band */
  --ink-soft: #3d3832;
  --muted: #6b645b;            /* paper and card only */
  --clay: #b56a4a;             /* decorative rules only */
  --clay-strong: #8a4c33;      /* accent text, labels, primary buttons */
  --clay-strong-hover: #7a4330;
  --clay-on-deep: #d08a6a;     /* labels on ink */
  --sky: #2f6f9f;              /* links and focus */
  --sky-on-deep: #7fb0d6;      /* links on ink */

  --font-display: "Fraunces", Georgia, serif;
  --font-body: "Source Sans 3", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;

  --max: 68rem;
  --radius-control: 4px;
  --radius-panel: 8px;
}
```

- The four base colors are paper, ink, clay and sky. The other values are supporting tints and shades of those colors. Don't add a second palette.

### Contrast (WCAG AA: 4.5:1 for normal text, 3:1 for large text and UI boundaries)

| Foreground | Background | Ratio | Use |
|---|---|---|---|
| ink | paper | 15.26 | Body text |
| ink | paper-deep | 13.47 | Body text |
| ink | card | 17.11 | Cards |
| ink-soft | paper | 10.11 | Secondary text |
| ink-soft | paper-deep | 8.92 | Secondary text on paper-deep |
| muted | paper | 5.08 | Captions on paper |
| muted | card | 5.70 | Captions on cards |
| muted | paper-deep | 4.49 | Don't use; use ink-soft |
| clay-strong | paper | 5.79 | Labels and accent text |
| clay-strong | paper-deep | 5.11 | Labels and accent text |
| white | clay-strong | 6.64 | Primary button text |
| white | clay-strong-hover | 7.86 | Primary button hover |
| sky | paper | 4.70 | Links on paper |
| sky | card | 5.27 | Links on cards |
| sky | paper-deep | 4.15 | Don't use for small text; use underlined ink |
| paper | ink | 15.26 | Text on deep band |
| clay-on-deep | ink | 6.28 | Labels on deep band |
| sky-on-deep | ink | 7.57 | Links on deep band |

Plain clay is 3.57:1 on paper and white on clay is 4.10:1. Use plain clay only for decorative rules and shapes.

### Type scale

Load Fraunces with its optical-size axis (weights 400–600), Source Sans 3 (400, 500, 600, 700), and IBM Plex Mono (500, 600). Prefer self-hosted woff2 through `next/font`, with `display=swap`.

| Style | Mobile | Desktop | Setting |
|---|---|---|---|
| Hero H1 | 40px | 72px (up to 80px if it fits) | Fraunces 400–500, line height 1.05, tracking -0.02em |
| Page H1 | 36px | 56px | Fraunces 500, 1.08 |
| H2 | 28px | 36–40px | Fraunces 500, 1.15 |
| H3 | 22px | 24px | Fraunces 500, 1.25 |
| Lede | 19px | 21px | Source Sans 3, 1.5 |
| Body | 17px | 18px | Source Sans 3, 1.55 |
| Small | 14px | 15px | Source Sans 3, 1.45 |
| Caption / label | 12px | 13px | IBM Plex Mono 500, uppercase, tracking 0.08em |
| Button | 16px | 16px | Source Sans 3 600 |

### Spacing and grid

- Mobile first. Spacing base 8px: 4, 8, 16, 24, 32, 48, 64, 96, 128px.
- Container max-width 68rem; side padding 20px on mobile and 32px on desktop.
- 4-column grid on mobile, 12-column grid from 960px; 24px gutters.
- Section padding 56px vertical on mobile, 96px on desktop.
- Text lines 62–70 characters.
- Separate content with hairline `--line` rules and space. Use asymmetric layouts; don't default to three identical cards.
- **No gradients, glass, backdrop blur, glow, parallax or scroll-jacking.** Remove the current translucent header and the hero gradient scrim.
- Motion: optional short fade or rise (200–300ms). Disable it under `prefers-reduced-motion`. Don't delay the headline or button.

## 4. Components

### Header and navigation
- Update `src/components/SiteHeader.tsx`. Sticky, solid `--paper` background, 1px `--line` bottom border.
- Left: the text wordmark **Raytech Services** in Fraunces 500, about 24px, linking to `/`. Use the same text wordmark in the footer. Remove the logo PNG (a white-box image) from both. Don't create a new logo or trace an SVG.
- Desktop nav: **Services** → `/#offers` · **Field Notes** → https://trbfieldnotes01.apps.grok.bot · **About** → `/#about` · main button **Get help with your tech** → `/contact`.
- Below 760px: wordmark, main button, and a **Menu** button. The menu opens a solid panel containing every nav link. Use a real `<button>` with `aria-expanded` and `aria-controls`; close on Escape and return focus to the Menu button.
- Keep the existing "Skip to content" link.

### Buttons and links
- Primary: `--clay-strong` fill, white text, **4px radius** (not pills), minimum height 44px, padding 12px 20px. Hover: `--clay-strong-hover`.
- Secondary: transparent, 1px `--ink` border, ink text, 4px radius.
- On the deep band: paper fill with ink text for primary; paper outline and paper text for secondary.
- Text links: `--sky`, underlined. On paper-deep, underlined ink. On the deep band, underlined `--sky-on-deep`.
- Focus: 2px `--sky` outline on light backgrounds and 2px `--paper` outline on the deep band, with 2px offset.

### Hero
- Desktop: two columns, 6/6 or 5/7. Text on solid paper on the left; the existing real team photo (`public/images/team.jpg`) on the right.
- Show the whole team photo (`width: 100%; height: auto`, or `object-fit: contain`). No text over the photo.
- Mobile: text, then buttons, then photo.

| Slot | Content |
|---|---|
| Eyebrow (IBM Plex Mono) | Raytech Services · Shelbyville, KY |
| H1 headline | Technology problems pull you away from running your business. |
| Subhead | Raytech Services is a local team that looks after your technology every month and helps your people use AI, so you have more time for your customers. |
| Primary button | Get help with your tech → `/contact` |
| Photo caption (IBM Plex Mono) | The Raytech Services team |

Headline and subhead together are Adam's approved one-liner. Keep every word and punctuation mark as written.

### Offer blocks and panels
- Define offers as data. Each block has a mono number (01, 02, 03), an H3, a short paragraph, and an optional link.
- **Featured panel:** `--card` background, 1px `--line`, 8px radius, 24–32px padding. Make it visually larger than the other offers.
- **Generic offers:** no boxes by default; separate them with hairline rules.
- **Deep band:** full-width `--ink` background with paper text.
- **Photo figure:** natural-color real photo, 8px radius, IBM Plex Mono caption underneath, descriptive alt text.
- **Photo placeholder:** framed `--paper-deep` block with a 1px `--line` border, a fixed aspect ratio, and an ink-soft mono caption such as `[Photo placeholder: team member labeling a network rack]`. It must read as a placeholder.

### Footer
Update `src/components/SiteFooter.tsx`. Paper background, 1px top `--line`.
- Text wordmark **Raytech Services**.
- Raytech Services, LLC.
- **Mailing address:** 401 4th St #1544, Shelbyville, KY 40065.
- Phone from `PHONE`, and adam@raytech.co.
- Links: **Field Notes** → https://trbfieldnotes01.apps.grok.bot · Contact → `/contact` · Privacy Policy → `/privacy-policy` · SMS Terms → `/sms-terms`.
- All footer links at least 44px tall.

Use one shared contact block component (phone, email, mailing address) in the footer, the closing homepage section and `/contact`.

## 5. Pages

### Homepage, `/`
Keep the old anchor IDs `story`, `offers`, `how` and `talk` on the corresponding sections, using `id` or an empty anchor element, so existing links still land on the page.

1. **Hero** — as above.
2. **Who we help** (`#who`) — heading `{{WHO_TITLE}}`, text `{{WHO_BODY}}`.
3. **Featured offer** (`#offers`) — the large featured panel: `{{OFFER_1_TITLE}}`, `{{OFFER_1_BODY}}`, and the main button.
4. **Additional offers** — generic blocks `{{OFFER_2_TITLE}}` / `{{OFFER_2_BODY}}` and `{{OFFER_3_TITLE}}` / `{{OFFER_3_BODY}}`, separated by rules.
5. **Backup and cameras** — `{{OFFER_4_TITLE}}` / `{{OFFER_4_BODY}}`, with a photo placeholder: `[Photo placeholder: team member checking a backup or small server]`.
6. **Projects** — ink deep band: `{{OFFER_5_TITLE}}` / `{{OFFER_5_BODY}}`, with a photo placeholder: `[Photo placeholder: hands dressing cables]`.
7. **Real people** (`#about`, also keep `#story` here) — a strip with `public/images/adam-rooftop.jpg` (alt: `Adam Raymer-Brown, owner of Raytech Services`) and framed placeholders for `[Photo placeholder: team member labeling a network rack]` and `[Photo placeholder: team member mounting a camera]`. No testimonials.
8. **How getting started works** (`#how`) — three or four numbered steps, `{{STEP_1}}` and so on.
9. **Closing contact section** (`#talk`) — ink deep band, heading `{{CLOSING_TITLE}}`, the main button, and the shared contact block.
10. **Footer**.

Put all placeholder copy in one content file, for example `src/lib/home-content.ts`. Show placeholders as written in the preview. Don't write replacement marketing copy or name specific packages. Don't add a homepage Field Notes block in Phase 1; Field Notes is linked from the nav and footer only.

### Contact, `/contact`
- New page using the shared header and footer. H1: **Contact**. Reading-width column, max 42rem.
- Form fields:
  - Name — required.
  - Business — optional.
  - Email or phone — required; accept a valid email address or a phone number, or use two fields and require at least one.
  - What they're interested in — optional short input or generic select.
  - Message — optional textarea.
  - Submit: **Get help with your tech**.
- Labels above fields, visible focus, inputs at least 44px tall with 1px `--ink-soft` borders and 4px radius. Announce errors and success with `aria-live`. Preserve entered values if submission fails.
- Add basic spam protection (a hidden honeypot and server-side validation and rate limiting).
- **Delivery:** submissions must send an email to **services+websitecontact@raytech.co**, with the plus sign preserved. Fix the recipient on the server; never accept a recipient from the browser. Store any provider secrets in Vercel environment variables, never in the repo.
- The existing quiz endpoint (`src/app/api/quiz/submit/route.ts`) posts to a Google Form and does not send email. Don't reuse it for contact submissions or change the quiz's delivery. If Grok Build needs a new email provider, account, or credential, report exactly what is needed; don't sign up for paid services.
- Show success only when the server reports that the submission was accepted. On failure, show an error and the alternative email, adam@raytech.co.
- Show the shared contact block beside or below the form.

### Existing pages
- **`/quiz`:** remove the "Prototype helpers · fictional examples (A–E)" panel and make sure prototype helpers aren't exposed in the public bundle. Keep the rest of the quiz working.
- **`/privacy-policy` and `/sms-terms`:** apply the shared header, footer, spelling, phone config and mailing address. Keep their legal substance; flag any conflict rather than rewriting legal terms.
- **`/church` and its subpages:** keep them live and out of the main navigation. These pages have some of their own layout; apply spelling, phone and address rules, and update the shared header and footer wherever they are used. Don't remove or redesign the pages.

## 6. Search and metadata

- **robots.txt:** allow normal crawling of public pages and point to https://www.raytech.co/sitemap.xml. Keep preview deployments from being indexed.
- **sitemap.xml:** include `/`, `/contact`, `/quiz`, `/church`, `/privacy-policy` and `/sms-terms`, all as https://www.raytech.co URLs.
- **llms.txt:** a short plain-text description. Use the approved hero text, say Raytech Services is based in Shelbyville, KY, and link to the main pages and https://trbfieldnotes01.apps.grok.bot. No prices.
- **Canonical tags:** every public page points to its own https://www.raytech.co URL.
- **LocalBusiness schema** on the homepage: name "Raytech Services, LLC", URL https://www.raytech.co, email adam@raytech.co, area served (Shelbyville, Shelby County, and the Louisville–Lexington corridor), and postal address: streetAddress "401 4th St #1544", addressLocality "Shelbyville", addressRegion "KY", postalCode "40065", addressCountry "US". Include `telephone` only when `PHONE` holds a confirmed number. Don't reference the old logo PNG.
- Unique title and meta description per page, using "Raytech".

## 7. Field Notes

- Raytech Field Notes keeps its own site at **https://trbfieldnotes01.apps.grok.bot**. Don't create `/field-notes` on raytech.co and don't redirect the blog.
- In the main PR, the only Field Notes work is the link from the raytech.co nav (desktop and mobile) and from the raytech.co footer.

### Separate item: Field Notes back-link
The Field Notes back-link belongs to a separate Grok Bot app. Its source is not in RaytechServices/raytech-web, so don't include this change in the main PR. List it separately in the PR notes as pending for that app.

- Change: add one visible back-link, **← raytech.co**, to https://raytech.co in the existing Field Notes header, on every view (index, episodes, Read All), desktop and mobile.
- Change nothing else on Field Notes in Phase 1. Keep its "Built & hosted with Grok Bot" footer badge and its "P" favicon.

## 8. Repo hygiene

- Remove Adam's personal cell from `docs/PROMPTS/MANUS-HANDOFF.md` and `docs/PROMPTS/SITE-FLOW.md`, and search the rest of the tracked files for it.
- Add this brief as `docs/PROMPTS/GROK-BUILD-BRIEF-PHASE1.md`. Replace the two old briefs with a short pointer to it, and update `docs/PROMPTS/INDEX.md` and `docs/PROMPTS/README.md` to match.
- Changing repo visibility and rewriting git history are out of scope. Note in the PR that deleting the number from current files doesn't remove it from git history.
- Update any outdated contact details in `README.md` to match `src/lib/site.ts`.

## 9. Acceptance checks

- [ ] `npm run lint` and `npm run build` pass.
- [ ] A pull request is open against RaytechServices/raytech-web and is not merged. The PR URL and preview URL are reported.
- [ ] Desktop (1440px) and mobile (375px) screenshots of the homepage and `/contact` are attached, plus a diff summary.
- [ ] No horizontal scrolling at 375px. Every nav link and the main button are reachable on mobile, including by keyboard.
- [ ] Hero headline and subhead match section 4 exactly. The whole team is visible in the hero photo on desktop and mobile.
- [ ] Every main button reads **Get help with your tech** and opens `/contact`.
- [ ] The nav and footer Field Notes links open https://trbfieldnotes01.apps.grok.bot.
- [ ] Every displayed phone reads from the single `PHONE` constant and shows `{{PHONE}}` as plain text. No actual business or personal phone number appears in the rendered site, metadata, schema, llms.txt or repo docs.
- [ ] Every address, including schema, is **401 4th St #1544, Shelbyville, KY 40065**. The physical office address appears nowhere.
- [ ] "Raytech" is used everywhere; no capital-T variant remains in public content.
- [ ] Fraunces, Source Sans 3 and IBM Plex Mono render. The header and footer use the text wordmark. Only the tokens in section 3 are used. No gradients or backdrop blur.
- [ ] An accessibility scan (axe or Lighthouse) finds no contrast failures or unlabeled controls; focus states and the skip link work.
- [ ] The `/quiz` prototype panel is gone, and the quiz still loads.
- [ ] robots.txt, sitemap.xml and llms.txt return 200; canonical tags and valid LocalBusiness schema are present.
- [ ] No testimonials, prices, discounts or 24/7 claims.
- [ ] **Contact form test:** Grok Build sends one clearly labeled test submission through the preview's contact form (message: `TEST — Raytech website contact form — do not action`) and confirms it **arrives at services+websitecontact@raytech.co**. Report the result in the PR. Checking the success message or the server response alone doesn't prove delivery. If delivery can't be verified, say so plainly in the PR and state why.

## 10. Launch checklist

- [ ] Adam has reviewed and approved the preview. Only after that approval may anyone merge; the main branch deploys to production.
- [ ] Contact form delivery to services+websitecontact@raytech.co is confirmed, by Grok Build or by Adam checking the services inbox. All required production environment variables are set.
- [ ] Adam has decided whether the preview's placeholders (offer copy, photo placeholders and `{{PHONE}}`) may go live as they are, or must be replaced first.
- [ ] If phone routing is confirmed, Adam has approved the number, and `PHONE` is updated in `src/lib/site.ts`. Otherwise it stays as the placeholder.
- [ ] After an approved merge, check the production homepage, `/contact`, legal pages, Field Notes links, sitemap and metadata.
- [ ] Send one clearly labeled production test submission and confirm it arrives, or report plainly that delivery couldn't be verified.
- [ ] The separate Field Notes back-link is tracked until the Field Notes app is updated.
- [ ] Adam decides separately whether to make the public repo private because its git history still contains his personal cell.

## 11. Out of scope, Phase 2

Don't build these in this PR:
- Specific offer names, tiers, pricing and packaging (D1–D6): starting recurring figure, Private AI and large-client pricing, monthly plan and onboarding pricing, ideal client and tier names, and packaging for backup, city cameras and jobsite rentals.
- Dedicated pages: `/services`, `/private-ai` (visibility still undecided, D9), `/about`, and later service pages.
- Final decisions on church placement (D11) and which Field Notes issues are approved for featuring on raytech.co (D13).
- Testimonials or client stories.
- Repo visibility change (D14).
- Field Notes restyle (shared fonts, colors, header, article layout, end-of-article CTA and footer) and the remaining Field Notes content review.
- Swapping in the final phone number before routing is confirmed.
- A new or traced vector logo.
- Weekly publishing and email signup.
