---
title: "Opening seafloor shot"
type: "build"
canon: "Proposed"
summary: "The demo's first image: one 18-second sink from under a fishing boat to the glowing cracks on the seafloor. Mockups, camera path, what to build and what to leave out. Waiting on Jordan's pick before anything is built."
aliases: ["Seafloor set", "NWS 010", "The sink", "Cold open"]
tags: ["production", "cinematics", "vfx", "prologue"]
fields: {"area": "Prologue: the pier", "level": "None yet; proposed as its own small level", "status": "Mockups ready, waiting on Jordan. Nothing built", "lead": "Environment Art, VFX and Cinematics Leads (Claude); Art Director reviewed", "updated": "2026-12-24"}
related: ["The glow and the late news", "Opening pier storyboards", "The glow", "Prologue story", "Harbour boats build"]
gallery:
  - src: /images/opening-seafloor-shot/look-long-crack.jpg
    caption: "Proposed final frame, the long crack, at the top of its swell."
    kind: concept
    status: Working
    date: 2026-12-24
    source: "project-files/seafloor-shot/mockups/"
  - src: /images/opening-seafloor-shot/look-burst.jpg
    caption: "Alternative final frame, the burst: cracks spreading from one point, closest to the approved concept picture."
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
- **Which seafloor.** Proposed: the long crack, one winding line with a single bright heart, running off into the dark. The alternative is the burst, which is closer to the approved picture on [[The glow]] but reads more like lightning. A third look, broken plates of rock, was dropped because it read as lava.
- **The fishing line.** The boards had an anchor line reaching the glow. Here it is a fishing line that runs out long before the bottom, to show the glow is out of reach.

- **Wording in the script.** The scene says the TV pictures are "shot from below", and [[The glow]] says it is "visible only from below". This shot takes both to mean from under the water, looking down.

## What to build
1. The underside of one fishing boat. We own the boats ([[Harbour boats build]]); their undersides haven't been checked.
2. The sea surface from below, as a flat card with moving ripples, rain rings and two lamp glows.
3. A line, a few hooks and a lead weight.
4. Seafloor about 120 by 170 m, detailed only within 40 m of the crack. Rock walls either side as silhouettes.
5. The glow: the lit floor of the crack, light standing in the water above it, and fill lights along it.
6. Thin drifting specks.

Leave out fish, plants, wrecks and creatures: nothing in the Codex says any are there.

## Technical notes
- Epic's volumetric fog is [off at Low and Medium quality](https://dev.epicgames.com/documentation/en-us/unreal-engine/volumetric-fog-in-unreal-engine), and we develop at Medium. [Local fog volumes](https://dev.epicgames.com/documentation/en-us/unreal-engine/local-fog-volumes-in-unreal-engine) work at every quality level and can give off their own light, so use a chain of those along the crack. They are spheres only and cost more where they overlap: few and large.
- Drive the crack, the fog and the fill lights from one 0 to 1 value keyed in Sequencer, so the swell stays in step.
- The TV picture in NWS 020 should be a second render of the same set, cropped to 4:3 and degraded, so the shape matches across the cut. The HARBOUR 11 graphic goes on top and isn't made yet.

## For the real build (Art Director, Dec 24)
- Have the whole heart of the crack in frame before the swell starts, and rest it dimmer, so the heart itself swells and keeps its pearl tone at the peak.
- Finer rock, narrower cracks and more haze with distance, so it feels deeper.
- The water brightens too fast after the line ends: spread that over 2 to 3 seconds.
- Grime along the boat's waterline, softer rain rings, no large specks.

## Files
Project files, `seafloor-shot/`: `mockups/` (with a 21-second rough moving version, `sink-rough-v1.mp4`), `shot-plan.md`, `fab-shortlist.md`, the two Art Director reviews, and `source/` with the drawing code. The camera path is `source/path.py`.
