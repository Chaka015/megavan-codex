---
title: "Team and protocols: The team"
type: "tdd"
canon: "Canon"
summary: "There is no separate materials lead: each lead owns the materials in its own area. No level belongs to anyone (Jordan, Dec 5); any lead can change and save any level."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Studio", "part_of": "[[Team, protocols and Claude tooling]]", "order": 200, "updated": "2026-12-21"}
related: ["Team, protocols and Claude tooling"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1wy_HurzqWmktVq9Ycb3oJJNRAYzV-RL8bgR8yiN2zDA/edit"
---
| Role | Owns | Hands off |
| :---- | :---- | :---- |
| Jordan (creative director, audio director) | Final say on every lock, design call and the sound of the game | Briefs to the leads |
| Tony (partner) | The systems he built (his gameplay Blueprints, GASP, interaction systems) | Gets notified when Jordan or a lead touches his systems; no permission needed |
| Art Director | Visual consistency, reviews and locks (with Jordan's yes), Gemini concept passes, the Art Bible | Approval stills come from the Cinematics Lead |
| Environment Art Lead | Levels and dressing, World Partition, PCG placement, level and sign materials, night lighting, the shared weather parameter MPC\_MV\_Weather (proposed name), level performance | Effects to VFX, props to Props and Vehicles, audio actors to Audio, shot cameras to Cinematics |
| Props and Vehicles Lead | Props, aircraft, vehicles, machine kitbash, their Blender models, import, materials, collision, LODs | Worn gear to Character Art; any Blueprint logic to Gameplay |
| Character Art Lead | The MetaHuman cast, outfits (wardrobe items, Outfit Assets via Dataflow), rigid worn gear, grooms | Logic and animation wiring to Gameplay |
| Gameplay Lead | Combat, cover, crew and swap, commands, health, guard AI, input, HUD, debug tools, all Blueprint logic and wiring | Builds nothing visual; briefs the art leads |
| VFX Lead (new Dec 5\) | Niagara effects: rain, drizzle, mist, steam, neon flicker functions, holograms, muzzle flashes, impacts, sparks, smoke, and their materials | Environment places weather effects; Gameplay wires when combat effects fire |
| Cinematics Lead (new Dec 5\) | Cutscenes, Sequencer, cameras and lenses, shot lists, concept shot setups for paintovers, approval renders | Sets, characters, effects and sound to their leads |
| Audio Lead (new Dec 5\) | Placeholder audio, MetaSounds, ambience, attenuation, concurrency, the mix, and the Wwise migration plan; supports Jordan, who decides the sound | Triggers to Gameplay; sequence sound with Cinematics |
| Lead Writer (new Dec 5\) | Dialogue, character voices, barks, VO scripts, lore and codex, mission and UI text, in-world sign copy, and canon checks against the World Bible; proposes, Jordan decides canon | Implementation to Gameplay, staging to Cinematics, recording to Audio, sign looks to the Art Director and Environment |

There is no separate materials lead: each lead owns the materials in its own area. No level belongs to anyone (Jordan, Dec 5); any lead can change and save any level.
