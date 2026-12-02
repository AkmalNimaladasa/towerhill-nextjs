# Tower Hill Educational Institute — website

A multi-page website for Tower Hill Educational Institute (Keselwatta, Panadura), built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Three.js / React Three Fiber, GSAP, Motion and Lenis.

The site exports to plain static files (`out/`), so it can be hosted anywhere and needs no server or database. Registrations, teacher applications and contact messages are handed off to WhatsApp.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run start      # serve ./out locally
npm run typecheck
npm run lint
```

Node 20 or newer is required.

## Where to change things

All content lives in `src/content/`. You rarely need to touch a component.

| File | What it controls |
|---|---|
| `src/content/site.ts` | Name, phone numbers, WhatsApp numbers, email, address, Google Maps links, social links, opening hours, domain |
| `src/content/programmes.ts` | Every class: title, level, boards, format, description, outcomes, **schedule** and **fee** (`null` shows "Shared on enquiry") |
| `src/content/faculty.ts` | Teacher profiles, the tutor's timeline, teaching philosophy and personal message |
| `src/content/record.ts` | Milestones, verified counters, **exam results** and **testimonials** (empty until supplied) |
| `src/content/gallery.ts` | Gallery photos, captions and categories |
| `src/content/posts.ts` | Resource articles (set `reviewed: true` after the owner approves each one) |
| `src/content/faqs.ts` | Frequently asked questions |
| `src/app/careers/page.tsx` → `openings` | Advertised teaching vacancies (adds JobPosting structured data automatically) |
| `public/images/` | Photos. Replace with full-resolution originals, keeping the same file names |

### WhatsApp numbers

Registrations and teacher applications go to `+94 76 915 8234`, as specified in the project brief. The institute's posters use `075 714 7018`. To change either, edit `contact.whatsappRegistration` / `contact.whatsappRecruitment` in `site.ts`, or set the environment variables below.

### Google Maps

No exact map pin was supplied, so the map currently searches the street address. Before launch:

1. Open the institute on Google Maps, choose **Share → Send a link**, and paste it into `locations.main.mapsShareUrl`.
2. Choose **Share → Embed a map**, copy the `src="…"` URL from the iframe code, and paste it into `locations.main.mapsEmbedUrl`.
3. Optionally add `geo: { lat, lng }` for structured data.

## Environment variables

Copy `.env.example` to `.env.local` (or set these in your host's dashboard):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The live domain, e.g. `https://towerhilledu.lk`. Used for canonical URLs, sitemap and social previews |
| `NEXT_PUBLIC_WHATSAPP_REGISTRATION` | WhatsApp number for registrations (digits only, with 94) |
| `NEXT_PUBLIC_WHATSAPP_RECRUITMENT` | WhatsApp number for teacher applications |
| `NEXT_PUBLIC_GA4_ID` | Optional Google Analytics 4 ID (`G-…`) |
| `NEXT_PUBLIC_GTM_ID` | Optional Google Tag Manager ID (`GTM-…`) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional Meta Pixel ID |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Optional Google Search Console verification code |

Analytics scripts load only after a visitor accepts the consent banner, and the banner only appears once an ID is set.

## Deployment

**Vercel (recommended, free tier):** import the repository, keep the defaults, add the environment variables, deploy. Then add the custom domain.

**Netlify / Cloudflare Pages:** build command `npm run build`, output directory `out`.

**GitHub Pages:** the live copy is published from the `towerhill-site` repo at https://akmalnimaladasa.github.io/towerhill-site/. Because Pages serves it from a sub-folder, build with `NEXT_PUBLIC_BASE_PATH=/towerhill-site NEXT_PUBLIC_SITE_URL=https://akmalnimaladasa.github.io/towerhill-site npm run build`, then copy `out/` into that repo (keep its `.nojekyll`). With a custom domain, leave `NEXT_PUBLIC_BASE_PATH` unset.

**Shared hosting (cPanel):** run `npm run build` locally and upload the contents of `out/` to `public_html`. The `404.html` file is the custom error page.

Rebuild and redeploy after any content change.

## How the main features work

- **3D hero** (`src/components/three/`): a React Three Fiber scene of the THE crescent with five subject objects. Clicking an object opens that subject's classes. Devices are sorted into three tiers: full WebGL, a lighter phone version, and a static SVG for reduced-motion users, data-saver mode, low-memory or 2-core devices, and browsers without WebGL. The scene pauses when off-screen. Add `?hero=full`, `?hero=lite` or `?hero=static` to any URL to force a tier for demos.
- **Registration** (`src/components/forms/RegistrationForm.tsx`): four steps with live validation (React Hook Form + Zod), a review screen and a consent checkbox. It then builds a URL-encoded `wa.me` link. The completion screen tells the visitor to press send in WhatsApp, and never claims they are registered.
- **Sound** (`src/lib/sound.ts`): original sounds synthesised with the Web Audio API (no audio files). Off by default, with a toggle in the header.
- **Analytics** (`src/lib/analytics.ts`): events such as `registration_start`, `registration_step_complete`, `registration_whatsapp_handoff`, `whatsapp_cta_click` and `directions_click`. A whitelist blocks any personal data from being sent.
- **Spam protection**: hidden honeypot fields plus a minimum time-to-submit on every form.

## Documentation

- `docs/CLIENT-HANDOVER.md` — short guide for the owner
- `docs/MISSING-INFORMATION.md` — what to collect before launch
- `docs/SEO-LAUNCH-CHECKLIST.md` — indexing and Google Business Profile steps
- `docs/PERFORMANCE.md` — measured Lighthouse results
- `docs/KNOWN-LIMITATIONS.md`

## Licences

Fonts: Bricolage Grotesque (SIL OFL 1.1), Geist (SIL OFL 1.1). Icons: Lucide (ISC). All 3D models, SVG graphics and sounds are original to this project. Photographs are the institute's own, cropped from its Instagram posts.
