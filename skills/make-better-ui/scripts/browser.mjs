// Drives an installed Chrome, Edge or Chromium over the DevTools protocol.
// No npm packages. Needs Node 22+ for the built-in WebSocket.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export class SetupError extends Error {}

function findBrowser() {
  if (process.env.CHROME_PATH) {
    if (existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
    throw new SetupError(`CHROME_PATH points to a file that does not exist: ${process.env.CHROME_PATH}`);
  }
  const { PROGRAMFILES: pf, 'PROGRAMFILES(X86)': pf86, LOCALAPPDATA: local } = process.env;
  const candidates = {
    win32: [pf, pf86, local].filter(Boolean).flatMap((root) => [
      join(root, 'Google/Chrome/Application/chrome.exe'),
      join(root, 'Microsoft/Edge/Application/msedge.exe'),
      join(root, 'Chromium/Application/chrome.exe'),
    ]),
    darwin: ['Google Chrome', 'Microsoft Edge', 'Chromium'].map((n) => `/Applications/${n}.app/Contents/MacOS/${n}`),
    linux: ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']
      .flatMap((n) => [`/usr/bin/${n}`, `/usr/local/bin/${n}`, `/snap/bin/${n}`]),
  }[process.platform] ?? [];
  const found = candidates.find((path) => existsSync(path));
  if (!found) throw new SetupError('No Chrome, Edge or Chromium found. Install one, or set CHROME_PATH to its executable.');
  return found;
}

export function toUrl(target) {
  if (/^(https?|file|data):/i.test(target)) return target;
  const path = resolve(target);
  if (!existsSync(path)) throw new SetupError(`No such file: ${path}`);
  return pathToFileURL(path).href;
}

export const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

// For races only. Unlike sleep, it does not keep Node running after the work is done.
const timeLimit = (ms) => new Promise((done) => setTimeout(done, ms).unref());

export async function openBrowser() {
  if (typeof WebSocket === 'undefined') {
    throw new SetupError(`Node 22 or newer is required, this is ${process.version}.`);
  }
  const profile = mkdtempSync(join(tmpdir(), 'better-ui-'));
  const args = ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--mute-audio',
    '--disable-extensions', '--force-color-profile=srgb', 'about:blank'];
  // Chrome refuses its sandbox as root on Linux, which is how most containers run.
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox');
  const child = spawn(findBrowser(), args, { stdio: ['ignore', 'ignore', 'pipe'] });

  const endpoint = await new Promise((done, fail) => {
    let log = '';
    const timer = setTimeout(() => { child.kill(); fail(new SetupError('The browser did not start within 20 seconds.')); }, 20000);
    child.stderr.on('data', (chunk) => {
      log += chunk;
      const match = log.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) { clearTimeout(timer); done(match[1]); }
    });
    child.on('error', (error) => { clearTimeout(timer); fail(new SetupError(error.message)); });
    child.on('exit', (code) => { clearTimeout(timer); fail(new SetupError(`The browser exited early (code ${code}).\n${log.slice(-400)}`)); });
  });

  const socket = new WebSocket(endpoint);
  await new Promise((done, fail) => { socket.onopen = done; socket.onerror = () => fail(new SetupError('Could not connect to the browser.')); });

  let nextId = 0;
  const pending = new Map();
  const listeners = new Set();
  let closing = false, lost = null;
  const lose = (why) => {
    if (closing || lost) return;
    lost = new SetupError(`The browser went away before the work was done (${why}). Run the command again.`);
    for (const call of pending.values()) call.fail(lost);
    pending.clear();
  };
  socket.onclose = (event) => lose(`connection closed, code ${event.code}`);
  child.on('exit', (code) => lose(`exit code ${code}`));
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id) { for (const listener of listeners) listener(message); return; }
    const call = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) call.fail(new Error(`${call.method}: ${message.error.message}`));
    else call.done(message.result);
  };
  const send = (method, params = {}, sessionId) => new Promise((done, fail) => {
    if (lost) { fail(lost); return; }
    const id = ++nextId;
    pending.set(id, { done, fail, method });
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });

  return {
    async page({ width, height, theme, reducedMotion = false }) {
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      const cdp = (method, params) => send(method, params, sessionId);
      const problems = [];
      const waiting = new Map();
      const listener = (message) => {
        if (message.sessionId !== sessionId) return;
        const { method, params } = message;
        if (method === 'Runtime.exceptionThrown') problems.push(`script error: ${params.exceptionDetails.exception?.description?.split('\n')[0] ?? params.exceptionDetails.text}`);
        if (method === 'Network.responseReceived' && params.response.status >= 400) problems.push(`HTTP ${params.response.status}: ${params.response.url.slice(0, 140)}`);
        if (method === 'Network.loadingFailed' && !params.canceled) problems.push(`failed to load (${params.type}): ${params.errorText}`);
        waiting.get(method)?.();
      };
      listeners.add(listener);
      await Promise.all(['Page', 'Runtime', 'Network', 'DOM', 'CSS'].map((d) => d === 'CSS' ? null : cdp(`${d}.enable`)));
      await cdp('CSS.enable');
      const media = [{ name: 'prefers-reduced-motion', value: reducedMotion ? 'reduce' : 'no-preference' }];
      if (theme) media.push({ name: 'prefers-color-scheme', value: theme });
      await cdp('Emulation.setEmulatedMedia', { features: media });
      await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });

      const evaluate = async (expression) => {
        const { result, exceptionDetails } = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
        if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
        return result.value;
      };

      return {
        cdp, evaluate, problems,
        async goto(url) {
          const loaded = new Promise((done) => waiting.set('Page.loadEventFired', done));
          const { errorText } = await cdp('Page.navigate', { url });
          if (errorText) throw new SetupError(`Could not open ${url}: ${errorText}`);
          await Promise.race([loaded, timeLimit(20000)]);
          await evaluate('Promise.race([document.fonts.ready.then(() => 1), new Promise(r => setTimeout(r, 5000))])');
          // Walk down the page so lazy images and scroll reveals have fired, then return to the top.
          await evaluate(`(async () => {
            const end = Math.min(document.documentElement.scrollHeight, 30000);
            for (let y = 0; y < end; y += innerHeight * 0.7) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 90)); }
            scrollTo({ top: 0, behavior: 'instant' });
          })()`);
          await sleep(900);
        },
        async screenshot(clip) {
          const { data } = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: Boolean(clip), ...(clip && { clip: { ...clip, scale: clip.scale ?? 1 } }) });
          return Buffer.from(data, 'base64');
        },
        async close() { listeners.delete(listener); await send('Target.closeTarget', { targetId }); },
      };
    },
    async close() {
      closing = true;
      child.removeAllListeners('exit');
      const exited = new Promise((done) => child.once('exit', done));
      // The browser may leave without answering, so do not wait for the reply itself.
      send('Browser.close').catch(() => {});
      if (child.exitCode === null) {
        let timer;
        await Promise.race([exited, new Promise((done) => { timer = setTimeout(done, 1500); })]);
        clearTimeout(timer);
      }
      if (child.exitCode === null) {
        // On Windows, kill() ends only the main process and leaves its helpers behind.
        if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
        else child.kill('SIGKILL');
      }
      // A helper that is slow to leave must not keep Node waiting on its pipe.
      child.stderr.destroy();
      child.unref();
      socket.close();
      try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* the OS clears its temp folder */ }
    },
  };
}

