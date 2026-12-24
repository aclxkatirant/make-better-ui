// Films an animation as a strip of still frames, so you can look at motion.
// node film.mjs <url|file.html> --click "sel" | --hover "sel" | --press "sel" | --key Escape | --load
//               [--first "sel"] [--for 600] [--frames 8] [--width 1440] [--area "sel"] [--out dir] [--reduced]
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { openBrowser, parseArgs, run, SetupError, sleep, toUrl, viewportHeight } from './browser.mjs';

const USAGE = `Usage: node film.mjs <url|file.html> <what starts the movement> [options]
What starts it (one of these):
  --click "sel"    click the element            --hover "sel"   move the pointer onto it
  --press "sel"    hold the button down         --key name      press a key, such as Escape or Enter
  --load           the page opening
Options:
  --first "sel"    click this beforehand and wait, for example to film a menu closing
  --for ms         how long to film, 100 to 6000 (default 600)
  --frames n       number of frames, 3 to 16 (default 8)
  --width px       viewport width (default 1440)
  --area "sel"     show only the part covered by these elements (default: whatever changes)
  --reduced        film with "reduce motion" switched on
  --out dir        where to write the image (default: .better-ui next to the file, or in this folder for a URL)`;

// The page runs this much slower than normal, so that every frame can be captured.
const RATE = 0.1;

// CSS animations are slowed by the browser. This slows what runs in JavaScript by the same factor.
const slowClock = `(() => {
  const now = performance.now.bind(performance), raf = requestAnimationFrame.bind(window), date = Date.now, timeout = setTimeout.bind(window), interval = setInterval.bind(window);
  let rate = 1, real = now(), shown = real;
  const time = () => shown + (now() - real) * rate;
  const start = date() - now();
  window.__setRate = (r) => { shown = time(); real = now(); rate = r; };
  performance.now = time;
  Date.now = () => Math.round(start + time());
  window.requestAnimationFrame = (f) => raf(() => f(time()));
  window.setTimeout = (f, ms = 0, ...rest) => timeout(f, ms / rate, ...rest);
  window.setInterval = (f, ms = 0, ...rest) => interval(f, ms / rate, ...rest);
})()`;

