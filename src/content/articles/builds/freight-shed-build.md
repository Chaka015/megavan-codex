---
title: "Freight shed build"
type: "build"
canon: "Draft"
summary: "The five truck bays, four trailers and the sliding truck gate for the docks, as finished 3D models. Jordan approved the layout and building them; the models wait for a look, and nothing is in Unreal yet."
aliases: ["Freight shed", "Loading dock", "Truck bays", "Truck gate", "Trailer model"]
tags: ["production", "docks", "prologue"]
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Modelled in Blender, packed for Unreal, not imported and not placed", "lead": "Environment Art Lead, Art Director", "updated": "2026-12-24"}
related: ["Demo plan: Docks port layout (Dec 24)", "Docks kit build", "Docks cranes build", "The container"]
source: "Thread \"Redesign the docks as a real port\" (Dec 24)"
decisions:
  - date: 2026-12-24
    text: "Build the freight shed, trailers and truck gate in Blender, to the approved docks layout. Placing them in the level needs another yes."
    quote: "Yes"
gallery:
  - src: /images/freight-shed-build/behind.jpg
    caption: "Coming up behind the truck: the crew reach the back of bay 4 first. Blender render; the surroundings are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/freight-shed/pictures/"
  - src: /images/freight-shed-build/reveal.jpg
    caption: "Bay 4 open: the approved 42 cases, the cut strap and the open case, with the manifest on the right door. Blender render; the surroundings are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/freight-shed/pictures/"
  - src: /images/freight-shed-build/strapped.jpg
    caption: "Bay 4 open, before the middle strap is cut. Blender render; the surroundings are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/freight-shed/pictures/"
  - src: /images/freight-shed-build/shut.jpg
    caption: "Bay 4 shut, with the sliced seal tape. Container PCCU 318452 7 matches the manifest. Blender render; the surroundings are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/freight-shed/pictures/"
  - src: /images/freight-shed-build/manifest.jpg
    caption: "The manifest on the inside of the right door. Blender render; the surroundings are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/freight-shed/pictures/"
  - src: /images/freight-shed-build/hero.jpg
    caption: "The five bays from above, with four trailers and our truck. Blender render; the surroundings are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/freight-shed/pictures/"
  - src: /images/freight-shed-build/hitch.jpg
    caption: "The trailer tight behind the cab, with its air and power lines. Blender render; the surroundings are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/freight-shed/pictures/"
  - src: /images/freight-shed-build/hut.jpg
    caption: "The tally office on the dock. Blender render; the surroundings are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/freight-shed/pictures/"
  - src: /images/freight-shed-build/office.jpg
    caption: "Inside the tally office. Blender render; the surroundings are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/freight-shed/pictures/"
  - src: /images/freight-shed-build/gfront.jpg
    caption: "The sliding truck gate. Blender render; the surroundings are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/freight-shed/pictures/"
  - src: /images/freight-shed-build/gmotor.jpg
    caption: "The gate motor, rollers and keypad. Blender render; the surroundings are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-kit/freight-shed/pictures/"
---
Where the crew find the truck. The shed is open on all sides, with five bays; our truck is in bay 4 and bay 3 is empty. Where it stands in the yard is on [[Demo plan: Docks port layout (Dec 24)]]. This page is the state of the models.

## State

- **Modelled (Dec 24):** all pieces, with collision, checked by bringing every file back in and testing them against each other. Only the truck's own couplings touch.
- **Art review:** a separate Art Director pass gave 17 notes. A second look locked the reveal and asked for seven more fixes (gate lettering, seal numbers, downpipes, a cable, the office inside). They are made but have not been looked at again.
- **Not done:** nothing has run in Unreal, and nothing is placed.
- **The cargo is the approved one.** The 42 cases, the straps, the open case and the manifest are the story container's own props, moved into this trailer. The container number (PCCU 318452 7) and seal number (770219) match the manifest. The cases stand 2.4 m inside so the crew has room to stand in the container.

## Files

- Package: `/mnt/project-files/docks-kit/freight-shed/FreightShed_for_Unreal.zip`. Its README has the steps. It makes new assets in `/Game/Megavan/Props/FreightShed`, and corrects the three textures of our own docks crate, whose FISH ICE was upside down.
- Source: `/mnt/project-files/docks-kit/freight-shed/source/` (Python for Blender 5.3).
- `trial_freight_shed.py` stands everything in an empty scratch level. `assembly.json` holds every position.

## Pieces

| Piece | Triangles | What it is |
| :-- | :-- | :-- |
| Deck, Rails | 31,888 | The raised concrete dock, steps, handrails |
| Frame, Roof, Signs | 138,302 | Columns, trusses, sheet roof, bay numbers |
| Bay | 6,608 | Bumpers, plate pit, wheel guides (five) |
| Hut | 10,602 | Tally office with desk, files and wall phone |
| Box, DoorL, DoorR | 36,130 | 14 m container, four liveries |
| Chassis, legs, Hoses | 29,818 | Trailer frame, landing legs up and down, lines to the cab |
| GateLeaf, GatePost, Keypad | 34,630 | The sliding truck gate, 8 m opening |
| Load board, lamp, tape, tubes, power, dressing | 25,558 | Everything small |

About 48 MB of textures: one 4 m tiling paint, tinted per part, with the lettering on top.

## Gotchas

- Long vertical streaks in the shared paint make steel read as timber. Keep runs short and tapering.
- Check every sign in a render from both sides. That is how the upside-down crate was found.
- Vertex colour carries grime and knocked edges, so the import must keep it.
- The story container's cut strap hung over its sill. `StrapCut` is the same strap relaid flat for this floor.
- Bay 4's doors have two states in `assembly.json`, shut and open, and the cargo has two, strapped and open.
- The seal number is only on bay 4's cut tape. The other bays' tape carries no number, because they share one piece.
- The gate keypad lights one lamp at a time. For open, swap its red lamp's material to `LedOff` and the dark one's to `LedGreen`.

## Open

- Whether the bay 4 doors start shut (Claude's idea, waiting on Jordan).
- The gate's movement and Lu's hack are gameplay work.
- Light levels need judging in the docks.
