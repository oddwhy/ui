// Captures the thumbnails of the Components and Blocks pages, in the light theme.
//
//     node bin/screenshots.mjs [--url=http://127.0.0.1:8000] [recipe...]
//
// The website must be running. The script needs Node 22 or later, and Chrome or Edge
// (set the CHROME environment variable to use another executable).
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const site = fileURLToPath(new URL('..', import.meta.url));
const kit = join(site, '..');
const args = process.argv.slice(2);
const url = args.find((arg) => arg.startsWith('--url='))?.slice(6) ?? 'http://127.0.0.1:8000';
const only = args.filter((arg) => !arg.startsWith('--'));

// Recipes that show little until they are used: what to do before the capture.
const OPEN = {
    'bottom-sheet': { click: '[data-action="bottom-sheet#open"]' },
    'color-picker': { click: 'button' },
    'command-palette': { click: '[data-action="command-palette#open"]' },
    collapsible: { click: 'button' },
    'context-menu': { contextmenu: '[data-action*="contextmenu"]' },
    'date-picker': { click: 'button' },
    'date-range-picker': { click: 'button' },
    // The glass needs a moment to load its asset and to light the scene.
    'glass-object': { wait: 3000 },
    dialog: { click: '[data-action="dialog#open"]' },
    drawer: { click: '[data-action="drawer#open"]' },
    'dropdown-menu': { click: 'button' },
    'expanding-search': { click: 'button' },
    'hover-card': { hover: '[data-controller~="hover-card"] a, [data-controller~="hover-card"] button' },
    'inline-citation': { hover: 'p a, p button, p [tabindex]' },
    'model-selector': { click: 'button' },
    'morph-select': { click: 'button' },
    'notification-center': { click: 'button' },
    popover: { click: 'button' },
    select: { click: 'button' },
    'split-button': { click: '[aria-haspopup]' },
    'time-picker': { click: 'button' },
    'toast-stack': { click: 'button' },
    tooltip: { hover: 'button' },
    'user-menu': { click: 'button' },
};

const recipes = readdirSync(kit, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(kit, entry.name, 'manifest.json')))
    .map(({ name }) => ({
        name,
        block: 'block' === JSON.parse(readFileSync(join(kit, name, 'manifest.json'), 'utf8')).type,
        preview: readFileSync(join(kit, name, 'README.md'), 'utf8').includes('{"preview":true'),
    }))
    .filter((recipe) => recipe.preview && (!only.length || only.includes(recipe.name)));

const executable = process.env.CHROME ?? [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
].find(existsSync);

const profile = mkdtempSync(join(tmpdir(), 'screenshots-'));
const browser = spawn(executable, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', '--mute-audio', 'about:blank']);
const endpoint = await new Promise((resolve, reject) => {
    let log = '';
    browser.stderr.on('data', (chunk) => {
        log += chunk;
        const match = log.match(/DevTools listening on (ws:\S+)/);
        if (match) {
            resolve(match[1]);
        }
    });
    browser.on('error', reject);
    browser.on('exit', () => reject(new Error('The browser did not start.')));
});

// A minimal client of the DevTools protocol.
const socket = new WebSocket(endpoint);
await new Promise((resolve) => (socket.onopen = resolve));
const pending = new Map();
const listeners = new Set();
let lastId = 0;
let session;
socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id) {
        listeners.forEach((listener) => listener(message));
        return;
    }
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    message.error ? reject(new Error(message.error.message)) : resolve(message.result);
};
const send = (method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++lastId, { resolve, reject });
    socket.send(JSON.stringify({ id: lastId, method, params, sessionId: session }));
});
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;

const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
session = (await send('Target.attachToTarget', { targetId, flatten: true })).sessionId;
await send('Page.enable');
await send('Page.setLifecycleEventsEnabled', { enabled: true });

/** Resolves when the page has been loaded and the network is quiet, lazy controllers included. */
const visit = async (address) => {
    const idle = new Set();
    let done = () => {};
    let loader;
    const listener = ({ method, params }) => {
        if ('Page.lifecycleEvent' === method && 'networkIdle' === params.name) {
            idle.add(params.loaderId);
            if (params.loaderId === loader) {
                done();
            }
        }
    };
    listeners.add(listener);
    const finished = new Promise((resolve) => (done = resolve));
    loader = (await send('Page.navigate', { url: address })).loaderId;
    if (!idle.has(loader)) {
        await Promise.race([finished, sleep(15000, null, { ref: false })]);
    }
    listeners.delete(listener);
    await evaluate('document.fonts.ready.then(() => true)');
    await sleep(300);
};

