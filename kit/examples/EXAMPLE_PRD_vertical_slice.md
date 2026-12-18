# PRD: M1, Vertical slice (Orbit Janitor)

> **This is an example.** It's the vertical-slice PRD for the made-up game in [EXAMPLE_GDD.md](EXAMPLE_GDD.md), written from the [PRD template](../templates/PRD_TEMPLATE.md). The acceptance criteria are real checks: each one passes or fails, and says how it's verified.

| | |
|---|---|
| **Milestone** | M1: Vertical slice |
| **Owner** | Example Owner |
| **Status** | Approved |
| **GDD sections** | 3 (core loop), 4 (controls and feel), 5 (waves 1 to 4), 6 (content and scoring), 8 (technical design) |
| **Last updated** | 2026-12-06 |

## 1. Goal

Prove the whole game on one thin slice: a player can open the web build, play waves 1 to 4 with the full core loop (orbit, fire, split, scrap, Pulse, hull), reach game over, and restart, with placeholder art loaded by logical ID and every sound in place. It serves pillar 2 (short runs, one more try): if this slice isn't fun to replay, nothing later fixes that.

## 2. Scope

**In scope**

- Orbit, fire and auto-fire, at the GDD section 4 values
- Large, medium and small debris, with splitting (GDD section 6)
- Scrap drops, collection, and the Pulse (decision D-6)
- Hull, game over, and restart
- Waves 1 to 4 from `data/waves.json`
- Score, the combo multiplier, and a best score saved locally
- Code-drawn placeholder art for every M1 ID in the content list, loaded through the manifest
- Every M1 sound effect (placeholder sounds are fine)
- Keyboard and gamepad input
- A debug web export with the test hook, and a release web export without it
- Seeded replays and the replay runner

**Out of scope** (on purpose, for this milestone)

- Shards, magnets, and waves 5 and up (M2)
- The daily seed (M2)
- Music, final store art, the trailer (M3)
- The settings screen and key remapping (M3); the reduced-flash setting is M3 too
- Steam build and achievements (M4)

## 3. User stories

- As a first-time player, I understand what to do within 10 seconds of my first run, without a tutorial.
- As a player, I can restart instantly after game over, so I take one more run.
- As a player using a gamepad, I can play the whole slice without touching the keyboard.
- As the owner, I can play the slice in a browser from a link, so I can judge the feel.
- As the owner, I can replay any run from its seed and input file, so any bug report is reproducible.

## 4. Acceptance criteria

| ID | Criterion (pass when...) | Method | Test or evidence |
|---|---|---|---|
| AC-1 | From a standstill, holding Right reaches full speed within 0.08 s; at full speed, 1.6 s of holding moves the drone 360 degrees, plus or minus 5. | Unit | `test_orbit.gd::test_full_ring_time` |
| AC-2 | A single tap of Left or Right (1 tick) moves the drone at least 8 degrees. | Unit | `test_orbit.gd::test_tap_minimum` |
| AC-3 | Holding Fire produces exactly 6 shots in 60 ticks, never more than 4 in flight; a tap fires on the next tick. | Unit | `test_fire.gd` |
| AC-4 | A shot hitting large debris removes it and spawns exactly 2 medium pieces on the same tick; medium spawns 2 small; small spawns none. | Unit | `test_debris.gd::test_split_chain` |
| AC-5 | Every destroyed piece drops exactly 1 scrap; the drone collects scrap it touches; 10 scrap charges the Pulse, and the count stops at 10. | Unit | `test_scrap.gd` |
| AC-6 | Firing the Pulse destroys every small and medium piece within 220 px of the station, pushes every large piece out 80 px, sets scrap to 0, and scores Pulse kills at half points with no combo progress. | Unit | `test_pulse.gd` |
| AC-7 | Debris touching the station costs 1 hull and is destroyed; at 0 hull the sim emits `game_over` on that tick, and the game-over screen shows the score and the best score within 1 s. | Unit and UAT | `test_hull.gd`; UAT screenshot `ac7-gameover.png` |
| AC-8 | Scores match GDD section 6: small 100, medium 50, large 20; the combo rises a step every 10 hits in a row up to x4, and resets to x1 when a shot leaves the screen without a hit. | Unit | `test_score.gd` |
| AC-9 | Waves 1 to 4 spawn the counts and gaps in `data/waves.json`; a wave clears when no debris is left; a wave with no hull lost pays 500 times the wave number. | Unit | `test_waves.gd` |
| AC-10 | Every piece of debris that enters from the edge is on screen for at least 1.5 s before it can reach the station. (Pieces created by a split are exempt: the player caused them.) | Unit (checked across 200 seeded runs) | `test_waves.gd::test_fair_warning` |
| AC-11 | The same seed and the same input recording give the same final state hash on 3 runs in a row, for each of the 5 replays in `replays/`. | Replay | `tools/replay.sh replays/` output |
| AC-12 | A planted bug in the split rule (large spawns 1 medium instead of 2) makes AC-4's test and at least one replay fail; with the bug removed, both pass. | Review (mutation check) | The reviewer's report, with both runs |
| AC-13 | No gameplay code contains an asset file path: every sprite and sound is requested by logical ID, and every M1 ID in GDD section 6 is in `assets/manifest.json`. | Unit | `test_manifest.gd` (scans `src/` for `res://assets/` paths) |
| AC-14 | The debug web export loads in Chromium through Playwright and reaches the title screen within 10 s, with no errors in the console. | UAT | `ac14-title.png`; console log |
| AC-15 | In the debug web export, `?seed=1234` starts a run with seed 1234, and `window.__orbit.read()` reports state, wave, score, hull, scrap and combo matching the screen; reading it 100 times changes nothing. | UAT | UAT report table |
| AC-16 | In the release web export, `window.__orbit` is undefined, `?seed=` is ignored, and `tools/check_release.sh` passes; on the debug export, the same script fails. | UAT and Review | UAT report; both script outputs |
| AC-17 | From the game-over screen, Enter starts a new run in under 1 s, with score 0, hull 3, scrap 0 and wave 1. | UAT | `ac17-restart.png` and the readout before and after |
| AC-18 | A corrupted `save.json` (random bytes) loads as defaults, logs one warning, and the game starts normally; the best score is written atomically (temporary file, then rename). | Unit and Review | `test_save.gd`; the reviewer's note |
| AC-19 | With 40 pieces of debris on screen for 60 s (seeded stress replay), 95% of frames are under 16.7 ms in the desktop debug build. | Replay | `tools/replay.sh --perf replays/stress.json` output |
| AC-20 | The whole slice can be played with a gamepad alone: orbit, fire, Pulse, pause and restart. | UAT (gamepad emulated through the input map) and Playtest | UAT report; owner's answer |
| AC-21 | The owner plays at least 5 runs and answers the playtest questions in section 5; every "no" is filed as an issue with acceptance criteria. | Playtest | The playtest notes and the issues filed from them |

