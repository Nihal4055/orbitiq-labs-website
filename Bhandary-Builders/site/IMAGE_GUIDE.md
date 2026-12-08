# Bhandary Builders site: images, placeholders and handover

## Run it

```bash
cd Bhandary-Builders/site
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
```

## Before launch (must do)

1. **Reviews are samples.** The cards that pop up in "Trending in Mangalore" (`src/sections/Crowd.tsx`, the `REVIEWS` list) are written examples. Replace them with real buyer reviews (name, project, one or two lines) or with Google reviews you have permission to quote.
2. **Activate the lead inbox.** Every form posts to FormSubmit at `sales@bhandarybuilders.com` (`src/ui/lead.ts`). The first submission sends an activation email to that inbox; someone has to click the link once, or no leads arrive. Send one test lead after deploying.
3. **Confirm the numbers.** Prices, unit sizes and floor counts are in `src/data/projects.ts`. All prices are marked "indicative" on the site, but the sales team should check every row. The same file feeds the Finder, the EMI calculator and Arjun's answers, so one edit updates all of them.
4. **Confirm the founder quote** on `/about` ("Location matters most…") with Mr. Lakshmish Bhandary, or replace it with his own words.

## Photo slots

Project renders and plans are real (from the current Bhandary site). The lifestyle photos are free CC0 / CC BY photographs used as mood placeholders. They are credited on `/about#credits` (data in `src/data/credits.json`). Swap any of them by dropping a new file with **the same name** into `public/photos/`. Keep it `.webp`, about 1600px on the long side, under 300 KB.

| File in `public/photos/` | Where it shows | Best replacement |
|---|---|---|
| `living-sun.webp` | Home "Promise" section; project gallery | Sunlit living room in a Bhandary show flat |
| `mlr-tile-sky.webp` | Home "Promise" section | Mangalore tiled roofs against the sky |
| `sea-boat.webp` | Home "Promise"; Lifestyle Wall | Panambur / Tannirbhavi sea |
| `sea-gold.webp` | Lifestyle Wall; "Ride the lift" top floor | Sunset over the sea from a Bhandary terrace |
| `garden-lawn.webp` | "Ride the lift" ground floor | Landscaped garden of a delivered project |
| `mlr-roofs.webp` | "Ride the lift" middle floor; Wall | View over tiled roofs from floor 4 to 8 |
| `mlr-skyline.webp` | "Ride the lift" upper floor | City view from a high floor (Vertica) |
| `arch-terrace.webp`, `balcony-hills.webp`, `family-floor.webp`, `kitchen-island.webp` | Project gallery ("The feel of it") | Show-flat photos per project |
| `family-reading.webp`, `kadri-temple.webp`, `kitchen-window.webp`, `living-quiet.webp`, `living-sage.webp`, `living-veranda.webp`, `mlr-house.webp`, `mlr-tiles.webp`, `yoga-home.webp` | Lifestyle Wall ("Life, the Mangalore way") | Real residents' moments, Mangalore streets, interiors |
| `kadri-arch.webp` | Mobile menu, About, Contact | A clean photo of the Kadri temple arch near the office |

The project gallery uses the same lifestyle set for every project. When each project has its own show-flat photos, add them per project in `src/pages/ProjectPage.tsx` (the `Gallery` component).

Unused files you can delete: `public/photos/family-bed.webp`, `kadri-roofs.webp`, `kitchen-white.webp`, `sea-dusk.webp`, `public/img/hero.jpg`, and `public/rive/agent.riv` (Arjun is now an SVG character). Remove their entries from `credits.json` if you delete the photos.

## Other images

| File | Used for | Status |
|---|---|---|
| `public/img/hero-sky.webp`, `hero-fg.webp` | Hero layers. The word "Redefined" sits between sky and tower | Final. A clean cut-out from the 3D artist would sharpen leaf edges |
| `public/img/vertica.webp`, `canyon.webp`, `iniha.webp`, `patla-garden.webp`, `park-inn.webp` | Cards, project heroes, folders, menu | Final |
| `public/plans/*.webp`, `public/img/park-inn-site-layout-display.webp` | Plan viewer | Final for Vertica, Canyon and Iniha |
| `public/img/logo-t.png`, `logo-light.png`, `favicon.png` | Header, footer, favicon | Replace with an SVG logo if one exists |
| `public/img/peeps.png` | Crowd illustration | Open Peeps (CC0) |
| `public/img/arjun-face.svg` | Arjun's face in the header button | Final, drawn for this site |

## Still missing from the client

1. **Brochure PDFs.** "Get the brochure" opens a lead form and the sales team sends it on WhatsApp. To allow direct downloads, add `public/brochures/<slug>.pdf` and link it in `src/sections/Brochures.tsx` and `src/pages/ProjectPage.tsx`.
2. **Patla Garden and Park-Inn floor plans.** Add `public/plans/<slug>-*.webp` and list them under `plans` in `src/data/projects.ts`.

## Indicative content

- **Light Study** uses the real sun position for Mangalore (12.87°N, 74.88°E). Each project's orientation and whether it faces the sea are estimates in `src/sections/LightStudy.tsx`. Ask the architect for the true north angle of each building.
- **Commute rings** drive times (`near` in `src/data/projects.ts`) are estimates outside rush hour.
- **EMI** uses a standard reducing-balance formula. Default rate 8.5 %, 20 % down, 20 years.

## Arjun

Arjun works with no setup: a rule-based engine (`src/ui/arjun/engine.ts`) answers prices, budgets, EMI, locations, amenities and visits, remembers what the visitor picked, and hands off to a lead form or WhatsApp.

To give him a language model on top, set these environment variables in Vercel (Project → Settings → Environment Variables). The key stays on the server in `api/arjun.ts`; if the call fails, the rule engine answers instead.

| Variable | Example | Required |
|---|---|---|
| `ARJUN_API_KEY` | your provider key | yes, to enable AI |
| `ARJUN_MODEL` | `gpt-4o-mini` | no |
| `ARJUN_BASE_URL` | `https://api.openai.com/v1` (any OpenAI-compatible endpoint) | no |

## Deploy (Vercel)

1. Import the repo in Vercel and set **Root Directory** to `Bhandary-Builders/site`.
2. Framework preset: Vite. `vercel.json` already sets the build command, the SPA rewrites and long-term caching for `/assets`.
3. Add the Arjun variables above if you want AI replies.
4. After the first deploy, update the domain in `public/sitemap.xml` and `public/robots.txt` if it is not `bhandarybuilders.com`.
5. Send one test lead and click the FormSubmit activation email.