const use = async ({ click, hover, contextmenu }) => {
    if (!(click ?? hover ?? contextmenu)) {
        return;
    }

    const point = await evaluate(`(() => {
        const element = document.querySelector(${JSON.stringify(click ?? hover ?? contextmenu)});
        if (!element) return null;
        const box = element.getBoundingClientRect();
        const point = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
        if (${Boolean(contextmenu)}) {
            element.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: point.x, clientY: point.y }));
        }
        return point;
    })()`);
    if (!point || contextmenu) {
        return;
    }
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point });
    if (click) {
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', clickCount: 1, ...point });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', clickCount: 1, ...point });
    }
};

/** The rectangle around everything that is painted. */
const CONTENT = `(() => {
    const invisible = (color) => 'transparent' === color || /(, |\\/ )0\\)$/.test(color);
    let box = null;
    for (const element of document.body.querySelectorAll('*')) {
        if (!element.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const rect = element.getBoundingClientRect();
        if (rect.width < 2 || rect.height < 2 || rect.bottom <= 0 || rect.right <= 0 || rect.top >= innerHeight || rect.left >= innerWidth) continue;
        const style = getComputedStyle(element);
        const painted = element.matches('svg, img, input, textarea, select, canvas, video, iframe, hr, button')
            || [...element.childNodes].some((node) => 3 === node.nodeType && node.textContent.trim())
            || !invisible(style.backgroundColor)
            || 'none' !== style.backgroundImage
            || (parseFloat(style.borderTopWidth) > 0 && !invisible(style.borderTopColor));
        if (!painted) continue;
        box = {
            left: Math.min(box?.left ?? rect.left, rect.left),
            top: Math.min(box?.top ?? rect.top, rect.top),
            right: Math.max(box?.right ?? rect.right, rect.right),
            bottom: Math.max(box?.bottom ?? rect.bottom, rect.bottom),
        };
    }
    return box ?? { left: 0, top: 0, right: innerWidth, bottom: innerHeight };
})()`;

const clamp = (value, max) => Math.max(0, Math.min(value, max));

/** A 16:10 frame around the content: close enough to read it, never larger than the viewport. */
const frame = (box, view, minWidth, padding) => {
    const width = Math.min(view.width, Math.max(minWidth, box.right - box.left + 2 * padding, (box.bottom - box.top + 2 * padding) * 1.6));
    const height = width / 1.6;
    const tall = box.bottom - box.top + 2 * padding > height;

    return {
        x: clamp((box.left + box.right - width) / 2, view.width - width),
        y: clamp(tall ? box.top - padding : (box.top + box.bottom - height) / 2, view.height - height),
        width,
        height,
        scale: 640 / width,
    };
};

const directory = join(site, 'assets/thumbnails');
mkdirSync(directory, { recursive: true });

await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
await send('Page.addScriptToEvaluateOnNewDocument', { source: "localStorage.setItem('user-theme', 'light')" });

const failures = [];
for (const { name, block } of recipes) {
    const view = block ? { width: 960, height: 600 } : { width: 800, height: 500 };
    try {
        await send('Emulation.setDeviceMetricsOverride', { ...view, deviceScaleFactor: 1, mobile: false });
        await visit(`${url}/preview/${name}/1`);
        if (OPEN[name]) {
            await use(OPEN[name]);
            await sleep(OPEN[name].wait ?? 700);
        }
        const clip = frame(await evaluate(CONTENT), view, block ? 960 : 360, block ? 0 : 24);
        const { data } = await send('Page.captureScreenshot', { format: 'webp', quality: 82, clip });
        writeFileSync(join(directory, `${name}.webp`), Buffer.from(data, 'base64'));
    } catch (error) {
        failures.push(`${name}: ${error.message}`);
    }
}

console.log(`${recipes.length - failures.length} captures in assets/thumbnails/`);
session = undefined;
await send('Browser.close');
await new Promise((resolve) => browser.on('exit', resolve));
rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });

if (failures.length) {
    console.error(failures.join('\n'));
    process.exit(1);
}
