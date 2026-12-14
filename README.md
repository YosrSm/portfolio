# Yosr Smaoui — Portfolio (Angular)

Single-page portfolio for Yosr Smaoui, Electronic Communication Systems Engineer.
Built with **Angular 22** (standalone components, signals, zoneless), no UI library, no backend.

## Features

- Home page sections in recruiter order: Hero → About → Skills → Experience → Projects → Education → Leadership → Contact
- Each project card opens its own page (`/projects/<id>`) with an image thumbnail strip at the top
  (click to enlarge), overview, key contributions, technologies, project facts and the GitHub repository link
- Dark / light theme switch (remembers the choice; follows the system setting on first visit)
- English / French switch (remembers the choice; French browsers start in French)

## Where to edit content

**Everything lives in one file:** `src/app/data/portfolio.data.ts`. Every text has an English and a French version: `{ en: '...', fr: '...' }`.

| What | Where in that file |
|---|---|
| GitHub repo per project | `PROJECTS[*].githubUrl` (empty = icon opens github.com/YosrSm) |
| Project images (PCB layouts, 3D views, schematics) | `PROJECTS[*].images`, files in `public/images/projects/...` |
| Show phone number publicly | `PROFILE.links.showPhone` (default `false`) |
| Skills, experience, education, IEEE roles | `SKILLS`, `EXPERIENCE`, `EDUCATION`, `LEADERSHIP` |
| Interface labels (menus, buttons) in EN/FR | `src/app/i18n/ui.i18n.ts` |
| CV PDF | replace `public/Yosr-Smaoui-CV.pdf` |
| Portrait | `public/images/profile/yosr-smaoui.webp` |

To add a schematic image: drop it into `public/images/projects/<project>/`, then add
`{ src: 'images/projects/<project>/schematic.webp', caption: { en: 'Main schematic (KiCad)', fr: 'Schéma principal (KiCad)' } }`
to that project's `images` array. Images appear only on the project's own page.

## Run locally

```bash
npm install
npm start          # http://localhost:4200
npm run build      # output: dist/yosr-portfolio/browser
```

Requires Node.js 20.19+ or 22.12+ (Node 22 LTS recommended).

## Deploy on Vercel

1. Push this folder to a GitHub repo on Yosr's account (e.g. `YosrSm/portfolio`).
2. In Vercel: **Add New → Project → Import** that repo.
3. Vercel reads `vercel.json` automatically:
   - Build command: `npm run build`
   - Output directory: `dist/yosr-portfolio/browser`
4. Click **Deploy**. Every push to `main` redeploys.

Without GitHub: `npm i -g vercel && vercel --prod` from this folder.

> Note: if you get a Vercel "Protected deployment" login page when sharing the link, turn off
> **Settings → Deployment Protection → Vercel Authentication** for the project, or share the
> production domain (`<project>.vercel.app`) instead of a preview URL.
