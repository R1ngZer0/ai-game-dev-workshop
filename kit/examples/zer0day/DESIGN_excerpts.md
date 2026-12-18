# ZER0 DAY: Game Design Document (excerpts)

> Excerpt from ZER0 DAY: Cyber Defense's repository, shared with permission; lightly edited to remove internal names (agent names are replaced with their roles), with number ranges and dashes rewritten to match this repo's style. Sections marked *[omitted]* were cut for length.

The cabinet is **ZER0 DAY**, subtitle **Cyber Defense** (Clint, 2026-11-14).

Nov 7, 2026 · @Clint Bodungen

## Summary

One portrait-screen cabinet, one launcher, four games, built in **Godot 4 targeting an x86 mini PC** with every visual and sound loaded through a swappable asset manifest. Code-drawn placeholders ship first; your sprites, animations, music and SFX drop in later with zero code changes.

| # | Game | Genre core | Cyber hook | Session length |
| --- | --- | --- | --- | --- |
| 1 | **Packet Storm** | Tube shooter (Tempest lineage) with a judgment layer | Block malware, pass legit traffic; false positives hurt | 3 to 12 min |
| 2 | **Packet Storm: ICS** | Same engine + live plant process panel | Availability and safety outrank everything; reads vs writes | 3 to 12 min |
| 3 | **Lateral** | Maze chase (Pac-Man lineage), you are the attacker | Compromise hosts, dodge EDR/IDS/SOC, exfil from the crown jewel | 4 to 15 min |
| 4 | **Threat Hunter** | Vertical shmup (1942/1943 lineage) | Hunt a malware air force over a network landscape | 5 to 20 min |

**Decisions locked in this doc:**

- **Engine changes from Three.js to Godot 4.** Native performance and your sprite/animation requirement flip the call (see Engine and platform).
- **Hardware: an x86 mini PC with strong integrated graphics (Ryzen 7 / Radeon 780M class), running Linux**.
- **Portrait 1080×1920**, 60 fps locked, every game designed for vertical from the start.
- **One control set**, so 2-player is **alternating turns** in all four games.
- **Same button grammar everywhere:** A = primary action, B = tactical action, C = special/limited resource. A player who learns one game knows the others' controls.
- **Every asset is referenced by logical ID**, never by file path in code. Swapping art and audio is a folder drop.
- **Audio is code-generated and final** (Clint, 2026-11-08: "I don't think I'll change anything about the music and the sound FX. I think I'll just end up providing graphic assets."). The generated music and SFX ship as the real thing. Clint supplies graphics only. (Since 2026-11-16 the sound effects and stings are baked to files from their recipes, and the build plays the files: Audio, below. The music is still generated as a game loads, from its recipe.) The announcer VO is still open.

*[omitted: Cabinet, controls and display; Engine and platform (lines 28 to 96 of the original)]*

## Architecture

One Godot project: a launcher shell, four game scenes, and a set of shared services every game uses. The core rule: **simulation and presentation are separate.** The sim decides what happens; the presentation layer decides how it looks and sounds.

**Flow:** Boot → Attract loop ⇄ Game Select → Game → Initials entry → Game Select. Thirty idle seconds on any menu returns to Attract.

**Shared services (Godot autoloads)**

| Service | Responsibility |
| --- | --- |
| InputService | Encoder mapping, remaps, global combos, 4-way resolution with pre-turn buffer, input recording |
| AssetService | Resolves logical asset IDs to placeholder or final assets via the manifest (see Asset pipeline) |
| FXService | Pooled particle presets, screen shake, hit-stop, flashes, shockwaves, post-effect stack, quality tier |
| AudioService | Buses, adaptive music stems, beat clock, beat-quantized SFX, ducking, voice limits |
| ScoreService | Per-game top-10 tables, initials entry, persistence to the writable partition |
| SessionService | 1P/2P alternating turns; snapshots and restores each player's full game state |
| AttractService | Records high-score runs as input streams; plays them back as demos |
| SettingsService | Operator menu: volumes, difficulty, free play/coin, effects tier, score reset |
| Telemetry | Frame times, plus play stats (runs, scores, death causes, wave reached) logged locally for balancing |

**Deterministic sim.** Each game's simulation ticks at a fixed 60 Hz with a seeded RNG and touches no rendering. It emits events (`packet_blocked`, `false_positive`, `host_compromised`, `boss_part_destroyed`…) that the presentation layer turns into sprites, effects and sound. This one decision buys four things:

