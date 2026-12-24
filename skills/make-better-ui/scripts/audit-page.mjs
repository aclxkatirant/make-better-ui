// Runs inside the page (it is serialised with toString), so it can use nothing from this module's scope.
export function auditPage() {
  const errors = [], look = [], ask = [];
  const px = (value) => parseFloat(value) || 0;
  const label = (el) => {
    const id = el.id ? `#${el.id}` : '';
    const cls = !id && typeof el.className === 'string' && el.className.trim() ? `.${el.className.trim().split(/\s+/)[0]}` : '';
    const text = (el.innerText ?? el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 36);
    return `<${el.tagName.toLowerCase()}${id}${cls}>${text ? ` "${text}"` : ''}`;
  };
  // The browser converts any CSS colour syntax to sRGB bytes for us.
  const canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 });
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const seen = new Map();
  const rgba = (css) => {
    if (!seen.has(css)) {
      ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = '#000'; ctx.fillStyle = css; ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      seen.set(css, [r, g, b, a / 255]);
    }
    return seen.get(css);
  };
  const over = ([r, g, b, a], [R, G, B]) => [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a), 1];
  const luminance = (c) => { const [r, g, b] = c.map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const contrast = (a, b) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
  const hex = (c) => `#${c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
  const hsl = ([r, g, b]) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
    const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l];
  };
  const visible = (el) => {
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const s = getComputedStyle(el);
    return !(s.clipPath === 'inset(50%)' || s.clip === 'rect(0px, 0px, 0px, 0px)');
  };
  const parents = (el) => { const list = []; for (let p = el; p; p = p.parentElement) list.push(p); return list; };
  const all = [...document.body.querySelectorAll('*')].filter((el) => !['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE'].includes(el.tagName));
  const shown = all.filter(visible);
  const direct = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join('').trim();
  const texts = shown.filter((el) => !el.closest('svg') && direct(el));
  const group = (list, limit = 6) => list.slice(0, limit).concat(list.length > limit ? [`...and ${list.length - limit} more`] : []);

  // Contrast, from the background colours of the ancestors.
  const low = [], unknown = [];
  for (const el of texts) {
    if (el.closest('[aria-hidden="true"], :disabled, [aria-disabled="true"]')) continue;
    const style = getComputedStyle(el), chain = parents(el);
    if (style.webkitTextFillColor === 'rgba(0, 0, 0, 0)' || style.color === 'rgba(0, 0, 0, 0)') { unknown.push(label(el)); continue; }
    const layers = []; let image = false;
    for (const p of chain) {
      const s = getComputedStyle(p);
      if (s.backgroundImage !== 'none') { image = true; break; }
      const c = rgba(s.backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] >= 0.999) break;
    }
    if (image) { unknown.push(label(el)); continue; }
    const scheme = getComputedStyle(document.documentElement).colorScheme;
    const canvasColor = scheme.includes('dark') && matchMedia('(prefers-color-scheme: dark)').matches ? [18, 18, 18, 1] : [255, 255, 255, 1];
    const back = layers.reverse().reduce((under, c) => over(c, under), canvasColor);
    const opacity = chain.reduce((o, p) => o * Number(getComputedStyle(p).opacity), 1);
    const fg = rgba(style.color), front = over([fg[0], fg[1], fg[2], fg[3] * opacity], back);
    const ratio = contrast(front, back), size = px(style.fontSize);
    const needed = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio < needed - 0.02) low.push({ ratio, text: `${ratio.toFixed(2)}:1, needs ${needed}:1, ${hex(front)} on ${hex(back)}, ${Math.round(size)}px ${label(el)}` });
  }
  if (low.length) errors.push({ title: `Low text contrast (${low.length})`, items: group(low.sort((a, b) => a.ratio - b.ratio).map((l) => l.text), 8) });
  if (unknown.length) look.push({ title: `Text over an image or gradient, contrast not measured (${unknown.length}): check it in the screenshot`, items: group(unknown, 4) });

  // Text inside SVG charts: colour behind it, size as shown, and the edge of the drawing.
  const chartTexts = shown.filter((el) => el.tagName === 'text' && el.textContent.trim() && !el.closest('defs'));
  const chartLow = [], chartTiny = [], chartCut = [];
  for (const el of chartTexts) {
    const style = getComputedStyle(el), svg = el.ownerSVGElement, box = el.getBoundingClientRect(), matrix = el.getScreenCTM();
    if (!matrix) continue;
    const size = px(style.fontSize) * Math.hypot(matrix.a, matrix.b);
    if (size < 11) chartTiny.push(`${Math.round(size * 10) / 10}px ${label(el)}`);
    let outer = svg; while (outer.ownerSVGElement) outer = outer.ownerSVGElement;
    const frame = outer.getBoundingClientRect();
    if (getComputedStyle(outer).overflowX !== 'visible' && (box.right > frame.right + 2 || box.left < frame.left - 2 || box.bottom > frame.bottom + box.height * 0.35 || box.top < frame.top - box.height * 0.35)) chartCut.push(label(el));
    // The last opaque shape drawn before the text and under its middle, otherwise the page behind the drawing.
    let back = null, known = !style.fill.startsWith('url');
    for (const shape of outer.querySelectorAll('rect,circle,ellipse,path,polygon')) {
      if (!(shape.compareDocumentPosition(el) & 4) || shape.closest('defs,clipPath,mask,pattern')) continue;
      const s = getComputedStyle(shape), m = shape.getScreenCTM();
      if (s.fill === 'none' || !m || Number(s.opacity) * Number(s.fillOpacity) < 0.05) continue;
      const point = new DOMPoint(box.x + box.width / 2, box.y + box.height / 2).matrixTransform(m.inverse());
      if (!shape.isPointInFill(point)) continue;
      if (s.fill.startsWith('url')) { known = false; continue; }
      const c = rgba(s.fill), layer = [c[0], c[1], c[2], c[3] * Number(s.opacity) * Number(s.fillOpacity)];
      if (layer[3] > 0.98) { back = layer; known = !style.fill.startsWith('url'); }
      else if (back) back = over(layer, back);
      else known = false;
    }
    if (!known) continue;
    if (!back) {
      const layers = [];
      for (const p of parents(outer)) { const s = getComputedStyle(p); if (s.backgroundImage !== 'none') { known = false; break; } const c = rgba(s.backgroundColor); if (c[3] > 0) layers.push(c); if (c[3] >= 0.999) break; }
      if (!known) continue;
      back = layers.reverse().reduce((under, c) => over(c, under), [255, 255, 255, 1]);
    }
    const c = rgba(style.fill), opacity = Number(style.fillOpacity) * parents(el).reduce((o, p) => o * Number(getComputedStyle(p).opacity), 1);
    const front = over([c[0], c[1], c[2], c[3] * opacity], back), ratio = contrast(front, back), needed = size >= 24 ? 3 : 4.5;
    if (ratio < needed - 0.02) chartLow.push({ ratio, text: `${ratio.toFixed(2)}:1, needs ${needed}:1, ${hex(front)} on ${hex(back)}, ${Math.round(size)}px ${label(el)}` });
  }
  if (chartLow.length) errors.push({ title: `Low contrast in chart text (${chartLow.length})`, items: group(chartLow.sort((a, b) => a.ratio - b.ratio).map((l) => l.text), 8) });
  if (chartCut.length) errors.push({ title: `Chart text cut off at the edge of its drawing (${chartCut.length})`, items: group(chartCut) });
  // Straight lines that run through a label. A label with an outline or a filled shape behind it is fine.
  const strokes = [...document.querySelectorAll('svg line')].filter((el) => { const s = getComputedStyle(el); return s.stroke !== 'none' && s.visibility === 'visible' && parents(el).reduce((o, p) => o * Number(getComputedStyle(p).opacity), Number(s.strokeOpacity)) > 0.25 && el.getClientRects().length > 0; });
  const crossed = [...document.querySelectorAll('svg text')].filter((el) => {
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    if (!visible(el) || s.stroke !== 'none' || r.width < 4 || r.height < 4) return false;
    const svg = el.ownerSVGElement;
    return strokes.some((l) => {
      if (l.ownerSVGElement !== svg) return false;
      const b = l.getBoundingClientRect(), upright = b.width < 3, flat = b.height < 3;
      if (upright) return b.left > r.left + 3 && b.right < r.right - 3 && Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top) > r.height * 0.4;
      if (flat) return b.top > r.top + r.height * 0.3 && b.bottom < r.bottom - r.height * 0.3 && Math.min(b.right, r.right) - Math.max(b.left, r.left) > 6;
      return false;
    });
  });
  if (crossed.length) look.push({ title: `Lines run through chart labels (${crossed.length}). Move the label, or give it an outline in the colour of the ground`, items: group(crossed.map(label), 6) });
  if (chartTiny.length) look.push({ title: `Chart text shown under 11px (${chartTiny.length})`, items: group(chartTiny, 4) });
  const pictures = shown.filter((el) => el.tagName === 'CANVAS' && el.getBoundingClientRect().width > 120);
  if (pictures.length) look.push({ title: `${pictures.length} canvas drawing(s): text in them was not measured, check it in the screenshot`, items: [] });

  // Different texts printed over each other. The line box is taller than the letters, so it is trimmed first.
  const floating = (el) => parents(el).some((p) => ['fixed', 'sticky'].includes(getComputedStyle(p).position));
  // What is left of a line of text after every box around it has cut its part off.
  const uncut = (el, r) => parents(el).reduce((v, p) => {
    const s = getComputedStyle(p); if (s.overflowX === 'visible' && s.overflowY === 'visible') return v;
    const box = p.getBoundingClientRect();
    return { left: Math.max(v.left, box.left), right: Math.min(v.right, box.right), top: Math.max(v.top, box.top), bottom: Math.min(v.bottom, box.bottom) };
  }, { left: r.left, right: r.right, top: r.top + r.height * 0.24, bottom: r.bottom - r.height * 0.24 });
  const printed = [...texts, ...chartTexts].slice(0, 1200).filter((el) => !floating(el)).flatMap((el) => {
    const range = document.createRange();
    const nodes = el.tagName === 'text' ? [el] : [...el.childNodes].filter((n) => n.nodeType === 3 && n.data.trim());
    return nodes.flatMap((n) => { range.selectNodeContents(n); return [...range.getClientRects()]; }).map((r) => ({ el, ...uncut(el, r) })).filter((r) => r.right - r.left > 3 && r.bottom - r.top > 3);
  }).sort((a, b) => a.top - b.top);
  const collisions = new Map();
  printed.forEach((a, i) => {
    for (let j = i + 1; j < printed.length && printed[j].top < a.bottom; j++) {
      const b = printed[j];
      if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
      if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - b.top > 2) collisions.set(`${label(a.el)} and ${label(b.el)}`, true);
    }
  });
  if (collisions.size) look.push({ title: `Texts printed over each other (${collisions.size})`, items: group([...collisions.keys()], 6) });

  // Sideways overflow.
  const root = document.documentElement;
  if (root.scrollWidth > innerWidth + 1) {
    const escaped = shown.filter((el) => el.getBoundingClientRect().right + scrollX > innerWidth + 1
      && !parents(el).slice(1).some((p) => p !== document.body && p !== root && getComputedStyle(p).overflowX !== 'visible'));
    const deepest = escaped.filter((el) => !escaped.some((other) => other !== el && el.contains(other)));
    errors.push({ title: `Page scrolls sideways: ${root.scrollWidth}px of content in a ${innerWidth}px window`, items: group(deepest.map((el) => `${label(el)} reaches ${Math.round(el.getBoundingClientRect().right)}px`)) });
  }
  const cut = texts.filter((el) => {
    const s = getComputedStyle(el);
    if (s.overflowX === 'visible' || s.textOverflow === 'ellipsis' || s.webkitLineClamp !== 'none') return false;
    if (['auto', 'scroll'].includes(s.overflowX) || ['auto', 'scroll'].includes(s.overflowY)) return false;
    return el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 4;
  });
  if (cut.length) look.push({ title: `Text may be cut off by its box (${cut.length})`, items: group(cut.map(label)) });

  // Text that leaves its column while the page itself still fits.
  const spills = texts.filter((el) => !floating(el)).flatMap((el) => {
    const range = document.createRange(); range.selectNodeContents(el);
    const text = range.getBoundingClientRect(), seen = uncut(el, text);
    const box = parents(el).slice(1).find((p) => { const s = getComputedStyle(p); return p !== document.body && p !== root && !s.display.startsWith('inline') && s.display !== 'contents' && p.clientWidth > 40; });
    if (!box || getComputedStyle(el).position === 'absolute' || seen.right - seen.left < 3) return [];
    const edge = box.getBoundingClientRect(), over = Math.round(Math.max(seen.right - edge.right, edge.left - seen.left));
    return over > 6 ? [`${over}px ${label(el)}`] : [];
  });
  if (spills.length) look.push({ title: `Text sticks out of the box it belongs to (${spills.length})`, items: group(spills, 6) });

  const stumps = texts.filter((el) => getComputedStyle(el).textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth * 1.5);
  if (stumps.length) look.push({ title: `More than a third of the text is hidden behind an ellipsis (${stumps.length})`, items: group(stumps.map(label), 4) });

  // Names and structure.
  const named = (el) => (el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent.trim() || el.value
    || el.querySelector('img[alt]:not([alt=""]), svg title, [aria-label]') || (el.getAttribute('aria-labelledby') && document.getElementById(el.getAttribute('aria-labelledby').split(' ')[0])));
  const controls = shown.filter((el) => el.matches('a[href], button, [role="button"], [role="tab"], [role="switch"], input:not([type="hidden"]), select, textarea, summary'));
  const nameless = controls.filter((el) => el.matches('input, select, textarea')
    ? !(el.labels?.length || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.title || (el.matches('[type="submit"], [type="button"]') && el.value))
    : !named(el));
  if (nameless.length) errors.push({ title: `Controls with no accessible name (${nameless.length})`, items: group(nameless.map(label)) });
  const noAlt = shown.filter((el) => el.tagName === 'IMG' && !el.hasAttribute('alt'));
  if (noAlt.length) errors.push({ title: `Images with no alt attribute (${noAlt.length})`, items: group(noAlt.map((el) => el.src.slice(-60))) });
  if (!root.lang) errors.push({ title: 'The <html> element has no lang attribute', items: [] });
  if (!document.querySelector('meta[name="viewport"]')) errors.push({ title: 'No viewport meta tag: phones will show a shrunken desktop page', items: [] });
  if (!document.title.trim()) errors.push({ title: 'The page has no title', items: [] });
  const headings = shown.filter((el) => /^H[1-6]$/.test(el.tagName));
  const h1 = headings.filter((h) => h.tagName === 'H1').length;
  if (h1 !== 1) look.push({ title: `${h1} visible h1 headings, one is usual`, items: [] });
  const jumps = headings.filter((h, i) => i && Number(h.tagName[1]) > Number(headings[i - 1].tagName[1]) + 1);
  if (jumps.length) look.push({ title: `Heading levels skipped (${jumps.length})`, items: group(jumps.map(label), 4) });

  // Targets. Links inside a sentence are exempt, as in WCAG 2.5.8.
  const inSentence = (el) => el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.parentElement && direct(el.parentElement).length > 12;
  const hit = (el) => { const box = (el.labels?.[0] && el.matches('[type="checkbox"], [type="radio"]') ? el.labels[0] : el).getBoundingClientRect(); return [Math.round(box.width), Math.round(box.height)]; };
  const minimum = innerWidth < 600 ? 40 : 24;
  const small = controls.filter((el) => !inSentence(el) && Math.min(...hit(el)) < minimum);
  if (small.length) look.push({ title: `Targets under ${minimum}px (${small.length})`, items: group(small.map((el) => `${hit(el).join('x')} ${label(el)}`)) });

  // Reading comfort.
  const tiny = texts.filter((el) => px(getComputedStyle(el).fontSize) < 12);
  if (tiny.length) look.push({ title: `Text under 12px (${tiny.length})`, items: group(tiny.map((el) => `${px(getComputedStyle(el).fontSize)}px ${label(el)}`), 4) });
  const amount = (list) => list.reduce((n, el) => n + direct(el).length, 0), written = amount(texts), little = amount(texts.filter((el) => px(getComputedStyle(el).fontSize) < 13));
  if (written > 200 && little / written > 0.4) look.push({ title: `${Math.round(100 * little / written)}% of the text is smaller than 13px. Show fewer things, or make it larger`, items: [] });
  const long = texts.filter((el) => {
    const text = el.innerText; if (text.length < 160) return false;
    const range = document.createRange(); range.selectNodeContents(el);
    const lines = new Set([...range.getClientRects()].map((r) => Math.round(r.bottom / 6))).size;
    return text.length / Math.max(1, lines) > 88;
  });
  if (long.length) look.push({ title: `Lines longer than about 85 characters (${long.length})`, items: group(long.map(label), 4) });
  if (innerWidth < 600) {
    const zoom = controls.filter((el) => el.matches('input:not([type="checkbox"]):not([type="radio"]), select, textarea') && px(getComputedStyle(el).fontSize) < 16);
    if (zoom.length) look.push({ title: `Fields under 16px make iOS zoom in on focus (${zoom.length})`, items: group(zoom.map(label), 4) });
  }

  // Inventory: what the design is really made of.
  const tally = (pairs) => { const m = new Map(); for (const [k, n] of pairs) if (k !== null) m.set(k, (m.get(k) ?? 0) + n); return [...m].sort((a, b) => b[1] - a[1]); };
  const count = (el) => direct(el).length;
  const gaps = shown.flatMap((el) => { const s = getComputedStyle(el); return ['rowGap', 'columnGap', 'paddingTop', 'paddingLeft', 'marginTop', 'marginBottom'].map((p) => px(s[p])).filter((v) => v > 0).map((v) => [Math.round(v), 1]); });
  const surface = (el) => rgba(getComputedStyle(el).backgroundColor);
  const inventory = {
    sizes: tally(texts.map((el) => [Math.round(px(getComputedStyle(el).fontSize) * 10) / 10, count(el)])).sort((a, b) => a[0] - b[0]),
    weights: tally(texts.map((el) => [getComputedStyle(el).fontWeight, count(el)])),
    text: tally(texts.map((el) => [hex(rgba(getComputedStyle(el).color)), count(el)])),
    surfaces: tally([root, document.body, ...shown].filter((el) => surface(el)[3] > 0.05).map((el) => { const r = el.getBoundingClientRect(); return [hex(surface(el)), Math.round(r.width * r.height / 1000)]; })),
    radii: tally(shown.map((el) => { const s = getComputedStyle(el); const painted = surface(el)[3] > 0.02 || s.borderTopStyle !== 'none' || s.boxShadow !== 'none' || el.tagName === 'IMG'; return [painted && s.borderTopLeftRadius !== '0px' ? s.borderTopLeftRadius : null, 1]; })),
    shadows: new Set(shown.map((el) => getComputedStyle(el).boxShadow).filter((s) => s !== 'none')).size,
    spacing: tally(gaps),
  };

  // Habits. These are questions, never verdicts.
  const letters = (el) => direct(el).replace(/[^\p{L}]/gu, '');
  const caps = texts.filter((el) => { const s = getComputedStyle(el), t = letters(el); return t.length > 3 && px(s.fontSize) <= 15 && px(s.letterSpacing) > 0.3 && (s.textTransform === 'uppercase' || t === t.toLocaleUpperCase()); });
  if (caps.length > 2) ask.push({ title: `${caps.length} small tracked uppercase labels. What does each tell the reader that the content below it does not?`, items: group(caps.map(label), 5) });
  const mono = texts.filter((el) => /mono|courier|consol/i.test(getComputedStyle(el).fontFamily.split(',')[0]) && !el.closest('code, pre, kbd, samp') && /\p{L}{3}/u.test(direct(el)));
  if (mono.length > 3) ask.push({ title: `${mono.length} labels in monospace. Is this product about code or aligned figures, or is it there for flavour?`, items: group(mono.map(label), 4) });
  const accents = headings.flatMap((h) => [...h.querySelectorAll('em, i, span, strong, mark')].filter((s) => { const a = getComputedStyle(s), b = getComputedStyle(h); return s.innerText?.trim() && s.innerText.trim().length < h.innerText.trim().length * 0.7 && (a.fontStyle !== b.fontStyle || a.color !== b.color || a.fontFamily !== b.fontFamily); }));
  if (accents.length) ask.push({ title: `${accents.length} heading(s) with one phrase in another colour or style. Does the sentence need that stress?`, items: group(accents.map(label), 4) });
  const hues = shown.filter((el) => { const s = getComputedStyle(el); const stops = s.backgroundImage.includes('gradient') ? s.backgroundImage.match(/(?:rgba?|oklch|oklab|lab|lch|color|hsl)\([^)]*\)/g) ?? [] : []; const hs = stops.map(rgba).filter((c) => c[3] > 0.3).map(hsl).filter(([, sat, l]) => sat > 0.25 && l > 0.08 && l < 0.95).map(([h]) => h); return hs.some((a) => hs.some((b) => { const d = Math.abs(a - b); return Math.min(d, 360 - d) > 35; })); });
  if (hues.length) ask.push({ title: `${hues.length} gradient(s) that travel between hues. What in the product is that colour change?`, items: group(hues.map(label), 4) });
  const emoji = texts.filter((el) => /\p{Extended_Pictographic}/u.test(direct(el).replace(/[©®™↔↗↘↙↖▶◀✓✔]/gu, '')) );
  if (emoji.length) ask.push({ title: `${emoji.length} emoji in the interface. Would a drawn icon, or nothing, be better?`, items: group(emoji.map(label), 4) });
  const twins = shown.filter((el) => {
    const kids = [...el.children].filter(visible); if (kids.length < 3 || kids.length > 12) return false;
    const boxed = kids.filter((k) => { const s = getComputedStyle(k); return px(s.borderTopLeftRadius) > 3 && (s.boxShadow !== 'none' || px(s.borderTopWidth) > 0 || surface(k)[3] > 0.02) && k.getBoundingClientRect().height > 90; });
    const w = boxed.map((k) => Math.round(k.getBoundingClientRect().width / 6));
    return boxed.length === kids.length && new Set(w).size === 1 && boxed[0].getBoundingClientRect().top === boxed[1].getBoundingClientRect().top;
  });
  if (twins.length) ask.push({ title: `${twins.length} row(s) of identical cards. Are these items really equal, and do they need boxes?`, items: group(twins.map((el) => `${el.children.length} cards in ${label(el)}`), 4) });
  const arrows = controls.filter((el) => /[→↗➜›»]\s*$/.test(el.innerText ?? ''));
  if (arrows.length > 2) ask.push({ title: `${arrows.length} links or buttons ending in an arrow. What does the arrow add?`, items: group(arrows.map(label), 4) });
  const numbered = texts.filter((el) => /^(0\d|§\s?\d+|N[o°º]\.?\s?\d+|Fig\.?\s?\d+)\.?$/i.test(direct(el)));
  if (numbered.length > 2) ask.push({ title: `${numbered.length} number markers such as "${direct(numbered[0])}". Is the content a real sequence?`, items: [] });
  const dots = texts.filter((el) => /\S\s*·\s*\S/.test(el.innerText));
  if (dots.length > 3) ask.push({ title: `${dots.length} strings joined with middle dots. Could layout separate these facts instead?`, items: group(dots.map(label), 4) });
  const loops = document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations === Infinity && a.effect.target && visible(a.effect.target));
  const vague = [...document.querySelectorAll('a, button, input, select, [role=button]')].filter((el) => { const s = getComputedStyle(el); return s.transitionProperty === 'all' && parseFloat(s.transitionDuration) > 0; });
  if (vague.length) look.push({ title: `transition: all on ${vague.length} control(s). Name the properties, or size and focus rings will animate too`, items: group(vague.map(label), 3) });
  const unseen = [...document.querySelectorAll('button, a[href], [role="button"]')].filter((el) => { const s = getComputedStyle(el); return Number(s.opacity) < 0.05 && s.pointerEvents !== 'none' && el.offsetWidth > 10 && el.offsetHeight > 10 && el.checkVisibility({ visibilityProperty: true }) && (!el.parentElement || el.parentElement.checkVisibility({ opacityProperty: true })); });
  if (unseen.length) look.push({ title: `${unseen.length} control(s) that cannot be seen until the pointer is on them. Is one of them the main action?`, items: group(unseen.map(label), 4) });
  if (loops.length) ask.push({ title: `${loops.length} animation(s) that never stop. Is something live there?`, items: group(loops.map((a) => label(a.effect.target)), 4) });
  const [ground] = [document.body, root].map((el) => rgba(getComputedStyle(el).backgroundColor)).filter((c) => c[3] > 0.9);
  if (ground) {
    const [h, sat, l] = hsl(ground);
    if (h > 25 && h < 65 && sat > 0.12 && l > 0.88 && l < 0.985) ask.push({ title: `Cream page background (${hex(ground)}). It is the current default for "warm" and "crafted". Why this product?`, items: [] });
    if (h > 185 && h < 260 && sat > 0.1 && l > 0.86 && l < 0.985) ask.push({ title: `Pale blue page background (${hex(ground)}). It is where designs land when they are told not to be cream. Why this product?`, items: [] });
    if (luminance(ground) < 0.1 && !getComputedStyle(root).colorScheme.includes('dark')) look.push({ title: 'Dark page without color-scheme: dark. Scrollbars, selects and date fields stay light', items: [] });
    if (l < 0.09) ask.push({ title: `Near-black page background (${hex(ground)}). Where and when is this read, and does dark help there?`, items: [] });
  }

  // Marks for the font check, which needs the DevTools protocol.
  const families = new Map();
  texts.forEach((el) => { const f = getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim(); if (!families.has(f)) families.set(f, []); families.get(f).push(el); });
  let mark = 0;
  const fonts = [...families].map(([family, els]) => ({ family, chars: els.reduce((n, el) => n + count(el), 0), marks: els.slice(0, 40).map((el) => { el.setAttribute('data-font-check', mark); return mark++; }) }));
  return { errors, look, ask, inventory, fonts };
}
