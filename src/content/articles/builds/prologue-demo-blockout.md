---
title: "Prologue demo blockout"
type: "build"
canon: "Canon"
summary: "The Jan 1 prologue demo: whole prologue playable in grey with gunfights. Where the plan, beat map, script, tracker and Tony's guard work live, and Jordan's calls on it."
aliases: ["Prologue demo", "Jan 1 build", "Jan 1 prologue version"]
tags: ["production", "prologue", "demo"]
fields: {"area": "[[Prologue: the pier]] and the docks", "level": "LVL_MV_Prologue_Pier, LVL_MV_Prologue_Docks", "status": "Blockout", "lead": "Gameplay Lead, Lead Writer, Environment Art Lead", "updated": "2026-12-21"}
related: ["Prologue: the pier", "Docks greybox build", "The prologue night", "Container liveries build"]
source: "Megavan GDD: Prologue Demo Plan (draft); the GDD stays master for design"
source_url: "https://docs.google.com/document/d/1457GMggKjIcN1cbggadr-xnFrCO2OPf_2RLtoQH4qAw/edit"
decisions: [{"date": "2026-12-21", "text": "Forget the schedule for now; it gets redone with Tony. Don't chase or report due dates, and don't re-date Trello or the tracker.", "quote": "forget the schedule right now - we have to redo that with tony"}, {"date": "2026-12-21", "text": "Docks containers carry only companies that exist in our world: Pacific Crown (the Dec 6 red crown of vertical blades, PACIFIC CROWN, short mark PCC), Gravik, Kelvane, Lumarite and Salish Star. The other eight invented lines come off.", "quote": "Salish is the name of so much of this region - it's fine"}, {"date": "2026-12-21", "text": "Tony's Gabe ChildActor (main commit 49) is kept over Jordan's uncommitted Dec 17 edit."}, {"date": "2026-12-17", "text": "Gunfights are in for Jan 1; the work is mapped in Trello (list \"Jan 1: Prologue version\")."}, {"date": "2026-12-17", "text": "Jordan reads and rewrites the script himself: don't merge the script pull request unasked."}, {"date": "2026-12-17", "text": "Aim for a version done by Jan 1.", "superseded": true}, {"date": "2026-12-17", "text": "Escape by boat (the boss's work launch off the end of the quay) down a canal into the city, camera up to the megabuildings, a quick \"scenes from\" montage, demo ends. Guards: goblin Pac guards plus human and dwarf types and more orc workers. The bar is padded out. Ray doesn't hulk out. Guards are built on Tony's NPC brain."}]
---
## Now
Tony merged MissionCharts into main (Diversion commit 49, Dec 20): guards notice, confront at the checkpoint, police restricted areas, and draw, aim and fire. Not yet: Idle/Suspect/Alert tiers, cover and repositioning, search. The docks greybox is built ([[Docks greybox build]]). Script pass 1 is merged into the Codex (PR 10) as unreviewed drafts; Jordan reviews and rewrites it. The full beat map in play order is [[Demo plan: Beat map]], with a review for Jordan at [[Demo plan: Beat map review (Dec 21)]]. The schedule is on hold until Jordan and Tony redo it.

What plays today, piece by piece, and a proposed way to run it all in one Play: [[Prologue link: pier to boat in one Play]].

## Scope (proposed for Jan 1)
The whole prologue playable in grey; cutscenes as title cards; Lu's panel at the first gate; Ray follows; gunfights in; guards as far as Tony's work allows. Victoria order: bar, outside, meet the crew, walk and talk, security gates, seaplane.

## Where things live
- Design: Google Doc "Megavan GDD: Prologue Demo Plan" (draft) and "Megavan GDD: Prologue Story".
- Plan on Miro: main board "Project Megavan (Terminal City?)", section "Prologue demo: Jan 1 build" (frames Beat map, Jan 1 build, Decisions and open questions). The old frame "7. Car escape" is now "7. Boat escape".
- Tracker: Google Sheet "Megavan GDD: Prologue Demo Tracker" (tabs Jan 1 build, Beat map, Scenes, Systems, Decisions and questions); keep it in step with Trello.
- Tasks: Trello list "Jan 1: Prologue version" (19 cards; a READ FIRST card explains).
- Script: Codex scene articles. Pier: the glow and the late news, the Flying Otter before Declan, [[The Flying Otter: Declan's pitch]], outside the Otter, the walk to the checkpoint, the seaplane checkpoint, takeoff and landing. Docks: the walk-in, the first gate, the docks run barks, the secondary gate, the container, the getaway. Missions: [[Prologue: the pier]] and Prologue: the docks.

## Miro conventions (main board)
Noto Sans; section header 320 px bold #1a1a1a; orange pill #fe9f4d; 3000 x 2000 white frames with an 80 px #595959 subtitle at (64, 64) and 56 px captions; columns at x -7000, -3360, 280, 3920, rows 2640 apart. A text body wrapped wholly in <b> gets stored whole-bold with escaped tags.

## Open
Footage or playable for Jan 1; first-gate loud or quiet default; goblins' place among the peoples (World Bible); walk and talk playable or not; concept pro.09 needs redoing for the quay and canal. Gameplay gaps: nav mesh, GASP ledge markup, checkpoints, noise, cameras, hold-cover-on-swap, Ray follower, bark playback. Tony's questions for Jordan: is Use Acceleration For Paths off on purpose, and how Jordan gets built C++.
