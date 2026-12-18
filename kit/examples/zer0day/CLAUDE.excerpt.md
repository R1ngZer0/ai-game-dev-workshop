# CLAUDE.md: ZER0 DAY (excerpt)

> Excerpt from ZER0 DAY: Cyber Defense's repository, shared with permission; lightly edited to remove internal names (agent names are replaced with their roles), with number ranges and dashes rewritten to match this repo's style. This is the instructions file every coding agent on the project reads at the start of each session. Sections marked *[omitted]* were cut for length.

Four-game cybersecurity arcade cabinet built in Godot 4, developed entirely by Claude.
**`DESIGN.md` is the source of truth for all game design.** Read the relevant section before
working on any game, and update it when a design decision changes. Don't invent mechanics
that aren't in it; propose them to the project manager agent first. Clint handed game calls to the
project manager agent on 2026-11-15: "You make the calls that keep the game dev going and that improve the game... I
only want to make visual decisions and/or critical decisions." So new mechanics and design
questions go to the project manager agent; note each new mechanic in `DESIGN.md` as decided by the
project manager agent, and put it on the cabinet-playtest list if it is something Clint should feel.
Visual choices still go to Clint, with stills.

## Hardware and target

**Status (2026-11-07): the games are built before the cabinet.** The cabinet still has to be
fabricated, and the mini PC comes later.
- **Development machines:** Macs (macOS, Apple Silicon), with keyboard
  input. Run, test and capture on macOS.
- **Target:** a Linux x86_64 export for the mini PC, built once it's available. Keep the
  "Linux" export preset working throughout, so the switch is a build, not a port.
- **Mac performance is not cabinet performance.** macOS renders through Metal on Apple GPUs, and
  the cabinet runs Vulkan on a Radeon iGPU. Use the Mac perf overlay to catch regressions only.
- M0 (the hardware spike) waits until the mini PC exists. Anything that must be measured on the
  cabinet (frame times, encoder, rotation, latency, kiosk) is recorded as **pending on
  hardware**, never claimed.

- Cabinet: x86 mini PC (Ryzen 7, Radeon 780M-class iGPU, dual-channel RAM), Ubuntu 24.04 LTS.
- Display: portrait **1080×1920**, 60 fps locked. 48 px safe margin on all sides.
- Controls: one 8-way stick, buttons A / B / C, 1P, 2P. USB encoder appears as a gamepad.
  Keyboard mirrors every input for development.
- Renderer: **Forward+**. Frame budget target is **≤ 10 ms** at peak load.

## Stack

- Godot 4.x stable. The exact version is pinned in `.godot-version`; never upgrade without asking.
- GDScript only, statically typed (`var x: int`, typed function signatures).
- Tests: gdUnit4.
- Everything (scenes, resources, data) stays text-based. No binary resources committed except assets.

## Repo layout

```
DESIGN.md                design doc (source of truth)
project.godot
src/
  shell/                 boot, game select, attract loop, initials entry, operator menu
  services/              autoloads: Input, Asset, FX, Audio, Score, Session, Attract, Settings, Telemetry
  games/
    packet_storm/        sim/  view/  data/
    packet_storm_ics/    sim/  view/  data/
    lateral/             sim/  view/  bot/  data/
    threat_hunter/       sim/  view/  data/
  fx/                    shaders, particle presets, effect scenes
  audio/                 bus layout, music state machine, beat clock
assets/
  placeholder/<game>/    coded/generated placeholder assets
  final/<game>/          Clint's delivered art and audio (never edit, only reference)
  manifests/<game>.json  logical asset ID → asset mapping
tests/                   gdUnit4 suites, mirroring src/
tools/
  sim/                   headless bot runner + balance reports
  capture/               Movie Maker capture scenes
  asset_report/          missing-asset report generator
  audio/                 bake_sfx.py bakes every sound's recipe to assets/final/<game>/sfx (run after changing a recipe)
build/                   export output (gitignored)
```

Game prefixes for IDs and files: `ps`, `psi`, `lat`, `th`, `sys`.

## Non-negotiable architecture rules

1. **Sim and presentation are separate.** `sim/` code never touches nodes, rendering, audio or
   assets. It ticks at a fixed 60 Hz with a seeded RNG and emits events
   (`packet_blocked`, `false_positive`, `boss_part_destroyed`, …). `view/` code listens and
   draws, plays effects and plays sound.
2. **Deterministic.** Same seed + same input stream = identical run. No `randf()` outside the
   seeded RNG, and no frame-time-dependent logic in the sim. Determinism tests must pass.
   Sim code avoids trig and transcendental functions (the purity test enforces it). Even so,
   **bot demos for the cabinet are recorded on the cabinet build and validated by hash**:
   engine C++ can round differently on ARM (the Macs) and x86 (FMA), so a Mac recording is
   not trusted to replay on the cabinet.
   **One sim clock:** a game's sim steps exactly once per physics tick (`SimRunner`, in
   `_physics_process`), after `InputService` samples that tick's mask (physics priority -100).
   Never step a sim from `_process` or several times per frame: a recording is one mask per
   physics tick, and its length must equal the sim's tick count (tested).
3. **No asset paths in code.** Request everything through `AssetService` by logical ID
   (`ps.packet.malware`). Every ID needs a placeholder, and final assets override per ID.
4. **Hitboxes live in gameplay data, never derived from sprites.** New art must not change difficulty.
5. **Data-driven content.** Waves, enemies, stages, scoring values and rules live in `data/`
   (JSON or .tres). Tuning is a data edit, not a code edit.
