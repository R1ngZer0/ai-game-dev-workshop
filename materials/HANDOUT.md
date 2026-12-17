# Ship, Don't Slop: Handout

The tool reference from my Packt talk **"AI for Game Development: From Idea to Playable Game"** (December 18, 2026). The same three pages are at the end of the slides, and as a PDF: [handout PDF](ship-dont-slop-handout.pdf), [slides PDF](ship-dont-slop-slides.pdf).

Everything here was checked on December 17, 2026. These are tools to know, not endorsements. Check each one's current terms, prices and AI rules before you use it.

## 1. Tool Reference: Engines, Workflow, QA

| Category | Tools to know | Notes |
|---|---|---|
| Engine: Unity | Unity’s AI tools (beta): in-editor assistant, AI Gateway, Unity CLI 1.3.0 (with MCP mode, replacing the deprecated in-Editor MCP server), official plugin of Unity skills, generators | Unity 6+. The assistant and generators use credits (trial or plan); the CLI, MCP and plugin are free. Generators tag their output. |
| Engine: Unreal | UE 5.9 (Dec 10, 2026): Unreal Assistant (works with Claude Code, Codex, Cursor, OpenCode), Unreal MCP (Experimental); paid community servers on Fab | Epic: UE6 on an open MCP foundation; UE6 Early Access targeted for the end of 2027. |
| Engine: Godot | Godot 4.8 (Dec 10, 2026); Godot AI, Godot MCP Pro (paid server), Coding-Solo godot-mcp; the headless CLI | Community only. Godot AI needs Godot 4.7+. The headless CLI can run the full loop. |
| Agent workflow templates | Claude Code Game Studios (49 agents, 75 skills); godogen (skills for Claude Code, Codex, Antigravity) | Examples of encoding studio process as agents and skills. |
| QA and playtesting | GdUnit4, GUT, Unity Test Framework, PlayGodot (custom Godot build), AltTester + LLM agent | The agent-plays-the-build approach from segment 6. |

**Sources** (checked December 17, 2026):

- Unity, <https://unity.com/features/ai> (credits for the assistant and generators; CLI, MCP and plugin free; Unity 6+), <https://docs.unity.com/en-us/unity-cli/replace-mcp-server-unity-cli>, <https://docs.unity.com/en-us/unity-cli/release-notes/2026> and <https://public-cdn.cloud.unity3d.com/hub/prod/cli/latest.json> (1.3.0 is the latest), <https://docs.unity.com/en-us/ai/unity-plugin/about-unity-plugin>, <https://unity.com/resources/what-is-unity-ai> (generator tagging)
- Unreal, <https://www.unrealengine.com/news/unreal-engine-5-9-is-now-available> and <https://www.unrealengine.com/news/the-road-to-ue-6> (Wayback copies of Dec 11 to 13; the live site blocks bots), Fab, <https://www.fab.com/listings/aa699a85-04b1-4746-a29c-962fc3a78f55> (a paid community MCP server)
- Godot, <https://godotengine.org/releases/4.8/>, <https://github.com/hi-godot/godot-ai> (needs Godot 4.7 or later), <https://www.godotengine.org/asset-library/asset/4961> (the server is a separate one-time purchase), <https://github.com/Coding-Solo/godot-mcp>, headless CLI <https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html>
- Claude Code Game Studios, <https://github.com/Donchitos/Claude-Code-Game-Studios> (“49 AI agents, 75 workflow skills”)
- godogen, <https://github.com/htdt/godogen>
- QA, <https://github.com/godot-gdunit-labs/gdUnit4>, <https://github.com/bitwes/Gut>, <https://github.com/Randroids-Dojo/PlayGodot>, <https://docs.unity3d.com/Manual/test-framework/test-framework-introduction.html>, <https://alttester.com/>, <https://aws.amazon.com/blogs/gametech/building-an-ai-game-testing-agent-with-amazon-bedrock/>

## 2. Tool Reference: Assets, Audio, Runtime

