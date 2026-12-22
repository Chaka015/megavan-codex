---
title: "Demo plan: What we build for the demo"
type: "gdd"
canon: "Draft"
summary: "The working definition of blockout: the whole prologue plays start to finish in grey, with placeholder geometry where it is needed, stand-in characters, temp voices and rough cameras, so the pacing and the flow can be..."
tags: ["design"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 500, "updated": "2026-12-21"}
related: ["Prologue demo plan"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1457GMggKjIcN1cbggadr-xnFrCO2OPf_2RLtoQH4qAw/edit"
---
The working definition of blockout: the whole prologue plays start to finish in grey, with placeholder geometry where it is needed, stand-in characters, temp voices and rough cameras, so the pacing and the flow can be judged before anything more is polished. Victoria is already past blockout in art (the hero zone is at AAA), so its blockout is staging and cameras. The docks are dressed as a backdrop but have no gameplay route yet, so most of the new building is there.

## Levels

| Level | Have | Need for the demo |
| :---- | :---- | :---- |
| LVL\_MV\_Prologue\_Pier (Victoria) | The Otter (new pub, bar interior locked), pier, forecourt, Pac checkpoint (greybox v2.3 plus the AAA kit), floats and seaplanes, skyline, Shot01 camera | The bar's playable space checked for the pitch, staging spots for beats 3 to 5, interact spots in the bar (Carrick, the card table, the window, the jukebox), the walk and talk route from the Otter across the forecourt and the market row to the checkpoint, the walk from the checkpoint to the float, the takeoff water lane, Declan's spot on the deck |
| LVL\_MV\_Prologue\_Docks (Mega Van) | Backdrop at the art bar (Nov 29), landing float with the PlayerStart, Shot05 (landing) and Shot08 (container) sets, Ray's NPC Blueprint, the injector container | The gameplay route, greyboxed: float, service road, overlook and first gate, the yard with a loud route and a quiet route, a pinned-down lane, the second gate and guard shack, the north quay dash, the work launch at the end of the quay, and one canal mouth in the city for the final camera move |
| Seafloor (beat 1\) | none | A small set or a VFX shot for the glow |

## Characters

| Who | Role in the demo | State (TDD, Dec 12\) |
| :---- | :---- | :---- |
| Gabe, Wren, Lu | Playable, swap at will | Built as MetaHumans in free wardrobe items; coats and grooms outstanding; Gabe's coat slimming is on the to-do list |
| Declan, Carrick | Bar and pier only. Carrick now has lines, and the bar needs two seated regulars (a dwarf and an old pilot) | Built; Carrick's own look is parked (a copy of Ray) |
| Ray | Scripted NPC from beat 10, needs a real rig and animations | Built as an NPC Blueprint; reads as a tall human in captures (Dec 1 note) |
| Goblin guards | Victoria checkpoint and the docks patrols (Jordan, Dec 17\) | Built for the checkpoint. Human and dwarf guard types are wanted too (Jordan, Dec 17\) and are not built |
| Orc dock workers | Bystanders, a few more of them (Jordan, Dec 17); two carry a container in beat 8 | Need yellow eye emissive and a carry pair animation |
| Ray's boss | One scene | Not built |
| Elf pilot | Beats 5 and 6 | Built; ears, eyes and flight gear outstanding |

## Gameplay systems

From the TDD hub and Gameplay Systems as of Dec 12, checked by the Gameplay Lead. Anything newer from Tony's builds needs checking before work starts.

| System | Needed for | State |
| :---- | :---- | :---- |
| Swap, command wheel (Move To, Hold, Follow), cover, shooting, downed and revive | Beats 7 to 11 | Built as first versions, not locked. GASP replaced locomotion, aim, cover and companions on Nov 28; the regression pass needs re-baselining; the wheel still runs at 0.2x against Jordan's "slower" |
| Wheel Target, and weapons free or hold fire | Ordered takedowns, quiet route | Designed, not built |
| Interaction, doors, locks, hacking, security terminals | Quiet route, beat 9 | Tony's branch, not merged as of Dec 12 |
| Guard states, guard combat, search, security director, alarm | Beats 9 to 11 | Not built, and the biggest gap: nothing in the prologue fights back yet. Tony's Dec 1 design has guards and crew share one State Tree brain inside the mission framework plugin, which he was proving in its own project. Update Dec 17: his Dec 16 commit 42 (branch missioncharts, not merged to main) brings the MissionCharts plugin into MEGAVAN, plus an NPC Brain component on BP\_Megavan\_NPC that takes orders from charts and a C++ fix for NPCs shuffle-sliding. It touches the same Blueprints Jordan changed on main in early December, so merging it needs care. Jordan's call, Dec 17: merge it and build the guards on it. Tony's own note (Dec 17): the brain only takes orders so far; his next steps are a regression suite, a Mover clean-up (needs Jordan's OK), then brain slice 1, the checkpoint (routines, noticing, confronting, restricted areas). Fighting back comes after that, and crew don't take chart orders yet |
| Noise and suppressors (the quiet or loud rule) | Beats 8 and 9 | Designed, not built; Wren's silenced shot too |
| Security cameras | Quiet route | No detection system yet; Tony's hack covers doors and terminals only |
| Takedowns (lethal or not) | Beat 9 | Designed (Dec 1), not built |
| Pinned down and the forced swap to Wren | Beat 9 | Sentry test lane only. What pins a character and how it scales is still undesigned (Gameplay Design, section 12\) |
| A swapped-out character holds cover | Beat 9 | Not built: the character left behind falls back to Follow, so pinned Gabe would walk into the fire lane. Needs a version 1 rule |
| Searchlight | Beat 9 | Designed, not built |
| Wren's scope view | Beat 8 | Not built |
| Nav mesh | Every playable beat | Docks: only the test area bounds. Pier: none |
| Climb and vault markup (GASP) | The route | Neither level has any; traversal works only on hand-tagged objects |
| Checkpoints | Beats 9 and 11 | None: all-down restarts the level from the placed Gabe, so a death in the yard replays beats 6 to 8 |
| Ray as a follower | Beats 10 to 13 | The companion component is crew-only and due to be retired; Ray needs his own simple follow |
| Bark playback (text tables, triggers, cooldowns) | Beats 9 and 11 | Not built |
| Mission framework (C++ plugin, State Tree) | Stitching it together | MissionCharts plugin is in the depot on Tony's missioncharts branch (commit 42, Dec 16), not merged to main |
| Dialogue playback (Inkpot) | Beats 2 and 8 | Built and patched for 5.9, not installed (on the to-do list) |
| Driving | none | Not needed: the boat getaway is a cutscene |
| Level transition, Pier to Docks | Beat 6 | Not built |

