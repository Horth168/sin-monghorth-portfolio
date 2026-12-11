# Sin Mong Horth — Portfolio

Personal portfolio of **Sin Mong Horth** — developer and digital product builder from Cambodia.
A fast static site that installs on iPhone and Android as an app (PWA).

**Live:** [sin-monghorth-portfolio.vercel.app](https://sin-monghorth-portfolio.vercel.app/)

## Features

- **Original centered hero, upgraded** — round neon-glow portrait with a rotating ring and orbiting tags, "It's HORTH" with a glitch flicker, typing roles, social buttons
- **Circuit-board background** — an upgraded version of the original canvas: grid-aligned traces with light pulses travelling along them (pauses when the tab is hidden, static with reduced motion)
- **Seven project case studies** from public GitHub repositories, each with a status label (Live, Released, Thesis, In development), a scaled mockup, and a full case-study view (overview, problem, solution, features, stack, visuals, links). Case studies have their own URLs, e.g. `/#project/nexcv`
- **Installable app (PWA)** — manifest, service worker with offline page, update prompt, iOS splash screens, safe-area support, bottom tab bar on phones, "Install" button (iOS gets step-by-step instructions)
- **Dark / light theme**, scroll progress, back-to-top, custom cursor and magnetic buttons on desktop
- **Accessible** — semantic HTML, keyboard-friendly tabs and dialog, `prefers-reduced-motion` respected
- **SEO** — meta tags, Open Graph image, JSON-LD, sitemap, robots, custom 404

## Brand

The **H monogram**: two strong verticals joined by a circuit-trace crossbar, in neon cyan `#04FFFB`.

| File | Use |
|---|---|
| `assets/brand/smh-mark.svg` / `smh-mark-light.svg` | Mark for dark / light backgrounds |
| `assets/brand/smh-logo-dark.svg` / `smh-logo-light.svg` | Mark + wordmark |
| `assets/brand/smh-app-icon.svg`, `favicon.svg` | App icon (vector) |
| `assets/icons/*`, `apple-touch-icon.png`, `favicon.ico` | Raster icons |
| `assets/splash/*` | iOS launch screens |
| `assets/og-image.png` | Social sharing image |

## Project structure

```
index.html              the page
assets/js/data.js       ← EDIT THIS: projects, skills, timeline, socials, settings
assets/js/app.js        behaviour (rendering, animations, dialog, form, PWA)
assets/css/main.css     design system and styles
assets/img/             profile photo and project images
manifest.webmanifest    PWA manifest
sw.js                   service worker (bump VERSION when cached files change)
offline.html, 404.html  fallback pages
vercel.json             headers for Vercel
```

## Editing content

Everything you will normally change lives in **`assets/js/data.js`**:

- **Add / remove a project** — add or delete an object in `window.PROJECTS`. Only list **public** repositories. Use `status: "live" | "released" | "thesis" | "in-development"`, and only fill `live` with a URL that really works.
- **Availability pill** — `SITE.availability` (`enabled`, `state`: `available` / `limited` / `neutral`, `label`).
- **Download CV** — put your PDF at `assets/cv.pdf` and set `SITE.cvUrl: "/assets/cv.pdf"`. The buttons stay hidden until then.
- **Contact form** — the form validates the message and opens the visitor's email app with it addressed to `SITE.email`. To receive messages without the email app, create a free form endpoint (e.g. Formspree) and set `SITE.formEndpoint`.
- **Languages** — English, Khmer (ខ្មែរ, as ស៊ិន ម៉ុងហ៊ត) and Simplified Chinese (中文, as 张明君). The picker is in the top bar and the phone menu. All translations live in `assets/js/i18n.js`. They are drafts, so edit any line there to improve the wording. Anything without a translation stays in English, including the long case-study details.
- **Visitor statistics** — the page loads Vercel Web Analytics on the live site only. Turn it on once in Vercel → your project → **Analytics** → **Enable**. It uses no cookies.
- **Typing roles** — `SITE.roles`.

After changing cached files, bump `VERSION` in `sw.js` so installed apps pick up the update (visitors see a "Refresh" prompt).

## Run locally

No build step. From this folder:

```bash
python -m http.server 5173
```

Open http://localhost:5173. The service worker is off on localhost so edits show immediately; add `?sw` to the URL to test it.

## Deploy (Vercel)

The repository deploys as a static site — no framework, build command or output directory needed. Push to `main` and Vercel publishes it. `vercel.json` only adds headers (service worker caching, manifest type, security headers).

## Contact

- GitHub: [Horth168](https://github.com/Horth168)
- LinkedIn: [Sin Monghorth](https://www.linkedin.com/in/sin-monghorth-929075374/)
- Facebook: [Monghorth](https://www.facebook.com/Monghorth)
- Instagram: [@\_\_horth\_\_](https://www.instagram.com/__horth__/)
