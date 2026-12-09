# Yes, Chef!

A culinary-school Progressive Web App: a guided path from mise en place to a multi-course graduation dinner. It runs in a browser on the Mac and installs to the iPhone home screen. It works fully offline, with no accounts and no backend, and progress is stored on the device.

**Status: Phase 1 (skeleton) + device sync.** This phase includes the data model, the full 13-module course outline, Module 1 fully written (lessons 1.1–1.7), navigation, guided unlocking, onboarding, and local progress with JSON export/import.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # content integrity (every link resolves, every lesson fills the template)
npm run build      # production build + service worker in dist/
```

## Install

- **iPhone:** open the deployed HTTPS URL in Safari, tap Share, then tap **Add to Home Screen**. Open the app once while online, and after that it works offline.
- **Mac:** in Safari, choose File > Add to Dock. In Chrome, use the install icon in the address bar.
- **Sync Mac and iPhone:** go to Settings, tap **Set up sync**, and follow the steps in the app. Progress is saved as `progress.json` in the private repo `moose-con/yes-chef-data`, using a fine-grained token that can only touch that repo. Every device syncs when it opens, when it comes to the front, a few seconds after each change, and once a minute while open. Changes made offline upload when the device reconnects.
- **Backup:** Settings > Export progress / Import progress (a JSON file).

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which checks, builds and publishes to GitHub Pages. You only need to enable it once: Settings > Pages > Source: **GitHub Actions**.

## Layout

| Path | What |
| --- | --- |
| `src/types.ts` | Data model (handoff §9) |
| `src/content/` | Baked-in curriculum: `curriculum.ts` (modules + lesson outlines), `module1.ts` (full lessons), `skills.ts`, `recipes.ts`, `equipment.ts` |
| `src/lib/progress.ts` | Unlock rules, mastery, streak and pacing as pure functions |
| `src/lib/storage.ts` | localStorage persistence, export and import |
| `src/lib/sync.ts`, `merge.ts` | GitHub-file sync and the merge rules for edits on two devices |
| `src/screens/` | Home, Course/Module, Lesson, Recipe, Onboarding, Settings |
| `scripts/` | Icon renderer and content checker |

## Rules of the house

- Bull & Bear (Pit Book) and Di's pie-business recipes are only referenced, never imported.
- Every lesson follows the §4 template and the §11 quality bar.
