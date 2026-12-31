---
title: "Demo plan: Docks entrance layout (Dec 28)"
type: "gdd"
canon: "Proposed"
summary: "A reason for every vehicle in front of Gate 1: a two-lane road to the gate, four numbered truck places, guards' and dock crew parking and a worn footpath. Paint, paving over the train tracks and four parked cars; no truck, guard or wall moves. In the real docks since Dec 31, with a lit truck sign."
aliases: ["Docks entrance layout", "Truck lot layout"]
tags: ["design", "prologue", "docks"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 348, "updated": "2026-12-31"}
related: ["The truck lot", "The first gate", "Gate 1 build", "Gate 1: the orcs and the container", "Demo plan: Docks goals (Dec 26)"]
source: "Jordan's play notes of Dec 28, 2026"
decisions:
  - date: 2026-12-28
    text: "Try the entrance layout in the docks test copy first. The real docks keep today's entrance until Jordan says yes again."
    source: "Jordan picked 'Test copy first' on a decision card, Dec 28, 4:00 PM Vancouver time"
    superseded: true
  - date: 2026-12-29
    text: "Build the lit truck sign at the turn and save it in the docks test copy if its checks pass. The words are placeholders. The real docks stay as they are."
    source: "Jordan picked 'Build the sign' on a decision card, Dec 29, 12:37 PM Vancouver time"
    superseded: true
  - date: 2026-12-31
    text: "Docks work goes into the real docks when it makes sense, instead of waiting in test copies. The entrance and the lit truck sign were moved in on this."
    source: "Jordan in the project chat, Dec 31, 12:46 PM Vancouver time: 'you can work on the docks level. zero reason why not.' / 'i'd like all the docks work to be in the docks.' / 'if and when it makes sense.'"
gallery:
  - src: /images/demo-plan-docks-entrance-dec-28/in-real-docks.jpg
    caption: "In the real docks, Dec 31. Left before, right after: arriving from the landing, up the road to Gate 1, and over the train tracks. The sign's words are placeholders."
    kind: "capture"
    status: "Working"
    date: 2026-12-31
    source: "project-files/docks-kit/entrance-layout/results-real-docks/"
  - src: /images/demo-plan-docks-entrance-dec-28/sign-in-game.jpg
    caption: "The lit truck sign in the game, test copy only: arriving at the lot before and with it, close, and its plain back from the road. The words are placeholders."
    kind: "capture"
    status: "Working"
    date: 2026-12-30
    source: "project-files/docks-kit/entrance-layout/way-in/results/"
  - src: /images/demo-plan-docks-entrance-dec-28/way-in-sign.jpg
    caption: "The approved drawing: a lit truck sign on the lamp post at the turn. Game pictures with the sign drawn on; left today, right with the sign. The built one hangs 1.3 m higher."
    kind: "concept"
    status: "Working"
    date: 2026-12-28
    source: "project-files/docks-kit/entrance-layout/way-in/"
  - src: /images/demo-plan-docks-entrance-dec-28/in-game-before-after.jpg
    caption: "In the game, test copy only. Left before, right after: up the road to Gate 1, and down from the Gate 1 stairs."
    kind: "capture"
    status: "Working"
    date: 2026-12-28
    source: "project-files/docks-kit/entrance-layout/results/"
  - src: /images/demo-plan-docks-entrance-dec-28/plan.jpg
    caption: "The lot in front of Gate 1 from above, with the trucks' way, the crew's way and the first guard's round."
    kind: "map"
    status: "Working"
    date: 2026-12-28
    source: "project-files/docks-kit/entrance-layout/"
  - src: /images/demo-plan-docks-entrance-dec-28/views.jpg
    caption: "The same layout at eye level, drawn with our own models, beside the game today. The game is darker than the drawings."
    kind: "concept"
    status: "Working"
    date: 2026-12-28
    source: "project-files/docks-kit/entrance-layout/"
---
## Why
Jordan played the docks on Dec 28: "This entrance here doesn't really have a logic to it", and asked for "lines for like parked transport trucks, and then other parking lines, and then a clear road in and out of the security gate. So there's a little bit more visual direction and clarity and understanding."

Everything below is Claude's proposal. Jordan agreed to try it in the test copy, `LVL_MV_GB_DocksGoals`. It has been in there since Dec 28. On Dec 31 Jordan opened the real docks for this kind of work, and the entrance and the sign went in the same day. They haven't commented on the result yet.

## Why each vehicle is there
| What | Where | Reason |
|---|---|---|
| Four trucks | Numbered places 1 to 4 | Waiting for their call. They drive in at the back and out at the front. |
| One truck | On the outside road | The four places are full, so it is next in line. |
| One truck | Just inside Gate 1 | Being unloaded. See [[Gate 1: the orcs and the container]]. |
| Guards' rovers | Stalls by the tower | Close to their post. |
| Four hatchbacks (new) | Stalls by the far fence | The dock crew's own cars, out of the trucks' way. |

## How it works
- **Road:** two lanes, 8.8 m wide, from the track crossing to Gate 1. In on the east side, out on the west. A waiting line stands far enough back that trucks can still leave their places.
- **One way outside:** the outside road is one truck wide, so trucks come from the east and leave to the west. In and out trucks can't pass each other at the gate; one waits.
- **On foot:** a worn footpath leads from the walk-in to the gate and the stairs. It is the open, watched way. The gaps between the trucks are the dark way.
- **New:** paint, one wide piece of concrete paving over the tracks with ramps (the plan drawing still shows two narrower crossings), four cars from a model we own, and one container taken off the trailer inside the gate.
- **Unchanged:** every truck, guard, wall and lamp, the crew's way in and the first guard's round.