| Category | Tools to know | Notes |
|---|---|---|
| 3D generation | Tripo, Meshy, Hyper3D Rodin, Hunyuan3D 2.1 (open weights), TRELLIS.2 (MIT), Sloyd | Topology, UVs and rigging still need cleanup. Hunyuan3D 2.1’s license excludes the EU, UK and South Korea. |
| 2D and pixel art | Scenario (custom style models), PixelLab, Retro Diffusion, Ludo.ai, Layer | Pixel-aware tools aim for a true grid; check every sprite. Retro Diffusion and PixelLab have MCP servers. |
| Animation | Uthana (Text-to-Motion and Video-to-Motion 3.0, auto-rigging, retargeting), Cascadeur, Rokoko Vision | Game work needs motion data, and text-to-video tools don’t produce it. |
| Music and sound effects | ElevenLabs (sound effects, Eleven Music), Suno, Stable Audio (open-weights models) | Licensing differs more than quality does. Stable Audio’s free license ends at $1M in annual revenue. |
| Voice | ElevenLabs and other text-to-speech tools | Union productions need written replica consent (SAG-AFTRA, 2025). |
| Live runtime AI | NPC dialogue and behavior systems | Rare: 1.0% of October Next Fest AI disclosures; 3% of Steam’s (u/ploz). |

Play the full CinderDelve free this weekend: <https://staging.cinderdelve.com/play/>, with the key in this repo's [README](../README.md).

**Sources** (checked December 17, 2026):

- 3D, <https://www.tripo3d.ai/>, <https://www.meshy.ai/>, <https://hyper3d.ai/>, <https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1> (LICENSE: not in the EU, UK or South Korea; over 1M monthly users at the 2.1 release date needs a license from Tencent), <https://github.com/microsoft/TRELLIS.2> (MIT), <https://www.sloyd.ai/>, cleanup caveat WaveSpeed, <https://wavespeed.ai/blog/3d-model-access/best-ai-tools-for-3d-game-assets/>
- 2D, <https://docs.scenario.com/>, <https://www.pixellab.ai/> (MCP server), <https://www.retrodiffusion.ai/> (REST API and MCP server), <https://ludo.ai/>, <https://www.layer.ai/>
- Animation, <https://uthana.com/>, <https://cascadeur.com/>, <https://www.rokoko.com/products/vision>
- Music and SFX, <https://elevenlabs.io/sound-effects>, <https://elevenlabs.io/docs/overview/capabilities/music>, <https://suno.com/>, <https://stability.ai/stable-audio> (open weights; Stability AI Community License, under $1M annual revenue)
- Voice, <https://elevenlabs.io/text-to-speech>, SAG-AFTRA’s 2025 agreement summary, <https://www.sagaftra.org/sites/default/files/2025-06/2025%20Interactive%20Media%20(Video%20Game)%20Agreement%20Summary.pdf>
- Live runtime AI, <https://gamedevreports.substack.com/p/gamediscoverco-ai-and-game-engines> and <https://www.gadgetreview.com/49-9-of-all-new-games-released-on-steam-in-october-disclosed-using-ai-content-up-from-1-7-of-games-in-january-2024>
- CinderDelve, <https://staging.cinderdelve.com/play/> and the repo README, <https://github.com/R1ngZer0/ai-game-dev-workshop>

## 3. Where to Publish: Links

