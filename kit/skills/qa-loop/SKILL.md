---
name: qa-loop
description: "Run the whole dev and QA loop on a game task or milestone: acceptance criteria, a builder on a branch, deterministic tests, planted bugs, independent review, security, UAT and a regression check, round after round until every criterion passes with evidence, then the owner's playtest. Use as the entry point whenever an issue or milestone is ready to build, or the owner asks you to run the loop or QA a pull request. Never merges on an unmet criterion."
---

# QA loop

This is the one skill that runs the whole loop. You coordinate it: a builder agent makes the change on a branch, agents that didn't build it check it, every finding becomes a fix or an issue, and you go around again until every acceptance criterion passes with evidence attached. Then the owner plays it. The other skills do the individual steps; this one says what runs when, and when to stop.

Clint's view, from building his own games this way: "The QA loop and this process is also what makes lower models perform closer to larger models." So run every step on every task, even when the change looks small.

The builder and the checkers are different agents (subagents or separate sessions). If you built the change yourself, you can still run the loop, but the planted bugs, the review and the UAT go to agents that didn't build it.

## Read first

1. The project's agent instructions (`CLAUDE.md` or `AGENTS.md`) and the dev and QA loop rules (in the take-home kit: `kit/rules/DEV_AND_QA_LOOP_RULES.md`).
2. **The acceptance criteria** for the task: the issue, or the milestone's PRD in `docs/prd/`. If there are none, or one can't fail as written, stop and ask the owner. You can draft them with the `prd-milestone` skill, but nothing gets built until the owner approves them.
3. The game design doc (GDD) sections the task touches, and its decision log.
4. The project's commands: build, the one headless test command, seeded replays, serve, screen captures.
5. The exact commit the work starts from (usually the head of main), the stored replay results and baselines, and the last regression report.

## Steps

1. **Set up the loop.** Write down the task, its criteria IDs with the method for each (Unit, Replay, UAT, Review or Playtest), the starting commit, and the maximum number of rounds. Use the owner's number; if they haven't given one, use 3 and say so in the report. A round is one pass through steps 3 to 9.
   - For a milestone, run the loop on each of its issues, then one final round on the milestone build against the whole PRD before the owner plays it.
