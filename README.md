# VickyCharles P × Raveena B — Wedding Invitation

A bilingual (English / Tamil) wedding invitation website with a cinematic opening. Built with React, Vite, TypeScript and GSAP, ready to host on Vercel.

**Wedding:** 10 February 2027 · Ceremony 4:00–5:00 PM, St John the Baptist Church, Poonamallee · Reception 7:00 PM onwards, Idhayam Mahal, Poonamallee.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

Node 18+ is required. Version 22 was used for development.

Useful URLs:
- `/?intro=0` skips the opening and goes straight to the site.
- `/#rsvp` (or any section id) also skips the opening and jumps to that section.
- `/?lang=ta` opens the site in Tamil.

## Before you share it: three things to fill in

| What | Where | Status |
|---|---|---|
| WhatsApp RSVP number | `WHATSAPP_RSVP_NUMBER` in `src/config/wedding.ts`, or override it with the `VITE_WHATSAPP_RSVP_NUMBER` env var. Use digits only with the country code. | **Set:** +91 73050 75132 (`917305075132`). |
| Published URL (for "Share Invitation") | `VITE_SITE_URL` env var | Optional. Falls back to the current page URL. |
| Music | `public/audio/wedding-theme.mp3` (`MUSIC.src` in `src/assets/assetConfig.ts`) | **Added:** the 31-second clip you supplied, at 128 kbps with soft fades so the loop is smooth. The original is kept in `source-assets/`. It starts when the guest taps Begin and never autoplays. |

Also to confirm:
- **Venue map pins.** Both venues use Google Maps *search* links because the exact pins haven't been confirmed. Once you have the real place links, set `mapsPinConfirmed: true` in `src/config/wedding.ts` and adjust `mapsQuery` (or replace the URL helpers). The "pin to be confirmed" note then disappears.
- **Church footage permission.** The church video came from the church's Facebook page. Get the church's permission before publishing it publicly.
- **Individual portraits.** No solo portraits were supplied. The groom and bride sections use crops of real couple photos (AK_03119, AK_03114). See "Replacing photos" below.

## Publishing on GitHub Pages (free)

The repo includes `.github/workflows/deploy.yml`, which builds and publishes the site automatically.

1. Create a **public** repository on github.com (e.g. `vickycharles-raveena-wedding`). Don't add a README.
2. Upload this folder's contents. The easiest way is GitHub Desktop: File → Add local repository → choose this folder → "create a repository" → Publish. The `.gitignore` keeps `node_modules` and `dist` out.
3. On GitHub, go to the repo's **Settings → Pages**, and under **Source** choose **GitHub Actions**.
4. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to show a green tick (about 1–2 minutes).
5. The site is live at `https://<your-username>.github.io/<repo-name>/`.

Every later push to `main` republishes automatically.

## Deploying to Vercel

1. Push this folder to a Git repository, then import it in Vercel. It detects Vite automatically, and `vercel.json` sets the build and cache headers.
2. In Project → Settings → Environment Variables, add `VITE_WHATSAPP_RSVP_NUMBER` and `VITE_SITE_URL`.
3. Deploy. Every `VITE_*` change needs a redeploy, because these values are baked in at build time.

To deploy from the CLI instead: `npx vercel --prod`.

## Where things live

```
src/
  config/wedding.ts        event data, times (IST), WhatsApp number, map URLs
  assets/assetConfig.ts    which photo goes where, the 15 gallery slots, video and music paths
  translations/en.json     every English string
  translations/ta.json     every Tamil string
  scenes/                  the opening: OpeningScene (controller) + Church/Blessing/Couple/Invitation reveals
  sections/                the 12 website sections (Hero … Closing)
  components/              Navbar, MusicPlayer, LanguageSwitcher, Countdown, EventCard, Gallery, RSVP, Footer, Picture, …
  animations/              introTimeline, sceneTransitions, heroAnimation, coupleReveal, eventReveals, galleryInteractions, scrollAnimations
  hooks/                   useLanguage, useAudio, useCountdown, useReducedMotion
  styles/                  globals.css (design system and layout), typography.css (fonts, Tamil rules)
public/images              optimised photos: AVIF + WebP at 480/960/1440/2048 px (lightly sharpened), plus tiny blurred previews
public/video               web-encoded church video and still fallback
public/audio               drop the music file here
source-assets/             original church video (untouched), WebM encode, image manifest
scripts/                   image processing scripts (Python + Pillow)
```