export function parseArgs(argv, flags) {
  const options = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) { options._.push(argv[i]); continue; }
    const name = argv[i].slice(2);
    if (!(name in flags)) throw new SetupError(`Unknown option --${name}. Known: ${Object.keys(flags).map((f) => `--${f}`).join(' ')}`);
    if (flags[name] === 'boolean') { options[name] = true; continue; }
    const value = argv[++i];
    if (value === undefined) throw new SetupError(`--${name} needs a value.`);
    options[name] = value;
  }
  return options;
}

export function parseWidths(text) {
  const widths = text.split(',').map(Number);
  if (widths.some((w) => !Number.isInteger(w) || w < 200 || w > 4000)) throw new SetupError(`--widths must be whole numbers from 200 to 4000, got "${text}".`);
  return widths;
}

export const viewportHeight = (width) => (width < 600 ? 844 : width < 1100 ? 1024 : 900);

export async function run(main) {
  // If Node runs out of work before main is done, that must not look like success.
  let done = false;
  process.on('exit', () => { if (!done) { console.error('Stopped before the work was done. Run the command again.'); process.exitCode = 2; } });
  try { process.exitCode = (await main()) ?? 0; } catch (error) {
    console.error(error instanceof SetupError ? error.message : error.stack);
    process.exitCode = 2;
  }
  done = true;
}
