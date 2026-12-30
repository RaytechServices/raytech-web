# Content changes, December 30, 2026

Adam approved these site changes on December 30, 2026, 11:37 AM ET: "make proposed changes and have a log that way it can be undone."

Each numbered change is its own git commit. That is what makes a single change easy to undo.

## How to undo

Work from a clean checkout of this branch, or from `main` after the pull request is merged.

**Undo one change.** Find that change below and run its undo command, for example:

```bash
git revert c7aee8a5a6f0df9d653cf2fcd0af80e97a03d9ae
```

Git will make a new commit that reverses only that change. Later changes stay in place. If a later change depends on the one you revert, Git may ask you to resolve a conflict.

**Undo every change in this set.** Revert from newest to oldest, ending with change 2:

```bash
git revert 01f106a21d3a18812cf68be04f447d11dec19aef
git revert 20378ea9b7cc6843032a57e7051e431fb34a6b2f
git revert ab7f4cede9394bd2c85ea73a998da2c6cef0e3c1
git revert 2db738b8cfd189a016b77309e0b29cc34991f963
git revert b3556dabaceae6e46fb1a36e117648702d2c554f
git revert c6269b24faa125bebad3c7796b819c37b820ece2
git revert c5d97b385b9c87867672360bc058b1a54f5f29cf
git revert 0379f43dc1aae996072898780bc0736b31285355
git revert b0a37f6b6f98b89d95fac60b4981dd4d35274a70
git revert 64e3eba1f296ae7baa90ce32ba7107b57b9dee83
git revert 486f9902cc7ec1aaa50331a2e52036b4e3c3d892
git revert 0ef1f0036796e8c3a849f173ab0a2f6fed89deae
git revert d0fb61490f73569b198f6d03d7969025e6105062
git revert e91593bc42e2d71f53f33a9ce6cc034976dbc80d
git revert cb92677a907e6fee8183a3c8aef45d17a1056a77
git revert c7aee8a5a6f0df9d653cf2fcd0af80e97a03d9ae
```

To undo this log file as well, revert the L1 commit first. A commit cannot contain its own SHA. After L1 is committed, read that SHA with:

```bash
git log -1 --format=%H -- docs/content-changes-2026-12-30.md
```

Then run `git revert` with the SHA that command prints.

If the pull request is not merged yet, another way to drop the whole set is to close the pull request and leave `main` as it is.

## Left out, and why

These items were in the review or the What We Do draft. They were left off the site until Adam decides.

- **[Confirm] items.** Any sentence or list item marked [Confirm] was omitted, and the marker itself is not shown. That includes the extra monthly-plan inclusions, phones, computer setup, sound and screens, door access, the security-check listing, Private AI setup options, and the Private AI Field Notes issue that still needed approval.
- **Webinar line.** There is no date or recording yet, so the free staff cybersecurity training lines are not on the site.
- **Case studies and testimonials.** These stay off the site.
- **Growing-companies / whale section.** Left off until Adam decides.
- **Prices.** No prices or dollar figures were added to new or changed pages. `/church/thanks` was left exactly as it was, including the $7.
- **`/church/book` calendar line.** Left as it is.
- **Review changes 1, 4, 8, 9, 10, 11, 12, 13, and 14 as ranked in the review.** Change 1 is covered by the services build below. Changes 8 through 11 are covered by About, buyer questions, contact choices, and the quiz link. Changes 4, 12, 13, and 14 were not applied.

## Change log

### 2 — Stakes links

- **Page or route:** `/`
- **Before:** The stakes heading and paragraph stood alone: "Small problems don't stay small for long." / "Your people lose time when the Wi-Fi drops or a file won't open. A backup can stop without anyone noticing. Your team keeps doing the same repeated work, or tries new AI tools without knowing where your information goes. And sooner or later, it all lands back on you."
- **After:** The heading and paragraph stay. Under them: "If any of these sound familiar, here's what we do about each one." Then four links: "Things keep breaking" → `/services/monthly-plan`; "We need something built or fixed for good" → `/services/projects`; "We're not sure our files or cameras are safe" → `/services/backup-and-cameras`; "We want to use AI without giving away our information" → `/private-ai`.
- **Commit SHA:** `c7aee8a5a6f0df9d653cf2fcd0af80e97a03d9ae`
- **Undo:** `git revert c7aee8a5a6f0df9d653cf2fcd0af80e97a03d9ae`