## Replacing or reordering photos

1. Process new JPEGs: `npm run images -- "path/to/folder" public/images`. This writes `<name>-480/960/1440/2048.webp|avif` and `<name>-lqip.webp`, where the name is the lowercased file name with `_` replaced by `-` (`AK_02412.jpg` becomes `ak-02412`).
2. In `src/assets/assetConfig.ts`:
   - add the photo to `PHOTOS`. Set `focus` (CSS object-position) to keep faces in frame when an image is cropped.
   - reorder `GALLERY` (exactly 15 entries). `placeholderSlot(n)` shows a labelled temporary tile.
   - change `SECTION_IMAGES` to swap the hero, closing and other section photos. Mobile and desktop can use different photos.
   - for real solo portraits, process them and point `PORTRAITS.groom` / `PORTRAITS.bride` at them, with `ratio` set to the photo's width ÷ height.
3. Add alt text for the new `altKey` in both `en.json` and `ta.json`.

## Photographer credit

The Instagram icon in the header and the "Powered by Lumos Capture" line in the footer both link to the photographer's Instagram. To change the name or link, edit `CREDIT` in `src/config/wedding.ts`.

## Image loading

- Photos are capped at 2048 px and lightly sharpened after downscaling, so they stay crisp at smaller file sizes. A typical hero photo is 50–65 KB.
- Each photo first shows a tiny blurred version, then fades to full quality once it's ready, instead of drawing in line by line.
- While the opening plays, the hero, closing and first gallery photos download in the background, in the same format and size the page will use, so nothing is downloaded twice.

## Opening sequence (18 s)

Tapping **Begin** counts as the user interaction that browsers require before music can play. The opening then runs one GSAP master timeline:

| Time | Scene |
|---|---|
| 0–2 s | Darkness, a golden light expands |
| 2–7 s | The real church footage fades in, with a slow camera push-in (scale 1.00 → 1.055, aspect ratio preserved) |
| 7–10 s | "United in Love, Blessed by God" appears word by word, with a gold divider |
| 10–15 s | Dissolve to a couple photograph, then the names, "&" and "Are getting married" |
| 15–18 s | Ivory invitation card, date, gold lines, **Open Invitation** button |

The **Skip intro** button is currently hidden (`SHOW_SKIP_INTRO = false` in `src/config/wedding.ts`); Esc still skips. Set it to `true` to show the button again. If the visitor's device asks for reduced motion, the opening goes straight to the invitation card. On mobile the video keeps its native 480×854 frame over a blurred still of itself. On desktop it sits in a contained frame with the typography beside it. If the video fails to load, the still frame shows instead. The church video appears only in the opening. The ceremony section uses a couple photograph.

## Tested

Production build, headless Chromium:
- Opening timeline captured at each scene, at 390×844 and 1440×900.
- All sections at 360, 390, 768, 1024 and 1440 px, in English and Tamil. No horizontal overflow, no console errors.
- 29 interaction checks: skip/Esc, scroll lock, inert background during the opening, language toggle, live countdown ticking, mobile menu, lightbox (click, arrows, wrap-around, swipe, Esc), Google Calendar link and .ics download, on-demand map, directions URL, RSVP validation, RSVP fallback without a number, RSVP WhatsApp link with a test number (English and Tamil), reduced motion, deep links.
- Countdown targets 2027-02-10T16:00:00+05:30. It shows a "today" message on the wedding day and a thank-you message afterwards.

Not tested here: real iOS/Android devices (Safari audio, address-bar resizing) and music playback, because no track was supplied. Check on a couple of real phones once the music and WhatsApp number are in.
