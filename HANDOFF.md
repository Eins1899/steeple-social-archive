# Steeple Social website: handoff (26 Dec 2026)

For Claude Code (or any agent) picking up the website. Read all of it before changing anything. The owner is Einstein Amazu (York, UK), who is working in two tools at once: a cloud Claude chat (planning, copy, pricing) and Claude Code on his own computer (the build). Keep decisions below stable unless he changes them.

## 1. What this is
Steeple Social is a one-person UK service. It turns a small church's weekly sermon into three captioned Instagram and Facebook posts a week, with royalty-free music. The pastor approves every post and nothing is published without approval. Posts are scheduled in Metricool. Buyers are pastors and church admins of small UK churches, mostly not tech-savvy. Einstein currently runs the Instagram of a London church unpaid as his case study.

## 2. Repo and stack
- Repo: https://github.com/Eins1899/steeple-social (private, branch `main`, last build commit `ff29df5`).
- Vite + React, plain CSS (`src/styles.css`), no Tailwind. `src/App.jsx` holds all sections. `netlify.toml` builds `npm run build` and publishes `dist`.
- Lead form: React form posting to a hidden Netlify Form (`name="trial"`) declared in `index.html`. Not yet tested live.
- Deploy path: GitHub -> Netlify (not yet connected) -> Namecheap DNS for `steeplesocial.co.uk`. Einstein used this same route for his other site (Gable & Key, repo `Eins1899/gableandkeycouk`, built with Lovable).
- Cloud chat sandbox cannot push unless the Claude GitHub app has write access to the repo. It does now.

## 3. Locked decisions (do not reopen without asking)
- Name: Steeple Social. Tagline: **Sunday's message, beyond the building.**
- Pricing (final): **Core £120/month, Plus £180/month, Season packs from £90 one-off.** No setup fee, cancel any month with one email, **free two-week trial, no card.** Older figures (£350 / £550) are retired.
- Availability line: **"Free two-week trial for small UK churches."** Do NOT use "founding churches", "limited places" or any dated or scarcity claim. That wording was invented by the assistant and Einstein rejected it.
- Trading name of Einstein Amazu. Contact: hello@steeplesocial.co.uk (the mailbox does not exist yet, see section 8).
- Copy that exists in `src/App.jsx` is honest and should be kept in substance: how it works (3 steps), pricing, "How I work" promises (own accounts, word-for-word quotes, AI helps and a person checks, royalty-free music, children protected), FAQ, trial form.

## 4. The problem to solve: the current look is rejected
Einstein says it looks and feels "AI sloppy". He is right. History: the assistant produced three palettes with no brief, he chose the best of them, and nobody asked for references. The result is cream ground + high-contrast serif + terracotta accent, which the Impeccable skill names as the typical AI default. It also nearly matches his other site (espresso / terracotta / cream, DM Sans).

Remove or replace in the current build:
- Cream and terracotta palette; serif display type; the italic accent in the headline.
- Small uppercase labels above headings ("HOW IT WORKS", "PRICING" etc.).
- The big-number stat row (£120 / 2 weeks / 1 email) as a hero-metric template.
- Three-card rows used as page structure (pricing and steps), numbered 1/2/3 steps if purely decorative.
- Pill badges ("Approved by pastor", the availability pill with pulsing dot).
- Gradient colour blocks standing in for real posts; unicode ✓ glyphs as icons; the small steeple SVG logo.

Keep the page structure and copy unless it conflicts with the above.

## 5. Direction to build (he reacted well to Seattle Dental Co, seattledentalco.com)
From his screenshots of that site:
- Near-white page, charcoal text, no brand colour in the interface. All colour comes from large real photographs, washed slightly pale so text sits on them.
- Light, rounded geometric sans with wide tracking. Headline mixes weights, e.g. "We're Sharing **Our Passion**": light plus bold, no italic, no accent colour.
- Square boxed wordmark with the name stacked inside. Reuse this idea for Steeple Social: boxed stacked wordmark, no steeple icon (see trade mark note, section 8). It should also work as the square Instagram profile picture.
- Personal, first-person tone; real people; plain values.
Apply to us: headline like "Sunday's message, **beyond the building.**" with weight contrast. Mock up before rebuilding: a hero with a real photo, then the real sample posts. Show Einstein screenshots at 1440 / 820 / 390 px and get approval before the full rebuild.

## 6. Photography (hard constraints)
- Do **not** use photos of members of the London church or its pastor. The pastor has a long-running struggle with camera-shy members, and the audience Einstein wants is wider than that one congregation. Use free-licence stock only.
- Shortlist (Einstein must pick and download; the cloud sandbox cannot reach these sites):
  - Joy: pexels.com/photo/group-of-young-people-posing-on-the-church-steps-17664539/ ; pexels.com/photo/joyful-summer-gathering-of-friends-outdoors-30477323/
  - Prayer: pexels.com/photo/hands-in-prayer-near-candles-in-church-6663974/ ; unsplash.com/photos/odhQs53Ubvo
  - Light: pexels.com/photo/church-interior-with-stained-glass-window-19132787/ ; unsplash.com/photos/fCXBLic9IgA
  - UK steeple: unsplash.com/photos/vEGOsXowTOM (Wells, Somerset) ; unsplash.com/photos/68W0JQeJh5Y (Harrow on the Hill)
