---
name: playtest-to-issues
description: "Turn the owner's playtest notes on a game build into issues, one observation each, with acceptance criteria and the owner's own words quoted. Use after the owner plays a build and shares notes, voice memo transcripts or a list of complaints."
---

# Playtest notes to issues

The owner plays progressed builds for feel and taste. Their notes are the most valuable input the project gets, and the easiest to lose. Your job is to turn every note into a trackable issue with acceptance criteria, without changing what the owner meant.

## Read first

1. The notes, in full. Note which build they played: the commit, version or build stamp. If it's missing, ask.
2. The game design doc (GDD): the pillars, controls and feel targets, the decision log, and the sections the notes touch.
3. The current milestone's PRD (`docs/prd/`), so you know what's in scope now.
4. Open issues, so you don't file duplicates.

## Steps

1. **Split the notes into single observations.** One thing per item. "The opening is slow and the boss is too easy" is two items.
2. **Classify each one:**
   - **Bug:** the build doesn't do what the GDD or PRD says.
   - **Feel or tuning:** works as specified, but the spec feels wrong (speed, timing, difficulty, feedback).
   - **Design change:** asks for something different from the GDD.
   - **Content or art:** a missing or wrong asset, readability.
   - **Question:** you can't tell what the owner means.
   - **Praise:** keep it too. "Don't lose this" is a requirement.
3. **Write an issue for each** (template below). Quote the owner's words exactly, then add your reading of them.
4. **Write acceptance criteria as checks.**
   - For a bug: the expected behavior from the GDD or PRD, as a check that fails on today's build.
   - For feel: a measurable starting target, labeled "starting value", plus "the owner confirms in the next playtest". Don't invent precision the owner didn't give you; propose it and label it.
   - For praise: a criterion that protects it, for example a regression test or a "must not change" note in the GDD.
5. **Route design changes through the owner.** A design change doesn't become a task until the owner confirms it. Then use the `game-design-doc` skill to record it in the decision log.
6. **Ask about anything ambiguous.** Collect the questions in one message to the owner. Don't guess.
7. **Handle duplicates** by commenting on the existing issue with the new note and the build it came from.
8. **Suggest a priority** for each issue (P1: blocks the milestone or breaks a pillar; P2: should land this milestone; P3: later). The owner sets the final priority.

## Issue template

```markdown
Title: [Playtest] <short description>

Build: <commit or version the owner played>
Type: Bug | Feel | Design change | Content | Question | Keep
Owner's words: "<exact quote>"
Our reading: <one or two sentences>
GDD reference: <section, or "not in the GDD">

Steps to reproduce (if known):
1. ...

Acceptance criteria:
- [ ] AC-1: <check that fails today and passes when fixed>
- [ ] AC-2: The owner confirms in the next playtest: "<the question to ask>"

Suggested priority: P1 | P2 | P3
```

## What to produce

- The issues, created in the tracker (for example `gh issue create --title "..." --body-file issue.md --label playtest`) if you have access, or written to `playtests/<date>-issues.md` if you don't.
- A summary table for the owner: every note, its type, and the issue it became. Every note appears, so the owner can see nothing was dropped.
- The list of questions and design changes that need the owner's answer.
- The playtest questions to ask next time, gathered from all the feel criteria.

## Never

- Never drop a note, merge unrelated notes into one issue, or soften the owner's words.
- Never turn a design change into a task before the owner confirms it.
- Never present an invented number as the owner's request. Label starting values.
- Never close, reprioritize or assign issues on the owner's behalf.
- Never change game code or the GDD in this task, except to record decisions the owner has confirmed.