6. **Pool everything** used during gameplay: projectiles, enemies, particles, effects and pop-ups.
   No `instantiate()` or `queue_free()` in hot paths.
7. **Readability over spectacle.** Hostiles and bullets draw above effects and keep their outline
   rule; follow the color language in DESIGN.md.
8. **Photosensitivity:** no more than 3 full-screen flashes per second, and respect the
   "reduced flash" setting.
9. **One button grammar:** A = primary, B = tactical, C = special/limited. Global combos
   (1P+2P hold 3 s = quit to select; 1P+2P+C hold 5 s on select = operator menu) are handled
   only in `InputService`.

## Commands

```bash
# Import assets (run after adding or changing anything in assets/; Godot 4.3+)
godot --headless --path . --import

# Unit tests (headless; checks the Godot version against .godot-version; real exit code)
tools/run_tests.sh                 # GODOT_BIN defaults to ~/Applications/Godot.app on macOS

# Bot balance sims (args after -- are read via OS.get_cmdline_user_args())
godot --headless --path . res://tools/sim/bot_runner.tscn -- --game=ps --runs=1000 --seed=1
# (Lateral's run and capture commands are omitted here)

# Visual capture at the cabinet's 1080x1920 (Movie Maker; needs a display, not --headless)
tools/capture.sh res://tools/capture/ps_boss_lockbyte.tscn out/capture/lockbyte 600
tools/capture.sh res://tools/capture/ps_view_tour.tscn -   # Packet Storm view stills -> out/capture/ps_view

# Play Packet Storm on its own (keyboard or any pad); --wave= starts later, --bot= lets a bot play
godot --path . res://src/games/packet_storm/ps_game.tscn -- --seed=1 --wave=1

# Music candidates: render them, then turn the WAVs into loudness-matched OGG (needs soundfile, numpy).
# The first takes another candidates file after --; --m4a also writes M4A (macOS only: afconvert),
# which is what goes to a phone
godot --headless --path . -s res://tools/audio/render_candidates.gd [-- res://tools/audio/candidates/<file>.json]
python3 tools/audio/to_ogg.py out/audio/candidates [--m4a]
# Prove a synth change left the existing music bit-identical: run before and after, and diff.
# It prints one line per stem (88 for ps th): check the count, Godot exits 0 even if the script is missing
godot --headless --path . -s res://tools/audio/stem_hashes.gd -- ps th

# Missing-asset report
godot --headless --path . res://tools/asset_report/report.tscn

# Export
godot --headless --path . --export-release "Linux" build/zer0day.x86_64
```

## How to verify work

- Run the relevant tests, plus the determinism test, after every sim change.
- **Look at your visual work.** For any effect, transition, boss or UI change, capture frames and
  view them before calling it done.
- After gameplay or balance changes, run bot sims and compare against the balance targets in
  DESIGN.md (median first-time run 2.5 to 4 min; skilled 10+ min; no single death cause over 40%
  in a wave).
- Check the perf overlay log on the cabinet. A p99 frame time over 10 ms is a regression to fix
  before moving on.
- Never mark a milestone done until its exit gate in DESIGN.md is met. Report gate results
  with the actual numbers.

## Working with Clint

- Direct and efficient. Recommend one option and give honest trade-offs.
- State side effects before changing any system, BIOS or OS setting.
- Don't guess about Godot APIs or hardware behavior. Check the docs (Context7 or the official
  Godot docs) or test it.
- Game feel needs human playtests. At each milestone gate, list exactly what Clint should
  play and what to look for.

## Deployment notes

- Once the cabinet exists, Claude Code may run on it during development. **Before public use:** remove or lock
  down Claude Code, enable the kiosk service, and enable overlayroot (read-only root).
- Scores and settings live on the separate writable partition. Use atomic writes
  (temp file + rename) and keep a rolling backup.
- The kiosk systemd service auto-starts the launcher and restarts it on crash.
- **Display refresh:** run the monitor at **60 Hz or 120 Hz**, never 144 Hz. The game is locked at 60 fps, and 144 isn't a whole multiple, so it judders.
- **Panel:** prefer a native 1920×1080 panel used in portrait (exactly 1080×1920). A 1440p panel costs about 1.8× the pixels on integrated graphics.

*[omitted: the prototype hardware note]*

## Team

- **Clint:** owner. Makes the visual and the critical decisions, and playtests at each gate (game calls are the project manager agent's since 2026-11-15, as above).
- **The project manager agent:** PM and DevOps. Owns the repo, the milestone gates, merges and builds.
- **The builder agent:** developer.

Work goes in through PRs to `main`, and the project manager agent merges.

*[omitted: the current-milestone status]*

## Art direction

The art direction for every game, with a proposed look for each asset, is `docs/art/ART_BRIEF.html` (README beside it). When art or asset IDs change, update its sources in `docs/art/src/` and regenerate, so the brief and the manifests don't drift apart.

Every generated music track, in use or kept for later, is listed in `docs/audio/MUSIC_LIBRARY.md` (recipe file and id, tempo, key, current use, Clint's intended use). Clint wants every track kept, so never delete a candidate's recipe; when a track is added, picked or moved, update that file in the same change (a test checks that every track has a row and that the row's tempo, key, style and seed match its recipe; what a track is used for, Clint's intended use and which track his words sit beside are not checked, so verify those by hand; his five quoted passages themselves are checked word for word).
