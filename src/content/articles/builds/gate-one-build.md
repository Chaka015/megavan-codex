---
title: "Gate 1 build"
type: "build"
canon: "Draft"
summary: "The finished look of the first docks gate, Lu's card reader and Wren's container perch. Design approved, built and saved in the docks on Dec 24."
aliases: ["Gate 1", "First docks gate", "Wren's perch", "Lu's card reader"]
tags: ["production", "docks", "prologue"]
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Saved in the docks, lamp polish open", "lead": "Environment Art Lead, Props Lead, Graphic Designer", "updated": "2026-12-24"}
related: ["The first gate", "Docks kit build", "Freight shed build", "Docks greybox build", "Docks cutscene storyboards"]
source: "Thread \"Design Gate 1's finished look\" (Dec 24)"
decisions:
  - date: 2026-12-24
    text: "Build the first docks gate as drawn: make the models and place them over the test blocks, with an undo."
    quote: "Build it"
gallery:
  - src: /images/gate-one-build/game-front.jpg
    caption: "The finished gate in the game, shut, from the lot."
    kind: "capture"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/gate1/in-game/"
  - src: /images/gate-one-build/game-front-open.jpg
    caption: "The gate rolled open in the game."
    kind: "capture"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/gate1/in-game/"
  - src: /images/gate-one-build/game-reader.jpg
    caption: "Lu's card reader in the game."
    kind: "capture"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/gate1/in-game/"
  - src: /images/gate-one-build/game-crew-through.jpg
    caption: "The crew going through the open gate in the game."
    kind: "capture"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/gate1/in-game/"
  - src: /images/gate-one-build/game-lot.jpg
    caption: "From across the lot in the game. The ground between the gate and the stairs is still too dark."
    kind: "capture"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/gate1/in-game/"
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

Gate 1 is the first gate the player breaks into. Jordan approved the look on Dec 24 (the option "Build it" on a decision card), and it was **saved in the docks the same day at 2:26 PM Vancouver time**, in `LVL_MV_Prologue_Docks` and `LVL_MV_Prologue_Docks_Gameplay`. It is not in a Diversion commit yet. The maps from before are in `Saved/Backups/Gate1_20261224_142609`. All sign wording is still placeholder.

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

- The test blocks keep their collision and only their looks are hidden. The new models have no collision and don't touch the navigation.
- **The way through:** the test wall `GB_Gate1_Panel` used to cut the crew's navigation for good, open or shut, so they squeezed through a 40 cm strip beside the guard house and Lu sometimes stayed behind. Now `GB_Gate1_Panel` and `GB_Gate1_Block` don't affect navigation, seven `BP_MV_GB_GateNav` markers (`Gate1_Nav_1` to `_7`) open and shut the way, and an unseen wall (`Gate1_EndWall`) fills the strip. This also means nobody can walk round the shut gate any more.
- **Tested in Unreal on Dec 24:** 24 of 24 crew walks pass, 8 of them there and back. The way is open in 5 of 5 checks with the gate open and closed in 5 of 5 with it shut.
- The test block `GB_Gate1_Panel` still opens the way by vanishing. A small Blueprint of ours, `BP_MV_GB_SlidingGate`, watches it and rolls the finished gate 12 m to the right over 4 seconds, so anything may open the gate. Tested in Play. Known gap: the way is free to walk through at once, while the gate is still rolling.
- The handrails sit just outside the 2.0 m steps and start with no collision. The crew already stall on this stair sometimes, so test a crew walk before giving the rails any.
- The lamps must stay off the first guard's three hiding places between the parked trucks (level X 46525 to 48225, Y 30500 to 31700).
- Triangles: gate 24,000, posts and motor 7,600, stair 22,500, each fence sheet 4,200, each container 24,000. About 148,000 for all the new models as placed.

## Open points

- Storyboards GT1 085 and GT1 090 show the guards through the gate, but in the level the gate is solid and still shut then. Either the guards stand on the lot side or the gate is already open in those shots.
- Wren's draft line mentions a camera on the post. There is no camera at Gate 1 in the level, so the design has none.
- **Lamps:** the Art Director reviewed the in-game pictures on Dec 24 in a separate pass: pass with fixes. The ground and barriers between the gate and Wren's stairs go black, and the lamp on the containers makes a hard white patch. A change to Gate 1's own lamps is being tried in two strengths (`docks-kit/gate1/lamps/`). Proposed, nothing saved.
- Smaller polish from the same review: light the GATE lettering more from the front, brighten the reader's digits a little, and check a pale sliver at the gate's right edge.

## Files

`/mnt/project-files/docks-kit/gate1/`: `gate1-sheet.jpg`, `v2/` (pictures), `final/` (the finished models), `in-game/` (pictures from Unreal), `Gate1_v2_for_Unreal.zip` (the package that is in the level, with a README and an undo), `unreal-results/run2/` (test results), `source/` (scripts; they need the freight shed kit in `docks-kit/freight-shed/source`).
