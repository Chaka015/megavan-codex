---
title: "Team and protocols: Skills: what each lead loads and why"
type: "tdd"
canon: "Canon"
summary: "Toolsets that have no skill but matter: PerfToolset (frame timings, GPU profiler, CSV captures) for real performance numbers, FabToolset.FabToolset for searching and installing free Fab content,..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Studio", "part_of": "[[Team, protocols and Claude tooling]]", "order": 400, "updated": "2026-12-21"}
related: ["Team, protocols and Claude tooling"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1wy_HurzqWmktVq9Ycb3oJJNRAYzV-RL8bgR8yiN2zDA/edit"
---
## Precedence
When sources disagree: Epic's in-editor skills and vendor documentation win, then our TDD recipes, then the lead's own references. This order is written into every lead.

## Epic's in-editor skills
UE 5.9 ships official Agent Skills inside the editor. Claude lists them over the unreal59 connection (ToolsetRegistry.AgentSkillToolset, ListSkills, then GetSkills with the path). They are written by Epic for this engine version, so they are the closest thing to official documentation an agent can load. We found about 70 on Dec 5\.

| Lead | Epic skills it loads |
| :---- | :---- |
| Environment Art | Placing Actors, Scene Capture Diagnostics, PCG Graph Generation, Instant Level Operations; when needed Default Outdoor Lighting, PCG Shape Grammar, Instancing on Mesh Actor, Asset Zoo, PCG Performance and Debug, Material Basics, TextureGraph |
| Props and Vehicles | Material Basics, Placing Actors, Scene Capture Diagnostics; when needed TextureGraph, Instancing on Mesh Actor (greeble), Asset Zoo |
| Character Art | Dataflow Graph Editing, Material Basics, Scene Capture Diagnostics; when needed Chaos Cloth Asset Conversion, Blueprint Basics |
| Gameplay | Blueprint Basics; when needed UMG Basics, MVVM Binding, Debug Runtime UI Bug, Widget Navigation, Sequencer Gameplay, Niagara Blueprint Interop, Input Simulation |
| Art Director | Scene Capture Diagnostics; when needed Diffing, Asset Zoo |
| VFX | Niagara Fundamentals and Renderers; when needed Level Placement, Optimization, Blueprint Interop, Custom HLSL, Cleanup, Material Basics, TextureGraph |
| Cinematics | Sequencer Core, Sequencer Camera, Scene Capture Diagnostics; when needed Keyframing, Bindings, Director, Gameplay, Control Rig, Import/Export, Anim Tools, Movie Render Queue and Graph |
| Audio | MetaSound Fundamentals and Workflows; when needed Trigger Topology, Paged Graphs, Recipes, Presets, Performance |
| Lead Writer | None: Epic ships no writing skill. Uses the String Table, Data Table and Conversation toolsets, plus design:ux-copy and superpowers:brainstorming |
| Everyone | unreal-log-triage, unreal-headless-run (and unreal-build-diagnosis for the C++ module) |

Toolsets that have no skill but matter: PerfToolset (frame timings, GPU profiler, CSV captures) for real performance numbers, FabToolset.FabToolset for searching and installing free Fab content, ConsoleToolset.ConsoleToolset for console variables.

## Each lead's references
Every lead skill now has a references folder (five or six topic files, an index, a credits file and a list of what was cut and why). They hold the craft knowledge the Epic skills do not: budgets, pitfalls, checklists and official doc links, rewritten for UE 5.9, our headless Blender setup, our setting and our rules. Items not yet confirmed on 5.9 are marked "verify on 5.9", and Claude's own proposals are marked as suggestions.

## Where the references came from
| Source | Licence | How we used it |
| :---- | :---- | :---- |
| Epic: Unreal Engine Skills for Claude Code (plugin) | MIT | Installed; drives the editor over MCP |
| quodsoler/unreal-engine-skills | MIT | Adapted and credited (gameplay, audio, procedural, cinematics, Niagara) |
| maystudios/claude-skills | MIT | Adapted and credited (GAS, best practices, Gemini image craft) |
| arjun988/blender-skills | MIT | Adapted for headless bpy (hard-surface, props, vehicles, environment, export) |
| edemaistre/unreal-expert-skills | None | Facts and official doc links only, in our own words; wording checked for overlap |
| Donchitos/Claude-Code-Game-Studios | MIT | Merged its narrative director, writer and world-builder agents into the Lead Writer, credited |

We did not install the external packs as they were. Installed side by side they would conflict: they target UE 5.7 and 5.8, assume tools we do not have (Blender MCP, a PCG Python plugin), and overlap on the same topics, so an agent would load several and get contradictory advice. Instead each was read, filtered for 5.9 and our setup, checked against official docs, and split by job into the lead that owns that work. An independent agent then reviewed all eight for conflicts, wrong tool names and copied wording before they shipped.

## How skills are changed
Claude cannot save skills itself. It proposes changes, or sends a packaged .skill file, and Jordan saves it in Claude. The synced skill files Claude sees are a read-only copy. When a lead learns something lasting, it goes into the TDD and a proposed skill edit.
