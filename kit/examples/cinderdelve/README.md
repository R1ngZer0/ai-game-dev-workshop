# CinderDelve (real excerpts)

CinderDelve is a torch-lit pixel roguelite that runs in the browser, with a free daily dungeon and a paid full game. It ships as a single HTML file of JavaScript, developed by my agents, and every sprite is pixel data an agent wrote, drawn by the game's own renderer. The repository is private, so these are excerpts, chosen because they show the QA loop working on a real, shipped web game.

## What's here

| File | What it is | Rule it shows |
|---|---|---|
| [TESTING_excerpt.md](TESTING_excerpt.md) | The testing half of the game's developer guide: the test build with its read-only state readout, the seed gate, the determinism test, the mutation script, and testing gotchas. | 7 (deterministic tests), 8 (planted bugs), 9 (compare with the last build), 10 (test hooks never ship) |
| [browser-suite.excerpt.mjs](browser-suite.excerpt.mjs) | The harness and four tests from the game's Playwright browser suite, which runs in CI on every pull request. | 11 (the AI runs UAT), 10 (the shipped build has no hook) |
| [mutations.excerpt.sh](mutations.excerpt.sh) | The harness of the mutation script: each case plants one bug, rebuilds, and requires the suite to fail with the expected message. | 8 (a check never shown to fail proves nothing) |
| [music-shortlist.md](music-shortlist.md) | How the music was chosen: three candidates per slot, licenses read from the source, what was and wasn't verified, and the decision. | Create, buy or generate; 17 (disclose precisely) |
| [review-and-lessons.md](review-and-lessons.md) | From the launch report: the defects review caught before they shipped, and the process lessons. | 6 (the builder never grades its own work), 15 (read the whole thing), 17 (disclose precisely) |

## Three things to notice

1. **The test hook is built in, read-only, and proven absent from the shipped build.** The test build exposes `window.__cinderdelve.read()` and a `?seed` override. A test proves that reading changes nothing, the mutation script proves that test can fail, and a bundle check plus the `prod-smoke` test prove the hook never reaches players. That's the pattern the [`uat-browser`](../../skills/uat-browser/SKILL.md) skill assumes.
2. **Intended and unintended differences are handled differently.** When the seed gate fails, an unintended difference means fixing the code; an intended one means re-recording the baseline and saying why in the pull request. The [`regression-check`](../../skills/regression-check/SKILL.md) skill works the same way.
3. **The best catches came from a different agent.** Read the defects list: the hash test that compared a hash with the function that produced it would never have failed, and the agent that wrote it didn't see that. A second agent did.

## What was changed

The note at the top of each file says it. In short: agent names are replaced with their roles, private issue and pull request numbers and hosts are removed, one test seed that carried an internal working name is renamed, and everything about the game's license and payment systems is left out. Long sections are cut where marked.
