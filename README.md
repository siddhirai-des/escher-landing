# Escher Landing Page

A static landing page implementing the Figma design at:
https://www.figma.com/design/WWZZB1E9fWSsgzSoQFVoE9/Escher-Website-Design-Working-File?node-id=6622-6490

## Stack

- Pure HTML + Tailwind CSS (via CDN) — no build step
- Google Fonts: Instrument Sans, Geist, Geist Mono
- Image assets in `/assets`

## Local preview

Just open `index.html` in any browser, or run a tiny static server:

```bash
python3 -m http.server 3000
# → http://localhost:3000
```

## Deploy to Vercel

```bash
npx vercel        # preview deploy
npx vercel --prod # production deploy
```

Vercel auto-detects this as a static site — no framework configuration required. The included `vercel.json` adds long-term caching for the `/assets` folder.

### One-click deploy via GitHub

1. `git init && git add . && git commit -m "init"`
2. Push to a new GitHub repo
3. Import the repo in https://vercel.com/new — accept the defaults

## Structure

```
escher-landing/
├── index.html       # The whole page
├── vercel.json      # Caching headers
├── assets/          # Hero, workflow, pain-section images
└── README.md
```
