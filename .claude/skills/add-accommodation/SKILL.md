---
name: add-accommodation
description: Add a new accommodation to the wedding site's accommodations list (src/app/content/accommodations.ts) from a single Google Maps link. Reads name, address, phone, website, category and stars from Google Maps, computes the driving time to the venue, downloads the main photo to public/images/accommodations/, and lets the user confirm the data. Use when the user gives a Google Maps link (maps.app.goo.gl or google.com/maps/place) and asks to add, import or create an accommodation, hotel, camping, gîte or guesthouse.
argument-hint: <google-maps-url> [more urls…]
---

# Add an accommodation from a Google Maps link

Input: one or more Google Maps links in `$ARGUMENTS` (or in the user's message). If several are
given, process each one through steps 1–5, then do steps 6–8 once for all of them.

Read `CLAUDE.md` first if it isn't in context. Its rules apply: JSDoc-only comments, Prettier, no
hardcoded user-facing text, paths relative to `public/`.

## Reference data

- **Data file**: `src/app/content/accommodations.ts`, array `ACCOMMODATIONS` (no particular order;
  append new entries at the end). Read the `Accommodation` interface there before writing; it is
  the source of truth if it differs from the shape below.
- **Venue pin** (Mairie de Fuilla, from https://maps.app.goo.gl/GhSt3HTz6iRWHCaR6):
  `42.566026,2.360606`.
- **Photos folder**: `public/images/accommodations/`. Each photo is referenced as
  `images/accommodations/<slug>.jpg`.

Entry shape (leave out optional fields that have no value):

```ts
{
  name: 'Camping Les Cerisiers',               // proper name, typographic apostrophe ’
  types: ['camping'],                          // 'camping' | 'gite' | 'guesthouse' | 'hotel'
  stars: 2,                                    // optional, official class only
  address: '4 chemin de la Peña, 66820 Vernet-les-Bains', // 'street, postcode town'
  websiteUrl: 'https://camping-lescerisiers.com/',        // optional
  mapUrl: 'https://maps.app.goo.gl/…',         // the link the user gave
  photoUrl: 'images/accommodations/camping-les-cerisiers.jpg',
  phone: '+33 4 68 05 60 38',                  // optional, '+33 X XX XX XX XX'
  travelMinutes: 15,
},
```

## 1. Resolve the link and check for duplicates

Resolve a short link without a browser (no cookies, no consent page):

```bash
curl -s -o /dev/null -w '%{redirect_url}\n' 'https://maps.app.goo.gl/XXXX'
```

From the resolved `https://www.google.com/maps/place/…` URL:
- **Pin coordinates** are the `!3d<lat>!4d<lng>` pair. Don't use the `@lat,lng` value: that is
  the map's viewport center, not the pin.
- **Place id**: `!1s0x…:0x…`.
- **Clean URL for the browser**: drop `?entry=…`, `&g_ep=…`, `&skid=…` and a trailing `!18m1!1e1`.
  If the data block is the `!4m10!3m9…!15s…` variant, it doesn't load when opened directly.
  Rebuild it as
  `data=!4m9!3m8!1s<placeId>!5m2!4m1!1i2!8m2!3d<lat>!4d<lng>!16s<…>` (keep the `!16s` part).

Before going further, grep `accommodations.ts` for the place name and the short link. If the
place is already there, stop and tell the user.

## 2. Read the place in Chrome

A plain `curl` of the place page returns no place data, so use Claude in Chrome. Load
`tabs_context_mcp`, `navigate`, `javascript_tool`, `browser_batch` and `tabs_close_mcp` in one
ToolSearch, then create or reuse the session's tab.

Gotchas:
- **Navigate to the resolved `google.com` URL, not the short link.** The short link redirects
  across domains, and a `javascript_tool` call in the same batch after that redirect is refused.
  Once the tab is on `www.google.com`, navigate + javascript pairs can be batched.
- Wait about 3 s in the script before reading the DOM.
- The tool blocks results that look like query strings or cookies. So return image URLs cut at
  `=` (`src.split('=')[0]`), and leave out `location.href` and the website if they carry tracking
  parameters.

Extraction script (one `javascript_exec`):

```js
await new Promise((r) => setTimeout(r, 3000));
const q = (s) => document.querySelector(s);
const hero = q('button[jsaction*="heroHeaderImage"] img');
({
  name: q('h1')?.innerText,
  category: (q('button.DkEaL') || q('span.mgr77e'))?.innerText, // e.g. "·3-star campground·"
  rating: q('div.F7nice')?.innerText,
  address: q('[data-item-id="address"]')?.getAttribute('aria-label'),
  phone: q('[data-item-id^="phone"]')?.getAttribute('aria-label'),
  web: q('a[data-item-id="authority"]')?.href?.split('?')[0],
  photo: hero ? hero.src.split('=')[0] : null,
});
```

If a field comes back empty, the panel may not have loaded yet. Run the script once more on the
same page before concluding that Google has no value for it.

## 3. Driving time to the venue

In the same tab, navigate to
`https://www.google.com/maps/dir/<lat>,<lng>/42.566026,2.360606/data=!4m2!4m1!3e0`
(`!3e0` = driving), then:

```js
await new Promise((r) => setTimeout(r, 4500));
[
  document.title.split(' to ')[0].slice(0, 40),
  (document.body.innerText.match(/\n(\d+ (?:hr|min))[^\n]*\n([\d.,]+ k?m)/) || []).slice(1).join(' '),
];
```

Check that the title starts with the right place. When several routes are batched, a page that
hasn't updated yet still shows the previous route's numbers.

**Rounding rule** (`travelMinutes` is a single number):
- under 5 min: keep the exact value (3 → 3);
- 5 min or more: round to the nearest multiple of 5 (6 → 5, 7 → 5, 8 → 10, 9 → 10, 12 → 10,
  13 → 15).

## 4. Download the photo

Slug = the accommodation name, accents removed, lower-case, every run of non-alphanumerics
(including `’`) turned into `-`, and no leading or trailing `-`. Examples: `Camping L’Eau Vive` →
`camping-l-eau-vive`, `Hôtel Princess` → `hotel-princess`.

```bash
curl -s -m 20 -o public/images/accommodations/<slug>.jpg \
  -w '%{http_code} %{content_type}\n' '<photo-base-url>=w800-h600-p-k-no'
file public/images/accommodations/<slug>.jpg
```

- Google sometimes serves a **GIF** (animated). If `file` says GIF, convert it to JPEG (first
  frame):
  `sips -s format jpeg -s formatOptions 85 <in>.gif --out public/images/accommodations/<slug>.jpg`.
  Keep temporary files in the scratchpad.
- Look at the image (Read it, or a `sips -Z 240` thumbnail). It must show the property, not a map,
  a Street View capture or a logo. If it doesn't, tell the user and leave `photoUrl` out.
- If there is no hero image, leave `photoUrl` out. The card then shows its placeholder.

## 5. Map Google's data to the entry

- **name**: the property's real name, not Google's marketing variant. Drop suffixes like
  " – Piscine couverte chauffée" or " ***", use normal capitalisation instead of ALL CAPS, and
  use `’` for apostrophes. If Google shows a generic label ("Gites", "Chambres D'Hôtes B&B"), ask
  the user for the real name.
- **address**: `street, postcode town`. Write the street type in full and lower-case ("route",
  "avenue", "chemin", "boulevard", "rue du Docteur"), never Google's abbreviations
  (Rte, Av., Chem., Bd, Dr). Keep accents (Ribère) and French hyphenation of named places
  (Vernet-les-Bains, Général-de-Gaulle). Drop a leading repeat of the place name and the trailing
  ", France". If there is no street (only a town), use `postcode town`. A road number like `RD66`
  counts as a street.
- **types** from Google's category:
  - Campground → `camping`
  - Cottage / Gîte / Holiday home → `gite`
  - Bed & breakfast / Guest house → `guesthouse`
  - Hotel / Tourist hotel → `hotel`
  - Anything else (e.g. "Serviced accommodation"): ask.
  A place can have several types, so ask when it plausibly offers both gîte and chambres d'hôtes.
- **stars**: only an official class from the category ("3-star campground" → 3). Leave the field
  out when there is no class; review averages are not stars.
- **phone**: format as `+33 X XX XX XX XX`.
- **websiteUrl**: prefer the property's own site. Check it with
  `curl -s -o /dev/null -m 10 -w '%{http_code} %{redirect_url}\n' https://<domain>/`:
  - Use `https` when it answers.
  - If it redirects to another domain, store the final domain.
  - A 403 may be bot blocking: retry with a browser `-A` User-Agent before treating it as broken.
  - If the only site Google lists is a chain homepage (e.g. bestwestern.fr) or a Gîtes de France
    listing, ask the user. A Booking.com search with the wedding dates is the usual alternative:
    `https://www.booking.com/searchresults.fr.html?ss=<Name>+<Town>&checkin=2027-07-16&checkout=2027-07-18`.
- **mapUrl**: the link the user gave (keep short links as-is).

## 6. Confirm with the user

Show one table per accommodation: field, value, source (Google Maps / computed / your choice),
plus the raw drive time and km. Then use **AskUserQuestion** only for real choices:
- the types (when ambiguous);
- the website (when it's not clear-cut);
- a generic Google name;
- a suspicious phone (e.g. a central booking line such as Gîtes de France `+33 4 68 11 40 70`);
- a photo that doesn't show the property.

At most 4 questions per call. Each question must name the accommodation, because the user may see
only the dialog. Don't ask about values that are clear.

## 7. Write the entry

- Append the entry at the end of `ACCOMMODATIONS`, in the field order of the example above.
- `npx prettier --write src/app/content/accommodations.ts`.
- No translation changes are needed: names, addresses, phones and URLs are language-independent.
  A new **type** is a different matter: it would need `ACCOMMODATION_TYPES`, `HOME_CONTENT`, the
  three i18n files and `docs/catalan-review.md`, so ask the user before doing that.

## 8. Verify and report

```bash
npx ng test --watch=false
npx ng build
```

- Check that `public/<photoUrl>` exists.
- Close the Chrome tab you opened.
- Report what was added (the final table) and anything left out or uncertain.
- Don't commit unless the user asks.
