// Excerpt from CinderDelve's repository, shared with permission; lightly edited to remove
// internal names. This is part of the game's browser suite (tests/e2e/run.mjs, about 3,300
// lines, run in CI on every pull request): the harness, four of its tests, and the runner.
// It runs against the built game, so it won't run on its own; read it as a pattern.
//
// Browser suite. Runs the built game in headless Chromium.
//   dist-test/  the test build: ?seed and the read-only readout
//   dist/       the shipped build: a smoke test, and proof the hook is absent
// Usage: node tests/e2e/run.mjs [name ...]
// Playwright resolves from this repo's node_modules, or from PLAYWRIGHT_PATH.
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const root = join(dirname(new URL(import.meta.url).pathname), '..', '..');
const require = createRequire(join(process.env.PLAYWRIGHT_PATH || root, 'package.json'));
const { chromium } = require('playwright');
const TEST = pathToFileURL(join(root, 'dist-test/index.html')).href;
const PROD = pathToFileURL(join(root, 'dist/index.html')).href;

function assert(ok, msg) { if (!ok) throw new Error(msg); }

// A page with the rules already seen, so the first start goes straight in,
// and every page error collected.
async function open(browser, url, ctxOpts = {}, before) {
  const { gate, ...opts } = ctxOpts;
  const ctx = await browser.newContext({ viewport: { width: 960, height: 640 }, permissions: ['clipboard-read', 'clipboard-write'], ...opts });
  await ctx.addInitScript(() => { try { localStorage.setItem('cinderdelve.rulesSeen', '1'); } catch (e) {} });
  // PRESS START is passed on every load in this context (a reload, a
  // second tab) with no gesture, so a test starts on the title as before and
  // the audio stays locked; { gate: true } keeps it up.
  if (!gate) await ctx.addInitScript(() => document.addEventListener('DOMContentLoaded', () => { if (typeof GATE !== 'undefined') GATE.pass(); }));
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') page.errors.push('console: ' + m.text()); });
  page.on('dialog', (d) => { page.errors.push('unexpected dialog: ' + d.message()); d.dismiss(); });
  if (before) await before(page);
  await page.goto(url);
  return page;
}
const read = (page) => page.evaluate(() => window.__cinderdelve.read());

// ... (audio and daily-challenge helpers omitted)

// n of the page's animation frames, not milliseconds: a slow CI runner can
// draw at 5 fps, so a fixed wait may pass before the game has drawn at all.
const nextFrames = (page, n = 3) => page.evaluate((n) => new Promise((r) => { const step = (k) => k ? requestAnimationFrame(() => step(k - 1)) : r(); step(n); }), n);
async function startRun(page) {
  await page.keyboard.press('Space');
  await page.waitForFunction(() => window.__cinderdelve.read().state === 'play');
  return read(page);
}

