// Takes screenshots of a page so you can look at it.
// node look.mjs <url|file.html> [--out dir] [--widths 1440,390] [--theme light|dark|both]
//               [--slices] [--squint] [--click "css selector"]
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { openBrowser, parseArgs, parseWidths, run, SetupError, sleep, toUrl, viewportHeight } from './browser.mjs';

const USAGE = `Usage: node look.mjs <url|file.html> [options]
  --out dir        where to write the images (default: .better-ui next to the file, or in this folder for a URL)
  --widths a,b     viewport widths (default: 1440,390)
  --theme name     light, dark or both (default: whatever the page does)
  --slices         also cut the full page into readable pieces
  --squint         also save a blurred first screen, to judge hierarchy
  --click "sel"    click this element first, for menus, dialogs and tabs`;

run(async () => {
  const options = parseArgs(process.argv.slice(2), { out: 'value', widths: 'value', theme: 'value', slices: 'boolean', squint: 'boolean', click: 'value' });
  if (options._.length !== 1) throw new SetupError(USAGE);
  const url = toUrl(options._[0]);
  const local = !/^[a-z]+:\/\/|^data:/i.test(options._[0]);
  const out = resolve(options.out ?? join(local ? dirname(options._[0]) : '.', '.better-ui'));
  const widths = parseWidths(options.widths ?? '1440,390');
  if (options.theme && !['light', 'dark', 'both'].includes(options.theme)) throw new SetupError('--theme must be light, dark or both.');
  const themes = options.theme === 'both' ? ['light', 'dark'] : [options.theme];
  mkdirSync(out, { recursive: true });

  const browser = await openBrowser();
  try {
    for (const theme of themes) for (const width of widths) {
      const height = viewportHeight(width);
      const page = await browser.page({ width, height, theme });
      await page.goto(url);
      if (options.click) {
        const clicked = await page.evaluate(`(() => { const el = document.querySelector(${JSON.stringify(options.click)}); el?.click(); return Boolean(el); })()`);
        if (!clicked) throw new SetupError(`Nothing matches --click ${options.click}`);
        await sleep(600);
      }
      const name = [width, theme, options.click && 'clicked'].filter(Boolean).join('-');
      const save = (suffix, image) => { const path = join(out, `${name}-${suffix}.png`); writeFileSync(path, image); console.log(path); };

      save('first', await page.screenshot());
      const pageHeight = await page.evaluate('Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight ?? 0)');
      if (pageHeight > height + 40) {
        // Past about 16000px Chrome returns a blank or repeating image, so stop there.
        const captured = Math.min(pageHeight, 16000);
        if (captured < pageHeight) console.log(`  (page is ${pageHeight}px tall, capturing the first ${captured}px)`);
        save('full', await page.screenshot({ x: 0, y: 0, width, height: captured, scale: Math.min(1, 6000 / captured) }));
        if (options.slices) {
          const step = width < 600 ? 1400 : 1000;
          for (let y = 0, i = 1; y < captured; y += step, i++) save(`slice-${String(i).padStart(2, '0')}`, await page.screenshot({ x: 0, y, width, height: Math.min(step, captured - y) }));
        }
      }
      if (options.squint) {
        await page.evaluate(`document.documentElement.style.filter = 'blur(${Math.max(5, Math.round(width / 160))}px)'`);
        await sleep(100);
        save('squint', await page.screenshot());
      }
      await page.close();
    }
  } finally { await browser.close(); }
});
