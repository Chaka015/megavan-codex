---
title: "Harbour boats build"
type: "build"
canon: "Canon"
summary: "The moored boats in the pier level: trawlers, fishing boats and sailboats. What was wrong with each, what changed on Dec 23, and how to undo it."
aliases: ["Trawlers", "Fishing boats", "Sailboats", "Moored boats", "Marina boats"]
tags: ["production", "pier", "harbour", "prologue"]
fields: {"area": "The harbour behind the pier", "level": "LVL_MV_Prologue_Pier", "status": "Placed", "lead": "Environment Art Lead, Art Director", "updated": "2026-12-23"}
related: ["Yard and harbour vehicles build", "Prologue vehicles build"]
source: "Thread \"Find art that breaks our look\" (Dec 23)"
decisions:
  - date: 2026-12-23
    text: "Replace the 72 grey dragon boats with painted trawlers."
    quote: "Quick swaps (picked on a card)"
  - date: 2026-12-23
    text: "Raise the sunken sailboats, take their sails down and paint them."
    quote: "Build all, place sailboats (picked on a card)"
  - date: 2026-12-23
    text: "Paint the fishing boats, light the boats' windows and take the real makers' names off the trawlers."
    quote: "Yes and yes to earlier qs"
gallery:
  - src: /images/harbour-boats/fishing-boat.jpg
    caption: "A repainted fishing boat with lamp-lit windows, as placed in the pier level."
    kind: "capture"
    status: "Working"
    date: 2026-12-23
    source: "project-files/art-outliers/boats/captures/final4-placed/"
  - src: /images/harbour-boats/trawler.jpg
    caption: "One of the painted trawlers in the marina."
    kind: "capture"
    status: "Working"
    date: 2026-12-23
    source: "project-files/art-outliers/boats/captures/final4-placed/"
  - src: /images/harbour-boats/sailboats-before-after.jpg
    caption: "The sailboats before and after: raised, sails down, painted."
    kind: "capture"
    status: "Approved"
    date: 2026-12-23
    source: "project-files/art-outliers/boats/sailboats-before-after.jpg"
---
The harbour is filled with three kinds of moored boat from bought packs, repainted with our own materials.

| Boat | How many | What changed |
|---|---|---|
| Trawlers | 97, of which 72 replaced the dragon boats; one is now hidden, with the work boat in its berth | painted hulls in several colours; GARMIN and SAMSUNG painted out; some have lamp-lit windows |
| Fishing boats | 27 | their paint was missing, so they showed grey; repainted, with six made-up names |
| Sailboats | 64, three of them hidden | hulls sat under the water; raised 150 cm, sails down, painted |

- The sailboats suit the middle distance. They are plain up close, below the AAA bar, so don't put one beside the player. Their outboard motors are hidden, because the motor shares a material slot with the sails.
- The three hidden sailboats were stuck inside floats.

## Good to know
- Bought packs can carry real makers' names in their textures. Check before using one.
- These packs arrived with every texture turned down to nothing in their materials, which is why the boats looked grey. The textures themselves were fine.
- The new materials live in `/Game/Megavan/Environment/Harbour/Marina/Boats/HarbourPaint` and point at textures in the packs' own folders.

## Files and undo
- Packages with scripts and an undo: `/mnt/project-files/art-outliers/boats/` (sailboats, fishing boats) and `/mnt/project-files/art-outliers/swaps/` (trawlers)
- Pictures: `/mnt/project-files/art-outliers/boats/captures/`
- In Diversion on main since Dec 23, commits 89 to 91. The undo scripts are only on Jordan's PC, in `SourceArt/ArtSwaps`.
