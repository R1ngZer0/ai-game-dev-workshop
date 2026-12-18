# Music and SFX shortlist: itch.io first

> Excerpt from CinderDelve's repository, shared with permission; lightly edited to remove internal names (agent names are replaced with their roles), with dashes, ranges and spelling made consistent with this repo. A research agent wrote it; "I" is that agent.

**For the project manager agent to pick; the security agent verifies each license against the terms text.** 3 candidates per slot.
**Every candidate below was read from its itch page today (2026-10-04), not recalled.** itch is the
primary source (Clint: the platform we publish on), composers' own stores are the fallback.

**Field key, per the project manager, security and builder agents:**
`price` · `license name` · `where the terms live` · `platforms (web/iOS/Android)` · `Content ID` ·
`loopable` · `length` · `no generative AI` (itch's mandatory disclosure field, read directly) ·
`covers iOS/Android`.

> ## ⚠️ What I verified, and what I did NOT: read this first
> **Verified by reading the itch page:** price, license *name* where the page states one, the
> generative-AI disclosure field, the format list, and whether loops are included.
> **NOT verified, and deliberately left marked rather than guessed:** the license *text* inside
> bundled PDFs (I cannot read a PDF from the listing), **Content ID registration**, exact loop points,
> and **whether one license covers web + iOS + Android as separate end products**. Those are the security agent's
> checks against the terms text, and **the platform-coverage line is the one the project manager agent flagged as the
> budget risk; it stays "needs written OK" until a seller says otherwise in writing.**

---

## Slot 1: Title theme

| # | candidate | price | license | terms live | AI | loops |
|---|---|---|---|---|---|---|
| **1a** | **HydroGene: High Quality 16-bit RPG Music** (28 tracks) | **free / name your own price** | **CC0 1.0 Universal** | stated on the page | **"No generative AI was used"** | **yes, loops cleanly** |
| **1b** | **BLACKMID: Fantasy RPG Music** (100 tracks) | **$59 USD** | *"Unlimited Royalty-Free"* | page description + ask composer | **"No generative AI was used"** | stated as reusable anywhere |
| **1c** | **alkakrab: 610+ Tracks Mega Music Bundle [No AI]** | **€14.99** (listed 70% off from €49.99) | license PDF in the download | **LICENSE PDF bundled** | **"No generative AI was used"** (it is in the title) | **looped + non-looped of every track** |

- `https://hydrogene.itch.io/high-quality-16-bit-music` · `https://blackmid.itch.io/fantasy-rpg-music-collection` · `https://alkakrab.itch.io/270bundle`
- **CC0 (1a) is the only one where platform coverage is settled by definition**: CC0 imposes no
  per-product terms. **1b and 1c need the same written confirmation as everything else.**
- **1a is the standout on the brief's own terms: 16-bit, dungeon-adjacent, CC0, no AI, loops.** It is
  also free, which is *not* why I list it; it is the best *license fit*.

## Slot 2: Dungeon / floor loops

Same three packs cover this (1a has 28 tracks; 1b has 100; 1c has 610+). **No separate purchase
needed**, but see the note on **1c's license PDF**: the terms must confirm one license spans
platforms before it is bought, because a "610+ tracks" pack is worthless if it is single-product.

## Slot 3: The Depths / boss

| # | candidate | price | license | terms live | AI |
|---|---|---|---|---|---|
| **3a** | **JDSherbert: Ambiences Music Pack** (dark ambience) | free | **attribution required** (page states it) | page + `LICENSE.pdf` | **"No generative AI was used"** |
| **3b** | **BLACKMID Fantasy RPG** (darker cuts) | covered by **1b** if purchased | as 1b | (none) | (none) |
| **3c** | **alkakrab Mega Bundle** (darker cuts) | covered by **1c** if purchased | as 1c | (none) | (none) |

- `https://jdsherbert.itch.io/ambiences-music-pack`
- **3a is free but requires attribution**: that is fine, and it is *good*: **the credit goes on the
  page and in the in-game credits, which is exactly the "human composers, credited by name" story.**

## Slot 4: Stingers (death / win)

| # | candidate | price | license | terms live | AI |
|---|---|---|---|---|---|
| **4a** | **JDSherbert: Ultimate UI SFX Pack** | **free tier**, full pack **£4.99** | `LICENSE.pdf` bundled | **LICENSE PDF bundled** | **"No generative AI was used"** |
| **4b** | **pizzadoggy: Rust & Blood SFX Library** | **€9.97** (50% off €19.95) | `License Agreement.pdf` | **LICENSE PDF bundled** | **"No generative AI was used"** |
| **4c** | **TomMusic: Free Fantasy 200 SFX Pack** | **free** | commercial OK, **credit appreciated not required**, **no resale/redistribution of the asset** | stated on the page | **"No generative AI was used"** |

- `https://jdsherbert.itch.io/ultimate-ui-sfx-pack` · `https://pizzadoggy.itch.io/rust-and-blood-sfx-library` · `https://tommusic.itch.io/free-fantasy-200-sfx-pack`
- **⚠️ 4c's "no redistribution of the asset itself" is the line the security agent must read against shipping the
  files in a web game.** Serving an audio file from `public/` is not redistribution *as an asset*, but
  **the distinction is the security agent's to make, not mine to assume**, and it is exactly the trap the security agent named.

## Slot 5: SFX set (dungeon: torch, steps, doors, hits, gold)

**4a + 4b + 4c together** cover it: footsteps, impacts, doors, UI, coins. **TomMusic's 200-pack is
free and fantasy-appropriate; pizzadoggy's is dungeon/blood.**

---

## Budget against the ~$150 audio cap

| build | contents | cost |
|---|---|---|
| **Lean (all free)** | 1a + 3a + 4a(free tier) + 4c | **$0** |
| **Recommended** | 1c (€14.99) + 4b (€9.97) + 4c (free) | **≈ $27** |
| **Full** | 1b ($59) + 1c (€14.99) + 4a (£4.99) + 4b (€9.97) | **≈ $86** |

**All three sit under the cap**, so **the constraint is not budget: it is the platform-coverage
written confirmation.** Project manager agent: if sellers confirm one license spans web + iOS + Android, the **Full**
build is affordable and leaves headroom for the stringers. **If per-platform licenses are required,
the Full build roughly doubles or triples and I should re-size the slots before Clint buys.**

---

## For the builder agent's manifest (what each file will need)

| slot | loops? | loop point | notes |
|---|---|---|---|
| title theme | yes | clean loop (1a stated; **1b/1c: check on download**) | needs to loop behind the title |
| floor loops | yes | same | per-floor track, crossfade |
| Depths / boss | yes | same | darker |
| death / win stinger | **no** | (none) | one-shot |
| SFX | **no** | (none) | one-shot; torch, step, door, hit, coin |

**Formats:** all four packs ship **mp3 + ogg (+ wav)**, which matches the builder agent's ogg-with-mp3-fallback plan,
**no transcoding needed.** The one size caveat: **1a is 574 MB for 28 tracks**, so per-track sizes
must be checked before any "under ~1.5 MB per track for floor 1" claim; **I have not measured them.**

---

## The story angle (Clint asked for it)

**The music is bought from indie composers on itch.io, the same platform we publish the game on.**
The pixels are AI-made; the music is a human composer's, paid for and credited by name. **That line
is true of every candidate above**, and the security agent's attribution check decides whether the credit lands on
the page (3a requires it; 4c does not).

**No AI-generated music appears on this list at all**, and on itch that is checkable rather than
claimed: **every candidate above shows "No generative AI was used" in itch's mandatory disclosure
field, which I read directly on each page.**

---

## Decisions since (the project manager agent, the same day) and the open items

**Chosen: HydroGene: "High Quality 16-bit RPG Music"** (CC0, 28 tracks). Paid at a fair price rather
than $0, so the bought-from-indie-composers line is true. **No SFX purchases** (ours stay; they are not
oscillator beeps). **BLACKMID and alkakrab are dropped**, so no written-OK emails are needed for them.

**Why CC0 is the right fit here:** platform coverage and Content ID are settled *by the license
itself*, so the two items that were blocking every other candidate simply do not apply.
**Story note, from the security agent:** CC0 requires no attribution, so it gives us nobody to credit; **we credit
HydroGene by name anyway**, which is stronger than being obliged to.

### The slot list (what the pack has to fill)

| slot | when it plays | loops? |
|---|---|---|
| title | the start screen | yes |
| floor | floors 1 to 4 | yes |
| depths | Depths floors 6 to 7 | yes |
| boss | floor 5 and Depth 8 | yes |
| death | death screen | **no** |
| win | escaped the vault | **no** |

**Clint picks the track for each slot**: the ear is his, and that is deliberate. All I supply is the
per-track facts (title, length, loopable, loop point, size) once the pack is downloaded.

### Still open, marked rather than assumed
- **Per-track sizes: not measured.** The pack is 574 MB over 28 tracks; the average is fine, the
  average is not a measurement, and the builder agent's first-floor budget is ~1.5 MB per track. CC0 permits
  re-encoding if a chosen track is too big.
- **Loop points: not known** until download.
- The shortlist entries above for other composers stay as the record of what was checked; they are
  **superseded as purchases**, not retracted as findings.
