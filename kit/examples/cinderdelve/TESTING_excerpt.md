# Developing the game: testing (excerpt)

> Excerpt from CinderDelve's repository (`docs/DEV.md`), shared with permission; lightly edited to remove internal names, private issue numbers and anything about the game's license and payment systems. Sections cut for length are marked *[omitted]*.

The game ships as **one self-contained HTML file**. The source is split so several people can work at once:

| Path | What |
|---|---|
| `src/template.html` | The page markup, with `/*@@STYLE@@*/` and `//@@SCRIPT@@` markers |
| `src/style.css` | All styles |
| `src/js/NN-name.js` | Plain classic scripts that share one global scope. **The filename order is the load order**, so keep the numeric prefixes |
| `tools/build.mjs` | Inlines everything into `dist/index.html` (no dependencies). It removes its previous output first (the whole `dist/`, `dist-portal/` or `dist-test/`, or just a named output file), so a failed build leaves nothing stale; `tools/build-clean-test.mjs` checks it |
| `tools/seed-dump.mjs` | Seeded regression harness |
| `src/test/*.js` | **Test build only:** the `?seed` override and the read-only readout (`window.__cinderdelve.read()`) |
| `tests/e2e/run.mjs` | Browser suite against `dist-test/`, `dist/` and `dist-portal/` |
| `tools/check-bundle.mjs` | Fails if the test hook or a secret reaches `dist/`; checks each artifact carries its own build stamp |

```bash
npm run build          # dist/index.html
npm run test:seeds     # build, then compare 5 seeds x 4 floors against tests/golden/seeds.json
npm test               # everything: the build, sprite and font checks, the combat RNG gate, the seed gate, the determinism test, the test and portal builds, the browser suite, the bundle checks
npm run test:e2e       # build dist/, dist-test/ and dist-portal/, run the browser suite, then both bundle checks
```

**The test build.** `node tools/build.mjs --test` writes `dist-test/index.html`: the same game plus `src/test/`. It reads `?seed=XXXXXX` for the next run, and `window.__cinderdelve.read()` returns a frozen snapshot of the run:

| Field | |
|---|---|
| `state`, `outcome` | `char_select`, `play`, `shop`, `gameover`, `win`; outcome `dead`, `won` or null |
| `hero`, `seed`, `floor`, `floorHash` | `floorHash` fingerprints the grid, portal, chests and monster starts. Run fields are null on the title screen |
| `hp`, `maxHp`, `pos`, `gold`, `enemies` | |
| `torchSteps`, `torchMax`, `torchRadius` | |
| `anim` | the hero's animation state, once the sprites land |

It never writes game state: a test compares every game global (and the next generation roll) before and after reading. Tests about input use real key presses and hit-tested touches. Only `dist/` is deployed, and production never parses `?seed` (share and race links use the fragment). An unusable `?seed` logs a warning and the run is random. `node tools/build.mjs --test` refuses to write under `dist/`.

`tools/check-bundle.mjs` scans every file in `dist/` and fails on the hook marker, the readout global, the hook's `?seed` parser, or a private key or other secret. Before scanning, it proves each pattern catches a sample, and that `dist-test/` carries the marker (required under CI). Run it on `dist-test/` to watch it fail.

**The browser suite** (a few of its tests; the full list is about 60).
- `readout`: fresh-run values for a chosen hero; after real moves every field except `floorHash`, `outcome` and `anim` equals the game's own state (`outcome` is checked through both endings); `outcome` is `dead` and `won` after each ending; snapshots and the global can't be written.
- `read-has-no-side-effects`: in play, every game global (found by diffing against a blank page) is unchanged after 1 and after 200 reads, and so is the next generation roll.
- `seed-from-url`: the same `?seed` in two page loads gives the same dungeon; a different one doesn't.
- `input`: real arrow keys move the hero and burn the torch.
- `typing`: typing a name on the end screen types it; game keys (R, Space, L) don't fire in text fields.
- `title-art-only-on-title`: the title scene is drawn on the title (on at least 5 of 10 animation frames) and never in play, the shop or the death screen (0 draws in 10 frames); it counts frames, not milliseconds, so a slow runner cannot fail it, so the game never pays for a hidden title render every frame.
- `prod-smoke`: the shipped build loads, the first run is today's daily, and there is no hook.

*[omitted: the rest of the browser suite's test list]*

`bash tests/e2e/mutations.sh` breaks each test and the bundle check on purpose (473 cases). Each case names the failure message it expects, and the script exits 1 if any break survives or fails on a different guard. It runs the unbroken suite first and stops if that fails, since every verdict would then be about the wrong failure.

**The seed gate.** For five fixed seeds it records each floor's name, grid, rooms, portal, start, chests (with their loot), floor loot and monster placement. Any change to generation fails it, and has been shown to: changing the pillar chance from 0.03 to 0.05 failed it on every seed.
- **Unintended difference:** fix the code.
- **Intended difference (new floors, new monsters):** re-record with `npm run seeds:record`, and say why in the PR.

Playwright comes from this repo's `node_modules`, or from `PLAYWRIGHT_PATH`. Use CI's pinned version, with Chromium and WebKit installed (`npx playwright install chromium webkit`): one test needs WebKit, the engine of every iPhone browser.

*[omitted: the minified shipped builds, and the drawn lettering's font check]*

**Testing gotchas (from building the game).**
- A plain Playwright page is a fine pointer, so `@media(pointer:coarse)` doesn't match. Under a phone device profile (`devices['iPhone 13']`: touch and mobile) it does, and the game's phone path runs; `phone-layout` asserts that.
- Screenshots time out against the render loop. Measure with `getBoundingClientRect` instead.

**Daily fairness.** Every combat roll comes from `nextRoll(monster, ROLL.KIND)`, which is keyed on the run seed, the floor, the monster's placement id `e.mi` and that monster's own roll count (`30-rng-util.js`). Two rules:
- Never use `Math.random`, `randInt` or `genRand` in combat. `tools/check-combat-rng.mjs` fails on them. Monster wandering is the one exception, and each wander line carries the marker `// unseeded: wander`.
- Never derive a monster id from `enemies.length` after placement, because kills splice the array. Use `nextMi++`.

`tools/determinism-test.mjs` plays every monster on 4 seeds x 4 floors under two different histories and checks that each monster's damage, crits, hits taken and drops are identical. It has been shown to fail on three mutants: unseeded rolls, one global roll counter, and ids taken from the array position.

*[omitted: the daily challenge, the portal build, licensing and the return tally]*
