# Yes, Chef!

A culinary-school Progressive Web App: a guided path from mise en place to a multi-course graduation dinner. It runs in a browser on the Mac and installs to the iPhone home screen. It works fully offline, with no accounts and no backend, and progress is stored on the device.

**Status: v1.0, all five phases complete.** 61 lessons, 60 demonstration recipes, the chef's passport, recipe library, search, the capstone builder (DeepSeek R1 via Ollama with an instant rule-based fallback), the timed service simulation, sync between Mac and iPhone, and an installable offline PWA.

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

## Capstone AI (DeepSeek R1 via Ollama)

The capstone builder can ask a local Ollama model (default `deepseek-r1:32b`) to choose the menu and write the "why this course" notes. The app itself builds the timeline, mise en place and checks, and it repairs any dish the model picks that breaks your constraints. The instant rule-based menu works everywhere, offline included.

Because the app is served over HTTPS, Ollama has to be reachable over HTTPS too, or at `http://localhost` from Chrome on the same Mac. One-time setup on the computer running Ollama:

```bash
launchctl setenv OLLAMA_ORIGINS "https://moose-con.github.io"   # then quit and reopen Ollama
tailscale serve --bg 11434                                       # prints https://<machine>.<tailnet>.ts.net
```

Then put that https address in **Settings → Capstone AI** and tap **Test**. Ollama addresses are saved per device and don't sync. A typical setup: the Mac uses `http://localhost:11434` (Chrome) with the ts.net address as backup, and the iPhone uses the ts.net address. The full step-by-step is in the app under **Settings → Home AI machine setup checklist**. If it returns 403 behind `tailscale serve`, also set `OLLAMA_HOST=0.0.0.0` the same way and restart Ollama.
