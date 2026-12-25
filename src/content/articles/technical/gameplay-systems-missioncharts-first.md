---
title: "Gameplay systems: MissionCharts first"
type: tdd
canon: Proposed
summary: "World scripting in Megavan is built as MissionCharts charts. Conversations are moving into charts too (Dec 22), with the words still written in the Codex. The existing docks triggers and background movement sit outside the rule. Gaps go into the plugin: Jordan's side asks, Tony's side builds."
fields:
  doc: TDD
  area: Gameplay code and Blueprints
  updated: 2026-12-24
tags:
  - technical
related:
  - Gameplay systems
  - Conversation player build
  - Moving our missions onto Tony's architecture
decisions:
  - date: "2026-12-24"
    text: "Our missions and conversations run on Tony's architecture, not on logic of our own beside it."
    quote: "all of what he's been submitting is our entire mission structure and conversation. Like we need to be running off of that architecture."
---
*Proposed by Tony on Dec 21, 2026. Jordan's comments of the same day are folded in. It counts once Jordan marks it Canon.*

MissionCharts is Megavan's world scripting layer. Level design and mission design work is built as MissionCharts charts. This covers characters acting on cue, NPC reactions to the player and crew, narrative beats, combat setups and encounters, and area and mission flow. It isn't built in level Blueprints, actor Tick, timers or one-off triggers. The plugin's README (`Plugins/MissionCharts/README.md`) is its manual.

## Conversations (changed Dec 22)

Mission charts will run conversations too, so one chart holds the whole scene: moves, guards, player replies and performances. This replaces the Dec 21 rule that a chart only starts an Ink conversation and reacts to its choices.

- **The words stay in the Codex.** They are written and playtested there and come into Unreal through an import. Nobody types story lines into a chart by hand. Charts and sequences pick a line by its voice ID.
- **Until a chart can play all of Declan's pitch,** with its branches, loops and remembered choices, Inkpot and `BP_DialogueDirector` stay, and a chart starts a conversation by its Ink knot, `scene_<name>`.
- Details and the other answers to Tony are on [[Conversation player build]].

## Outside the rule

- **Existing work.** The simple triggers already in the docks greybox (checkpoints, gates, falling in the water) stay. On Dec 24 Jordan asked for our missions to run on Tony's architecture, so moving them is now planned: the proposed order is on [[Moving our missions onto Tony's architecture]]. Nothing in the docks changes before its chart version has passed in a test level.
- **Background movement** that reacts to no one, such as the skytrain passing.

## How the plugin connects to the game

NPCs take chart orders through `BPC_Megavan_Brain`, and order tags are in `Config/Tags/MissionChartsOrders.ini`. The plugin itself stays generic, with no Megavan asset names or rules in its code.

## Gaps

Gaps are filled in the plugin, not worked around, so every later mission gets the fix.

- Requests go in `MISSIONCHARTS_REQUESTS.md` in the repo root. Jordan's side files them.
- Tony's side builds them into the plugin, with automated tests and a PIE check, and updates the README.
- Jordan's side edits the plugin only after Jordan says yes to that specific edit, and logs it.

## Master copy

The master copy of the plugin is Tony's standalone MissionCharts repo and its test lab. Every edit made inside Megavan is logged under Port-back in `MISSIONCHARTS_REQUESTS.md` and carried to the master copy. A newer plugin copy is brought into Megavan only when Jordan and Tony agree, and never while the Port-back list has open entries.

## Who decides

New boxes and orders are engineering decisions. The numbers, feel and story in a chart are design, and Jordan locks those.
