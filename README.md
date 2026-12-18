# AI for Game Development: Ship, Don't Slop

Materials for my talk **"AI for Game Development: From Idea to Playable Game"** (Packt, December 18, 2026), and the home for the full hands-on workshop and course that follow it.

By Clint Bodungen.

## The talk (December 18, 2026)

One session has no room for hands-on walkthroughs or real demos, so the talk is the high-level version: the tips, the tricks and the overall process I use to build games with AI agents without shipping slop.

- **Slides:** [ship-dont-slop-slides.pdf](materials/ship-dont-slop-slides.pdf), or [ship-dont-slop-slides.pptx](materials/ship-dont-slop-slides.pptx) to see the ZER0 DAY gameplay clips play (in the PDF they're still frames).
- **Handout:** [HANDOUT.md](materials/HANDOUT.md), the tool reference and where to publish, with a link to every source. It's also the last three slides, and a PDF: [ship-dont-slop-handout.pdf](materials/ship-dont-slop-handout.pdf).

## The take-home kit

Everything from the talk's method, in files you can use on your own game today: [kit/](kit/README.md).

- **Templates:** a [game design doc](kit/templates/GAME_DESIGN_DOC_TEMPLATE.md) and a [PRD per milestone](kit/templates/PRD_TEMPLATE.md), with acceptance criteria written as checks before any code.
- **A worked example:** a small sample game's [design doc](kit/examples/EXAMPLE_GDD.md) and its [vertical-slice PRD](kit/examples/EXAMPLE_PRD_vertical_slice.md), filled in completely.
- **The rules:** my [dev and QA loop rules](kit/rules/DEV_AND_QA_LOOP_RULES.md), each with a one-line "why", plus a short version to paste into your `CLAUDE.md` or `AGENTS.md`.
- **The skills:** six [Claude Code skills](kit/skills/) that run the loop: design doc, PRD, independent review, playtest notes to issues, browser UAT with Playwright, and regression checks.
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
