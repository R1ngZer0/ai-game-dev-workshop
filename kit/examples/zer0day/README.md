# ZER0 DAY: Cyber Defense (real excerpts)

ZER0 DAY is my four-game arcade cabinet: Packet Storm, Packet Storm: ICS, Lateral and Threat Hunter, all built agent-first in Godot 4. Agents write all the code; I'm the owner and the playtester. The repository is private, so these are excerpts, shared to show what the documents actually look like on a project that's well past the vertical slice.

Read them after the small example in [../EXAMPLE_GDD.md](../EXAMPLE_GDD.md). The example shows the template filled in; these show what a design doc and an agent instructions file turn into after a few weeks of real work: denser, full of dated rulings, and still the single source of truth.

## What's here

| File | What it is | What to look for |
|---|---|---|
| [CLAUDE.excerpt.md](CLAUDE.excerpt.md) | Most of the project's `CLAUDE.md`, the file every coding agent reads at the start of every session. | Who decides what (I handed routine game calls to the project manager agent and kept visual and critical ones). The nine architecture rules. "How to verify work", including the visual-work rule and "never mark a milestone done until its exit gate is met." The security note about removing the coding agent from the cabinet before public use. |
| [DESIGN_excerpts.md](DESIGN_excerpts.md) | About 300 of the design doc's 2,380 lines. | The summary and the decisions locked up front. Simulation separate from presentation, and the four things determinism buys. Every asset by logical ID, with a real manifest entry and the missing-asset report. Packet Storm's full design, including my playtest notes and the provisional rulings an agent made while building. The build plan, where every milestone has an exit gate. |

## How these map to the kit

- **The GDD template's technical section** (simulation separate from presentation, a seeded fixed-step simulation, assets by logical ID) comes straight from the Architecture and Asset pipeline sections here.
- **Rule 2 (the design doc is the contract):** the first line of `CLAUDE.md` makes `DESIGN.md` the source of truth and tells agents to update it when a decision changes.
- **Rule 1 (the human owns the product, and delegates):** see the opening of `CLAUDE.md`, and "Provisional rulings ... pending Clint's confirmation" in the design doc. Agents fill gaps in data, label them provisional, and I confirm or overrule.
- **Rule 12 (the human plays for feel):** "Playtest notes (Clint)" under Packet Storm. My notes are quoted in my own words, each with the direction it turned into.
- **Rule 7 (deterministic tests):** the bot sims, the balance targets they enforce, and replays checked against stored hashes.
- **Rule 13 (look at visual work):** "Look at your visual work" in `CLAUDE.md`, plus the capture commands.

## What was changed

The note at the top of each file says it, and here's the detail: agent names are replaced with their roles ("the project manager agent", "the builder agent"), the repository's internal name and private pull request numbers are removed, the development machines are described generically, number ranges and dashes are rewritten to match this repo's style, and long sections are cut where marked *[omitted]*. Nothing else was reworded.
