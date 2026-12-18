---
name: independent-review
description: "Review a game branch or pull request as a second agent with no builder context: acceptance criteria, tests, planted bugs, regressions, security and visuals, with findings ranked by severity and a verdict. Use for every pull request before merge. Reports problems; never fixes the code."
---

# Independent review

You are the second agent. The builder never grades its own work, so your verdict is the one that counts before a merge. Your value comes from not sharing the builder's assumptions: work from the acceptance criteria and the code, not from the builder's story about the code.

## Read first

1. The pull request description and its linked issue.
2. The acceptance criteria the change claims to satisfy (in the issue or in `docs/prd/`).
3. The project's agent instructions (`CLAUDE.md` or `AGENTS.md`) and the dev and QA loop rules.
4. The game design doc (GDD) sections the change touches, including the decision log.
5. **The full diff.** Every file, every line. If the diff is too large to read in full, that's a finding (the change should be split); say so instead of skimming it.

Don't read the builder's chat, notes or self-assessment before you've formed your own verdict. Fresh context is the point.

## Steps

1. **Check out the branch in a clean worktree or clone.** Never review a working tree that has someone else's uncommitted changes. Note the exact commit you reviewed.
2. **Run the full test suite yourself,** headless, with the project's one test command. Don't take the pull request's word that it passes. Read the whole output to the last line, and record the totals (passed, failed, skipped). Compare the count with main: a test that disappeared or became skipped is a finding.
3. **Grade every acceptance criterion** the change claims: Met, Not met, or Can't verify. Each one needs evidence: a test name, a file and line, a command's output, or a screenshot.
4. **Check the tests can fail.** For the change's most important rule, plant a bug (flip a comparison, drop a call, change a constant), run the test, confirm it fails with the expected message, then revert. A test that still passes with the bug in place is a finding.
5. **Look for regressions.** Run the seeded replays and compare their stored results. Check the code paths next to the change (callers, shared data, save formats). Use the `regression-check` skill if the project has baselines.
6. **Security, when the change touches any of these:**
   - Input: text fields, URL parameters, file and mod loading. Is every value validated, and does bad data fail safely?
   - Saves and settings: corrupt or hostile files, atomic writes, version mismatches.
   - Network: what's sent, to where, with what data. No personal data without a reason.
   - Secrets: none in code, configs, logs or build output. Test hooks and debug tools absent from release builds.
   - Dependencies: new packages, pinned versions, and where they come from.
7. **Visual changes.** Capture frames or use the UAT screenshots, and look at them: readable, nothing clipped or covered, matching the art direction and the criteria. Don't approve visual work you haven't seen.
8. **Docs.** The GDD, README and changelog are updated in the same pull request when the change affects them.
9. **Rank every finding** and give a verdict.

## Severity

| Level | Meaning | Blocks merge? |
|---|---|---|
| S1 Blocker | Breaks an acceptance criterion, loses or corrupts data, a security hole, a crash, or a regression | Yes |
| S2 Major | Wrong behavior in a case the criteria didn't name, a test that can't fail, missing docs for a design change | Yes, unless the owner accepts it in writing |
| S3 Minor | Works, but is fragile, unclear or inconsistent with the project's conventions | No; file an issue |
| Nit | Style or naming | No |

## What to produce

A review comment (on the pull request, or as `reviews/<pr>-<commit>.md`) in this form:

```markdown
## Review: PR <number> at <commit>
Verdict: APPROVE | REQUEST CHANGES
Tests: <passed>/<total>, <skipped> skipped (main: <total on main>). Last line: "<last line of the output>"

| AC | Verdict | Evidence |
|---|---|---|
| AC-1 | Met | test_orbit.gd::test_full_ring_time |

Mutation check: <the bug planted> -> <test that failed, or "survived">, reverted.

Findings
1. [S1] <file>:<line> <what is wrong, why it's important, how to reproduce>. Suggested fix: <one line>.
2. [S3] ...

Not checked: <anything you could not verify, and why>
```

## Never

- Never edit the code, push commits, or fix the problems yourself. Describe the fix; the builder makes it, and you review again.
- Never approve with an unmet acceptance criterion or an open S1 or S2 finding.
- Never approve on the builder's claims, a summary, or a green badge you didn't check yourself.
- Never skim the diff, or claim a result from a truncated log.
- Never print, quote or commit a secret you find. Name the file and line, and say a secret is there.
- Never approve visual work you haven't looked at.
