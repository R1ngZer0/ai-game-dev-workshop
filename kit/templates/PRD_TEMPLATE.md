# PRD: [Milestone ID and name]

<!--
How to use this template:
- One product requirements document (PRD) per milestone. Copy it to docs/prd/<milestone>.md.
- Write it BEFORE any code for the milestone. The acceptance criteria are the answer key; a reviewer agent
  and the UAT agent grade the work against them, so they have to be checks that can pass or fail.
- It works from the game design doc (GDD). If the PRD needs a design detail the GDD doesn't have, add it to
  the GDD first (with a decision log row), then reference it here.
- If scope changes mid-milestone, change this doc in the same pull request and log the change in section 9.
- See examples/EXAMPLE_PRD_vertical_slice.md for this template filled in.
-->

| | |
|---|---|
| **Milestone** | [M1: Vertical slice] |
| **Owner** | [Your name] |
| **Status** | [Draft / Approved / In progress / Done] |
| **GDD sections** | [Links to the GDD sections this milestone builds] |
| **Last updated** | [YYYY-MM-DD] |

## 1. Goal

[One or two sentences: what this milestone proves or delivers, and which GDD pillar it serves.]

## 2. Scope

**In scope**

- [Feature or content, with its GDD reference]

**Out of scope** (on purpose, for this milestone)

- [Thing people will assume is included. Say where it goes instead: a later milestone, or never.]

## 3. User stories

- As a [player type], I [action], so that [outcome].
- As the owner, I [action], so that [outcome].

## 4. Acceptance criteria

[Each criterion is a check: it passes or fails, with a number where one applies, and says how it's verified.
Methods: **Unit** (headless test on the simulation), **Replay** (seeded replay against stored results),
**UAT** (an agent plays the build in a browser or the engine), **Review** (a reviewer agent reads the code or
config), **Playtest** (the owner plays and answers a question).]

| ID | Criterion (pass when...) | Method | Test or evidence |
|---|---|---|---|
| AC-1 | [Precise, measurable statement] | [Unit] | [Test name, filled in during the build] |
| AC-2 | | [UAT] | [Screenshot path] |
| AC-3 | | [Playtest] | [Owner's answer] |

**Good and bad criteria**

| Bad (can't fail) | Good (a check) |
|---|---|
| Movement feels responsive. | Holding Right for 1.0 s moves the player 6 tiles (plus or minus 0.1). |
| The game handles errors. | A corrupted save file loads as an empty save, logs one warning, and doesn't crash. |
| Art looks good. | Every sprite ID in the content list resolves to a file; the missing-asset report is empty. |

## 5. Test plan

**Deterministic tests (run by the builder and by CI on every pull request)**

- [Unit tests on the simulation rules]
- [Seeded replays: which seeds, which input recordings, what's compared (final state hash, score, frame count)]
- [Data checks: the manifest, the content tables]

**UAT (run by an agent, not the builder)**

- [Which acceptance criteria are checked by playing the build, on which build (web export, desktop), with what tool]
- [Evidence: screenshots per criterion, console log, a pass and fail table]

**The owner's playtest**

[What to play, for how long, and the questions to answer. Any "no" becomes an issue with acceptance criteria.]

1. [Question about feel. For example: is the movement speed comfortable after five runs?]
2. [Question about pacing or difficulty]
3. [Would you start another run right now?]

## 6. Tasks

[Split the work into issues small enough for one pull request each. Every task names the criteria it satisfies.]

| Task | Acceptance criteria | Issue |
|---|---|---|
| [Task] | [AC-1, AC-2] | [#] |

## 7. Definition of done

- [ ] Every acceptance criterion passes, with evidence linked in section 4.
- [ ] The full test suite passes headless, and the count of tests didn't drop.
- [ ] At least one check per new rule has been shown to fail with a planted bug.
- [ ] Seeded replays match, or each changed result is explained in the pull request that changed it.
- [ ] A reviewer agent with no builder context approved every pull request.
- [ ] UAT report attached, with screenshots.
- [ ] The owner played the build and signed off, or their notes are filed as issues and triaged.
- [ ] The GDD, README and changelog are updated.
- [ ] Any new AI-generated asset is recorded for the disclosure plan.

## 8. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| [What could go wrong] | [Low / Medium / High] | [What it costs] | [What you'll do about it] |

## 9. Changes to this PRD

| Date | Change | Why | Approved by |
|---|---|---|---|
| [YYYY-MM-DD] | [Created] | | [Owner] |
