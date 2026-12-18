# Dev and QA Loop Rules

These are the rules I use to build games with AI agents. Most of them were learned the hard way, on my own games (ZER0 DAY: Cyber Defense, CinderDelve and Dreamscape Legends), usually right after something went wrong without them. None of them are exotic. They're a normal software development life cycle (SDLC), adapted for games and for a team where most of the developers are agents.

Each rule has a one-line "why". If you only take one rule from this list, take rule 6: the builder never grades its own work.

There's a short version at the end. Put it in your project's `CLAUDE.md` or `AGENTS.md` (the instructions file your coding agent reads at the start of every session), so every agent works by these rules on every task.

## Ownership and design

### 1. The human owns the product

You own the vision, the design calls, the taste, and what ships. Agents propose; you decide what's critical and delegate the rest. (On ZER0 DAY, I handed the routine game calls to a project manager agent and kept the visual and critical decisions for myself. That's still ownership: I chose what to hand off.)

**Why:** agents are fast and confident, and neither of those is taste. Somebody has to say what the game is and what's good enough to ship.

### 2. Write the game design doc first, and keep it current

The game design document (GDD) is the contract. Agents read the relevant section before every task, and they update it in the same change when a decision changes.

**Why:** an agent starts every session with no memory of your game. The design doc is its memory, and a stale one teaches every agent the wrong game.

### 3. Acceptance criteria before work

Acceptance criteria are the answer key, written before the build, as checks: each one passes or fails, and says how it's checked.

**Why:** criteria written after the build describe what was built instead of what you wanted, and they always pass.

### 4. Vertical slice first, then milestones; one feature per task

Build one thin, complete, playable piece of the game first (input, simulation, art, audio, tests and a build), then grow it in milestones. Each task is one feature, small enough to verify.

**Why:** the slice proves the whole pipeline before you multiply it, and a small task is the only kind you can actually verify.

## Process

### 5. Everything goes through git

An issue, a branch, a pull request (PR), a review, a merge. Nothing is pushed straight to main. You can trace every change.

**Why:** when something breaks three weeks later, the history tells you which change did it and why it was made.

## Testing and review

### 6. The builder never grades its own work

A different agent, with fresh context (none of the builder's conversation, notes or self-assessment), reviews every pull request against the acceptance criteria.

**Why:** agents often don't find their own mistakes, and the builder's context carries its blind spots straight into its own review.

### 7. Deterministic tests beat opinions

Headless test runs, seeded replays (the same seed plus the same recorded input gives the same run), and stored expected results.

**Why:** a check that gives the same answer every run can gate a merge. An opinion can't.

### 8. A check that's never been shown to fail proves nothing

Plant a bug on purpose (a "mutant") and confirm the check catches it. Then remove the bug.

**Why:** a check can be green because it works or because it never looks. A planted bug is the only way to tell which.

### 9. Compare every change with the version before it

Run the regression checks on every merge: test counts, seeded replays, screenshots. A regression found is a win, not an embarrassment.

**Why:** most bugs in a game that worked yesterday are regressions, and they're cheapest on the merge that caused them.

### 10. Security is part of review

Input, files, network, saves and secrets get checked on every pull request that touches them. Never print or commit a secret, and keep test hooks and debug tools out of the shipped build.

**Why:** saves, mods, links and network messages are where players (and attackers) hand your game data you didn't write.

### 11. The AI runs the UAT

User acceptance testing (UAT) is done by an agent: it plays the build through Playwright, browser use or the Model Context Protocol (MCP), against the acceptance criteria, and keeps screenshots as evidence.

**Why:** an agent can play the build a hundred times a day against every criterion. You can't, and your playtests are too valuable to spend on things a script can check.

## The human in the loop

### 12. The human plays progressed builds for feel and taste

You play the build at each milestone for fun, pacing, difficulty and game feel. Your notes become issues, each with acceptance criteria.

**Why:** fun and feel are the things AI can't judge for you, and they're the reason anyone plays.

### 13. Visual work gets looked at

The builder captures frames and checks them before it hands the work on. A different agent (or you) decides whether it's right.

**Why:** tests can pass on a screen that's black, clipped or unreadable. Somebody has to look, and it can't only be the agent that made it.

## Discipline

### 14. Fix the cause, not the symptom

Find out why it broke before you change anything. When the same fix fails twice, stop and simplify instead of patching again.

**Why:** a patch on a symptom hides the cause and usually adds a second bug, and two failed fixes means your picture of the problem is wrong.

### 15. Read the whole thing before you claim anything about it

The full log, the full diff, the last line of the test output.

**Why:** the failure is almost always in the part that got skipped: the truncated log, the unread file, the last line that says FAIL.

### 16. Docs ship with the code

The same pull request updates the design doc, the README and the changelog.

**Why:** docs that lag the code send the next agent (and the next player) the wrong way.

### 17. Disclose AI use precisely

Say what was generated, with what tool, and why. Store pages, credits and your own site should all say the same thing.

**Why:** the backlash lands on the gap between what you said and what you did. Precise disclosure closes the gap.

## The short version (paste into CLAUDE.md or AGENTS.md)

```markdown
## How we work (dev and QA loop rules)

1. The owner decides vision, design, taste and what ships. Propose design changes; don't make them silently.
2. Read the relevant section of the design doc (docs/GDD.md) before every task. Update it in the same PR when a decision changes. Never contradict its decision log silently.
3. Acceptance criteria come before work, written as checks. No criteria, no code.
4. Vertical slice first, then milestones. One feature per task, small enough to verify.
5. Every change goes through an issue, a branch, a PR, a review and a merge. Never push to main.
6. The builder never grades its own work. A different agent with fresh context reviews every PR against the acceptance criteria.
7. Prefer deterministic checks: headless tests, seeded replays, stored expected results.
8. A check that has never been shown to fail proves nothing. Plant a bug, confirm the check catches it, remove the bug.
9. Compare every change with the build before it: test counts, replays, screenshots.
10. Security is part of review: input, files, network, saves, secrets. Never print or commit a secret. Test hooks never ship.
11. An agent runs UAT against the acceptance criteria, with screenshots as evidence.
12. The owner playtests progressed builds for feel. Their notes become issues with acceptance criteria.
13. Look at your visual work: capture frames and view them before calling it done. A different agent or the owner decides.
14. Fix the cause, not the symptom. If the same fix fails twice, stop and simplify.
15. Read the whole log, the whole diff and the last line before claiming a result.
16. The same PR updates the design doc, the README and the changelog.
17. Disclose AI use precisely: what was generated, with what, and why.
```
