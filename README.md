# Rules Ref

Plain-language answers to rules questions for amateur sport in Australia, grounded in the official rulebooks.

A fast rule lookup built for a phone. The search box is pinned to the top of the screen, so the keyboard never covers it, and suggestions drop down as you type:

- the words as an exact **phrase** come first ("hand pass" also matches "hand-pass" and "hand passes"), headings before rule text,
- then headings with every word, then rule text with every word close together,
- rules that share only one word of a multi-word search are left out, because single words like "hand" or "pass" are too common to help,
- a rule number (`6.4.20`, `Law 12`, `Art. 25`) jumps straight to that rule,
- tap a suggestion to open that rule, or press Search for the full list with snippets and links to the page in the official PDF.

The page title above the search box is the **sport selector**: tap the sport's name to change it. The app remembers the sport on each device. The **settings cog** lists the rulebooks in use (title, edition and year) and how the app adapts them.

**Articles** about refereeing sit below the search box (`lib/articles.ts`, Markdown). An article with no `sports` list shows for every sport; the others show only for the sports they name. `test/articles.test.ts` checks that every rule and common call they link to exists.

The **Common calls** button opens a list headed by the name of each penalty or call. Each one opens with what that penalty means, then gives an example situation, how to spot it on the field, the rules that apply, both readings and a best call. The search box filters them while the list is open. In inline hockey each one also has four **animated examples** (see below). The optional AI answer code (`lib/answer.ts`) is parked: Settings no longer shows the API key field.

Everything except the optional AI answer runs in the browser with no account or key.

## Sports and sources

| Sport | Rulebook | Used in Australia by |
|---|---|---|
| Inline hockey (default) | World Skate Inline Hockey Rulebook 2027 | Skate Australia |
| Ice hockey | IIHF Rule Book 2026-27 | Ice Hockey Australia |
| Soccer | IFAB Laws of the Game 2026/27 | Football Australia |
| Cricket | MCC Laws of Cricket (2017 Code, 3rd Ed. 2022) | Cricket Australia (club cricket) |
| Netball | World Netball Rules of Netball (2024 ed.) | Netball Australia |
| Basketball | FIBA Official Basketball Rules 2026 + Official Interpretations 2024 | Basketball Australia |
| AFL | Laws of Australian Football 2026 | AFL |

Users can make any sport their default (saved in their browser).

Source URLs and heading patterns live in [`lib/sources.ts`](lib/sources.ts).

## How it works

1. **Ingest** (`npm run ingest`): downloads each PDF from the governing body, extracts text with `pdftotext`, and splits it into numbered rule sections (`lib/split.ts`). The results (original PDFs, full plain text and parsed `rules/<sport>.json`) are stored in the private `djgraver/sports-rules-data` repo, whose own workflow runs this code and checks for new editions monthly.
2. **Common calls**: hand-written in the data repo as `scenarios/<sport>.json` (see `Scenario` in `lib/types.ts`), each with `name` (the penalty or call, used as the headline), `means` (what it is, in plain language) and `spot`: plain-language cues for recognising the situation on the field. Every rule a scenario cites was checked against the parsed rulebook text.
3. **Search** (`lib/search.ts`): phrase matching plus BM25 keyword search (MiniSearch) over the rule sections, run in the browser.
4. **Optional AI answer** (`lib/answer.ts`): called from the browser with the user's own Anthropic API key (entered under Settings, stored only in that browser). Without a key the app still searches the rules. Claude first rewrites the question into rulebook vocabulary ("keeper" → "goalkeeper", "back pass" → "deliberately kicked by a team-mate"), the app searches with those terms, then Claude writes the answer from the matching rules only, citing rule numbers.

## Animated examples (inline hockey)

Every inline hockey common call has four short 3D scenes for learning to referee, at full or half speed: three where the referee makes the call, then one look-alike where play goes on. Orange is always the player being judged, blue is the other team. Yellow numbered rings show what to look for and a red marker shows the contact point.

- `lib/anim/scenarios/*.ts` holds the scenes: skating paths, pose keys, puck, cues, contacts, the call and why. `lib/anim/index.ts` maps each common call's id to its four scenes, and `lib/anim/ids.ts` lists the ids.
- `lib/anim/pose.ts` turns a scene into body positions at any moment, `character.ts` and `rink.ts` draw them with three.js, `stage.ts` runs the camera and `overlay.ts` draws the markers.
- Distances are metres. The goal line is z = 0, the centre line is z = 21.2 and the benches are on the +x side. Heading 0 faces up the floor and 180 faces the goal.
- `arm` is when the referee's arm goes up for a foul by the team without the puck (Rule 6.3 B). `whistle` then only follows that team gaining control, a freeze or a goal. A foul from behind on a breakaway is a penalty shot (Rule 6.4.35 H), so give the attacker another defender to beat if the scene is meant to be a minor.
- `test/anim.test.ts` checks every scene, and that every common call has some.

The 3D code loads only when a common call is opened, and is stored for offline use with the rest of the app.

## Running locally

```bash
npm install
git clone https://github.com/djgraver/sports-rules-data data   # private: rulebook data
npm run dev
```

## Hosting

The app is a static site deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`. One-time setup:

1. In this repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Give the build read access to the private data repo with a deploy key:
   - Generate a key pair: `ssh-keygen -t ed25519 -N "" -C "sports-rules pages" -f rules_data_key`
   - In **sports-rules-data → Settings → Deploy keys → Add deploy key**, paste `rules_data_key.pub` and leave "Allow write access" unticked.
   - In **sports-rules → Settings → Secrets and variables → Actions**, add a secret `RULES_DATA_DEPLOY_KEY` containing the whole of `rules_data_key` (the private key).

   (A fine-grained token with read-only Contents access, saved as `RULES_DATA_TOKEN`, works too.)

 The site is then at `https://<user>.github.io/sports-rules/` and can be added to a phone's home screen or wrapped with Hermit.

## Installing and offline use

Rules Ref is a Progressive Web App:

- **iPhone/iPad**: open the site in Safari, tap **Share → Add to Home Screen**. It opens full screen with its own icon.
- **Android/desktop Chrome**: use **Install app** from the menu or address bar.

It is offline first. After the first visit the whole app opens and works with no network, including every sport's rulebook and common calls (about 4 MB, cached once):

- `scripts/build-sw.mjs` runs after `next build` and writes `out/sw.js` (from `scripts/sw-template.js`) with every file in the export precached into a cache named `app-v<version>-<content hash>`. The build fails if `index.html` or the manifest points at a file that isn't in that list, or at another origin.
- Every page load is answered from the cache straight away; scripts, styles, icons and rule data are cache first. Rule data is also saved in IndexedDB, and any request for it falls back to the local copy after 3 seconds (`lib/offline.ts`).
- A new deploy downloads in the background and shows **New version ready. Tap to update.**

Navigation is one page with hash routes (`#/`, `#/search?q=…`, `#/calls`, `#/calls/<id>`, `#/articles/<id>`), so any screen reloads offline. Each screen and the settings panel is a history entry: Android's back button steps back through them and never leaves the app, and an on-screen **Back** covers iPad home-screen apps (`app/use-nav.ts`). The optional AI answer always needs a connection.

Icons: `public/icon-*.png` (manifest), `app/apple-icon.png` (iOS home screen), `app/icon.svg` (browser tab).

## Copyright

The rulebooks are copyrighted by their governing bodies (IFAB, IIHF, World Skate, MCC). This project is intended for personal and club use. The app links to the official PDFs and quotes only the passages relevant to each answer. Check each body's terms before making it public.
