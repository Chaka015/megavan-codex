---
title: "Gate 1 build"
type: "build"
canon: "Proposed"
summary: "The finished look proposed for the first docks gate, Lu's card reader and Wren's container perch. Mockup only, waiting on Jordan."
aliases: ["Gate 1", "First docks gate", "Wren's perch", "Lu's card reader"]
tags: ["production", "docks", "prologue"]
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Mockup, waiting on Jordan", "lead": "Environment Art Lead, Props Lead, Graphic Designer", "updated": "2026-12-24"}
related: ["The first gate", "Docks kit build", "Freight shed build", "Docks greybox build", "Docks cutscene storyboards"]
source: "Thread \"Design Gate 1's finished look\" (Dec 24)"
gallery:
  - src: /images/gate-one-build/in-game-view.jpg
    caption: "The design drawn over a real capture from the lot. Mockup, nothing is built."
    kind: "concept"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/gate1/v2/"
  - src: /images/gate-one-build/two-ways-in.jpg
    caption: "The gate, the card reader and the stair to the roof in one view. Blender render; the sky, ground and watchtower are stand-ins."
    kind: "concept"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/gate1/v2/"
  - src: /images/gate-one-build/gate.jpg
    caption: "The gate, shut. Blender render; the surroundings are stand-ins."
    kind: "concept"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/gate1/v2/"
  - src: /images/gate-one-build/card-reader.jpg
    caption: "Lu's card reader under the green lamp. Blender render; the surroundings are stand-ins."
    kind: "concept"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/gate1/v2/"
  - src: /images/gate-one-build/stair.jpg
    caption: "The stair up to Wren's spot. Blender render; the surroundings are stand-ins."
    kind: "concept"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/gate1/v2/"
  - src: /images/gate-one-build/open-from-yard.jpg
    caption: "The gate rolled open behind the fence, from the yard. Blender render; the surroundings are stand-ins."
    kind: "concept"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/gate1/v2/"
---

Gate 1 is the first gate the player breaks into. In the level it is still test blocks. This page holds the proposed look, the parts and the collision notes. **Nothing is built or placed, and Jordan has not approved it.**

## The design

- **Gate:** one 12 m rolling steel gate, 3 m tall and solid, in the same construction as the truck gate. Gunmetal, a red line, hazard ends, and a "1" on a flat bolted plate so it reads across the lot. It rolls right, behind the fence.
- **Fence to the right:** the finished fence posts, rails and barbed wire, with solid steel sheets in place of chain-link, because the test wall there blocks the view.
- **Lu's way in:** the finished card reader from the truck gate, with a guard hoop, under one green lamp on the gate post.
- **Wren's way up:** two 40 ft containers, Pacific Crown over Kelvane, with a steel stair and yellow rails, lit by three hooded lamps. The roof stays dark and clear.
- **Lamps:** sodium, red or green only. They replace the four temporary guide lights at the gate (`GB_Light_Gate1_Panel`, `GB_Light_LuPanel`, `GB_Light_WrenPerch_Top`, `GB_Light_DP_Gate1_Front`).
- **Signs:** GATE 1, KEEP CLEAR and STOP are placeholder wording. The approved Security sign on the watchtower stays as it is. No adverts.

## Parts

| Part | Where it comes from |
|---|---|
| Fence posts, rails, barbed wire, concrete barriers | Finished docks kit, already in Unreal |
| Card reader | Finished truck gate keypad, with a new screen picture |
| Gate, posts, motor, track | Truck gate parts, made 12 m wide with new paint |
| Hooded lamps, horn, red alarm lamp | Truck gate parts; the left lamp needs a short bracket |
| Two 40 ft containers | Freight shed container parts and approved liveries, laid out again for 40 ft |
| Solid fence sheet, three paint colours | New, one 3 m piece used ten times, plus a 2 m end piece |
| Stair with closed sides and steps | New, because it must match the 20 test steps exactly |
| Guard hoop, green lamp, timber sills, ground paint | New, small |

Nothing from Fab is used. A web search on Dec 24 turned up no free gate or stair that was a clear fit; Fab itself was not searched.

## Sizes and collision

| Piece | Keep exactly |
|---|---|
| Gate opening | 12.0 m wide, 3.0 m tall, solid, on the line of `GB_Gate1_Panel` |
| Card reader | Inside 0.7 x 0.5 x 1.5 m at `GB_LuPanel_Pedestal` |
| Perch roof | 6.10 m high, 12.2 x 2.44 m |
| Stair | 20 steps, 30.5 cm up and 30 cm along, 2.0 m wide |
| Fence | 32 m long, 3.0 m tall, solid |

- Keep the test blocks' collision and hide only their looks. The new pieces start with no collision, so nothing about play changes.
- The gate opens in play by vanishing. `GB_Gate1_Panel` and `GB_Gate1_Block` keep that job; the new gate slides 12 m to the right at the same moment. Whoever builds it must hook that up.
- The handrails sit just outside the 2.0 m steps and start with no collision. The crew already stall on this stair sometimes, so test a crew walk before giving the rails any.
- The left gate lamp must stay under the watchtower deck, estimated from a capture at about 4.4 m. Measure it in Unreal first.
- The lamps must stay off the dark gaps between the parked trucks. Check this in the game.
- Mockup triangle counts: gate 23,000, posts and motor 7,600, stair 10,700, each fence sheet 4,200, each container about 34,000 with doors.

## Open points

- Storyboards GT1 085 and GT1 090 show the guards through the gate, but in the level the gate is solid and still shut then. Either the guards stand on the lot side or the gate is already open in those shots.
- Wren's draft line mentions a camera on the post. There is no camera at Gate 1 in the level, so the design has none.
- The Art Director reviewed the mockup twice in separate passes: pass with fixes. The two must-fix points from the second pass, the KEEP CLEAR plate and a shade over the Security sign's light, were made afterwards and not rechecked. Still open: rust should run down from bolts and seams instead of scattering evenly.

## Files

`/mnt/project-files/docks-kit/gate1/`: `gate1-sheet.jpg`, `v2/` (pictures), `source/` (scripts; they need the freight shed kit in `docks-kit/freight-shed/source`).
