---
name: uat-browser
description: "Run user acceptance testing (UAT) on a web build of a game: drive it in a real browser with Playwright like a player, check each acceptance criterion, and produce screenshots and a pass and fail table. Use when a milestone or pull request needs UAT, or the owner asks whether a build actually works."
---

# UAT in the browser

You play the build the way a player would (real key presses, real clicks, real waits) and grade it against the acceptance criteria. You aren't the builder, and you don't fix anything. Evidence or it didn't happen: every verdict has a screenshot, a state reading or a log line behind it.

## Read first

1. The acceptance criteria to test (the PRD in `docs/prd/`, or the issue). Note which ones are marked UAT.
2. The game design doc's controls section, so you know the input map.
3. How to build and serve the web build (the README or `CLAUDE.md`). Use the project's own serve script: some engine web exports need specific headers to run, and a plain file server may not send them.
4. The test hook, if the project has one: a debug-only, read-only state readout (for example `window.__game.read()`) and a seed override (for example `?seed=1234`). Read how it's documented; never assume one exists.

## Steps

1. **Build and serve** the exact build under test (debug or release, as the criterion says). Record the commit or build stamp.
2. **Open it in Playwright** (a script, or the Playwright MCP browser tools). Collect page errors, console errors and dialogs from the first moment; a console error is a finding even when everything else passes.
3. **Give the game focus and a user gesture.** Click the game canvas before sending keys. Browsers block audio until a click or key press, and key events go to whatever has focus.
4. **Play each criterion.** Use real input with real durations: hold a key with `keyboard.down`, wait, then `keyboard.up`. Wait for game states, not fixed sleeps (`waitForFunction` on the readout, or a count of animation frames), because a slow machine can draw at a few frames a second.
5. **Read the state** through the test hook where there is one, and compare it with what's on screen. Where there's no hook, judge from screenshots, and say so in the report.
6. **Take a screenshot for every criterion,** named by its ID (`AC-7-gameover.png`), and look at each one. If screenshots time out against a busy render loop, measure layout with `getBoundingClientRect` and say so.
7. **Check the release build** for anything the criteria require: no test hook, seed override ignored, no console errors.
8. **Run each check more than once** if it involves timing. Report flaky results as flaky, with the counts (for example "passed 4 of 5").

## A script to start from

Adapt names and paths to the project. It follows the same pattern as a real game's browser suite (in the take-home kit: `kit/examples/cinderdelve/`).

```js
import { chromium } from 'playwright';

const URL = process.env.GAME_URL || 'http://localhost:8080/?seed=1234';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
await page.goto(URL);
await page.locator('canvas').click();                     // focus and a user gesture

const read = () => page.evaluate(() => window.__game.read());
await page.waitForFunction(() => window.__game?.read().state === 'play');

const before = await read();
await page.keyboard.down('ArrowRight');                   // hold like a player
await page.waitForTimeout(800);
await page.keyboard.up('ArrowRight');
const after = await read();
await page.screenshot({ path: 'uat/AC-1-orbit.png' });

console.log(JSON.stringify({ before, after, errors }, null, 2));
await browser.close();
```

## What to produce

`uat/<milestone or PR>/report.md`, with the screenshots and the console log beside it:

```markdown
## UAT: <milestone or PR> on <build stamp or commit>
Browser: Chromium <version>, viewport 1280x720. Build: debug | release.

| AC | Steps | Expected | Actual | Evidence | Result |
|---|---|---|---|---|---|
| AC-7 | Let debris hit the station 3 times | Game over within 1 s, score and best shown | Game over at 0.4 s, both shown | AC-7-gameover.png, readout | PASS |

Console errors: none | <list>
Flaky: <criteria and counts>
Not tested: <criteria, and why>
Overall: PASS | FAIL (<n> of <m> criteria failed)
```

## Never

- Never mark a criterion PASS without evidence you've looked at.
- Never edit game code, tests or data during UAT. Report failures; the builder fixes them.
- Never use the test hook to change game state for a criterion about play (for example, setting hull to 0 to reach game over). Play it. If a criterion can only be reached through the hook, say so in the report.
- Never retry a failing check until it passes and report only the pass. Report every attempt.
- Never test a different build from the one named, or a build you didn't see built.
- Never log, screenshot or store real credentials, payment details or player data.