## 5. Test plan

**Deterministic tests (the builder runs them; CI runs them on every pull request)**

- Unit tests for AC-1 to AC-10, AC-13 and AC-18, run headless with `tools/run_tests.sh`.
- Seeded replays for AC-11 and AC-19: five recorded runs (seeds 1, 2, 3, 42 and 1234, each 90 s of recorded input), plus the stress replay. Each stores its final state hash, score, wave and tick count.
- A mutation check for AC-12, run by the reviewer agent, not the builder.

**UAT (run by a UAT agent with the `uat-browser` skill, not the builder)**

- AC-7, AC-14 to AC-17 and AC-20, played in Chromium through Playwright against `build/web-debug` (and `build/web` for AC-16).
- Real key presses with real hold durations; state read through `window.__orbit.read()`; a screenshot per criterion.
- Output: `uat/M1/report.md` with a pass and fail table, the screenshots, and the console log.

**The owner's playtest (AC-21)**

Play at least 5 runs on the debug web build, with keyboard and with a gamepad. Then answer:

1. Does orbiting feel quick enough to reach any debris, without overshooting?
2. Does destroying a large piece feel punchy?
3. Is wave 4 clearly harder than wave 1, and still fair?
4. Did you ever lose hull to something you didn't see coming?
5. Did you use the Pulse, and did it feel worth the scrap?
6. Would you start another run right now?

## 6. Tasks

| Task | Acceptance criteria | Issue |
|---|---|---|
| Sim core: fixed 60 Hz tick, seeded RNG, input recording, state hash | AC-11 | #12 |
| Orbit and fire | AC-1, AC-2, AC-3 | #13 |
| Debris and splitting | AC-4 | #14 |
| Scrap and the Pulse | AC-5, AC-6 | #15 |
| Hull, game over, restart | AC-7, AC-17 | #16 |
| Scoring and combo | AC-8 | #17 |
| Waves 1 to 4 from data | AC-9, AC-10 | #18 |
| Asset manifest, `Assets` service, placeholder art for every M1 ID | AC-13 | #19 |
| Sound effects for every M1 sound ID | (owner playtest) | #20 |
| Save file and best score | AC-18 | #21 |
| Web export, test hook, release check script | AC-14, AC-15, AC-16 | #22 |
| Replay runner and the five recorded replays, plus the stress replay | AC-11, AC-19 | #23 |
| Gamepad input map | AC-20 | #24 |

## 7. Definition of done

- [ ] AC-1 to AC-20 pass, with evidence linked in section 4.
- [ ] `tools/run_tests.sh` passes headless, and the test count didn't drop.
- [ ] The AC-12 mutation check passed, and each new rule's test has been shown to fail at least once.
- [ ] All five replays match their stored hashes, or each changed hash is explained in the pull request that changed it.
- [ ] A reviewer agent with no builder context approved every pull request.
- [ ] `uat/M1/report.md` is complete, with screenshots.
- [ ] The owner played at least 5 runs (AC-21), and the notes are filed and triaged.
- [ ] The GDD, README and CHANGELOG are updated.
- [ ] `docs/ASSETS.md` lists every sound effect's source and license.

## 8. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Replays don't match between the desktop and web builds (floating point differences) | Medium | Replay checks become unreliable across platforms | Only compare replays within one platform; record the platform with each stored hash |
| The browser blocks audio until the player clicks | High | UAT and first-time players hear nothing at first | Start audio on the first click or key press; UAT clicks the canvas first |
| Keyboard focus is on the page, not the game canvas | Medium | UAT key presses do nothing | UAT clicks the canvas before sending keys; the build focuses the canvas on load |
| Auto-fire plus the combo reset makes the game feel punishing | Medium | First runs feel bad | Owner playtest question 6; the combo rule is data, so it's a quick change |
| Splitting creates too much debris by wave 4 | Medium | Unfair hull hits | AC-10 fair-warning test; bot runs before the owner's playtest |

## 9. Changes to this PRD

| Date | Change | Why | Approved by |
|---|---|---|---|
| 2026-12-04 | Created | | Owner |
| 2026-12-04 | The Pulse pushes large debris back instead of destroying it (AC-6) | Decision D-6, from the M0 playtest | Owner |
| 2026-12-06 | Combo steps every 10 hits, not 8 (AC-8) | Decision D-7 | Owner |
