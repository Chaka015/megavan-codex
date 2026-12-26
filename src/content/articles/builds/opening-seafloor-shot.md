---
title: "Opening seafloor shot"
type: "build"
canon: "Proposed"
summary: "The demo's first image: one 18-second sink from under a fishing boat to the glowing cracks on the seafloor. Mockups, camera path, what to build and what to leave out. Jordan picked the long crack on Dec 24; version 3 is in Unreal and passed its art check. Jordan approved the clip on Dec 25."
aliases: ["Seafloor set", "NWS 010", "The sink", "Cold open"]
tags: ["production", "cinematics", "vfx", "prologue"]
fields: {"area": "Prologue: the pier", "level": "LVL_PRO_Seafloor, its own small level", "status": "Version 3 is in Unreal and passed the Art Director, Dec 25. Jordan approved the clip. The matching TV picture is made, not yet in the Otter", "lead": "Environment Art, VFX and Cinematics Leads (Claude); Art Director reviewed", "updated": "2026-12-25"}
related: ["Late news on the bar TV", "The glow and the late news", "Opening pier storyboards", "The glow", "Prologue story", "Harbour boats build"]
decisions:
  - date: 2026-12-24
    text: "The seafloor is one long crack: a winding line with a single bright heart, running off into the dark. Picked over cracks bursting from one point. Approves building it as a film-only set."
  - date: 2026-12-25
    text: "The opening fall and its cut to the news on the TV are approved: \"It's great.\" Next is what plays on the TV after it: a talking head with the glow picture in picture, then a talk with someone else."
gallery:
  - src: /images/opening-seafloor-shot/tv-picture.jpg
    caption: "Proposed: the news picture on the bar TV in NWS 020, made from the last frames of this shot. The wording is a suggestion."
    kind: concept
    status: Working
    date: 2026-12-25
    source: "project-files/seafloor-shot/tv-picture/"
  - src: /images/opening-seafloor-shot/unreal-v3-swell.jpg
    caption: "Version 3 in Unreal, at the top of the swell."
    kind: concept
    status: Working
    date: 2026-12-25
    source: "project-files/seafloor-shot/captures/r3/"
  - src: /images/opening-seafloor-shot/unreal-v3-boat.jpg
    caption: "Version 3 in Unreal, under our real fishing boat."
    kind: concept
    status: Working
    date: 2026-12-25
    source: "project-files/seafloor-shot/captures/r3/"
  - src: /images/opening-seafloor-shot/look-long-crack.jpg
    caption: "The picked look, the long crack, at the top of its swell."
    kind: concept
    status: Working
    date: 2026-12-24
    source: "project-files/seafloor-shot/mockups/"
  - src: /images/opening-seafloor-shot/set-preview-r2.jpg
    caption: "The built set at the top of the swell, previewed offline with the meshes and textures that go to Unreal."
    kind: concept
    status: Working
    date: 2026-12-24
    source: "project-files/seafloor-shot/build/preview-r2/"
  - src: /images/opening-seafloor-shot/look-burst.jpg
    caption: "Not picked: the burst, cracks spreading from one point."
    kind: concept
    status: Working
    date: 2026-12-24
    source: "project-files/seafloor-shot/mockups/"
  - src: /images/opening-seafloor-shot/sink-strip.jpg
    caption: "The sink in order: under the boat, the boat leaves, the line ends, first light, slowing, and the TV picture it cuts to."
    kind: concept
    status: Working
    date: 2026-12-24
    source: "project-files/seafloor-shot/mockups/"
---
Shots NWS 010A to C of [[Opening pier storyboards]], for the scene [[The glow and the late news]]. It is a film shot only: nobody walks here, so only what the camera sees gets built.

## The move
One shot, 18 seconds, no cuts. The camera drops straight down and tilts one way only, from looking up at the boat to looking along the seafloor.

| Time | What we see | Height above the seafloor | Tilt | Lens (full frame) |
|---|---|---|---|---|
| 0:00 | Under the hull. Two work lamps burn through the rain on the surface. A fishing line runs down past us. | 84 m | 72 up | 24 mm |
| 0:04 | The boat slides out of the top of the frame. | 76 m | 50 up | 24 mm |
| 0:08 | The line ends at its lead weight, in the dark. | 57 m | 5 down | 24 mm |
| 0:09 | A thread of light comes up from the bottom of the frame. | 51 m | 14 down | 24 mm |
| 0:13 | The whole crack, dim. We are slowing. | 34 m | 28 down | 26 mm |
| 0:13 to 0:16 | The one swell. | 34 to 27 m | 29 down | 28 mm |
| 0:18 | It sinks back. Cut to the TV before it is quite gone. | 25 m | 29 down | 28 mm |

The set is about 95 m deep and stands in for something much deeper. The dark stretch around 0:07 hides that, and can be made longer without building more.

## Waiting on Jordan
- **The fishing line.** The boards had an anchor line reaching the glow. Here it is a fishing line that runs out long before the bottom, to show the glow is out of reach. Jordan approved the clip that has the fishing line (Dec 25) without naming the line, so it stays unless Jordan says otherwise.

- **Wording in the script.** The scene says the TV pictures are "shot from below", and [[The glow]] says it is "visible only from below". This shot takes both to mean from under the water, looking down.

## What it's made from
Settled Dec 24 from what we own and what is free on Fab. Nothing is bought.

