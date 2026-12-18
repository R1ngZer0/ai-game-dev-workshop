# Orbit Janitor: Game Design Document

> **This is an example.** Orbit Janitor is a small, made-up game, written to show the [GDD template](../templates/GAME_DESIGN_DOC_TEMPLATE.md) filled in completely. Every number in it is a starting value an owner would tune in playtests. Its vertical-slice PRD is [EXAMPLE_PRD_vertical_slice.md](EXAMPLE_PRD_vertical_slice.md). For excerpts from real projects, see [zer0day/](zer0day/) and [cinderdelve/](cinderdelve/).

| | |
|---|---|
| **Owner** | Example Owner |
| **Status** | Vertical slice |
| **Last updated** | 2026-12-06 |
| **Engine** | Godot 4 (stable), version pinned in `.godot-version` |
| **Platforms** | Web (itch.io) first, then PC (Steam) |

**Rules for agents working from this doc**

1. Read the sections that touch your task, plus the decision log, before you start.
2. If your task needs a design detail that isn't written here, stop and ask the owner. Don't invent it.
3. If a change you make alters anything in this doc, update the doc in the same pull request.
4. Never contradict the decision log silently. A new decision gets a new row that says what it replaces.

## 1. Vision

**One-line pitch:** You're the janitor drone that orbits a space station. Shoot the debris before it hits.

**Player fantasy:** the calm, skilled worker who keeps everything running while it all falls apart around them.

**Audience:** players who like short arcade runs and chasing a high score. They play in 3 to 10 minute sittings, often in a browser.

**Comparable games:** *Asteroids* (debris that splits), *Gyruss* and *Tempest* (moving around a ring and firing outward), *Vampire Survivors* (one more run).

**What this game is not:** no story, no multiplayer, no persistent upgrades, no free aim.

## 2. Pillars

| Pillar | We will | We won't |
|---|---|---|
| Readable at a glance | Keep every threat on one screen, with size and shape (not only color) telling you what it is | Add anything that spawns off screen without a warning, or effects that draw over debris |
| Short runs, one more try | Make a first run last 2.5 to 4 minutes, and a restart take under 1 second | Add load screens, menus between runs, or tutorials longer than one screen |
| Skill over stats | Make score the only progression, with every mechanic a choice with a cost | Add upgrades that carry between runs |

## 3. Core loop

**Moment to moment (seconds):** move around the ring, shoot debris as it drifts in, and fly through the scrap it drops. Big debris splits into smaller, faster pieces, so every shot creates a new problem.

**Per run (minutes):** waves of debris arrive from the edges, each larger than the last. Ten scrap charges the Pulse, a blast that clears the space near the station. The run ends when the station's hull reaches zero.

**Long term (days):** beat your best score. From milestone M2, a daily seed gives everyone the same run each day.

**Win and fail states:** there's no win; the waves keep escalating. A run ends when the hull reaches 0.

## 4. Controls and feel

**Input map**

| Action | Keyboard | Gamepad |
|---|---|---|
| Orbit counterclockwise / clockwise | Left / Right arrows, or A / D | Left stick or d-pad, left / right |
| Fire (hold to auto-fire) | Space | South button (A on Xbox) |
| Pulse | Shift or E | East button (B on Xbox) |
| Pause | Esc or P | Start |
| Restart from game over | Enter or Space | South button |

**Feel targets** (starting values; every change gets a decision log row)

| Target | Value | How it's checked |
|---|---|---|
| Orbit speed | 225 degrees/s at full speed (a full ring in 1.6 s) | Unit test on the simulation |
| Orbit acceleration | Full speed after 0.08 s of holding | Unit test |
| A tap | Moves at least 8 degrees | Unit test |
| Fire rate | A tap fires on the next tick; holding fires 6 shots/s; at most 4 shots in flight | Unit test |
| Shot speed | 900 px/s, straight outward from the drone | Unit test |
| Hit feedback | 40 ms hit-stop and a 4 px shake on a large debris kill; none on small | Owner playtest |
| Restart | Under 1 s from the key press to a new run | UAT |

**Accessibility:** remappable keys; debris size and shape carry the meaning (color is extra); a "reduced flash" setting caps full-screen flashes at 1 per second; every sound has a visual cue.

## 5. Progression

**In a run**

| Wave | New element |
|---|---|
| 1 | Large debris only (3 pieces) |
| 2 | 4 large |
| 3 | Medium debris also spawns directly |
| 4 | Faster spawns: the gap between pieces drops from 4 s to 3 s |
| 5 | **Shards:** small, fast debris (160 px/s), telegraphed by a 0.5 s flash at the edge where it will enter |
| 8 | **Magnets:** large debris that pull nearby scrap toward themselves |
| 9 and up | Every wave adds 1 large piece and cuts the spawn gap by 5%, down to a floor of 1.2 s |

A wave clears when no debris is left. Then there's a 2 s break. A wave with no hull lost pays a bonus of 500 times the wave number.

