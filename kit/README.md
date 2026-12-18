# The Take-Home Kit

This is the process from my talk, in files you can use: templates for the two documents everything else hangs on, a worked example, the dev and QA loop rules I follow, Claude Code skills that run the loop, and real excerpts from two of my own games. It's all generic, so you can start your own game with it today. In the hands-on workshop, we'll build a vertical slice with this same loop.

**Using an AI agent?** Make a GitHub repo for your game first, then point your agent at this folder, or at the whole repo, and ask it to set up your game's repo with this process. In most cases, it can take it from there. The [main README](../README.md#hand-it-to-your-ai) has a prompt you can paste.

The short version of the method: you're the product owner and the playtester. The game design doc and a PRD per milestone are the contract. Build a vertical slice first, then grow it in milestones. Agents build, deterministic tests run, and a *different* agent reviews. You play progressed builds, and your notes become issues. Everything goes through git, issues and pull requests.

## What's here, in the order to use it

### 1. Read the rules: [rules/DEV_AND_QA_LOOP_RULES.md](rules/DEV_AND_QA_LOOP_RULES.md)

Seventeen rules, each with a one-line "why", covering ownership, git, testing, review, playtesting and disclosure. Read them once start to finish. Then paste the short version at the bottom into your project's `CLAUDE.md` or `AGENTS.md`, so every agent reads it at the start of every session.

### 2. Write the game design doc: [templates/GAME_DESIGN_DOC_TEMPLATE.md](templates/GAME_DESIGN_DOC_TEMPLATE.md)

The game design document (GDD) is the contract every agent reads before every task: vision and pillars, core loop, controls and feel, progression, content list, art and audio direction (with the create, buy or generate decision per asset type and your AI disclosure plan), the technical design, milestones, a decision log and open questions. Copy it to `docs/GDD.md` in your repo. I often start in a coding agent's plan mode, talk the idea through, and then turn that session into the GDD.

### 3. See it filled in: [examples/EXAMPLE_GDD.md](examples/EXAMPLE_GDD.md)

Orbit Janitor is a small, made-up arcade shooter, with the whole template filled in. It takes about 10 minutes to read. Look at how feel targets become numbers, how every asset has a logical ID, and how the decision log records a change of mind (D-6 replaces D-3) instead of quietly rewriting history.

### 4. Write a PRD for your first milestone: [templates/PRD_TEMPLATE.md](templates/PRD_TEMPLATE.md)

One product requirements document (PRD) per milestone: goal, scope in and out, user stories, acceptance criteria written as checks before any code, a test plan (deterministic tests, agent UAT, your own playtest), a definition of done, and risks. Your first one should be the vertical slice. The example is [examples/EXAMPLE_PRD_vertical_slice.md](examples/EXAMPLE_PRD_vertical_slice.md), with 21 acceptance criteria that can each pass or fail.

### 5. Install the skills: [skills/](skills/)

Seven Claude Code skills, each a folder with a `SKILL.md`. Copy the folders into your project's `.claude/skills/` (or `~/.claude/skills/` to use them in every project), and Claude Code picks them up. If you use a different coding agent, the `SKILL.md` files are plain Markdown instructions: point your agent at them, or paste them into its instructions file.

| Skill | What it does |
|---|---|
| [game-design-doc](skills/game-design-doc/SKILL.md) | Creates or updates a GDD section, keeps the decision log, and never contradicts it silently. |
| [prd-milestone](skills/prd-milestone/SKILL.md) | Turns a milestone into a PRD with acceptance criteria, before any code. |
| [qa-loop](skills/qa-loop/SKILL.md) | The entry point that runs the whole loop on an issue or a milestone: builder on a branch, tests, planted bugs, independent review, security, UAT and a regression check, round after round until every acceptance criterion passes with evidence, then your playtest. It calls the four skills below, and it stops and simplifies when the same fix fails twice. |
| [independent-review](skills/independent-review/SKILL.md) | Reviews a branch or pull request as a second agent with no builder context: acceptance criteria, tests, planted bugs, regressions, security, visuals. Findings ranked. Never fixes code. |
| [uat-browser](skills/uat-browser/SKILL.md) | Plays the web build in a real browser with Playwright, like a player, against the acceptance criteria, with screenshots and a pass and fail table. |
| [regression-check](skills/regression-check/SKILL.md) | Compares a build with the previous one (seeded replays, screenshots, test counts) and reports what changed and whether it was intended. |
| [playtest-to-issues](skills/playtest-to-issues/SKILL.md) | Turns your playtest notes into issues, each with acceptance criteria, quoting your own words. |

### 6. Run the loop, one milestone at a time

Ask your agent to run the [`qa-loop`](skills/qa-loop/SKILL.md) skill on an issue or a milestone. It's the one entry point: it runs these steps in order, calls the other skills, and comes back to you when a build is ready to play.

1. Split the PRD into issues, one feature each.
2. A builder agent takes an issue, works on a branch, runs the tests, captures frames of any visual change, and opens a pull request.
3. Each new check is shown to fail on a planted bug, then the bug is removed.
4. A different agent runs `independent-review` on it. Nothing merges with an unmet acceptance criterion.
5. A UAT agent runs `uat-browser` (or your engine's equivalent) against the build, and `regression-check` compares it with the last one.
6. Every finding becomes a fix on the same pull request or a new issue, and the loop goes around again until every acceptance criterion passes with evidence. If the same fix fails twice, it stops and simplifies.
7. You play the progressed build for feel and taste, and `playtest-to-issues` turns your notes into the next issues.
8. When every acceptance criterion passes and you've signed off, the milestone is done. Write the next PRD.

The skills assume a layout like this (rename anything, and tell your agents in `CLAUDE.md` or `AGENTS.md`):

```
your-game/
  CLAUDE.md or AGENTS.md     how the project works, the rules, the commands
  docs/GDD.md                the game design doc
  docs/prd/                  one PRD per milestone
  CHANGELOG.md
  tests/                     headless tests
  replays/                   seeded input recordings and their expected results
  uat/                       UAT reports and screenshots
```

### 7. See it on real projects: [examples/zer0day/](examples/zer0day/) and [examples/cinderdelve/](examples/cinderdelve/)

Excerpts from two of my own games, shared from their private repositories. ZER0 DAY: Cyber Defense (four arcade games in Godot) shows a design doc and an agent instructions file after weeks of real work: architecture rules, assets by logical ID, a full game design with my playtest notes, and milestones with exit gates. CinderDelve (a web roguelite in JavaScript) shows the QA loop in code: a read-only test hook that never ships, a Playwright browser suite, a mutation script, how the music was chosen, and the defects review caught before launch.

## A note on how this kit was made

In keeping with rule 17: this kit was drafted by AI agents working from my process, my talk and my projects, under my direction.

## More

The talk's slides and handout are in [materials/](../materials/), posted after the talk. The hands-on workshop with Packt is in January 2027; I'll post the date in the [main README](../README.md) when it's set.