run(async () => {
  const options = parseArgs(process.argv.slice(2), { click: 'value', hover: 'value', press: 'value', key: 'value', load: 'boolean', first: 'value', area: 'value', for: 'value', frames: 'value', width: 'value', out: 'value', reduced: 'boolean' });
  const triggers = ['click', 'hover', 'press', 'key', 'load'].filter((name) => options[name]);
  if (options._.length !== 1 || triggers.length !== 1) throw new SetupError(USAGE);
  const whole = (name, fallback, low, high) => {
    const n = Number(options[name] ?? fallback);
    if (!Number.isInteger(n) || n < low || n > high) throw new SetupError(`--${name} must be a whole number from ${low} to ${high}.`);
    return n;
  };
  const length = whole('for', 600, 100, 6000), count = whole('frames', 8, 3, 16), width = whole('width', 1440, 200, 4000), height = viewportHeight(width);
  const [trigger] = triggers, target = options._[0], url = toUrl(target);
  const local = !/^[a-z]+:\/\/|^data:/i.test(target);
  const out = resolve(options.out ?? join(local ? dirname(target) : '.', '.better-ui'));
  mkdirSync(out, { recursive: true });

  const browser = await openBrowser();
  try {
    const page = await browser.page({ width, height, reducedMotion: Boolean(options.reduced) });
    const { cdp, evaluate } = page;
    await cdp('Page.addScriptToEvaluateOnNewDocument', { source: slowClock });
    await cdp('Animation.enable');

    const slow = async (rate) => { await cdp('Animation.setPlaybackRate', { playbackRate: rate }); await evaluate(`window.__setRate(${rate})`); };
    const middle = async (selector, option) => {
      const spot = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null; let r = el.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight - 200) { el.scrollIntoView({ block: 'center', behavior: 'instant' }); r = el.getBoundingClientRect(); } return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
      if (!spot) throw new SetupError(`Nothing matches --${option} ${selector}`);
      return spot;
    };
    const mouse = (type, spot, more = {}) => cdp('Input.dispatchMouseEvent', { type, ...spot, ...more });
    const down = { button: 'left', buttons: 1, clickCount: 1 }, up = { button: 'left', buttons: 0, clickCount: 1 };

    const shots = [];
    let begin;
    const shoot = async () => { const at = (Date.now() - begin) * RATE; shots.push({ at, image: await page.screenshot() }); };

    if (trigger === 'load') {
      await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `window.__setRate(${RATE})` });
      await cdp('Animation.setPlaybackRate', { playbackRate: RATE });
      const { errorText } = await cdp('Page.navigate', { url });
      if (errorText) throw new SetupError(`Could not open ${url}: ${errorText}`);
      // Wait for the document itself, not for its animations.
      for (let i = 0; i < 100 && !(await evaluate(`document.readyState !== 'loading' && location.href !== 'about:blank'`)); i++) await sleep(30);
      begin = Date.now();
    } else {
      await page.goto(url);
      if (options.first) {
        const spot = await middle(options.first, 'first');
        await mouse('mouseMoved', spot); await mouse('mousePressed', spot, down); await mouse('mouseReleased', spot, up);
        await sleep(900);
      }
      const spot = trigger === 'key' ? null : await middle(options[trigger], trigger);
      if (spot && trigger !== 'hover') { await mouse('mouseMoved', spot); await sleep(500); }
      begin = Date.now();
      await shoot();
      await slow(RATE);
      begin = Date.now();
      if (trigger === 'hover') await mouse('mouseMoved', spot);
      if (trigger === 'press' || trigger === 'click') await mouse('mousePressed', spot, down);
      if (trigger === 'click') await mouse('mouseReleased', spot, up);
      if (trigger === 'key') { const key = { key: options.key, code: options.key, windowsVirtualKeyCode: { Escape: 27, Enter: 13, Tab: 9, ArrowUp: 38, ArrowDown: 40, ArrowLeft: 37, ArrowRight: 39 }[options.key] ?? 0 }; await cdp('Input.dispatchKeyEvent', { type: 'keyDown', ...key }); await cdp('Input.dispatchKeyEvent', { type: 'keyUp', ...key }); }
    }

    const moving = count - shots.length;
    for (let i = 0; i < moving; i++) {
      // More frames early on, where most movements do most of their work.
      const due = length * ((i + 1) / moving) ** 1.4;
      await sleep(Math.max(0, due / RATE - (Date.now() - begin)));
      await shoot();
    }
    await slow(1);
    await sleep(Math.min(1500, length));
    const settled = await page.screenshot();
    if (trigger === 'press') await mouse('mouseReleased', await middle(options.press, 'press'), up);
    const area = options.area ? await evaluate(`(() => { const r = [...document.querySelectorAll(${JSON.stringify(options.area)})].map((el) => el.getBoundingClientRect()); return r.length ? { l: Math.max(0, Math.min(...r.map((x) => x.left))), t: Math.max(0, Math.min(...r.map((x) => x.top))), r: Math.min(innerWidth, Math.max(...r.map((x) => x.right))), d: Math.min(innerHeight, Math.max(...r.map((x) => x.bottom))) } : null; })()`) : null;
    if (options.area && (!area || area.r <= area.l || area.d <= area.t)) throw new SetupError(`Nothing on screen matches --area ${options.area}`);
    await page.close();

    // Lay the frames out, cut to the area that changes.
    const sheet = await browser.page({ width: 1600, height: 1000 });
    await sheet.goto('about:blank');
    await sheet.evaluate('window.frames_ = []');
    const all = [...shots.map((s, i) => ({ label: trigger !== 'load' && i === 0 ? 'before' : `${Math.round(s.at)} ms`, image: s.image })), { label: 'settled', image: settled }];
    for (const f of all) await sheet.evaluate(`frames_.push({ label: ${JSON.stringify(f.label)}, src: 'data:image/png;base64,${f.image.toString('base64')}' }), 0`);
    const result = await sheet.evaluate(`(async () => {
      const W = ${width}, H = ${height};
      for (const f of frames_) { f.img = new Image(); f.img.src = f.src; await f.img.decode(); const c = new OffscreenCanvas(W, H), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(f.img, 0, 0); f.px = x.getImageData(0, 0, W, H).data; }
      const differs = (a, b) => { let l = W, t = H, r = -1, d = -1, n = 0; for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) { const i = (y * W + x) * 4; if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 18) { n++; if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > d) d = y; } } return n > 3 ? { l, t, r, d, n } : null; };
      const steps = []; let box = null;
      for (let i = 1; i < frames_.length; i++) { const s = differs(frames_[i - 1].px, frames_[i].px); steps.push(s ? s.n * 4 / (W * H) : 0); if (s) box = box ? { l: Math.min(box.l, s.l), t: Math.min(box.t, s.t), r: Math.max(box.r, s.r), d: Math.max(box.d, s.d) } : s; }
      if (!box) return { steps };
      const area = ${JSON.stringify(area)}, pad = area ? 0 : 24; if (area) box = Object.fromEntries(Object.entries(area).map(([k, v]) => [k, Math.round(v)]));
      const x = Math.max(0, box.l - pad), y = Math.max(0, box.t - pad), w = Math.min(W, box.r + pad) - x, h = Math.min(H, box.d + pad) - y;
      const columns = w > h * 3.2 ? 2 : w > h * 1.3 ? 3 : 4, cell = Math.floor((1600 - 16 * (columns + 1)) / columns), scale = Math.min(2, cell / w, 620 / h);
      document.body.style.cssText = 'margin:0;padding:16px;background:#777;display:grid;grid-template-columns:repeat(' + columns + ',max-content);gap:16px;width:max-content;font:600 15px Arial;color:#fff';
      document.body.replaceChildren(...frames_.map((f) => { const div = document.createElement('div'), c = document.createElement('canvas'); c.width = Math.round(w * scale); c.height = Math.round(h * scale); c.style.display = 'block'; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(f.img, x, y, w, h, 0, 0, c.width, c.height); div.textContent = f.label; div.append(c); return div; }));
      const r = document.documentElement; return { steps, box: [x, y, w, h], size: [Math.max(r.scrollWidth, document.body.offsetWidth), document.body.offsetHeight] };
    })()`);
    const labels = all.map((f) => f.label);
    if (!result.box) { console.log(`Nothing changed on screen within ${length} ms${options.reduced ? ' (reduced motion)' : ''}.`); return 1; }
    const name = `film-${trigger}${options.reduced ? '-reduced' : ''}.png`, path = join(out, name);
    writeFileSync(path, await sheet.screenshot({ x: 0, y: 0, width: result.size[0], height: result.size[1] }));
    console.log(path);
    console.log(`${options.area ? 'Shown' : 'Changed'} area: ${result.box[2]}x${result.box[3]} at ${result.box[0]},${result.box[1]}`);
    console.log('Share of the screen that changed from frame to frame:');
    result.steps.forEach((s, i) => console.log(`  ${labels[i].padStart(8)} > ${labels[i + 1].padEnd(8)} ${s ? (s * 100).toFixed(2) + '%' : 'still'}`));
    if (page.problems.length) console.log(page.problems.map((p) => `  ${p}`).join('\n'));
    if (result.steps.at(-1) > 0.0005) console.log(`Still moving after ${length} ms. Film longer with --for, or check whether something never stops.`);
  } finally { await browser.close(); }
});