All words on the ground are placeholders.

## In the real docks, Dec 31
- Saved in `LVL_MV_Prologue_Docks`, in our own sublevel `LVL_MV_Prologue_Docks_Entrance`: the same paint, paving, four cars and sign as in the test copy. In the main level only the old lot paint, eight grey bay lines and one container are out of sight.
- All tests passed: docks 7 of 7, crew hiding 7 of 7, first guard 9 of 9, trams 6 of 6, and the Gate 1 stairs 7 of 7 before and after reopening. The crew walked four stretches without getting stuck. The frame took 21.4 ms before and 20.9 ms after.
- The navigation didn't need a rebuild.
- As in the test copy, the paint barely shows from the landing. The sign does the work there.
- To take it out: `real_docks.undo()`. Files: `DocksEntranceReal_for_Unreal.zip` and `results-real-docks/` in `/mnt/project-files/docks-kit/entrance-layout/`.

## Checked in the test copy
- A full-size truck was driven along every route on paper: road to each place, each place to the gate, straight in, and out. Nothing is hit. The tightest gap is about 15 cm, beside the precinct on the one-lane outside road.
- The first check had a lamp post (`Docks_LotLamp_05`) in its old spot. With the right one, trucks swing wider into the road, and their wheels cross the tracks over a longer stretch. That is why the paving became one piece, about 90 m along the inland track and 55 m along the other.
- In the game (test copy, Dec 28): the road, the arrows and the footpath read from the road and from the Gate 1 stairs. The hiding gaps are still dark. From the walk-in, where the crew arrive, the layout hardly shows yet: that part of the lot is too dark for paint. Two of the four parked cars are only dark shapes.
- Tests in the copy: the crew walk through without getting stuck, goals 18 of 18 and 14 of 14, first guard 9 of 9, and the frame cost is the same (4.5 ms before, 4.4 ms after).
- Fixed and saved in the copy on Dec 28: the trams run there (its `Tram_Sequence` now points at the copy's own trams; `LS_Docks_Trams` wasn't edited), and the paving closes round the lamp post. All tests passed again.
- **Trucks as cover:** the trailers beside the three hiding gaps are solid. But at 60 and 100 cm, sight and bullets pass under two of them (`Veh_LotSemi_01` and `_03`), and those two stand in the real docks too. The trailers stay as they are: a player crouched in a dark place isn't noticed from more than 2 m, and the first guard's round stays 7 m away. It matters for a player standing up, for cameras and searchlights (not checked whether any see into the lot), and once the docks guards shoot.
- The bay lines and walkways already on the yard floor don't match where the trucks stand, so they would be repainted.

## Showing the way in from the landing
- **Tried and dropped, Dec 28:** a lamp where the road starts. It kept the hiding gaps dark, but from where the crew arrive it hardly showed. It was never saved.
- **Approved Dec 29, for the test copy:** a lit truck sign on `Docks_LotLamp_05`, the lamp post at the turn, facing people and trucks coming from the east. 4.2 x 2.0 m. Same family as the lit signs on [[Freight shed build]]. The words, "GATE 1, ALL TRUCKS", are placeholders. The face glows and adds no light of its own.
- **State:** saved in the docks test copy on Dec 30 and in the real docks on Dec 31. The hiding gaps are as dark as before, and the frame cost rose by about 0.1 ms.
- **How it reads in the game:** from the landing it is a small lit sign with a right arrow, and "GATE 1" is only just readable. From about 75 m it is clear, and at the lot it can't be missed.
- **The model:** `SM_MV_GateSign`, one mesh, 11,950 triangles, clamped and stayed to the post. It reuses the shed signs' housing, post and lit-face materials and the dock cranes' steel; only the face (`MI_MV_GateSign`) and its two textures are new. The underside is 5.86 m up, 1.3 m higher than drawn: the truck cabs are 5.0 m tall and stand on 31 cm of paving, and the tram's roof is at 5.65 m. Measured air: 41 cm over the cabs, 19 cm over the tram.
- **Finished after two small fixes, Dec 30:** the face glows at 0.60, and the lamp's light skips the sign. The lamp hangs about a metre away and burned the back white, even with darker paint, and made the thin edges shimmer. The placed sign is on lighting channel 1 while the lamps are on channel 0. This works on a Nanite mesh in our engine version.
- **If it's ever placed again,** set the lighting channel on the placed sign, because it isn't stored in the mesh (`gate_sign_fix2.shield()`).
- **To take it down:** `gate_sign.remove()`. Never `entrance.undo()`, which takes out the whole entrance. In the real docks, call `entrance.use("docks")` first. Files: `/mnt/project-files/docks-kit/entrance-layout/way-in/`.

## The build for the test copy
- Our own sublevel, `LVL_MV_GB_DocksGoals_Entrance`: one flat paint mesh on the yard floor's paint material, the paving, and four `BP_Hatchback` cars.
- In the copy's main level the old lot paint (`SM_MV_YardFloor_06`) and eight grey bay lines (`Docks_Stall_Line_*`) are hidden, and one container goes under the ground.
- The paving is 31 cm high because the tram rails stand that far above the ground. Its collision is eleven boxes, measured at 33 spots after placing.
- Nothing new takes part in navigation, which is stored in a sublevel the real docks share. The real docks didn't need a navigation rebuild for it either.
- `Docks_LotLamp_05` stands at (45200, 34050) since the Dec 24 track work, not at y 33700 as the Dec 24 actor list says.
- Files: `/mnt/project-files/docks-kit/entrance-layout/` (`DocksEntrance_for_Unreal.zip`; mesh and rehearsal scripts in `source/unreal/`).