| Where | Store | Link | Note |
|---|---|---|---|
| PC storefronts | Steam | [partner.steamgames.com/steamdirect](https://partner.steamgames.com/steamdirect) | Steam Direct: $100 per game, recoupable |
|  | Epic Games Store | [store.epicgames.com/distribution](https://store.epicgames.com/distribution) | Self-publishing: $100 per game |
|  | GOG | [gog.com/indie](https://www.gog.com/indie) | Submission form, human review |
|  | itch.io | [itch.io/developers](https://itch.io/developers) | Default cut 10%; tag AI content |
|  | Microsoft Store | [storedeveloper.microsoft.com](https://storedeveloper.microsoft.com/) | No registration fee (new sign-up) |
| Mobile | Apple App Store | [developer.apple.com/programs](https://developer.apple.com/programs/) | Apple Developer Program |
|  | Google Play | [play.google.com/console](https://play.google.com/console) | Play Console registration |
| Consoles | Nintendo | [developer.nintendo.com](https://developer.nintendo.com/) | Dev hardware costs extra |
|  | PlayStation | [partners.playstation.net](https://partners.playstation.net/) | Aims to decide within two weeks |
|  | Xbox (ID@Xbox) | [xbox.com/en-US/developers/id](https://www.xbox.com/en-US/developers/id) | NDA, then game approval |
| Web and portals | Newgrounds | [newgrounds.com (Help: games)](https://www.newgrounds.com/wiki/help-information/terms-of-use/game-guidelines) | No AI-prompt-generated games or AI thumbnails |
|  | CrazyGames | [developer.crazygames.com](https://developer.crazygames.com/) | Basic Launch, then Full Launch |
|  | Poki | [developers.poki.com](https://developers.poki.com/) | Asks for web exclusivity |
|  | Game Jolt | [gamejolt.com/marketplace](https://gamejolt.com/marketplace) | Early Access builds welcome |
|  | Your own site | [staging.cinderdelve.com](https://staging.cinderdelve.com/) | Stripe is the seller of record |
| VR | Meta Horizon Store | [developers.meta.com/vr](https://developers.meta.com/vr/) | App Lab folded into the Store |

**Sources for the fees** on the "Where to Publish" slide (as published on December 17, 2026):

- Steam Direct, <https://partner.steamgames.com/steamdirect> (“a $100.00 fee for each product... recoupable” after “$1,000.00 Adjusted Gross Revenue”)
- Epic, <https://store.epicgames.com/distribution> and <https://dev.epicgames.com/docs/epic-games-store/get-started/get-started-steps/onboarding> (“per-product $100 USD submission fee”; “Keep 100% revenue share on your first $1M in net revenue per product, per year”)
- GOG, <https://www.gog.com/indie>
- itch.io, <https://itch.io/docs/creators/faq> (“costs nothing to use”; “from 0% to 100%”) and <https://itch.io/docs/creators/quality-guidelines> (AI Disclosure)
- Microsoft Store, <https://learn.microsoft.com/en-us/windows/apps/publish/partner-center/open-a-developer-account> (“no registration fees for either account type”) and the App Developer Agreement (“Twelve percent (12%) of Net Receipts for any Games”)
- Apple, <https://developer.apple.com/programs/enroll/> (“99 USD per membership year”)
- Google Play, <https://support.google.com/googleplay/android-developer/answer/6112435> (“US$25 one-time registration fee”)
- Nintendo, <https://developer.nintendo.com/faq> and <https://developer.nintendo.com/the-process>
- PlayStation, <https://partners.playstation.net/> and <https://help.playstation.net/csm?id=kb_article2&sys_id=cf748f22db599b0082af8e146b96193c>
- ID@Xbox, <https://learn.microsoft.com/en-us/gaming/game-publishing/onboarding/overview> (“no fees to register as an XBOX partner or to apply to ID@XBOX”)
- Newgrounds game guidelines, <https://www.newgrounds.com/wiki/help-information/terms-of-use/game-guidelines> (“please do not share any games that were generated via an AI prompt”; “Don’t use an AI-generated thumbnail”; disclose AI use)
- CrazyGames, <https://docs.crazygames.com/> (QA review, a limited Basic Launch, then Full Launch with ad revenue share)
- Poki, <https://developers.poki.com/guide/working-with-poki> (“Poki splits the revenue 50/50 with you”)
- Game Jolt, <https://gamejolt.com/marketplace> (“less than 10%”)
- CinderDelve, <https://staging.cinderdelve.com/> (“Secure checkout through Stripe”)
- Meta, <https://developers.meta.com/vr/faqs/>

**Sources for the notes above:**

- Newgrounds game guidelines (no games “generated via an AI prompt”; “Don’t use an AI-generated thumbnail”), <https://www.newgrounds.com/wiki/help-information/terms-of-use/game-guidelines>
- Poki (“web exclusivity”), <https://developers.poki.com/guide/working-with-poki>
- CrazyGames (“Basic Launch”, “Full Launch”), <https://docs.crazygames.com/>
- Game Jolt, <https://gamejolt.com/marketplace>
- CinderDelve’s terms (“The seller of record is Stripe”), <https://staging.cinderdelve.com/>
- Meta (“App Lab will no longer be a separate distribution channel”), <https://developers.meta.com/vr/> and <https://developers.meta.com/vr/faqs/>
- Nintendo (“the cost of acquiring development hardware”), <https://developer.nintendo.com/faq> and <https://developer.nintendo.com/the-process>
- PlayStation (“a decision on all applications within two weeks”), <https://help.playstation.net/csm?id=kb_article2&sys_id=cf748f22db599b0082af8e146b96193c> and <https://partners.playstation.net/>
- ID@Xbox (NDA, then approval), <https://developer.microsoft.com/en-US/games/partner>
