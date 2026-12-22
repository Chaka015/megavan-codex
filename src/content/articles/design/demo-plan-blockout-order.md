---
title: "Demo plan: Blockout order"
type: "gdd"
canon: "Draft"
summary: "Ordered to get one playable run as early as possible, with the longest job (guards that fight back) started early rather than last.   The Jan 1 version (proposed, Dec 17). With two weeks and the holidays in them, the..."
tags: ["design"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 600, "updated": "2026-12-21"}
related: ["Prologue demo plan"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1457GMggKjIcN1cbggadr-xnFrCO2OPf_2RLtoQH4qAw/edit"
---
Ordered to get one playable run as early as possible, with the longest job (guards that fight back) started early rather than last.  
The Jan 1 version (proposed, Dec 17). With two weeks and the holidays in them, the Jan 1 version is steps 2 to 12 below (Jordan, Dec 17: gunfights are in for Jan 1 too): the whole prologue playable start to finish in grey, with the bar and the walk and talk playable, every cutscene as a title card or rough camera, the docks route greyboxed with nav mesh and checkpoints, the first gate opened by Lu's panel, and Ray following through the dash. Guards that notice, fight back and search, pinned down and a takedown are all in, built on Tony's brain. That needs his slice 1 (noticing, confronting, restricted areas) and a combat slice before Jan 1, which is sooner than his Dec 17 order (regression suite, Mover clean-up, then slice 1), so the dates need agreeing with Tony. The cards and dates are on the Trello board Megavan: Prologue Prototype, in the list "Jan 1: Prologue version". Each step has one owning lead. Anything placed in a level is proposed first and goes through an Art Director review (Jordan, Dec 8). Every new mechanic goes through its own Trello card and the six stages.

1. Jordan's calls are in (Dec 17): a version by Jan 1, and he rewrites the script himself. Guards are settled (Dec 17): merge Tony's missioncharts branch with Tony, since it overlaps Jordan's early-December Blueprint changes, and build the dock guards on his NPC brain. Tony's note also asks Jordan two questions (Q2: was Use Acceleration For Paths off on purpose on the 18 NPCs; Q3: how he gets the built C++). Locking the script runs alongside and doesn't hold up the greybox.  
2. Survey the docks route (Gameplay Lead). From the landing float to the north quay container and the launch at the end of the quay, drawn as a top-down plan over a capture with every beat's space marked, using the sandbox metrics and traversal heights. The float and the walk in sit outside the area culled for the container pier, so sightlines from the new route need checking.  
3. Greybox the route (Environment Art Lead, proposed before placing). Nav mesh over all of it, climb markup only where needed, checkpoint markers.  
4. Skeleton run, docks only (Gameplay Lead). Beat triggers, title cards where the cutscenes will go, checkpoint restarts at beats 9 and 11, an end card. The first playable run.  
5. Merge Tony's interaction branch (after Jordan's calls on it) and put Lu's panel on the first gate. This proves progress gated by who you control.  
6. Guards on Tony's brain as his slices land: Idle and Suspect, noticing and restricted areas with his slice 1 (the first gate is a good first test), then firing back and a simple search. Plus the hold-cover rule for a swapped-out character, which is ours.  
7. Pinned down at version 1, with Wren's perch.  
8. Non-lethal takedown and the found unconscious guard.  
9. Ray as a follower for the dash: scripted, can't be hurt.  
10. The bar as the playable opening (the stretch before Declan, then the pitch), the walk and talk to the checkpoint, and the Pier to Docks transition.  
11. Radio play (Audio Lead), then the animatic (Cinematics Lead) to replace the title cards. Temp text-to-speech needs Jordan's OK, and none of it ships.  
12. Barks wired to the guard states that exist.  
13. Stretch: searchlight, cameras, bystanders, the lethal choice and its costs, the security director.  
14. Polish to the demo's purpose: footage shots, the hero moments, performance.

Trello (Megavan: Prologue Prototype) stays the only tracker. Each step can become a card once Jordan agrees the order.