2. **Build on a branch.** The builder takes the issue, branches from the starting commit, writes the tests with the code, runs the suite, captures frames of any visual change, updates the GDD, README and changelog in the same pull request, and opens the pull request naming the criteria it claims. What the builder says about its own work is a claim to check.
3. **Run the deterministic checks yourself.** Check out the pull request's exact commit in a clean worktree. Run the full test suite headless, and every seeded replay against its stored expected result. Read the output to the last line, and record passed, failed and skipped, compared with main. A test that disappeared or became skipped is a finding.
4. **Prove each new check can fail.** For every test or check the task adds, plant a bug (a mutant) in the game code it guards, never in the test: flip a comparison, drop a call, change a constant.
   - Confirm the bug applied (`git diff` shows it) before you run anything.
   - It counts as caught only when the check fails on its own assertion, with the expected message. A crash or a syntax error isn't a catch.
   - Restore the file, confirm `git diff` is empty, and confirm the suite is green again.
   - A bug that survives is a finding: the check doesn't test what its name says. If a planted bug can't change behavior at all, write down why and drop it.
   - The agent that wrote a check tends to plant the bugs it already thought of, so plant them yourself or hand them to a checker. (`kit/examples/cinderdelve/mutations.excerpt.sh` in the take-home kit is an excerpt from a real game's script that does this.)
5. **Independent review.** Start a different agent with fresh context (a new subagent or session) and have it run the `independent-review` skill on the pull request at the exact commit. Give it the pull request, the criteria and the commands. Don't give it the builder's conversation, notes or self-assessment, or your opinion of the work. Tell it to try to break the change, and that "nothing real found" is an acceptable answer.
6. **Security.** If the change touches input, files or mods, the network, saves and settings, secrets or dependencies, the review covers the security list in `independent-review`, and you confirm the release build has no test hook or debug tools in it. Anything touching accounts, payments or player data also goes to the owner, who decides whether it needs its own security review.
7. **UAT.** A UAT agent that didn't build the change plays the build like a player against every criterion marked UAT, with a screenshot per criterion. Use `uat-browser` for a web build. For another engine, use a Model Context Protocol (MCP) server for the engine or editor, or browser or computer use, with the same rules: real input, every attempt reported, every screenshot looked at. Test against the criteria and the GDD, not against the diff.
8. **Regression check.** Run `regression-check` from the starting commit to the pull request's commit. An unintended difference is a regression, even when every test passes.
9. **Sort every finding.** Each one becomes one of these, and the report says which. (A reviewer's suggested fix is a draft, checked like any other change.)
   - **A fix on the same pull request:** an unmet criterion, or an S1 or S2 finding in the change.
   - **An issue:** an S3, something out of scope, or something already broken on main. Link it.
   - **A question for the owner:** a design or taste call. Record the answer with `game-design-doc`.
   - **Rejected:** only with a written reason, which the next round's reviewer sees and can contest.
10. **Go around again.** The builder fixes on the same branch. Run steps 3 to 9 on the new commit, with a new fresh reviewer who gets the earlier findings and confirms each fix, then looks for new bugs in the fixes (fixes cause bugs too). Stop when a round comes back with every criterion passing with evidence and no S1 or S2 open, or when a stop rule fires. Playtest criteria stay open for the owner.
11. **Hand it to the owner.** For a progressed build (a milestone, or anything that changes feel), give the owner the build, its commit and the playtest questions from the PRD. Their notes go through `playtest-to-issues`, and each new issue starts its own loop.
12. **Merge only when the owner says so.** Nothing merges with an unmet criterion or an open S1 or S2. The owner decides what ships.

## Stop rules

- **The same failure survives two fix attempts:** stop patching. Find the cause, or simplify (a smaller change, a split task, a plainer approach), and tell the owner which. Two failed fixes means the picture of the problem is wrong.
- **The maximum number of rounds is reached:** stop and report what passes, what doesn't, and what was tried. The owner decides whether to split the task, change its scope or allow more rounds.
- **Done means a clean round, with evidence.** Reaching a round count doesn't make it done, and neither does a feeling that it's right now.

## Evidence rules

- Read the whole log, the whole diff and the last line before you claim anything. The failure is usually in the part that got skipped.
- Say "passed" only with the evidence attached: the test name and totals, the output's last line, a screenshot you've looked at, the replay hash.
- Every result names the exact commit it ran on, never "main" or "latest". If the branch moved, run it again.
- Re-run the most important check yourself before you rely on another agent's report of it.
- Re-run a failure alone before you call it flaky or pre-existing. Two runs on one machine can break each other through a shared engine user folder, a port or a cache.
- A check nobody could run hasn't passed. Mark it "can't verify", with the reason and who can run it.

## What to produce

A QA report as a comment on the pull request (or `qa/<pr>-<commit>.md` if you can't comment), updated each round:

```markdown
## QA loop: PR <number> at <commit>, round <n> of <max>
Status: READY FOR OWNER | NEEDS FIXES | STOPPED (<which stop rule>)
Criteria from: <issue or PRD>

| AC | Method | Result | Evidence |
|---|---|---|---|
| AC-1 | Unit | PASS | test_orbit.gd::test_full_ring_time |
| AC-7 | UAT | FAIL | uat/pr-12/AC-7-gameover.png: game over at 2.3 s, criterion says within 1 s |
| AC-9 | Playtest | OWNER | Question for the owner's next playtest |

Checks run: <command>: <passed>/<total>, <skipped> skipped (main: <total>). Last line: "<last line>"
Replays: <n> run, <n> match their stored results

| Planted bug | File:line | Check that should catch it | Caught? |
|---|---|---|---|
| Ring time compares with < instead of <= | orbit.gd:41 | test_full_ring_time | Yes, failed on its assertion |

| Finding | Severity | From | Status |
|---|---|---|---|
| A corrupt save loads a negative score | S1 | Review, round 1 | Fixed in <commit> |

Security: <what the change touched, what was checked, findings> | doesn't touch input, files, network, saves or secrets
Regression: <old>..<new>: <no differences | each difference, intended or a regression with its issue>
UAT: <report path>: <n> of <m> criteria passed
Open issues: <links>
Not checked: <what wasn't checked, and why; every pass misses something, so "nothing" isn't an answer>
Owner playtest: not yet | notes filed as <issues>
```

## Never

- Never start building a task that has no acceptance criteria.
- Never let the builder grade its own work, and never review a change you built.
- Never mark a criterion PASS without evidence you've looked at.
- Never weaken a test, a criterion, a stored result or a baseline to get a green run. Criteria change only in the PRD's change log, with the owner's approval.
- Never patch the same failure a third time. Stop and simplify.
- Never claim a result from a truncated log, a skimmed diff, or a run on a different commit.
- Never merge with an unmet criterion or an open S1 or S2, or without the owner's say.
- Never print, quote or commit a secret.
