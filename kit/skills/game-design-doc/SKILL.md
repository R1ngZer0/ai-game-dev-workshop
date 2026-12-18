---
name: game-design-doc
description: "Create or update a section of the game design document (GDD) and keep its decision log current. Use when starting a game's GDD, when a design decision is made or changes, or when a task needs a design detail that isn't written down yet. Never contradicts a logged decision silently."
---

# Game design doc

The game design document (GDD) is the contract every agent works from. Your job is to keep it true, specific and consistent. You don't make design calls on the owner's behalf unless the owner has delegated that kind of call to you, and you never change a decision without recording it.

## Read first

1. The project's agent instructions (`CLAUDE.md` or `AGENTS.md`): where the GDD lives (usually `docs/GDD.md`) and who decides what.
2. The GDD's pillars (section 2) and the whole decision log (section 10).
3. The section you're changing, and every section that refers to it.
4. If there's no GDD yet: the GDD template and its filled-in example, if the project has them (in the take-home kit they're `kit/templates/GAME_DESIGN_DOC_TEMPLATE.md` and `kit/examples/EXAMPLE_GDD.md`). If not, use the section list under "Starting a new GDD" below.
5. Open PRDs (`docs/prd/`) and issues that cite the section, so you know what depends on it.

## Steps

1. **Name the change.** Write one sentence: which section, what changes, and who asked for it (the owner, a playtest note, an issue).
2. **Check the decision log.** Find every earlier decision about this topic.
   - If the change contradicts one, it's a new decision that supersedes the old one. Never edit the old row's meaning.
3. **Check who decides.** Taste, feel, scope, art direction and anything the pillars cover belong to the owner, unless the agent instructions say the owner delegated that kind of call.
   - If the call hasn't been delegated to you, write it up as a proposal (the options, your recommendation, the trade-off) and ask the owner. Record it as decided only after they answer.
4. **Write it as a spec.** Use numbers with units, logical IDs and tables.
   - "Snappy" isn't a spec. "Full speed after 0.08 s" is.
   - If the owner gave a feel target with no number, write a starting value, label it "starting value, tune in playtest", and add a playtest question for it.
5. **Update the decision log.** Add a row: the next ID, the date, the decision, why (one line), who decided, and what it supersedes. On the superseded row, add "Superseded by D-n" and change nothing else.
6. **Update open questions.** Remove the ones this answers, and add any it raises.
7. **Find the ripple.** List every PRD, issue, test, data file and asset ID that depended on the old text.
   - If code or data now disagrees with the GDD, say so in your summary. Don't fix code in this task unless that was the ask.
8. **Keep it in the same pull request** as any code change that caused it.

## Starting a new GDD

1. Copy the template to `docs/GDD.md`. Without a template, use these sections: vision, pillars, core loop, controls and feel, progression, content list, art and audio direction, technical design, milestones, decision log, open questions.
2. Fill section 1 (vision) and section 2 (pillars) with the owner first, because everything else is judged against them.
3. Fill sections 3 to 8 from what the owner has told you. Wherever you'd be guessing, put the question in section 11 instead of an invented answer.
4. Start the decision log with the decisions already made (engine, platform, scope limits).

## What to produce

- The edited GDD.
- A short summary for the owner:
  - What changed, and which decision log rows you added.
  - The ripple list: what depends on the change.
  - Open questions that need the owner's answer, each with options and your recommendation.

## Never

- Never contradict the decision log silently, delete a decision row, or rewrite an old decision's meaning.
- Never record a design call as decided when the owner hasn't decided it (or delegated it).
- Never invent a mechanic, number or rule and present it as settled. Label starting values as starting values.
- Never leave the GDD disagreeing with what was built. Flag the mismatch.
- Never paste secrets, private hostnames or credentials into the GDD.
