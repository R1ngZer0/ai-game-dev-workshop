# [Game Title]: Game Design Document

<!--
How to use this template:
- Copy it to docs/GDD.md in your game's repo. Replace every [bracketed] prompt, and delete the prompts as you go.
- Write for two readers: you, and an agent that has never seen your game. Prefer numbers with units,
  named IDs and short tables over adjectives. "Feels snappy" is a playtest question; "full turn in 0.4 s" is a spec.
- Keep it current. Agents read the relevant section before every task and update it in the same pull request
  when a decision changes. Every change of direction gets a row in the decision log (section 10).
- It's fine to start small. A one-page GDD that's true beats a fifty-page one that isn't.
- See examples/EXAMPLE_GDD.md for this template filled in for a small game.
-->

| | |
|---|---|
| **Owner** | [Your name. The person who makes the design calls and decides what ships] |
| **Status** | [Concept / Pre-production / Vertical slice / Production / Released] |
| **Last updated** | [YYYY-MM-DD] |
| **Engine** | [Engine and version, pinned] |
| **Platforms** | [For example: PC (Steam), web, iOS] |

**Rules for agents working from this doc**

1. Read the sections that touch your task, plus the decision log, before you start.
2. If your task needs a design detail that isn't written here, stop and ask the owner. Don't invent it.
3. If a change you make alters anything in this doc, update the doc in the same pull request.
4. Never contradict the decision log silently. A new decision gets a new row that says what it replaces.

## 1. Vision

**One-line pitch:** [One sentence a player would understand. "You are the X. Do Y before Z."]

**Player fantasy:** [What the player gets to feel or be.]

**Audience:** [Who it's for, what they already play, how long they play in one sitting.]

**Comparable games:** [Two or three, and what you take from each.]

**What this game is not:** [Scope you're ruling out on purpose: no multiplayer, no story campaign, and so on.]

## 2. Pillars

[Three at most. Each pillar is a test you can apply to any feature: does it serve this pillar, or work against it?]

| Pillar | We will | We won't |
|---|---|---|
| [Pillar 1] | [Concrete thing] | [Concrete thing it rules out] |
| [Pillar 2] | | |
| [Pillar 3] | | |

## 3. Core loop

**Moment to moment (seconds):** [What the player does over and over.]

**Per run, level or session (minutes):** [How one session starts, builds and ends.]

**Long term (days):** [Why they come back: unlocks, mastery, daily challenges, story.]

**Win and fail states:** [How a run or level ends, both ways.]

## 4. Controls and feel

**Input map**

| Action | Keyboard | Gamepad | Touch (if any) |
|---|---|---|---|
| [Move] | | | |
| [Primary action] | | | |
| [Pause / menu] | | | |

**Feel targets** (starting values to tune in playtests; record each change in the decision log)

| Target | Value | How it's checked |
|---|---|---|
| [Movement speed] | [For example: 6 tiles/s] | [Unit test on the simulation] |
| [Input to response] | [For example: action starts on the next simulation tick] | [Unit test] |
| [Hit feedback] | [For example: 40 ms hit-stop, small shake] | [Owner playtest] |

**Accessibility:** [Remappable controls, text size, color-blind safe cues, reduced flashing, subtitles, difficulty options.]

## 5. Progression

**In a run:** [Waves, levels, difficulty curve, what escalates and when.]

**Across runs:** [Meta progression, unlocks, high scores, daily seeds. Or "none, on purpose", with the reason.]

**Difficulty targets:** [Measurable ones. For example: a first-time player's median run is 3 to 5 minutes; every death has a cause the player can name.]

## 6. Content list

[Everything that has to exist for the game to ship. Every entity, screen and sound gets a logical ID (see section 8).]

| ID | Type | Description | Count or variants | Milestone |
|---|---|---|---|---|
| [`sprite.player`] | [Sprite] | [What it is, what states it needs] | | [M1] |
| [`sfx.shoot`] | [Sound] | | | |
| [`screen.title`] | [Screen] | | | |

## 7. Art and audio direction

**Visual style:** [Style, references, palette, resolution, outline and readability rules.]

**Audio style:** [Music style and tempo, sound effect style, loudness targets.]

**Create, buy or generate, per asset type**

My rule of thumb: create by hand what players will judge the game by (when you have the budget), buy commodity assets where a licensed pack is faster and consistent, and generate prototypes, placeholders and pipeline work. Generate to explore, own what you ship. Every generated asset gets reviewed before it ships.

| Asset type | Create, buy or generate | Why | Tool or source | Review step |
|---|---|---|---|---|
| [Key art and store capsule] | [Create] | [Players judge the game by it] | [Artist] | [Owner approves] |
| [Placeholder sprites] | [Generate] | [Unblocks gameplay work] | [Tool] | [Replaced before release, tracked by ID] |
| [Generic UI sounds] | [Buy] | [Commodity, licensed pack] | [Store and license] | [License read and recorded] |

**Licenses:** [For every bought or generated asset: the license, where its terms live, and whether it covers every platform you ship on.]

**AI disclosure plan:** [What will be disclosed, where (store page, credits, your site), and the exact wording. Name what was generated, with what tool, and why. Update it whenever an asset changes lanes.]

## 8. Technical design

**Engine and version:** [Pinned. Upgrades are a decision log entry.]

**Architecture rules**

1. **Simulation is separate from presentation.** Game rules run in code that never touches rendering, audio or assets. The presentation layer reads the simulation's state and events and draws them.
2. **Deterministic simulation.** A fixed timestep (for example 60 Hz) and a seeded random number generator. The same seed plus the same input stream gives the same run, so runs can be replayed, tested and compared.
3. **Assets by logical ID.** Code asks for `sprite.enemy.small`, never for a file path. A manifest maps each ID to a placeholder or final asset, so art swaps never touch game code.
4. **Data-driven tuning.** Speeds, waves, costs and scoring live in data files. Tuning is a data edit.
5. [Your own rules: pooling, hitboxes in data instead of derived from art, and so on.]

**Saves and settings:** [What's stored, where, the format, and what happens when the file is missing or corrupted.]

**Test hooks:** [Any debug-only state readout or seed override, and how the release build is checked to be free of it.]

**Commands**

```bash
[build command]
[one command that runs every test, headless]
[replay or regression command]
[export command]
```

**Performance budget:** [Target frame rate and frame time on the slowest target hardware, memory limits, load time.]

## 9. Milestones

[Each milestone has a product requirements document (PRD) in docs/prd/ with its acceptance criteria, and an exit gate it must pass before the next one starts.]

| # | Milestone | Deliverable | Exit gate | PRD |
|---|---|---|---|---|
| M0 | [Graybox prototype] | [Core loop with placeholder shapes] | [Owner plays it and wants to keep going] | [docs/prd/M0.md] |
| M1 | [Vertical slice] | [One complete, polished slice] | [All acceptance criteria pass; owner playtest signed off] | [docs/prd/M1-vertical-slice.md] |
| M2 | [Next milestone] | | | |

## 10. Decision log

[Append only. Never delete a row. A decision that replaces an earlier one names it in "Supersedes", and the earlier row gets "Superseded by D-n".]

| ID | Date | Decision | Why | Decided by | Supersedes |
|---|---|---|---|---|---|
| D-1 | [YYYY-MM-DD] | [What was decided] | [The reason, in one line] | [Owner, or the agent the owner delegated it to] | [none] |

## 11. Open questions

| Question | Options | Who decides | Needed by |
|---|---|---|---|
| [Question] | [A, B] | [Owner] | [Milestone or date] |