### 3 — Closing section

- **Page or route:** `/`
- **Before:** "Ready to spend less time on technology?" / "Tell us what's slowing your team down. We'll talk it through in plain English."
- **After:** "Ready to get back to your customers?" / "Picture a normal week where the Wi-Fi stays up, someone has checked that your backups can be restored, and your team knows who to call. Tell us what's slowing your team down. We'll talk it through in plain English." The button is unchanged.
- **Commit SHA:** `cb92677a907e6fee8183a3c8aef45d17a1056a77`
- **Undo:** `git revert cb92677a907e6fee8183a3c8aef45d17a1056a77`

### 5 — Offer 01 copy

- **Page or route:** `/`
- **Before:** "On the monthly plan, we look after your technology. We run health checks, test your backups, and give you priority when something breaks. When something is left open, we give it an owner and follow up."
- **After:** "On the monthly plan, we look after your technology. We run health checks, test your backups, keep an eye on your network, and give you priority when something breaks. When something is left open, we give it an owner and follow up. You know who is looking after your technology, and you get your week back." Link: "See what the monthly plan covers".
- **Commit SHA:** `e91593bc42e2d71f53f33a9ce6cc034976dbc80d`
- **Undo:** `git revert e91593bc42e2d71f53f33a9ce6cc034976dbc80d`

### 6 — AI offers

- **Page or route:** `/`
- **Before:** "02 Private AI / Use AI with your business information without putting it into a public AI tool. We'll set it up and show your team how to use it." and "03 AI help for everyday work / Show us what your team does over and over. We'll help you find a few jobs where AI can help and show your people how to use it. Your team still checks the work and makes the decisions."
- **After:** Both texts stay. Private AI adds: "Your team can ask questions of your own documents, and you know where that information goes." Everyday AI help adds: "The goal is work that gets done better and brings in more for the hours your people put in, not just minutes saved." No prices.
- **Commit SHA:** `d0fb61490f73569b198f6d03d7969025e6105062`
- **Undo:** `git revert d0fb61490f73569b198f6d03d7969025e6105062`

### 7 — Plan step 3

- **Page or route:** `/`
- **Before:** "03 We look after it every month. / You start the monthly plan. If you need something new, like cameras or AI setup, we plan that project with you."
- **After:** "03 We do the work and keep it looked after. / Most clients start the monthly plan. If you came to us for one job, like cameras, cabling or AI setup, we agree on the work, finish it, and write down the next steps. After that, the monthly plan can keep it looked after."
- **Commit SHA:** `0ef1f0036796e8c3a849f173ab0a2f6fed89deae`
- **Undo:** `git revert 0ef1f0036796e8c3a849f173ab0a2f6fed89deae`

### S1 — Services hub

- **Page or route:** `/services`
- **Before:** new page (`/services` returned 404)
- **After:** Hub titled "What we can do to help", grouped by the buyer's problem, with links to the monthly plan, projects, backup and cameras, Private AI, and security and insurance. Webinar lines omitted.
- **Commit SHA:** `486f9902cc7ec1aaa50331a2e52036b4e3c3d892`
- **Undo:** `git revert 486f9902cc7ec1aaa50331a2e52036b4e3c3d892`

### S2 — Monthly plan page

- **Page or route:** `/services/monthly-plan`
- **Before:** new page
- **After:** "Someone to look after your technology", using the draft copy. The [Confirm] list of extra plan inclusions is omitted.
- **Commit SHA:** `64e3eba1f296ae7baa90ce32ba7107b57b9dee83`
- **Undo:** `git revert 64e3eba1f296ae7baa90ce32ba7107b57b9dee83`

### S3 — Projects page

- **Page or route:** `/services/projects`
- **Before:** new page
- **After:** "Something built or fixed for good", listing networks and Wi-Fi, cabling, closet cleanup, cameras, email and shared files, and one-time AI setup. Phones, computer setup, sound and screens, and door access omitted because they were marked [Confirm].
- **Commit SHA:** `b0a37f6b6f98b89d95fac60b4981dd4d35274a70`
- **Undo:** `git revert b0a37f6b6f98b89d95fac60b4981dd4d35274a70`

### S4 — Backup and cameras page

