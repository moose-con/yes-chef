// Renders the app icons (PNG) with headless Chromium. Run: npm run icons
import { createRequire } from 'node:module';
// Uses the machine's preinstalled Playwright (set NODE_PATH to the global node_modules).
const { chromium } = createRequire(import.meta.url)('playwright');
import { writeFileSync } from 'node:fs';

const html = (size, maskable) => `<!doctype html><html><body style="margin:0">
<div style="width:${size}px;height:${size}px;background:#6e1f2a;display:flex;align-items:center;justify-content:center;position:relative;font-family:'Bitstream Charter','Caladea',Georgia,serif;">
  <div style="position:absolute;inset:${size * (maskable ? 0.14 : 0.06)}px;border:${Math.max(2, size * 0.012)}px solid #e9c9a3;border-radius:${size * 0.06}px;"></div>
  <div style="text-align:center;color:#fff8ef;line-height:.92;transform:translateY(-${size * 0.01}px)">
    <div style="font-style:italic;font-weight:700;font-size:${size * (maskable ? 0.2 : 0.24)}px;letter-spacing:-0.01em">Yes,</div>
    <div style="font-style:italic;font-weight:700;font-size:${size * (maskable ? 0.25 : 0.3)}px;letter-spacing:-0.02em">Chef!</div>
    <div style="margin:${size * 0.035}px auto 0;width:${size * 0.22}px;height:${Math.max(2, size * 0.012)}px;background:#e9c9a3"></div>
  </div>
</div></body></html>`;

const b = await chromium.launch();
const page = await b.newPage({ deviceScaleFactor: 1 });
for (const [name, size, maskable] of [
  ['icon-512.png', 512, false],
  ['icon-192.png', 192, false],
  ['icon-maskable-512.png', 512, true],
  ['apple-touch-icon.png', 180, false]
]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(html(size, maskable));
  writeFileSync(`public/icons/${name}`, await page.screenshot({ clip: { x: 0, y: 0, width: size, height: size } }));
}
await b.close();
console.log('icons written');
