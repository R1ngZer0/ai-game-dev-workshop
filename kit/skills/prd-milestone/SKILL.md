---
name: prd-milestone
description: "Turn a game milestone into a product requirements document (PRD) with acceptance criteria written as checks, before any code is written. Use when a milestone is about to start, when the owner asks for a feature to be scoped, or when a task has no acceptance criteria yet."
---

# PRD for a milestone

A PRD turns a milestone from the game design document (GDD) into scope, acceptance criteria and a test plan. The acceptance criteria are the answer key: the reviewer agent and the UAT agent grade the work against them. So they're written first, and they have to be able to fail.

## Read first

1. The project's agent instructions (`CLAUDE.md` or `AGENTS.md`).
2. The GDD: the pillars, the milestone's row in the milestones table (its deliverable and exit gate), every section the milestone touches, and the decision log.
3. The PRDs of earlier milestones (`docs/prd/`), so you don't re-scope finished work.
4. The PRD template and its example, if the project has them (in the take-home kit: `kit/templates/PRD_TEMPLATE.md` and `kit/examples/EXAMPLE_PRD_vertical_slice.md`). If not, use the section list in the steps below.
5. Open issues for this milestone, and the owner's latest playtest notes.

## Steps

1. **Goal.** One or two sentences: what the milestone proves or delivers, and which pillar it serves.
2. **Scope.** List what's in, each item with its GDD section. List what's out, and name where it goes instead. The out list is as important as the in list, because it stops scope creep.
3. **User stories.** A few, from the player's side and the owner's side.
4. **Acceptance criteria.** Write each one as a check, with an ID (AC-1, AC-2, ...):
   - It passes or fails, with a number where one applies ("within 1 s", "exactly 2", "plus or minus 5 degrees").
   - It names its method: Unit, Replay, UAT, Review or Playtest.
   - It's specific enough that two agents would grade it the same way.
   - Cover the unhappy paths too: corrupt saves, bad input, a missing asset, the release build without test hooks.
   - Add at least one mutation criterion: a named bug the reviewer plants to prove the key tests can fail.
   - Feel and taste become owner playtest questions, not fake numbers.
5. **Test plan.** Which deterministic tests, which seeded replays, which criteria the UAT agent plays, and the owner's playtest questions.
6. **Tasks.** Split the work into issues, each small enough for one pull request, each naming the criteria it satisfies. One feature per task.
7. **Definition of done** and **risks.** Start from the template's checklist and adjust it.
8. **Check against the GDD.** Every criterion has to agree with the GDD. If the PRD needs a detail the GDD lacks, use the `game-design-doc` skill to add it there first (asking the owner if it's a design call). Don't hide design decisions inside a PRD.
9. **Get approval.** Set the status to Draft and ask the owner to approve the scope and criteria. No code until it's approved.

## Good and bad criteria

| Bad | Why it's bad | Good |
|---|---|---|
| Movement feels good. | It can't fail. | At full speed, holding Right for 1.6 s moves the drone 360 degrees, plus or minus 5. |
| Handles saves correctly. | Nobody knows what "correctly" means. | A corrupted save loads as defaults, logs one warning, and doesn't crash. |
| Tests pass. | It says nothing about what's tested. | The split rule has a unit test, and a planted bug in the rule makes it fail. |
| Performance is fine. | No number, no method. | With 40 debris for 60 s, 95% of frames are under 16.7 ms (stress replay). |

## What to produce

- `docs/prd/<milestone>.md`, status Draft, with these sections: goal, scope (in and out), user stories, acceptance criteria, test plan, tasks, definition of done, risks, and a change log.
- A list of proposed issues: a title, the criteria each one satisfies, and a one-line description each. If you have access to the issue tracker and the owner has approved, create them (for example with `gh issue create`); otherwise list them in the PRD's task table.
- A short note to the owner: what's out of scope and why, and any GDD gaps you found.

## Never

- Never write or change game code in this task.
- Never write criteria that can't fail, and never write them after the build to match what was built.
- Never quietly drop or soften a criterion when the work turns out to be hard. Change it in the PRD's change log, with the owner's approval.
- Never decide a design question inside the PRD. Send it to the GDD and the owner.
- Never let the scope grow without moving something to "out of scope" or getting the owner's approval.
