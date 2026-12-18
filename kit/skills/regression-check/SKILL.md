---
name: regression-check
description: "Compare a game build with the previous one using test counts, seeded replays, stored hashes and screenshots, then report exactly what changed and whether each change was intended. Use on every merge to main, before a release, or when a build feels different and nobody knows why."
---

# Regression check

A regression is anything that worked in the last build and doesn't in this one. In a deterministic game you can find most of them mechanically: the same seed and the same input should give the same result, so any difference is either a change someone intended or a bug. Your job is to measure every difference and sort it into one of those two piles.

## Read first

1. Which two builds you're comparing: two commits or tags (usually the last release or the previous main, and the new head).
2. Where the baselines live: stored replay hashes (for example `replays/` or `tests/golden/`), baseline screenshots, the last regression report.
3. The project's commands for tests, replays and captures (the README or `CLAUDE.md`).
4. **After you've measured** (not before), the pull requests merged between the two builds and their acceptance criteria. You need them to sort intended changes from regressions, but reading them first biases what you look for.

## Steps

1. **Build both versions from clean checkouts** (separate worktrees). Never compare against a working tree with uncommitted changes, and never trust a build folder you didn't just build: stale output is the most common false result.
2. **Tests.** Run the full suite on both. Record total, passed, failed and skipped, per suite if the runner reports it. A test that disappeared, or became skipped, is a finding even if everything passes.
3. **Seeded replays.** Run every recorded replay on both builds. For each one, record the final state hash, score, level or wave reached, and tick count. Any difference means the game plays differently.
4. **Screenshots.** Capture the same seeded moments on both builds (the same seed, the same tick or frame), compare them pixel by pixel with a small threshold, and look at every one that differs. Save the pairs side by side.
5. **Performance**, if the project records it: frame time percentiles on the same replay, load time, build size.
6. **Sort every difference:**
   - **Intended:** a merged pull request names this change, and its acceptance criteria call for it. That pull request should also have updated the stored baseline, with a reason.
   - **Unintended:** anything else. Treat it as a regression until someone shows otherwise.
7. **For each regression,** find the first commit that causes it if you can (bisect with the replay as the test), and file an issue with the evidence.

## What to produce

`regressions/<old>..<new>.md`:

```markdown
## Regression check: <old commit> -> <new commit>

Tests: old <passed>/<total> (<skipped> skipped), new <passed>/<total> (<skipped> skipped)
Removed or newly skipped tests: none | <list>

| Replay | Old hash | New hash | Old score / wave | New score / wave | Verdict |
|---|---|---|---|---|---|
| seed-42 | 9f2c... | 9f2c... | 18,420 / 6 | 18,420 / 6 | same |
| seed-7 | 41aa... | 03be... | 9,100 / 4 | 7,350 / 3 | UNINTENDED (first bad commit: abc123) |

Screenshots: <n> compared, <n> differ: <list with side-by-side paths and verdicts>
Performance: p95 frame time old <x> ms, new <y> ms

Intended changes: <each, with the pull request that explains it>
Regressions: <each, with the issue filed>
```

A regression found is a good result. Report it plainly.

## Never

- Never update a stored hash or a baseline screenshot to make a check pass, unless a merged pull request explains why the change is intended. If it doesn't, the difference is a regression.
- Never hide or skip a failing or missing test to get a clean report.
- Never call a run clean without reading the full output to its last line.
- Never compare builds you didn't build from clean checkouts of the named commits.
- Never fix the regression in this task. Report it, with the evidence, and file the issue.
