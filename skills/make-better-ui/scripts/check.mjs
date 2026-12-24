// Measures what can be measured on a rendered page. It does not score taste.
// node check.mjs <url|file.html> [--widths 1440,390] [--theme light|dark] [--json]
import { auditPage } from './audit-page.mjs';
import { openBrowser, parseArgs, parseWidths, run, SetupError, sleep, toUrl, viewportHeight } from './browser.mjs';

const USAGE = `Usage: node check.mjs <url|file.html> [options]
  --widths a,b     viewport widths (default: 1440,390)
  --theme name     light or dark (default: whatever the page does)
  --json           machine readable output
Exit code: 0 no errors, 1 errors found, 2 could not run.`;
const GENERIC = /^(serif|sans-serif|monospace|system-ui|ui-\S+|-apple-system|BlinkMacSystemFont|cursive|fantasy|math|inherit)$/i;

async function checkFonts(page, fonts) {
  const { root } = await page.cdp('DOM.getDocument', { depth: 0 });
  const missing = [], used = [];
  for (const { family, chars, marks } of fonts) {
    const rendered = new Map();
    for (const mark of marks) {
      const { nodeId } = await page.cdp('DOM.querySelector', { nodeId: root.nodeId, selector: `[data-font-check="${mark}"]` });
      if (!nodeId) continue;
      const { fonts: list } = await page.cdp('CSS.getPlatformFontsForNode', { nodeId });
      for (const f of list) rendered.set(f.familyName, (rendered.get(f.familyName) ?? 0) + f.glyphCount);
    }
    const names = [...rendered].sort((a, b) => b[1] - a[1]);
    used.push([family, chars, names]);
    const plain = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]|variable|var$/gu, '');
    const matches = names.some(([n]) => plain(n).includes(plain(family)) || plain(family).includes(plain(n)));
    if (!GENERIC.test(family) && names.length && !matches) missing.push(`"${family}" was asked for, "${names[0][0]}" is what people see`);
  }
  return { missing, used };
}

// Presses Tab for real, because :focus-visible does not react to element.focus() everywhere.
async function checkFocus(page) {
  await page.evaluate(`(() => {
    const still = document.createElement('style'); still.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}'; document.head.append(still);
    document.activeElement?.blur?.();
    const looks = (el) => [el, el.parentElement, el.parentElement?.parentElement].filter(Boolean).flatMap((e) => [null, '::before', '::after'].map((p) => { const s = getComputedStyle(e, p); return [s.outlineStyle === 'none' ? '' : s.outlineStyle + s.outlineWidth + s.outlineColor, s.boxShadow, s.backgroundColor, s.borderColor, s.color, s.textDecorationLine, s.opacity, s.transform].join() })).join('|');
    window.__before = new Map([...document.querySelectorAll('a[href],button,input,select,textarea,summary,[tabindex]')].map((el) => [el, looks(el)]));
    window.__looks = looks; window.__visited = new Set();
  })()`);
  const invisible = [];
  let stops = 0;
  for (; stops < 60; stops++) {
    for (const type of ['rawKeyDown', 'keyUp']) await page.cdp('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
    const state = await page.evaluate(`(() => {
      const el = document.activeElement;
      if (!el || el === document.body || window.__visited.has(el)) return null;
      window.__visited.add(el);
      const changed = !window.__before.has(el) || window.__before.get(el) !== window.__looks(el);
      return { changed, name: '<' + el.tagName.toLowerCase() + '> "' + (el.innerText || el.getAttribute('aria-label') || el.name || '').replace(/\\s+/g, ' ').trim().slice(0, 36) + '"' };
    })()`);
    if (!state) break;
    if (!state.changed) invisible.push(state.name);
  }
  return { stops, invisible };
}

const print = (heading, findings) => {
  if (!findings.length) return;
  console.log(`\n${heading}`);
  for (const { title, items } of findings) { console.log(`- ${title}`); for (const item of items) console.log(`    ${item}`); }
};

run(async () => {
  const options = parseArgs(process.argv.slice(2), { widths: 'value', theme: 'value', json: 'boolean' });
  if (options._.length !== 1) throw new SetupError(USAGE);
  if (options.theme && !['light', 'dark'].includes(options.theme)) throw new SetupError('--theme must be light or dark.');
  const url = toUrl(options._[0]);
  const reports = [];
  const browser = await openBrowser();
  try {
    for (const width of parseWidths(options.widths ?? '1440,390')) {
      const page = await browser.page({ width, height: viewportHeight(width), theme: options.theme });
      await page.goto(url);
      const report = await page.evaluate(`(${auditPage.toString()})()`);
      const fonts = await checkFonts(page, report.fonts);
      report.inventory.fonts = fonts.used;
      delete report.fonts;
      if (fonts.missing.length) report.errors.push({ title: 'Fonts that did not load', items: fonts.missing });
      const focus = await checkFocus(page);
      if (focus.invisible.length) report.errors.push({ title: `No visible change on keyboard focus (${focus.invisible.length} of ${focus.stops} stops)`, items: focus.invisible.slice(0, 6) });
      const problems = [...new Set(page.problems)];
      if (problems.length) report.errors.push({ title: `Errors while loading (${problems.length})`, items: problems.slice(0, 6) });
      reports.push({ width, ...report });
      await page.close();
    }
    // A second visit with reduced motion on: endless movement should be gone.
    const calm = await browser.page({ width: 1440, height: 900, reducedMotion: true });
    await calm.goto(url);
    const moving = await calm.evaluate('document.getAnimations().filter(a => a.playState === "running" && a.effect?.getComputedTiming().iterations === Infinity).length');
    if (moving) reports[0].errors.push({ title: `${moving} endless animation(s) keep running when the visitor asks for reduced motion`, items: [] });
    await calm.close();
  } finally { await browser.close(); }

  if (options.json) console.log(JSON.stringify(reports, null, 2));
  else {
    for (const r of reports) {
      console.log(`\n===== ${r.width}px =====`);
      if (!r.errors.length) console.log('\nNo measurable errors.');
      print('ERRORS (fix these)', r.errors);
      print('LOOK (decide in the screenshot)', r.look);
    }
    const [{ ask, inventory: i }] = reports;
    print('ASK (habits, not mistakes: keep each one you can justify for this product)', ask);
    const list = (pairs, n, unit = '') => pairs.slice(0, n).map(([k]) => `${k}${unit}`).join('  ') + (pairs.length > n ? `  (+${pairs.length - n})` : '');
    console.log(`\nINVENTORY at ${reports[0].width}px, most used first`);
    console.log(`- fonts: ${i.fonts.map(([family, , names]) => `${family}${names.length > 1 ? ` (also falls back to ${names.slice(1).map(([n]) => n).join(', ')})` : ''}`).join(' | ')}`);
    console.log(`- ${i.sizes.length} text sizes: ${list(i.sizes, 20)}`);
    console.log(`- weights: ${list(i.weights, 8)}`);
    console.log(`- ${i.text.length} text colours: ${list(i.text, 10)}`);
    console.log(`- ${i.surfaces.length} surface colours: ${list(i.surfaces, 10)}`);
    console.log(`- radii: ${list(i.radii, 8) || 'none'}; ${i.shadows} shadow style(s)`);
    console.log(`- ${i.spacing.length} spacing values: ${list(i.spacing, 16)}`);
  }
  return reports.some((r) => r.errors.length) ? 1 : 0;
});