const tests = {
  // The readout reports a fresh run, matches the live game after real moves,
  // reports each outcome, and can't be used to change anything.
  async 'readout'(browser) {
    const page = await open(browser, TEST + '?seed=CINDER');
    await page.locator('#char-grid > *').nth(2).click();   // not the default hero
    const before = await read(page);
    assert(before.state === 'char_select', `state before start: ${before.state}`);
    assert(before.seed === null, 'no run yet, but a seed was reported');
    const r = await startRun(page);
    assert(r.seed === 'CINDER', `seed ${r.seed}, wanted CINDER from ?seed`);
    assert(r.hero === 'Wizard', `hero ${r.hero}, wanted the third card, Wizard`);
    assert(r.floor === 1, `floor ${r.floor}`);
    assert(r.hp === r.maxHp && r.hp > 0, `hp ${r.hp}/${r.maxHp}`);
    assert(r.torchSteps === r.torchMax && r.torchMax > 0, `torch ${r.torchSteps}/${r.torchMax}`);
    assert(r.outcome === null, `outcome ${r.outcome}`);
    assert(/^[0-9a-f]+$/.test(r.floorHash), `floorHash ${r.floorHash}`);
    // After real moves, every field equals the game's own state, read directly.
    for (const key of ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp']) {
      await page.keyboard.down(key); await page.waitForTimeout(250); await page.keyboard.up(key);
    }
    const cmp = await page.evaluate(() => {
      player.hp = Math.max(1, player.hp - 1); gold += 7;   // values a fresh run never has
      const r = window.__cinderdelve.read();
      const live = { state, hero: CHARS[selChar].name, seed: seedToText(runSeed), floor: curFloor + 1, hp: player.hp, maxHp: player.maxHp,
        pos: [player.x, player.y], gold, torchSteps, torchMax, torchRadius: VIEW_R, enemies: enemies.length };
      return Object.keys(live).filter((k) => JSON.stringify(r[k]) !== JSON.stringify(live[k]))
        .map((k) => `${k}: read ${JSON.stringify(r[k])}, game ${JSON.stringify(live[k])}`);
    });
    assert(!cmp.length, 'readout disagrees with the game: ' + cmp.join('; '));
    // Each outcome, in throwaway pages.
    for (const [end, want] of [['gameOver', 'dead'], ['winGame', 'won']]) {
      const p2 = await open(browser, TEST + '?seed=CINDER');
      await startRun(p2);
      const o = await p2.evaluate((end) => { window[end](); return window.__cinderdelve.read().outcome; }, end);
      assert(o === want, `after ${end}() outcome is ${o}, wanted ${want}`);
      await p2.context().close();
    }
    const w = await page.evaluate(() => {
      const snap = window.__cinderdelve.read();
      let snapWritten = false;
      try { snap.hp = -5; } catch (e) {}
      snapWritten = snap.hp === -5;
      try { window.__cinderdelve = null; } catch (e) {}
      try { window.__cinderdelve.read = null; } catch (e) {}
      return { snapWritten, hook: window.__cinderdelve ? typeof window.__cinderdelve.read : 'gone' };
    });
    assert(!w.snapWritten, 'a readout snapshot field could be written');
    assert(w.hook === 'function', 'the readout could be replaced');
    assert(!page.errors.length, page.errors.join('\n'));
  },

  // ... (one test omitted: read() changes no game state, checked by diffing every global)

  // Same ?seed, two separate page loads: the same dungeon. A different seed:
  // a different one. This is the URL path end to end; tools/seed-dump.mjs
  // covers every floor's contents, and tools/determinism-test.mjs the rolls.
  async 'seed-from-url'(browser) {
    const runs = [];
    for (const s of ['TORCH9', 'TORCH9', 'AAAAAA']) {
      const page = await open(browser, TEST + '?seed=' + s);
      runs.push(await startRun(page));
      assert(!page.errors.length, page.errors.join('\n'));
      await page.context().close();
    }
    const [a, b, c] = runs;
    assert(a.seed === 'TORCH9' && b.seed === 'TORCH9', `seeds ${a.seed}, ${b.seed}`);
    assert(a.floorHash === b.floorHash, `same seed, different floors: ${a.floorHash} vs ${b.floorHash}`);
    assert(String(a.pos) === String(b.pos), `same seed, different start: ${a.pos} vs ${b.pos}`);
    assert(a.enemies === b.enemies, `same seed, ${a.enemies} vs ${b.enemies} monsters`);
    assert(c.floorHash !== a.floorHash, 'a different seed gave the same floor');
  },

  // Real input moves the hero and burns the torch.
  async 'input'(browser) {
    const page = await open(browser, TEST + '?seed=CINDER');
    const r0 = await startRun(page);
    let moved = null;
    for (const key of ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp']) {
      await page.keyboard.down(key); await page.waitForTimeout(400); await page.keyboard.up(key);
      const r = await read(page);
      if (String(r.pos) !== String(r0.pos)) { moved = r; break; }
    }
    assert(moved, 'no arrow key moved the hero');
    assert(moved.torchSteps < r0.torchSteps, `torch didn't burn: ${r0.torchSteps} -> ${moved.torchSteps}`);
    assert(!page.errors.length, page.errors.join('\n'));
  },

  // ... (about 60 tests omitted: phone layout, daily challenge, title art, audio, and more)

  // The shipped build: loads clean, the first run is today's daily, and there
  // is no hook.
  async 'prod-smoke'(browser) {
    const page = await open(browser, PROD + '?seed=AAAAAA');
    await page.keyboard.press('Space');
    await page.waitForFunction(() => state === 'play');
    const m = await page.evaluate(() => ({
      hook: typeof window.__cinderdelve,
      seed: seedToText(runSeed),
      daily: runSeed === dailySeed(Date.now()),
      marker: document.documentElement.outerHTML.includes('CINDERDELVE_TEST' + '_HOOK'),
    }));
    assert(m.hook === 'undefined', 'the test readout is in the shipped build');
    assert(!m.marker, 'the test hook marker is in the shipped build');
    assert(m.daily, `the shipped build's first run is not today's daily (seed ${m.seed})`);
    assert(!page.errors.length, page.errors.join('\n'));
  },
};

const only = process.argv.slice(2);
const browser = await chromium.launch();
let failed = 0;
for (const [name, fn] of Object.entries(tests)) {
  if (only.length && !only.includes(name)) continue;
  try { await fn(browser); console.log(`ok   ${name}`); }
  catch (e) { failed++; console.log(`FAIL ${name}: ${e.message.split('\n')[0]}`); }
}
await browser.close();
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
