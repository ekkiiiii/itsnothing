+++
title = "Meowdieval Tactics: Building a Tactical Autobattler"
date = "2026-10-28"
author = "Jan-Erik"
description = "A first look at Meowdieval Tactics, and my work on Adventure Mode, the content pipelines behind it, and the web-based editor used to author them."
preview = "/video/meowdieval/killcam-adventure-boss.gif"
toc = true
tags = ["Unity", "C#", "game design", "backend"]
+++

**Meowdieval Tactics** is a team-built Unity project we've been developing since July. It is still a work in progress, and this is a first look at the game and the areas I've worked on.

I contribute to both game design and programming. My main work in recent weeks has been Adventure Mode — designing it, building it, and creating the content pipelines for dialogues, quests, and full maps with hand-authored battles. I built the web-based editor that is used to author that content.

<video controls playsinline style="width: 100%; height: auto;">
  <source src="/video/meowdieval/meowdieval-trailer.mp4" type="video/mp4">
</video>

*Trailer draft from the current build.*

## The game loop

Meowdieval Tactics is a tactical autobattler. You choose a faction, recruit a roster in the shop, and arrange it on your board before the units fight automatically. Between battles you return to the shop and adapt your formation.

## Designing Adventure Mode

Adventure Mode is the directed, narrative mode we are building now. Its overview map connects battle nodes, quest nodes, and reward nodes between shops, so the route shapes which rewards—including unit upgrades—are available. Units can be permanently KO'd and leave the grid, which changes the economy as the run goes on.

The design goal is to move away from runs that are only about optimizing a grid, towards smaller, focused fights that can be authored deliberately. Hand-authored battles let us tune the systems in a controlled setting, and they let narrative and mechanics meet: a character, a quest, or a boss can carry a specific idea instead of a random modifier.

The tension I find most interesting is between strategic planning and non-deterministic combat. The player commits to a plan, and then the fight resolves in a way that is not fully predictable. That is also the hardest part to design, because the plan has to stay meaningful without the outcome being fixed.

![Adventure Mode journey across the overview map](/video/meowdieval/adventure-journey.gif)

## Content pipelines

Dialogues, quests, maps, and hand-authored battles all come from the same data. The editor writes a format the game consumes directly, so what gets authored is what ships. That keeps content and runtime from drifting apart, and it means a designer can iterate on a quest or a map without a code change.

The pipelines are built around a few ideas:

- **One source of truth.** Maps, quests, and dialogues are data, not scene wiring.
- **Hand-authored where it matters.** Battles and maps can be placed deliberately instead of only generated.
- **Composable content.** A quest references a dialogue, a map, and a battle setup without hard-coding any of them.

![Quest dialogue in Adventure Mode](/video/meowdieval/adventure-quest-dialogue.gif)

## The web-based editor

The editor is a web app, so content can be authored without opening Unity. It exposes the same data the game reads: maps with nodes and encounters, quests with their dialogue and rewards, and hand-authored battle setups with a visible enemy grid.

Building it meant treating the game's content format as the interface. The editor is not a separate tool that exports into the game; it writes the format the game already loads, which is what makes the pipeline short enough to iterate in.

![Web-based editor for Adventure Mode maps](/img/meowdieval/editor-adventure-map.webp)

![Killcam from a hand-authored boss battle](/video/meowdieval/killcam-adventure-boss.gif)

## Ranked backend

Earlier in the project I built the REST backend for Ranked: identity, player data, saved boards, run results, and leaderboards. The Android client requests a Google Play Games Services server auth code, the desktop client obtains a Steam Web API ticket, and the backend verifies those platform credentials. The service runs in Neon Functions with Node.js and TypeScript and stores profiles, boards, and results in PostgreSQL. Ranked battles are asynchronous—the client plays against saved player boards rather than another player in real time.

## What's next

The current work is on units, quests, and missions: the content that fills Adventure Mode. Units are being built out with their kits and upgrades, quests are being wired into the run, and missions are being authored in the editor with hand-placed battles. The next update will most likely be about exactly that—the roster, the quests, and the missions built with the editor.