**Across runs:** a local best score only (see pillar 3). Daily seeds arrive in M2.

**Difficulty targets**

- A first-time player's median run is 2.5 to 4 minutes (reaching wave 4 or 5).
- A skilled player's median run is over 10 minutes, with the score still climbing.
- Every hull hit has a cause the player can see coming: no debris that enters from the edge can reach the station in less than 1.5 s. (Pieces created by a split are the player's own doing.)

## 6. Content list

| ID | Type | Description | Variants | Milestone |
|---|---|---|---|---|
| `sprite.drone` | Sprite | The player's drone, on the ring | idle, fire, hit | M1 |
| `sprite.station` | Sprite | The station at the center | hull 3, 2, 1, destroyed | M1 |
| `sprite.debris.large` | Sprite | Large debris, radius 28 px, 40 px/s inward | 3 shapes | M1 |
| `sprite.debris.medium` | Sprite | Medium debris, radius 18 px, 60 px/s | 3 shapes | M1 |
| `sprite.debris.small` | Sprite | Small debris, radius 10 px, 85 px/s | 3 shapes | M1 |
| `sprite.debris.shard` | Sprite | Fast small debris, 160 px/s | 1 | M2 |
| `sprite.debris.magnet` | Sprite | Large debris that pulls scrap | 1 | M2 |
| `sprite.scrap` | Sprite | Dropped by every destroyed piece; drifts inward at 30 px/s | 1 | M1 |
| `sprite.shot` | Sprite | The drone's shot | 1 | M1 |
| `fx.pulse` | Effect | The Pulse ring | 1 | M1 |
| `sfx.shoot`, `sfx.hit.large`, `sfx.hit.small`, `sfx.split`, `sfx.scrap`, `sfx.pulse`, `sfx.hull`, `sfx.gameover` | Sound | One per action | 2 to 3 variations each | M1 |
| `music.run` | Music | One loop for the run | 1 | M3 |
| `screen.title`, `screen.game`, `screen.pause`, `screen.gameover` | Screen | Title, play, pause, and game over (score and best) | 1 each | M1 |

**Scoring:** small 100, medium 50, large 20 (smaller is harder to hit). A combo multiplier rises one step for every 10 hits in a row, from x1 to x4. A shot that leaves the screen without hitting anything resets it to x1. Pulse kills score half and don't count toward the combo.

**Pulse:** 10 scrap charges one Pulse (only one can be stored). It sends a ring out from the station to a radius of 220 px over 0.3 s. It destroys every small and medium piece inside the ring and pushes large debris back out 80 px.

**Hull:** 3 points. Any debris that touches the station costs 1 and is destroyed. At 0, the run ends.

## 7. Art and audio direction

**Visual style:** neon vector lines on a near-black background, readable at 1280x720 and on a laptop screen. The station is cyan, the drone white, debris warm orange with a darker outline, scrap a yellow-green. Debris and shots always draw above effects.

**Audio style:** synthwave around 110 BPM. Short, punchy effects. Music at about -16 LUFS; effects peak no higher than -1 dBTP.

**Create, buy or generate, per asset type**

| Asset type | Lane | Why | Source | Review step |
|---|---|---|---|---|
| In-game sprites and effects | Generate (code-drawn vector art, written by a coding agent) | The vector look is easy to draw in code, and changes stay in the repo | The game's own drawing code | The owner approves stills from each capture |
| Graybox placeholders | Generate (code shapes) | Gameplay work never waits on art | The game's own drawing code | Replaced or approved by ID before release |
| Key art, store capsule, trailer thumbnail | Create (commissioned artist) | Players judge the game by these | An artist, credited by name | The owner approves the final |
| Trailer | Create (real gameplay capture, edited by the owner) | Must show the real game | Captures from the game | The owner approves |
| Music | Buy (licensed track from an indie composer) | One strong loop; a human composer, credited | A composer's store, license recorded | License read and recorded before purchase |
| Sound effects | Buy (licensed effects pack) | Commodity sounds; a pack is faster and consistent | A licensed pack | License read and recorded |
| UI font | Buy or free (Open Font License) | Commodity | A font under the SIL Open Font License | License recorded |

**Licenses:** every bought asset gets a row in `docs/ASSETS.md`: the source, the license, where its terms live, and whether it covers web and PC.

**AI disclosure plan:** on the store pages and the credits screen: "The game's code and its in-game vector art were written with AI coding agents, under my direction. No image or audio generation models were used. Key art by [artist]. Music by [composer], licensed." The wording is updated whenever an asset changes lanes.

## 8. Technical design

**Engine and version:** Godot 4, GDScript with static types, exact version pinned in `.godot-version`. Godot runs headless from the command line, so agents can build, test and export without the editor.

**Architecture rules**

1. **Simulation is separate from presentation.** `src/sim/` holds the rules: plain classes that never touch nodes, rendering, audio or assets. The sim ticks once per physics tick at a fixed 60 Hz and emits events (`debris_split`, `scrap_collected`, `hull_hit`, `pulse_fired`). `src/view/` listens, draws, and plays sound.
2. **Deterministic simulation.** One seeded random number generator, owned by the sim. No unseeded randomness and no frame-time-dependent logic in the sim. The same seed plus the same input recording (one input mask per tick) gives an identical run and an identical final state hash.
3. **Assets by logical ID.** Code asks the `Assets` service for `sprite.debris.large`, never for a file path. `assets/manifest.json` maps each ID to a placeholder recipe and, once it exists, a final file. A build writes a missing-asset report listing every ID still on a placeholder.
4. **Data-driven tuning.** Wave tables and every number in sections 4 to 6 live in `data/tuning.json` and `data/waves.json`. Tuning is a data edit.
5. **Hitboxes live in the data,** never derived from sprites, so new art can't change difficulty.
6. **Pool everything** spawned during play: shots, debris, scrap and effects.

**Saves and settings:** `user://save.json` holds the best score and settings. Writes are atomic (write a temporary file, then rename). A missing or corrupted file loads as defaults, logs one warning, and never crashes the game.

**Test hooks:** debug builds expose a read-only state readout to the web page through Godot's JavaScriptBridge (`window.__orbit.read()`: state, wave, score, hull, scrap, combo, debris count, seed), and accept `?seed=` to start a seeded run. Release exports don't include either, and `tools/check_release.sh` fails the build if the hook's marker string is found in the release export.

**Commands**

```bash
godot --headless --path . --import      # import assets after any change in assets/
tools/run_tests.sh                       # every unit test, headless, real exit code
tools/replay.sh replays/                 # run each recorded replay, compare its final state hash
tools/export_web.sh debug|release        # web export into build/web-debug or build/web
tools/serve_web.sh build/web-debug       # serve the web export locally for UAT
tools/check_release.sh build/web         # fails if a test hook reached the release export
```

**Performance budget:** 60 fps in a current desktop browser on a mid-range laptop; 95% of frames under 16.7 ms with 40 pieces of debris on screen. Web download under 30 MB.

## 9. Milestones

| # | Milestone | Deliverable | Exit gate | PRD |
|---|---|---|---|---|
| M0 | Graybox | Orbit, fire, large debris only, code shapes | The owner plays it and wants to keep going (passed 2026-12-03) | (none: a one-week spike) |
| M1 | Vertical slice | Waves 1 to 4, splitting, scrap, Pulse, hull, score, game over and restart, all sounds, web export | Every acceptance criterion passes; owner playtest signed off | [EXAMPLE_PRD_vertical_slice.md](EXAMPLE_PRD_vertical_slice.md) |
| M2 | Content | Shards, magnets, waves to 15, daily seed | Bot runs hit the difficulty targets; owner playtest | docs/prd/M2-content.md |
| M3 | Polish | Final music, effects pass, store art, accessibility settings | Missing-asset report empty; owner playtest | docs/prd/M3-polish.md |
| M4 | Release | itch.io web release, then Steam | Release checklist, disclosure text approved | docs/prd/M4-release.md |

## 10. Decision log

| ID | Date | Decision | Why | Decided by | Supersedes |
|---|---|---|---|---|---|
| D-1 | 2026-12-01 | Godot 4, GDScript, web export first | Free, runs headless from the command line for the agent loop, and a web build is the easiest to share and to test in a browser | Owner | none |
| D-2 | 2026-12-01 | The drone fires straight outward; no free aim | One-stick play, and it reads at a glance | Owner | none |
| D-3 | 2026-12-02 | The Pulse destroys all debris inside its ring | First version, for the graybox | Owner | none. Superseded by D-6 |
| D-4 | 2026-12-03 | Scrap drifts inward and has to be touched; no auto-collect | M0 playtest: with auto-collect, the drone never had a reason to move toward danger | Owner | none |
| D-5 | 2026-12-03 | A missed shot resets the combo to x1 | Makes auto-fire a choice with a cost (pillar 3) | Owner | none |
| D-6 | 2026-12-04 | The Pulse destroys small and medium debris and pushes large debris back 80 px | M0 playtest: the Pulse cleared whole waves, so players saved it and stopped shooting | Owner | D-3 |
| D-7 | 2026-12-06 | Combo steps every 10 hits (was 8 in the graybox) | x4 came too early to feel earned | Project manager agent (delegated tuning); owner confirms in the M1 playtest | none |

## 11. Open questions

| Question | Options | Who decides | Needed by |
|---|---|---|---|
| Should a hull hit also reset the combo? | Yes (harsher) / No | Owner, after the M1 playtest | M2 |
| One music loop, or stems that layer in as the combo rises? | One loop / Stems | Owner | M3 |
| Gamepad rumble on hull hits? | On by default / Off by default / None | Owner | M3 |