- Check each photo's licence page before use (Unsplash states free for commercial use with no attribution; Pexels terms were not read). Prefer hands, candles, light and architecture; use at most one or two faces. Never present stock people as clients, members or testimonials, and never caption them as "our church". Store originals in `public/images/` with a `CREDITS.md` listing source URL and licence.
- Sample posts: the three no-names sample posts were written earlier in the cloud chat from a sermon transcript (York Evangelical Church, "Living to Please Our Rescuer", Exodus 20). They are not in this repo. Ask Einstein for them or regenerate. Render them as real post images (1080x1350) and use those as the page's second visual. Do not name the church or the pastor in any Steeple Social material.

## 7. Rules that must not be broken
- No fake social proof: no invented testimonials, client logos, stats, "trusted by", or review counts. The London church may be named only with the pastor's written permission (he has given a verbal yes only). Until then say "a church in London".
- Placeholders stay visibly highlighted (`.todo`) until Einstein supplies: first name, full name, address, VAT wording. Do not guess them. UK rules likely require the owner's name and a geographic address on the site for a sole trader using a business name; Einstein should confirm on gov.uk. The "no VAT is charged" line is only true if he is below the registration threshold, so keep it as a placeholder.
- No copying other sites' code, text or images. Study structure, type, spacing and colour as inspiration only.
- Do not circumvent blocked sites or network limits; say what is blocked and ask Einstein to supply the file.
- UK English. No emoji. Do not claim anything works until you have rendered it and looked at it.

## 8. Open items outside the design
- **Email:** Proton free/paid allows one custom domain and it is already used. Options: Namecheap Private Email (recommended, since the domain is at Namecheap) or IONOS Mail. Undecided. The site form works without it, but hello@ needs a mailbox.
- **Netlify:** repo not yet connected. Steps: Add new site -> Import from GitHub -> `steeple-social` -> deploy. Then add `steeplesocial.co.uk` under Domain management and set Namecheap DNS records as Netlify shows. Then set a form notification email in Netlify Forms.
- **Trade mark:** earlier check found SEEPLE, Steople (with a logo, "STEOPLE") and Steeple Flyer; judged low to moderate risk. Use a wordmark only, no steeple icon. Companies House name check is still undone.
- **Not started:** outreach to churches (none sent), York church screening is in the Google Sheet "Church Outreach Tracker", a profile photo of Einstein, Instagram bio update with the tagline.

## 9. Design skills (optional, vet first)
A reel Einstein watched recommends three public skills: `emilkowalski/skills` (animation and polish), `pbakaus/impeccable` (typography, spacing, colour, anti-slop rules) and `Leonxlnx/taste-skill` (anti-slop rule set). Their repos were read in the cloud chat and the rules match the problems in section 4. **Before installing:** the taste skill's SKILL.md declares a Stop hook that runs a Node script, and Impeccable ships launcher scripts and hooks. Read what they run, install per project not globally, and tell Einstein what you installed. These skills do not choose his style; the brief in sections 3 to 7 does.

## 10. Suggested order of work
1. Einstein picks and downloads 4 to 6 photos (section 6). Add them to `public/images/` with credits.
2. Build a new hero + sample-post section only, in the Seattle-style direction. Screenshot at 1440, 820 and 390 px. Show Einstein. Wait for approval.
3. Rebuild the rest of `src/App.jsx` and `src/styles.css` to match; keep copy and form logic.
4. Check: no banned patterns from section 4 remain, placeholders still highlighted, prices and tagline exactly as section 3, form posts to the hidden Netlify form, Lighthouse accessibility pass, keyboard focus visible, reduced-motion respected.
5. Commit and push to `main`; Einstein connects Netlify and DNS.

## Decisions, 26 December
- **Name and address on the site:** undecided. It depends on whether Einstein trades as a sole trader or a limited company. The placeholders stay until he chooses.
- **VAT line:** done. The pricing section says: "Prices are as shown. I am not VAT-registered, so no VAT is added."
- **Email:** hello@steeplesocial.co.uk will use Namecheap Private Email. The mailbox is not set up yet.
- **Layout:** How it works and the sample posts are one section, "From Sunday to your feed". The six site photos appear once each: spire (hero), pew (send your sermon), phone (you approve), clasped hands (promises, fixed size), stained glass (full-width band), group photo (beside the trial form, house number cropped out, never near "Children are protected"). Pricing has no photo, and there are at most two full-width photos.
- **Sample posts:** the three posts use their own photos, which appear nowhere else on the site. Sources are in `scripts/post-photos/`.
- **Sample post frames:** each post is framed in HTML and CSS as it would look in the app: a Facebook post ("Your church name"), an Instagram reel and an Instagram carousel (both "yourchurch"). No counts, no app logos, generic captions. Only Facebook and Instagram.
- **Group photo faces:** agreed exception to the "at most one or two faces" rule in section 6. Einstein has approved the group photo beside the trial form. The rule still applies to every other photo, and the people are never presented as clients, members or "our church".
- **No wash:** photos are resized, cropped and compressed only. This replaces the pale wash described above.