1. **Bot playtesting:** headless bots play thousands of runs to tune difficulty curves.
2. **Attract-mode demos:** real high-score runs replayed from recorded inputs.
3. **Reproducible bugs:** a seed plus an input file reproduces any run exactly.
4. **Clean asset swaps:** art never touches game logic.

**Data-driven content.** Wave tables, enemy definitions, maze layouts, stage scripts and scoring values all live in JSON/.tres data files. Tuning means editing data, not code.

**Balance targets** (enforced by bot sims):

- First-time player median run: **2.5 to 4 minutes** (Threat Hunter: about 3 to 6 minutes on full runs, Clint's ruling of 2026-11-10).
- Skilled player: **10+ minutes**, with score still climbing.
- Every death must have a cause the player can name. Telemetry logs causes; any cause over 40% of deaths in a wave gets retuned.

**Test loop.** gdUnit4 unit tests for sim rules; nightly headless bot sims output balance reports; Movie Maker captures of scripted moments (boss deaths, combo peaks, transitions) for visual review; and a cabinet perf scene that fails the build if frame time exceeds 16.6 ms.

## Asset pipeline and skin swap

Code never references an image or sound file. It asks AssetService for a **logical ID** such as `ps.packet.malware`. A per-game manifest maps that ID to the final asset if one exists and to the coded placeholder if not. Swapping art means dropping files in and adding manifest entries; gameplay code is untouched.

**How a swap works**

1. You deliver files named per the convention below into `assets/final/<game>/`.
2. Claude adds or updates the manifest entries and rebuilds.
3. **Fallback chain is per ID:** final → placeholder. A half-finished art drop still runs; missing pieces stay coded.
4. Every build writes a **missing-asset report**: each ID still on placeholder, with its required animation states and sizes. That report is your artists' live checklist.

**Manifest entry (as the build reads it; Packet Storm's malware packet)**

The art spec and the placeholder recipe stay; final art adds a `final` block naming files under `assets/final/<game>/`.

```json
"ps.packet.malware": {
  "type": "anim",
  "size": [112, 112],
  "states": ["travel (8 loop)", "hit (4)", "death (12)"],
  "anims": ["travel"],
  "placeholder": { "shape": "shard", "color": "#ff3b5c" },
  "final": {
    "file": "packets/ps_packet_malware_still.png",
    "sheet": "packets/ps_packet_malware.png",
    "glow": "packets/ps_packet_malware_glow.png",
    "frame_size": [112, 112],
    "anims": {
      "travel": { "frames": [0, 7], "fps": 12, "loop": true },
      "hit":    { "frames": [8, 11], "fps": 24, "loop": false },
      "death":  { "frames": [12, 23], "fps": 24, "loop": false }
    }
  }
}
```

- **`sheet`** is one grid of every state's frames, cut by `frame_size` row by row; `anims` gives each state's first and last frame. `AssetService.frames(id)` returns it as a `SpriteFrames`.
- **`glow`** is the glow twin: the same frames in the same layout, drawn additively over the sprite (`AssetService.glow_frames(id)`). Optional.
- **`file`** is one still image, for everything that shows the ID as a picture: the rule bar's icon, a roster, an effect that shatters or dissolves it (`AssetService.texture(id)`). A sprite or texture ID has only this.
  - **A single image may have a glow twin too:** `glow` beside `file`, with no `sheet`. `AssetService.glow_texture(id)` gives it (a lane floor, a shard).
  - **An ID with two pictures and no animation** (a HUD pip on and off, a Quarantine token banked and empty) is a `sheet` of two one-frame states named for them; `file` is the first.
  - **A background's three layers** are a `sheet` of three one-frame states, `far`, `mid` and `beat`, with no glow twin; `file` is the flattened picture.
- A sound ID lists `files`.

*[omitted: about 70 lines on how each game plays its final art, state by state (lines 181 to 251 of the original)]*

**The visual contract per entity.** Each entity has a fixed list of animation states (spawn, idle/travel, hit, death, plus specials) and named anchor points (muzzle, weak points, exhaust). **Hitboxes live in gameplay data, not in the art,** so new art can never change difficulty.

**Art specs**

| Item | Spec |
| --- | --- |
| Format | PNG RGBA sprite sheets; Aseprite JSON or TexturePacker (Godot exporter) data accepted |
| Resolution | Author at final on-screen size for 1080×1920 (sizes per entity in Asset request lists); keep 2× masters on your side |
| Glow layer | Optional `_glow` sheet, same frames in the same layout, drawn additively over the sprite. **Strongly recommended:** it gives artist-controlled bloom that stays cheap even at full effects |
| Normal maps | Optional `_n` sheet for 2D lighting (Lateral nodes, Threat Hunter terrain and bosses) |
| Frame rates | 12 fps for loops; 24 fps for hits, explosions and transitions |
| Atlas limit | 4096×4096 max per sheet |
| Texture budget | \~400 MB GPU memory per game, so a game loads only its own atlases |
| Select-screen previews | Ogg Theora (.ogv) loops, 540×960, 10 to 15 s (Godot's built-in video player plays Theora) |

**Audio specs**

| Item | Spec |
| --- | --- |
| SFX | WAV, 48 kHz, 16-bit, mono unless spatial; 2 to 4 variations per frequent sound (`_01`…`_04`) |
| Music | OGG Vorbis, 48 kHz stereo, delivered as **stems**: same BPM, same bar length, sample-accurate loop points; BPM and bars noted per track |
| Stingers | WAV; wave clear, boss intro, game over, new high score, extra life |
| Announcer VO | WAV, dry (no reverb baked in; the engine adds it) |
| Loudness | Music around −16 LUFS integrated; SFX peaks no higher than −1 dBTP |

**Naming convention:** `<game>_<entity>_<variant>_<state>.<ext>`, e.g. `ps_packet_malware_travel.png`, `lat_edr_sentinel_chase.png`, `th_sfx_explosion_large_03.wav`. Game prefixes: `ps`, `psi`, `lat`, `th`, `sys` (shared/launcher).

- **Skin toggle** in the operator menu flips placeholder/final live for side-by-side comparison.
- **Art status** in the operator menu (Visual): how many of each manifest's graphics are on final art, and any final file a manifest names that is not there. The full list of what is still on placeholder is the missing-asset report, `out/asset_report.md` (`godot --headless --path . res://tools/asset_report/report.tscn`).

Placeholders are still built properly: shader-drawn shapes with the full effects stack, so tuning and playtesting never wait on art.

*[omitted: the effects bible, the audio system, scoring and attract mode, and the game select screen (lines 292 to 482 of the original)]*

## Packet Storm

**You are the firewall.** Packets race down glowing network lanes toward you. Block the malicious ones and let legit traffic through: miss a threat and you're breached, block good traffic and you take down your own network. The game is learned in 10 seconds ("red bad") and mastered over months (reading rules, depth, timing and restraint at speed).

### Playfield

- Lanes run from a **vanishing point at about y = 420** (upper third) down to a **rim near y = 1600**. Portrait gives the lanes a long, readable run.
- The player is a glowing firewall emitter on the rim. **Stick left/right** moves lane to lane: a tap moves one lane, holding moves at about 11 lanes/s.
- **Sector geometries:** Fan (8 lanes, open), Wide Fan (12), V-Split (12, two fans meeting), Ring (closed ellipse, 12 or 16 lanes; the player circles the rim), Staircase (stepped open shape), Hourglass (a ring pinched at the middle).

### Controls

- **A: Block.** Fires a rule bolt up your lane; max 4 in flight. Tapping reaches about 10 shots/s. **Holding A autofires at 6/s,** which is convenient but blocks everything in the lane, legit traffic included. That trade-off is deliberate.
- **B: Scan.** A sonar pulse up your lane and both neighbors. It reveals encrypted packets and zero-days, and slows packets in those lanes by 20% for 1 s. Cooldown 0.8 s.
- **C: Quarantine.** Destroys every malicious packet on screen and never touches legit traffic. 1 per wave; bank up to 3; earn an extra one each time you reach combo ×8.

**Spinner (knob) support** (Clint, 2026-11-08: "add knob support in Packet Storm like Tempest"; the panel has room for it):
- An optional **rotary spinner** moves the emitter around the rim, as in Tempest. One detent-sized turn is about one lane (data), and fast spins cross many lanes. The stick still works, and the two can be used together.
- **Determinism:** the spinner's per-tick delta is recorded in the input stream alongside the button mask, so replays and demos stay exact. The recording format gains a signed delta per tick.

*[omitted: four more spinner and hit-stop rulings (lines 504 to 508 of the original)]*

### Packets

| Packet | Look | Behavior | Correct call | Base points |
| --- | --- | --- | --- | --- |
| Legit | Cyan rounded capsule | Travels straight | **Let it pass** | 10 (+1% Uptime) |
| Malware | Red spiked shard | Travels straight | Block | 100 |
| Encrypted | Gray, padlock glyph | Hidden until scanned; resolves to legit or malware | Scan, then decide | 150; **×2 if blocked unscanned and it was malware** |
| Fragmenter | Large red cluster | Splits into 3 fast fragments into neighboring lanes when blocked | Block, then clean up | 150 + 50 per fragment |
| Polymorphic | Flickers red/cyan on the beat | Only malicious while red | Block **while red** | 300 |
| Exfil | Purple comet, moving *outward* | Spawns at the rim (1 s rim glow warning) and flees toward the core | Block before it escapes | 400 |
| Botnet swarm | 6 tiny red motes in one lane | Arrives as a tight burst | Block all 6 | 25 each; +500 for a clean sweep |
| Zero-day | Faint heat-shimmer outline | Near-invisible until scanned | Scan, block | 1,000 |

### Firewall rules: the mastery layer

Each wave opens with a **RULE UPDATE** banner (decrypt-text effect, 2 s). The active rules stay visible as icons in a rule bar at the top of the playfield. Rule types unlock gradually, and no more than 2 are active at once:

1. **Color rule** (waves 1 to 3): red = malicious.
2. **Port rules** (wave 4+): some lanes are **CLOSED**, with a red-tinted lane floor. *Everything* in a closed lane must be blocked, cyan included.
3. **Signature rules** (wave 8+): packets carry a glyph (◆ ▲ ● ■). "BLOCK ▲" makes triangle packets malicious this wave even when cyan, like a fresh IOC. **A glyph is only there where a rule can change the verdict (Clint, 2026-11-12):** legit, malware and polymorphic packets carry one, and encrypted packets and zero-days show theirs once scanned. The fragmenter, its fragments, botnet drones, PHANTOM's dormant implants and exfil packets carry none: they are always hostile, no BLOCK or ALLOW rule matches them, and their art alone says what to do. An implant that wakes is a zero-day from then on, and gets a zero-day's glyph as it wakes. Boss parts are as they were (PHANTOM's real body shows its glyph under scan).
4. **Allowlist exceptions** (wave 14+): e.g. "ALLOW ◆ ON PORT 3" overrides a closed lane for one signature.
5. **Hot patch** (sector 3+): a rule changes mid-wave with a 2 s warning siren.

### Meters and failure

- **Integrity: 3 pips.** A breach (malware or zero-day reaching the rim, or an exfil escaping) costs 1. Extra pip at 30,000 points, then every 75,000; max 5.
- **Uptime: 100%.** A false positive costs 12%; each legit packet passed restores 1%; a wave clear restores 10%.
- **Game over** when either reaches zero. Two failure modes means two ways to play badly: trigger-happy or asleep.

### Scoring

**Points = base × depth bonus × combo multiplier.**

- **Depth bonus:** a block right at spawn is ×3, falling linearly to ×1 at the rim. Early detection pays, but deep packets are the ones you know least about.
- **Combo:** the multiplier goes up one step every 8 correct decisions, from ×1 to ×8. **Letting legit traffic pass counts as a correct decision,** so restraint builds combo. Any false positive or breach resets it to ×1.
- **Wave bonuses:** Zero False Positives +2,000 × sector; Perfect Wave (no FP, no breach) +5,000 × sector; unused Quarantine +1,000 each.
- **Warp bonus:** between waves, steer into data shards during the 4 s tunnel warp, 50 each.

### Progression

A **sector** is 5 waves plus a boss wave; waves run 45 to 75 s. Sectors 1 to 3 introduce one new idea per wave:

| Wave | New element |
| --- | --- |
| 1 | Legit vs. malware |
| 2 | Fragmenter |
| 3 | Encrypted + Scan |
| 4 | Port rules |
| 5 | **Boss: LOCKBYTE** |
| 6 | Polymorphic |
| 7 | Exfil |
| 8 | Signature rules |
| 9 | Botnet swarm |
| 10 | **Boss: HYDRA** |
| 11 | Zero-day |
| 12 to 14 | Combinations, allowlist exceptions |
| 15 | **Boss: PHANTOM** |

After wave 15 the sectors loop at **Threat Level +1**: +12% packet speed, +15% density, and one more rule complexity step. A budget-based spawn director spends "threat points" per second from data tables, so difficulty is tuned in data and validated by bot sims.

### Bosses

- **LOCKBYTE (ransomware).** A rotating padlock core sits at the vanishing point and fires encryption waves that turn lanes **dark** one by one; packets in dark lanes are visible only when scanned. Four key nodes orbit down the lanes; block each as it passes your lane to decrypt lanes. A 60 s ransom timer counts down: at zero you lose 1 Integrity and it resets.
- **HYDRA (botnet).** A C2 node with 6 lightning tethers into the lanes, each spawning swarms. Beacon pulses run down each tether; block only the ones with a **red core** (some are cyan decoys) to cut that tether. When all 6 are cut, the core is exposed.
- **PHANTOM (APT).** Invisible except for 2 s after a scan hits it. It moves between lanes, plants gray dormant implants that wake up later, and splits into decoys. Only the real one shows a signature glyph under scan.

### Signature effect moments

- **Block:** the packet shatters into glyph shards, the lane flashes along its length, and a bright spark burst comes off the rim.
- **False positive:** glitch tear across the screen, a chromatic pulse, the lane flickers dead for 0.5 s, "FALSE POSITIVE" slams in.
- **Breach:** heavy shake, a crack overlay spreads across the rim, datamosh smear, a sub-bass hit.
- **Quarantine:** a refraction shockwave climbs every lane from the rim; malware dissolves in order of distance, like a chain reaction.
- **Combo ×4 / ×8:** the rim ignites in rising energy flames; the lane floors light up to the beat.
- **Warp:** lanes stretch into streaks, chromatic smear, the camera dives into the next sector's shape.

### Audio

Darksynth around 128 BPM. Each correct decision plays the next note of the combo melody; a false positive plays a detuned crash and drops the melody back to the root.

### Mastery hooks

- Depth bonus vs. information: shoot early for points, or wait to be sure.
- Autofire convenience vs. false-positive risk.
- Scan economy: the cooldown means choosing which lanes get inspected.
- Gambling on unscanned encrypted packets for ×2.
- Banking Quarantines for bonus points vs. spending them to survive.

**2P:** alternating; turns swap when the active player loses an Integrity pip.

### Playtest notes (Clint)

- **2026-11-08, M2 slice:** "Fun game." The opening is too slow: "it feels like you are waiting a lot." Past the first couple of waves the pace "feels right and the action really settles in." **Direction:** waves 1 to 2 get busier (mostly extra legit traffic, so it isn't deadlier), with less dead time. Waves 3+ unchanged.
- **2026-11-08:** no horizontal cross bars on the lane floors ("looks too much like Guitar Hero"); lane dividers stay. Pacing: judge the builder agent's adjustments once the game is further along.
- **2026-11-08, audio:** "OMG the sound is awesome!" The combo melody "really does add something. It is a new twist on the music/melody/rhythm games and it works." Keep the notes in key with the music that's playing. **Direction:** treat the in-key combo melody as a signature feature of every game (ICS and Threat Hunter chains too), not a Packet Storm extra.

### To playtest (Packet Storm)

- **Is PHANTOM fair to find?** It is fully invisible while cloaked (Clint, 2026-11-12), so the scan is the only way to see it. If it is not fair, the fix is a longer reveal window, not a shimmer.

### Provisional rulings (the project manager agent, 2026-11-08; pending Clint's confirmation)

These gaps came up while building the M2 slice. Each value lives in data, so changing one is a data edit.

- **Sector 1 lane shape:** Fan 8.
- **Encrypted packets:** unscanned and passed resolves to its true type (malware is a breach, legit counts as a pass). Unscanned and blocked when legit is a false positive. Unscanned and blocked when malware gets the ×2.
- **Fragmenter fragments** are malware: 50 each, and a fragment that reaches the rim is a breach.
- **Port rules (wave 4+):** 2 of 8 lanes CLOSED to start; the count is per-wave data.
- **Wave end:** when the wave timer runs out, spawning stops; the wave clears once the lanes are empty.

*[omitted: the rest of the provisional rulings for the slice, and the rulings for M3 (lines 618 to 669 of the original)]*

*[omitted: the designs for Packet Storm: ICS, Lateral and Threat Hunter, and the asset request lists (lines 671 to 2333 of the original)]*

## Build plan

Build order is **hardware proof → shared shell → Packet Storm → ICS → Threat Hunter → Lateral → cabinet hardening.** Packet Storm goes first because ICS reuses most of its engine (my estimate: about 70%). Threat Hunter is the largest content load (6 stages, 6 bosses), so it goes last of the original three. Each milestone ends at a gate it must pass before the next starts. **Lateral is milestones 9 and 10:** numbered after the original plan, but built now, straight after Threat Hunter (the project manager agent, 2026-11-10). Milestones 7 and 8 wait on the final assets and the cabinet PC.

| # | Milestone | Deliverable | Exit gate |
| --- | --- | --- | --- |
| 0 | Hardware spike | Mini PC + encoder + portrait monitor; a Godot stress scene with 6,000 particles, HDR glow, distortion and 300 sprites at 1080×1920 | p99 frame time ≤ 10 ms on the cabinet PC; input latency measured |
| 1 | Shell and services | Launcher, select screen, all shared services, asset manifest, placeholder previews | Select screen running on the cabinet; input remap and scores persist across power cuts |
| 2 | Packet Storm slice | Waves 1 to 5 + LOCKBYTE, placeholder art, full effects and adaptive audio, bot sim | 5+ human playtesters; median first run 2.5 to 4 min; "one more go" rate tracked |
| 3 | Packet Storm complete | Sectors 1 to 3, loop, leaderboards, attract demos | Bot sims hit balance targets; no death cause over 40% in any wave |
| 4 | Packet Storm: ICS | Plant panel, process model, 4 sectors, 4 bosses, incident reports | Playtest: players can explain why a trip happened |
| 5 | Threat Hunter slice | Stage 1 + mid-boss + Botnet Carrier | Holds 60 fps at peak bullet density on the cabinet PC |
| 6 | Threat Hunter complete | Stages 2 to 6, loop, chain and report scoring | Balance targets met |
| 7 | Final art and audio pass | Your assets integrated, effects retuned to the final art | Missing-asset report empty; operator skin toggle shows final everywhere |
| 8 | Cabinet hardening | Kiosk boot, read-only root, crash auto-restart, log export | 48-hour soak test with the attract loop, no crash or memory growth |
| 9 | Lateral slice (L1) | Network 1 end to end: maze and movement, Alert, Dash and Stealth, gates and credentials, EDR Sentinels, zero-days, exfil, the intrusion and detection reports, view, effects, audio, bot sims | The project manager agent's review of network 1's measured sim numbers against its provisional targets (Clint's ruling, 2026-11-10: no L1 playtest) |
| 10 | Lateral complete (L2) | Networks 2 to 6, each with its new element; the loop and 2P; full-run balance | Balance targets met, then Clint's Lateral playtest (the first; it rules on network 1's targets too) |

**Art can start now, in this order:** the Packet Storm packet set and player emitter, then the shared launcher pieces, then ICS plant panels, then Threat Hunter. Art and audio integrate continuously from milestone 2; milestone 7 is the final pass.

## Risks and open questions

With a mini PC, raw performance drops from top risk to a check; readability and balance once final art lands are now the biggest risks. Milestone 0 still confirms frame times on the actual box.

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Cabinet PC can't hold 60 fps with final art and effects | Stutter kills arcade feel | M0 stress test; effects tiers; artist `_glow` sheets instead of heavy post; texture budget per game |
| OS display rotation costs frames | Frame drops in portrait | In-engine rotation fallback |
| Input-to-photon latency (compositor + monitor) | Mushy controls | Monitor with a game/low-latency mode; measure end-to-end in M0; target under 50 ms |
| Final art hurts readability | Unfair deaths | Color language and outline rules in the art brief; Asset Viewer review on the cabinet |
| Packet Storm rules overwhelm new players | Short first runs, no return | One new idea per wave; human playtests at M2 gate |
| Disk corruption from power cuts | Dead cabinet | Read-only root; scores on a separate partition with atomic writes |
| Weak cabinet audio | Flat feel | Amp + real cabinet speakers; USB DAC if the onboard output is noisy |

**Open questions**

- [ ] Name for the collection / cabinet?
- [ ] Which mini PC model (Ryzen 7, 780M-class graphics, 16 to 32 GB dual-channel)?
- [ ] Monitor model and size (sets refresh rate, latency and HUD scale)?
- [ ] Encoder and stick model (confirms the 4/8-way gate)?
- [ ] Where will the cabinet live (event floor, office, home)? That sets defaults for attract volume, difficulty and free play.
- [x] Lateral's design isn't in this doc. Keep its select-screen slot reserved, or plan a different fourth game? **Resolved:** Lateral is designed (approved by Clint, 2026-11-08) and is being built as milestones 9 and 10.

