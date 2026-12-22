---
title: "Gameplay systems: MissionCharts first"
type: tdd
canon: Proposed
summary: "World scripting in Megavan is built as MissionCharts charts. Conversations, the existing docks triggers and background movement sit outside the rule. Gaps go into the plugin: Jordan's side asks, Tony's side builds."
fields:
  doc: TDD
  area: Gameplay code and Blueprints
  updated: 2026-12-21
tags:
  - technical
related:
  - Gameplay systems
---
*Proposed by Tony on Dec 21, 2026. Jordan's comments of the same day are folded in. It counts once Jordan marks it Canon.*

MissionCharts is Megavan's world scripting layer. Level design and mission design work is built as MissionCharts charts. This covers characters acting on cue, NPC reactions to the player and crew, narrative beats, combat setups and encounters, and area and mission flow. It isn't built in level Blueprints, actor Tick, timers or one-off triggers. The plugin's README (`Plugins/MissionCharts/README.md`) is its manual.

## Outside the rule

- **Conversations.** A chart starts a conversation (by its Ink knot, `scene_<name>`) and reacts to the choices made in it. The words stay in the Codex's Ink scripts, and the conversation wheel shows them. This is the intended split, not a workaround: story lines aren't copied into a chart's Say or Conversation Choice boxes.
- **Existing work.** The simple triggers already in the docks greybox (checkpoints, gates, falling in the water) stay. Moving them to charts is planned work that Jordan and Tony agree on first. Nothing is moved over automatically.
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
