# Damodara Rao, portfolio

Live: **https://damodara-rao-dev.netlify.app**

## Run it

```bash
npm install
npm run dev
```

## What's on the page

| Section | Notes |
|---|---|
| Hero | An exploded 3D stack of a real app's architecture (CSS 3D, no WebGL). Switch between LeadPilot and Proofline. It tilts slightly with the pointer, and stays still if the visitor prefers reduced motion. |
| Work | LeadPilot and Proofline case studies: live link, real screens (demo data), what was built, and the problems solved. Data in `src/data/projects.js`. |
| About, Services, Skills, Experience | Content in `src/data/site.js`, `expertise.js`, `skills.js`, `experience.js`. |
| Contact | Sends each message into **LeadPilot** as a new lead, through the same endpoint the WordPress plugin uses. Settings in `.env` (`VITE_LP_*`). Spam protection: a hidden field and a 3-second minimum. If sending fails, the visitor gets the email address instead. |

## Design rules

- Neutral cool greys, ink `#15202E`, one accent (ultramarine `#2E46CF`) for links, focus and the active layer only.
- Hanken Grotesk, weights 400/500/600 only. Sentence case, no all-caps labels, no monospace labels.
- No gradients, glows, blobs, looping animations or hover-scaling cards. One page-load entrance (the hero text and the stack separating).
- Copy is plain: no hype words or exclamation marks. Every claim can be checked on the live apps.

## Deploy

`npm run build`, then upload `dist` to the Netlify site `damodara-rao-dev`.