| Part | Made from |
|---|---|
| Boat overhead | Our Fishing Boat (/Game/Fab/Fishing_Boat/boat_model, CC-BY, already in [[Asset credits]]). Its underside is fully modelled: planks, keel, propeller and worn red paint. A newly placed one is plain white until our two paint materials are set on it by hand |
| Seafloor and crack | Our own mesh, about 120 by 170 m, detailed only within 40 m of the crack. No pack has a crack that would match the TV picture |
| Rock skin on the seafloor | [Rough Rock Cliff](https://www.fab.com/listings/e004dfd2-3282-4aef-9d4c-2d2fc6af7e3e), free, 4 x 4 m. Our Sand_Damp texture for silt in the hollows |
| Loose rocks | Four grey ones we own: SM_rock_01 and 02 (/Game/Fab/Levels/Alien_Portal/Meshes), SM_Stone_01 and 04 (/Game/OWD_Plants_Pack/Add_Props/Stones/Meshes). Scaled down for rubble |
| Rock walls at the sides | Part of our seafloor mesh. They sit almost in the dark, so the two Fab cliffs we shortlisted aren't needed |
| Sea surface from below | Our own flat card: moving ripples, rain rings and two lamp glows |
| Line, hooks and lead weight | Our own small mesh |
| The glow | Our own: the lit floor of the crack, its light baked onto the rock, and 16 thin layers of light standing in the water above it |
| Drifting specks | Our own mesh of tiny grains; Fab only has snow |

Passed over: the trawler (its underside is much simpler than the fishing boat's), Hawaiian Lava Stone and Icelandic Cracked Rock (their own cracks would compete with ours), the small Icelandic rubble (a few pixels wide from this height, so our own rocks do), and a ready-made bomb crack (a blast hole, not a fissure).

Leave out fish, plants, wrecks and creatures: nothing in the Codex says any are there.

## In Unreal
Everything is in `/Game/Megavan/Cinematics/Prologue/Seafloor`: level `LVL_PRO_Seafloor`, sequence `LS_PRO_NWS_010` (432 frames, 24 fps), look numbers in `MPC_SF`. Version 1 ran clean on Dec 25: all seven materials compiled, 46 rocks and 4 lamps in, no jumps or flicker measured.

Version 3 is the one in the project. It passed the Art Director's last check on Dec 25: 0 wrong in the script's check, and no jumps or flicker measured. The hull's fill light, `SF_ColdFill`, was raised to 120 on the PC. `build/package/` now has 120 too, but the version 3 ZIP still says 55.

Small leftovers, to do together with whatever the fishing line pick brings:
- A trace of green haze and faint strands at the bottom left, 0:16 to 0:17.
- The middle strip of the hull is still very dark. Move or widen the fill light; don't just raise it.
- A very faint level edge in the open water, 0:06 to 0:07, only seen when brightened.
- The heart is a little softer than the picked look.

## The TV picture (NWS 020)
Proposed, not seen by Jordan before Dec 25. It starts on the last frame of this shot, so the crack keeps its shape across the cut. It then turns gently, like a cheap camera on a long cable, in the approved [[HARBOUR 11]] graphics.

- `NWS_020_tv_first_pass.mp4`: 10 seconds from the cut. The headline strap slides in after about a second, so it doesn't cover the match.
- `NWS_020_tv_loop.mp4`: the same 10 seconds with the strap already up. It repeats without a jump.
- Both are 4:3, 1280 x 960, 24 fps. The Otter's screen is closer to square, so crop the sides (keep x 36 to 1088). Don't squeeze it.
- Suggested words: LIGHT ON THE SEAFLOOR, and "Tonight: the first pictures" from the anchor's first line.
- What plays after it: [[Late news on the bar TV]].
- It isn't in Unreal. The Otter's TV sits in the pier level, which is Tony's for now.

## Technical notes
- Everything except the boat is unlit. The crack's light was baked onto the seafloor offline, so the picture doesn't depend on Lumen, fog or quality level. This replaces the earlier plan for local fog volumes and fill lights.
- One value, `Swell` in `MPC_SF`, drives the crack, the lit rock and the light in the water together, keyed in Sequencer. The look numbers (rock light, crack, haze, lamps) sit beside it and can be changed without rebuilding.
- The water's colour and haze are one post process material on the shot's camera. Exposure is fixed, so nothing else can brighten or darken the shot.
- The offline preview runs the same shader text as the Unreal materials (`build/package/hlsl/`), so a look change can be tried in seconds with `build/tools/prev.py`. Its film curve was wrong until Dec 25, which is why version 1 came out much darker than planned. It now matches Unreal to within a few levels out of 255.
- The TV picture in NWS 020 should be a second render of the same set, cropped to 4:3 and degraded, so the shape matches across the cut. This is made: see above.

## For the real build (Art Director, Dec 24)
- Have the whole heart of the crack in frame before the swell starts, and rest it dimmer, so the heart itself swells and keeps its pearl tone at the peak.
- Finer rock, narrower cracks and more haze with distance, so it feels deeper.
- The water brightens too fast after the line ends: spread that over 2 to 3 seconds.
- Grime along the boat's waterline, softer rain rings, no large specks.

## Files
Unreal package: `seafloor-shot/build/Seafloor_Dec25_job3_v3.zip`, with a README; versions 1 and 2 sit beside it. Clips and stills: `seafloor-shot/captures/r1/` to `r3/`. The TV picture, its script and a clip of the cut: `seafloor-shot/tv-picture/`. It makes new assets only, in `/Game/Megavan/Cinematics/Prologue/Seafloor`, and has an undo.

Project files, `seafloor-shot/`: `mockups/` (with a 21-second rough moving version, `sink-rough-v1.mp4`), `shot-plan.md`, `fab-shortlist.md`, the two Art Director reviews, and `source/` with the drawing code. The camera path is `source/path.py`.
