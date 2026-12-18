# AI for Game Development: Ship, Don't Slop

Materials for my talk **"AI for Game Development: From Idea to Playable Game"** (Packt, December 18, 2026), and the home for the full hands-on workshop and course that follow it.

By Clint Bodungen.

## Hand it to your AI

Everything in this repo is written so an AI coding agent can use it directly. In most cases, you can point your agent at the whole repo (or give it just the files you want) and it will know what to do from there: set up the templates, install the skills, and start working with you on your game.

1. **Make a GitHub repo for your game** (a free account is enough, and private is fine), then clone it to your machine. This whole process runs through git, issues and pull requests, so your agent needs a repo to work in.
2. **Install the [GitHub CLI](https://cli.github.com/)** and sign in with `gh auth login`, so your agent can open issues and pull requests for you.
3. **Open your coding agent in that folder** (Claude Code, Codex or whichever you use) and paste something like this:

```
Read https://github.com/R1ngZer0/ai-game-dev-workshop, starting with README.md and kit/README.md.
Then set up this repo to build my game that way: add the skills, put the short version of the
rules in CLAUDE.md (or AGENTS.md), and help me write a game design doc for my idea:
[describe your game]. Track the work as GitHub issues and pull requests, and run each task
through the qa-loop skill.
```

You're still the product owner. Read what it sets up, make the design calls, and play the builds yourself.

## The QA loop

This is the most important part of the process, and it's what separates a game that's ready for production from AI slop. In my experience, it's also what makes smaller models perform closer to the big ones.

- **The skill:** [qa-loop](kit/skills/qa-loop/SKILL.md) runs the whole loop from one place. A builder agent works on a branch. Deterministic tests run, and every new check is proven by planting a bug it has to catch. A different agent reviews the pull request with fresh context, and an agent plays the build against the acceptance criteria (UAT). A regression check compares it with the last build. Every finding becomes a fix or an issue, and it goes around again until every acceptance criterion passes with evidence. Then you play it.
- **The rules:** [the dev and QA loop rules](kit/rules/DEV_AND_QA_LOOP_RULES.md), 17 of them, each with a one-line "why". Rules 6 to 11 are the QA loop. There's a short version at the bottom to paste into your `CLAUDE.md` or `AGENTS.md`.
- **The skills it calls:** [independent-review](kit/skills/independent-review/SKILL.md), [uat-browser](kit/skills/uat-browser/SKILL.md), [regression-check](kit/skills/regression-check/SKILL.md) and [playtest-to-issues](kit/skills/playtest-to-issues/SKILL.md).

## The talk (December 18, 2026)

One session has no room for hands-on walkthroughs or real demos, so the talk is the high-level version: the tips, the tricks and the overall process I use to build games with AI agents without shipping slop.

- **Slides:** [ship-dont-slop-slides.pdf](materials/ship-dont-slop-slides.pdf), or [ship-dont-slop-slides.pptx](materials/ship-dont-slop-slides.pptx) to see the ZER0 DAY gameplay clips play (in the PDF they're still frames).
- **Handout:** [HANDOUT.md](materials/HANDOUT.md), the tool reference and where to publish, with a link to every source. It's also the last three slides, and a PDF: [ship-dont-slop-handout.pdf](materials/ship-dont-slop-handout.pdf).

## The take-home kit

Everything from the talk's method, in files you can use on your own game today: [kit/](kit/README.md).

- **Templates:** a [game design doc](kit/templates/GAME_DESIGN_DOC_TEMPLATE.md) and a [PRD per milestone](kit/templates/PRD_TEMPLATE.md), with acceptance criteria written as checks before any code.
- **A worked example:** a small sample game's [design doc](kit/examples/EXAMPLE_GDD.md) and its [vertical-slice PRD](kit/examples/EXAMPLE_PRD_vertical_slice.md), filled in completely.
- **The rules:** my [dev and QA loop rules](kit/rules/DEV_AND_QA_LOOP_RULES.md), each with a one-line "why", plus a short version to paste into your `CLAUDE.md` or `AGENTS.md`.
- **The skills:** seven [Claude Code skills](kit/skills/) that run the loop: the [QA loop](kit/skills/qa-loop/SKILL.md) itself, the one entry point that runs every step until each acceptance criterion passes with evidence, plus design doc, PRD, independent review, playtest notes to issues, browser UAT with Playwright, and regression checks.
- **Real excerpts:** documents and test code from two of my own games, [ZER0 DAY: Cyber Defense](kit/examples/zer0day/) and [CinderDelve](kit/examples/cinderdelve/).

Start with the [kit README](kit/README.md), which says what to use in what order.

## Play CinderDelve free

CinderDelve is one of the three games I use as examples in the talk. For a few days after the talk, you can play the full game free. The free version gives you one daily run with the hero the day picks; the full game opens any hero, any seed, past dailies and the Depths mode.

1. Open https://staging.cinderdelve.com/play/
2. Choose **Unlock the full game**, then paste this key where it asks for your license:

```
eyJ2IjoxLCJraWQiOiJ0MSIsInByb2R1Y3QiOiJmdWxsIiwicGkiOiJjb21wOnBhY2t0LXRhbGstMjAyNi0xMi0xODo2SXNTcEFuRFV1TVVWSk1kIiwiaWF0IjoxNzk3NTQwOTU2fQ.C45vN0SagJJ7sSoi59rtWXnMcCPKX4luVgQ7DnVw36JOH7jmDdpqtxPjt_k_lTdARi9v8y9qCXaM9X1kg2JqTg
```

The key works on that site until the free window ends.

## The hands-on workshop (January 2027)

A full hands-on workshop with Packt, where we build a real game step by step with AI agents. The date isn't set yet; I'll post it here when it is. After that, the plan is a comprehensive multi-part course.

## License

MIT: see [LICENSE](LICENSE). Use the templates, rules and skills on your own games. The license covers the files in this repository; the names, art and screenshots of my games aren't part of it.
