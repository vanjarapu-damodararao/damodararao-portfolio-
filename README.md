# Damodara Rao, portfolio

Live: **https://damodara-rao-dev.netlify.app**

## Run it

```bash
npm install
npm run dev
```

## What's on the page

All text comes from `src/data/resume.js`, which follows the resume. Styles are in `src/styles/site.css`.

| Section | Notes |
|---|---|
| Hero | Giant silver DEVELOPER behind the cut-out suit photo, rotating "I build" line, See my work / Contact me buttons. Slight pointer parallax, off with reduced motion. |
| About | Summary, amber photo card and a Download resume button. |
| Skills | Moving skills strip (with a pause button), skills by group, and "What I can do" from the job duties. |
| Experience | Going back in time: 2025 and 2023, each year fills in amber when scrolled to. |
| Selected work | LeadPilot and Proofline with real screens (demo data), plus earlier projects. GitHub buttons stay "Coming Soon" until the repos are public. |
| Contact | Sends each message into **LeadPilot** as a new lead. Settings in `.env` (`VITE_LP_*`, not committed). Spam protection: a hidden field and a 3-second minimum. If sending fails, the visitor gets the email address instead. |

## Design rules

- Near-black, silver text and one amber accent (`#FFB224`).
- Anton for giant words, Instrument Sans for reading, Instrument Serif for accents, bundled with @fontsource.
- Pill buttons with a round arrow badge; the bottom nav bar marks the section you are reading.

## Resume

`resume/resume-v2.html` is the source (same layout as the original Google Docs resume). After editing it, run `node resume/print.mjs` to write `resume/Vanjarapu_DamodaraRao_Resume.pdf` and copy it to `public/`, where the Download resume buttons point.

## SEO

Title, description, canonical URL, Open Graph image (`public/og.png`), Person structured data, `robots.txt` and `sitemap.xml` are set for https://damodara-rao-dev.netlify.app. After deploying, add the site in Google Search Console and submit the sitemap.

## Deploy

Either connect this GitHub repo to the Netlify site `damodara-rao-dev` (it builds with `netlify.toml`; add the three `VITE_LP_*` values under Site settings > Environment variables), or run `npm run build` and upload `dist`.
