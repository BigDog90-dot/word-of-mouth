# Word of Mouth — features

A working split of what this scaffold already hints at, what an MVP should include, and what can wait. Nothing here is a commitment until Houston signs off on the questions in `QUESTIONS.md`.

## Already in the scaffold

- Homepage hero with the working tagline and a short Green Book context note in the footer
- Category chips: Barbershops, Salons, Restaurants, Mechanics, Shops, Truck stops / Diners
- Search across name, category, neighborhood, address, and notes
- List view, map view, and a desktop split view
- Leaflet map centered on Birmingham, with dark green-tinted OpenStreetMap tiles
- Listing cards with an **Example** label, a placeholder **Verified** badge, and a vouch count
- “Leave a review” dialog that is clearly marked as preview-only and does not submit
- Mobile-first layout and a basic PWA (manifest + service worker + SVG icons)

All current listings are fake, flagged with `example: true` in `js/data.js`.

## MVP (recommended next)

The first public version should stay small enough to ship and moderate by hand.

1. **Directory of real listings**
   - Start with Houston’s seed list (Birmingham first, unless he chooses a wider scope)
   - Fields: name, category, address, coordinates, phone, short note, neighborhood, optional hours and website
   - Keep data in a static JSON (or the existing `js/data.js` pattern) so the site can stay a simple GitHub-hosted page

2. **Map + list + search + category filters**
   - Already prototyped; hook it to real data and drop example rows
   - “Near me” can wait if it needs a location permission prompt; a Birmingham default map is enough for MVP

3. **Verification, in a form people can trust**
   - Show a **Verified** badge only when a rule was actually met
   - For MVP, keep the bar human and modest rather than fully automated:
     - **Owner verification of Black ownership:** owner submits a claim; Houston (or a trusted reviewer) confirms through a documented check. Do not display personal documents on the public site.
     - **Trusted-reviewer vouch:** a small set of named, trusted people (starting with Houston) can vouch that they have been to a place. A listing can show “Vouched by Houston” or “Vouched by 3 trusted reviewers.”
   - Receipt, photo, or geofenced check-in can be promised as “coming,” but they should not be required to launch
   - Write the badge rules in plain language on the site so “Verified” never looks like an informal sticker

4. **Reviews, lightly**
   - MVP can collect reviews by email or a simple form that goes to Houston, then published by hand
   - Or ship without public reviews and only show vouches from trusted reviewers
   - Either way, have a take-down path before reviews go public

5. **Moderation**
   - Houston (or a named moderator) can add, edit, hide, or remove a listing
   - A published “how to suggest a business” path (form or email) is enough at first
   - Hide reports of closures, harassment, or false ownership claims quickly

6. **PWA / offline**
   - The shell and the latest listing file should work offline
   - Map tiles may be missing offline; that is acceptable for MVP

## Later

- **Visit proofs:** receipt or dated photo upload, or a geofenced check-in when the reviewer is actually at the business. These need backend storage, spam controls, and a privacy policy.
- **Open community reviews** with accounts, rate limits, and anti-spam
- **Business owner claim:** claim page, proof of authority, ability to update hours, photos, and closures
- **Admin tools:** a private dashboard instead of editing JSON by hand
- **Search upgrades:** open now, neighborhood, wheelchair access, women-owned, “good for a haircut before a trip,” truck parking, and similar filters
- **Scope beyond Birmingham:** Southeast corridor pages, a trip-planner for the road, or a “along my route” view that uses Houston’s trucking knowledge
- **Saved lists and share links**
- **Push alerts** (new listings, “a place you vouched for changed hours”)
- **PNG / maskable app icons**, a final logo, and an official domain
- **Deeper offline maps** if people will use this on the road with a weak signal

## Review and verification approaches (for later design)

| Approach | What it proves | Upside | Risk / cost |
|----------|----------------|--------|-------------|
| Trusted-reviewer vouch | Someone Houston trusts has been there | Simple, high signal, good for MVP | Does not scale without more trusted reviewers |
| Owner claim + manual ownership check | Ownership, not necessarily quality | Needed if the directory asserts “Black-owned” | Sensitive documents; clear policy and private handling required |
| Receipt or photo of a visit | A real visit, not just an online opinion | Stronger than a star rating alone | Fakes, privacy, storage, moderation time |
| Geofenced check-in | The phone was near the business | Low effort for the visitor | Easy to spoof if used alone; needs location permission |
| Community reputation over time | Many independent visits | Scales | Spam, brigading, and cold-start for new shops |

Recommended mix: **trusted vouches + manual owner verification for MVP**, then add visit proofs once there is a backend and a moderator workflow.

## Backend recommendation

**Now (scaffold and early MVP): static files.** Listings live in `js/data.js` or a `places.json` file in the repo. No accounts, no live reviews. This matches how Magic City Nights started, costs nothing, and can be published later with GitHub Pages when Houston is ready.

**Next backend, when reviews or claims need to be saved:** pick one hosted platform rather than maintaining a custom server.

| Option | Why it fits | Tradeoffs |
|--------|-------------|-----------|
| **Supabase** (Postgres + auth + storage) | Good for reviews, owner accounts, and photo receipts; row-level security; a SQL database Houston’s builder can inspect | Slightly more setup; a project to bill and back up |
| **Firebase** (Auth + Firestore + Storage) | Fast to stand up, solid mobile story, generous starter tier | Document model is less tidy for reporting; vendor lock-in |
| **Cloudflare D1 + Workers + R2** | Close if the team already uses Cloudflare; cheap at small scale; good geographic performance | Auth and admin UI are more DIY than Supabase or Firebase |

**Recommendation:** stay static through the first real seed list and a soft launch. When Houston wants public reviews, owner claims, or photo check-ins, use **Supabase** unless there is already a Cloudflare workflow to lean on. Firebase is a fine alternative if the priority is the shortest path to auth and file uploads.

Do not collect government IDs, ownership documents, or receipt photos until a privacy policy, retention rule, and a private (not GitHub) storage location exist.

## Out of scope for now

- Deploying this repo (no Pages, no custom domain, no Actions)
- Inventing real Birmingham businesses as filler
- Messaging, payments, or booking
- Any claim of affiliation with the original Green Book