- **Page or route:** `/services/backup-and-cameras`
- **Before:** new page
- **After:** "Protecting your files, building and uptime", covering file backups, backup checks, cameras, backup internet, and battery backup. The webinar secondary line is omitted.
- **Commit SHA:** `0379f43dc1aae996072898780bc0736b31285355`
- **Undo:** `git revert 0379f43dc1aae996072898780bc0736b31285355`

### S5 — Private AI page

- **Page or route:** `/private-ai`
- **Before:** new page
- **After:** "Using AI while your information stays yours", with Private AI and everyday AI help. No prices. Setup options, the growing-companies section, and the unapproved Field Notes link are omitted.
- **Commit SHA:** `c5d97b385b9c87867672360bc058b1a54f5f29cf`
- **Undo:** `git revert c5d97b385b9c87867672360bc058b1a54f5f29cf`

### S6 — Security and insurance page

- **Page or route:** `/services/security-and-insurance`
- **Before:** new page
- **After:** "Knowing where you stand on security", with safer email and passwords. The [Confirm] security-check listing and the webinar lines are omitted.
- **Commit SHA:** `c6269b24faa125bebad3c7796b819c37b820ece2`
- **Undo:** `git revert c6269b24faa125bebad3c7796b819c37b820ece2`

### A1 — About page

- **Page or route:** `/about`
- **Before:** new page (`/about` returned 404; nav About jumped to `/#about`)
- **After:** A short About page using existing homepage facts and the real photos already in `public/`. No testimonials.
- **Commit SHA:** `b3556dabaceae6e46fb1a36e117648702d2c554f`
- **Undo:** `git revert b3556dabaceae6e46fb1a36e117648702d2c554f`

### N1 — Nav, footer, and homepage links

- **Page or route:** site header and footer, `/`, `sitemap.ts`, `llms.txt`
- **Before:** Nav "Services" linked to `/#offers`. Nav "About" linked to `/#about`. Footer had Field Notes, Contact, Privacy Policy, and SMS Terms. Homepage offer blocks had no service-page links. Sitemap and llms.txt listed the Phase 1 pages only.
- **After:** Nav "Services" goes to `/services`. Nav "About" goes to `/about`. Footer adds Services and About. Each homepage offer links to its page, plus "See everything we do" → `/services`. New pages are listed in the sitemap and llms.txt.
- **Commit SHA:** `2db738b8cfd189a016b77309e0b29cc34991f963`
- **Undo:** `git revert 2db738b8cfd189a016b77309e0b29cc34991f963`

### F1 — Buyer questions

- **Page or route:** `/services`, `/services/monthly-plan`, `/services/projects`, `/services/backup-and-cameras`, `/private-ai`, `/services/security-and-insurance`
- **Before:** The new service pages had no buyer-question section.
- **After:** Each of those pages ends with a short "Questions buyers ask" list. Monthly-plan answers use the draft questions. Other answers rest only on copy already on that page or on facts already on the site. No prices.
- **Commit SHA:** `ab7f4cede9394bd2c85ea73a998da2c6cef0e3c1`
- **Undo:** `git revert ab7f4cede9394bd2c85ea73a998da2c6cef0e3c1`

### C1 — Contact choices

- **Page or route:** `/contact`
- **Before:** "What you are interested in (optional)" was a free-text field.
- **After:** The same optional field is a select list: Monthly plan; A project (network, cabling, cameras, backups); Backup and cameras; Private AI; AI help for everyday work; Security and cyber insurance; Not sure yet. The contact API still receives `interest` as a string.
- **Commit SHA:** `20378ea9b7cc6843032a57e7051e431fb34a6b2f`
- **Undo:** `git revert 20378ea9b7cc6843032a57e7051e431fb34a6b2f`

### Q1 — Quiz link

- **Page or route:** `/` and `/services/monthly-plan`
- **Before:** "Not ready to talk? Read Raytech Field Notes."
- **After:** The Field Notes line stays. After it: "Or take a short check: Where does work get stuck?" linking to `/quiz`.
- **Commit SHA:** `01f106a21d3a18812cf68be04f447d11dec19aef`
- **Undo:** `git revert 01f106a21d3a18812cf68be04f447d11dec19aef`

### L1 — This log

- **Page or route:** `docs/content-changes-2026-12-30.md`
- **Before:** new file
- **After:** This undo log, with the real SHAs for changes 2 through Q1.
- **Commit SHA:** the L1 commit that adds this file. Look it up with `git log -1 --format=%H -- docs/content-changes-2026-12-30.md`.
- **Undo:** `git revert` that SHA.
