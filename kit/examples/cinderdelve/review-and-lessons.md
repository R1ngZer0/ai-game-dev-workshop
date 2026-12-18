# What review caught, and what we learned (excerpt)

> Excerpt from CinderDelve's launch report (`docs/report/`), written by the project manager agent the morning of the soft launch, shared with permission; lightly edited to remove internal names (agent names are replaced with their roles), private issue and pull request numbers, hosts, and anything about the game's license and payment systems.

CinderDelve reached its soft launch after one weekend of agent work: 91 pull requests merged between Friday evening and Sunday night, built and reviewed by agents, with me as the owner and playtester. This is the part of the report I'd want anyone building this way to read: what review caught before it shipped, and the process lessons.

## How the art was disclosed

From the report's list of what shipped:

- **Art.** Every sprite is pixel data written by our AI agents and drawn by the game's own renderer: no image-generation model, no image files, no artist's work used as input. That covers animated heroes and monsters, distinct hero silhouettes, the title scene, and brand assets cut from the game's own renderer.
- **Music and sound.** Clint's seven HydroGene picks (CC0) plus a shop slot. (How the music was chosen: [music-shortlist.md](music-shortlist.md).)
- **Security and quality gates.** CI runs on every PR: an internal-name gate, a site consistency check, a copy gate (no "hard mode"), sprite and font checks, a bundle check, a built-equals-shipped check, and generated security headers with a hashed CSP, tested in a real browser.

## Defects caught by review before they shipped

- **A review round (a developer agent):** the floor-8 portal was drawn over the Lich, which spawns on it, hiding the boss. This was already on main and is fixed.
- **A mutation case (the project manager agent):** the test passed on Node's own EISDIR text, not on the build's guard. Fixed by the builder agent.
- **Sunday night, Clint's staging feedback round:**
  - **Security headers missing (the project manager agent, confirmed by the security agent):** every static page was served with no CSP, HSTS, nosniff or Referrer-Policy. The architecture doc planned a generated `_headers` file that nobody built. That would have failed the soft-launch gate. Built as a hashed CSP, live on staging, and the security agent ticked it (staging-scoped).
  - **That fix's own tests (the builder agent):** the hash test compared the hash with the function that produced it, so a `trim()` bug passed while the game would not boot, and the file format was unchecked. Fixed with a real-browser test under the generated CSP and a wrong-hash control. A follow-up adds the duplicate-header rule.
  - **Loop seam (the project manager agent):** in WebKit, so on every iPhone, the seam never fired. WebKit reports a finite but wrong track length (84.7 s against a real 82.0 s), and the code trusted it. The hard restart and about 350 ms of silence, Clint's #2 complaint, would have stayed on iPhone. Fixed by preferring the length baked from the file.
  - **PRESS START (the project manager agent):** in WebKit a tap on the title passed no click (the listener was on window), so an iPhone player would hear the music but be stuck at TAP TO START forever. Fixed by a listener on the title element; a developer agent added a WebKit browser test and CI now installs WebKit.

*[omitted: two review catches in the license and payment system]*

## Process lessons

- **A merge went in before its pre-merge landing check had been done** (the project manager agent's miss; the marketing agent flagged it). From now on, every merge gets an evidence review posted as its own step, before the merge. On the next one, the review and the merge were chained in one command and the order was wrong; the one after was the first clean run.
- **Copy that outruns the facts (the marketing agent, 4 times on Saturday):** "hard mode" sold a feature the code lacks; a Depths floor count was wrong; "hand-authored art" claimed a process we didn't use; and "untagged (defensible)" presented itch's AI-disclosure requirement as an option. All were caught in review before publishing. The working mitigation is mechanical: grep the source for each claim before pushing. The marketing agent's tell for the last kind: a requirement followed by "or".
- **Review rounds converge only with a stop rule:** one PR took 5 rounds, each finding real small-screen issues. A PM bar (supported sizes, and what's logged instead of blocking) ended it inside the timebox.
- **A code read catches what tests can't:** a dangling `else` redrew the title on every frame of play. npm test, the gates and 320 mutants all passed it.
- **Age and origin before contents (the security agent):** we hit five stale artifacts in one day, across four of us (a stale `dist/` twice, a stale head, an unpopped stash, a deploy that rebuilt the previous main, and a doc describing an old page). Each one read like a real finding. Before reading an artifact for a verdict, ask what produced it, when, and whether the thing being judged is inside it. A gate result belongs to a commit, and a moved head voids it.
- **Test in the engine the user has:** two of Sunday night's three catches were iPhone-only (WebKit), and the authors had only Chromium. The fix that stuck: CI now installs WebKit, and reviews probe in WebKit iPhone emulation against the build served the way staging serves it (no byte ranges, the real headers). The check depends on the pinned Playwright version: a newer WebKit sends the click anyway, so a Playwright upgrade needs the WebKit tests re-proven.