Already in the project and worth reusing: BP\_Megavan\_NPC and its GASP children, the ten PAC guards in the docks sandbox, BP\_Megavan\_Sentry, the debug panel, the cover heights (120 and 250 cm) and the lot-gate laser. One gotcha carries over: rebuilding a guard Blueprint strips its ability and damage components.

## Beat 9 at version 1

Beat 9 as designed is several systems too big for a first playable, and the guards depend on Tony's brain slices: Idle and Suspect can come with his slice 1, firing back after that. The smallest version that still proves both pillars (progress gated by who you control, and quiet against loud):

- The first gate is the swap gate: Lu's panel opens it quietly, or Wren's shot from her perch makes it loud.  
- Then one shared yard pocket, not two routes, with two or three guards running Idle, Suspect and Alert on sight and gunshot noise. Alert guards fire; search means walking to the last known position.  
- One non-lethal takedown from behind, and a found unconscious guard raising suspicion.  
- Pinned down at version 1: the existing sentry logic on an Alert guard up on a container stack, with Wren's perch reached by stairs, not a climb.  
- Later: searchlight, cameras, bystander AI (the beat 8 carriers stay as ambience), the security director, response clock and reinforcements, and the lethal choice with its costs.

## Props and vehicles

Injector, injector case and foam, the claw mark decal on each injector, the manifest on a clipboard, the sealed cargo case, the wall phone with its coiled cord, a gate that can fall, a 1989 harbour work launch with PCC on the bow (no vehicle is approved yet), a quay ladder, police and Pac vehicles at the quay edge, a jukebox, and the news graphic for the bar TV. Approved already: seaplane A, pass card, scanner and gate A, and container A (needs the injector revision).

## What stays out of the demo

The safe house scene, Ray's hulk-out, the second route through the yard, any magic powers, Overclock (cut Dec 1), a real decking minigame (the 4-second hack stands in), a boat-driving section (the getaway is a cutscene), Marlowe and the island.

## If the demo has to be shorter

Gameplay Design section 1 asks for "one mission, every beat finished", which favours a tighter cut. One of about 15 minutes keeps beats 2, 3, 7, 8, a short beat 9, and 10, 12 and 13, and plays 1, 4, 5 and 6 as a 60-second montage. Which cut we build depends on what the demo is for.
