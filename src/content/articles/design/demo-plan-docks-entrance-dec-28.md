---
title: "Demo plan: Docks entrance layout (Dec 28)"
type: "gdd"
canon: "Proposed"
summary: "A reason for every vehicle in front of Gate 1: a two-lane road to the gate, four numbered truck places, guards' and dock crew parking and a worn footpath. Paint, paving over the train tracks and four parked cars; no truck, guard or wall moves. Jordan chose to try it in the test copy first."
aliases: ["Docks entrance layout", "Truck lot layout"]
tags: ["design", "prologue", "docks"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 348, "updated": "2026-12-28"}
related: ["The truck lot", "The first gate", "Gate 1 build", "Gate 1: the orcs and the container", "Demo plan: Docks goals (Dec 26)"]
source: "Jordan's play notes of Dec 28, 2026"
decisions:
  - date: 2026-12-28
    text: "Try the entrance layout in the docks test copy first. The real docks keep today's entrance until Jordan says yes again."
    source: "Jordan picked 'Test copy first' on a decision card, Dec 28, 4:00 PM Vancouver time"
gallery:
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

Everything below is Claude's proposal. Jordan agreed to try it in the test copy, `LVL_MV_GB_DocksGoals`. The package for that is built and waiting for Unreal (Dec 28); nothing is placed yet. The real docks need another yes.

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

## Checked, and still to check
- A full-size truck was driven along every route on paper: road to each place, each place to the gate, straight in, and out. Nothing is hit. The tightest gap is about 15 cm, beside the precinct on the one-lane outside road.
- The first check had a lamp post (`Docks_LotLamp_05`) in its old spot. With the right one, trucks swing wider into the road, and their wheels cross the tracks over a longer stretch. That is why the paving became one piece, about 90 m along the inland track and 55 m along the other.
- The lot is very dark in the game. Whether the paint reads, and whether the hiding gaps stay dark, needs a test in the game.
- The bay lines and walkways already on the yard floor don't match where the trucks stand, so they would be repainted.

## The build for the test copy
- Our own sublevel, `LVL_MV_GB_DocksGoals_Entrance`: one flat paint mesh on the yard floor's paint material, the paving, and four `BP_Hatchback` cars.
- In the copy's main level the old lot paint (`SM_MV_YardFloor_06`) and eight grey bay lines (`Docks_Stall_Line_*`) are hidden, and one container goes under the ground.
- The paving is 31 cm high because the tram rails stand that far above the ground. Its collision is eleven boxes, measured at 33 spots after placing.
- Nothing new takes part in navigation, which is stored in a sublevel the real docks share. Placing this in the real docks needs a navigation rebuild there.
- `Docks_LotLamp_05` stands at (45200, 34050) since the Dec 24 track work, not at y 33700 as the Dec 24 actor list says.
- Files: `/mnt/project-files/docks-kit/entrance-layout/` (`DocksEntrance_for_Unreal.zip`; mesh and rehearsal scripts in `source/unreal/`).
