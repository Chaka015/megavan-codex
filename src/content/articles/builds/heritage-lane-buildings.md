---
title: "Heritage lane buildings"
type: "build"
canon: "Canon"
summary: "Mockup for rebuilding the pier's nineteen heritage lane shops, plus the hall on the square, from the Wharf St parts. Parked until after the demo (Jordan, Dec 23): the lane can't be seen up close from the playable area. The look is approved and four buildings are modelled."
aliases: ["Heritage lane", "Her_Bldg", "Heritage row", "Square Hall"]
tags: ["production", "pier", "buildings", "environment"]
fields: {"area": "Heritage lane", "level": "LVL_MV_Prologue_Pier", "status": "Parked until after the demo", "lead": "Environment Art Lead", "updated": "2026-12-23"}
related: ["Wharf Street local buildings", "Hero zone and poly budgets", "Signs and names register"]
source: "Thread \"Upgrade the heritage lane buildings\" (Dec 23)"
decisions: [{"date": "2026-12-23", "text": "The heritage lane mockup and target concepts are approved.", "quote": "these are solid upgrades. great job."}, {"date": "2026-12-23", "text": "Shop names that sit close to real businesses (Rodgers', Farris', Monroe's) are intentional and stay.", "quote": "close names are intentional."}, {"date": "2026-12-23", "text": "The heritage lane is parked: its detail can't be seen from the playable area, so it isn't needed for this demo. It may be useful if we come back to the level later.", "quote": "maybe we come back to the level later and they are useful but not for this demo"}]
gallery:
  - src: /images/heritage-lane-buildings/mockup-before-and-after.jpg
    caption: "The lane now, and our drawing from the same cameras"
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/local-buildings/heritage/mockup/1-before-and-after.jpg
  - src: /images/heritage-lane-buildings/target-north.jpg
    caption: "Target concept: Clover Point Hotel, Simcoe, Blanshard & Sons"
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/local-buildings/heritage/paintover/1-north.jpg
  - src: /images/heritage-lane-buildings/target-mid.jpg
    caption: "Target concept: Cook St Seed, Moss St Clockmaker, Chatham, closed lodge hall"
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/local-buildings/heritage/paintover/2-mid.jpg
  - src: /images/heritage-lane-buildings/target-square.jpg
    caption: "Target concept: Farris' and the hall on the square"
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/local-buildings/heritage/paintover/3-square.jpg
  - src: /images/heritage-lane-buildings/target-south.jpg
    caption: "Target concept: Irish Tides, Monroe's, Bard & Broker, Murphie's"
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/local-buildings/heritage/paintover/4-south.jpg
  - src: /images/heritage-lane-buildings/target-end.jpg
    caption: "Target concept: Kayak, Mainsail's, Gulls, Babs'"
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/local-buildings/heritage/paintover/5-end.jpg
  - src: /images/heritage-lane-buildings/target-trio.jpg
    caption: "Target concept: Hermit's, Rodgers', Phipps"
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/local-buildings/heritage/paintover/6-trio.jpg
---
## Now
**Parked until after the demo.** Jordan, Dec 23: the detail here "isn't viewable from the playable area". Build nothing more for the lane, the back row or Belleville until Jordan brings it up. Nothing made so far is thrown away.

- **Look:** approved Dec 23, all twenty buildings.
- **Modelled:** the Clover Point Hotel, Simcoe, Blanshard & Sons and Cook St Seed. They passed two Art Director reviews for import, and their 50 assets are in the Unreal project under `Environment/Victoria/Street/LocalBuildings`.
- **In the level:** the four are placed and saved (`HB_LB_CloverPoint_*` and so on), with the old ones hidden, not deleted. Together they cost 0.315 ms of GPU time. Not in Diversion. The other sixteen are still the old `Her_Bldg_` cubes with painted windows.
- **Not modelled:** the other sixteen buildings, the back row and Belleville.

Jordan's first ask of Dec 23 is on [Wharf Street local buildings](/wiki/wharf-street-local-buildings/).

## Picking it up again
1. Check first what the playable area can see of the lane, and set the detail from that. Shop interiors are the biggest cost and the first thing to drop.
2. Placing, checking and undoing the first four: README in `for-unreal/heritage-lane-first-four-dec23.zip` (in `/mnt/project-files/local-buildings/`). The ground height in front of the lane is 13 cm. The visible pavement has no collision, so a trace reads 0.
3. Checked in the level: no brick shimmer, Simcoe's doorway is clear, and nothing on the lane looks brighter than the Flying Otter (by eye, not measured). Pictures are in `captures/lane4/`.
4. Known faults, left for later:
   - `Her_Festoons_ISM` bulbs run through Simcoe's front, and the light `Her_SideLaneFill_-400` sits inside Simcoe. Both cut through the old block too.
   - `Her_SideLane_Paving_-4600` runs about 40 cm into the hotel's left side, and `Her_SideLane_Paving_-3800` about 35 cm into Cook St Seed's right side.
   - A thin pale line shows along the foot of Simcoe's wall.
5. Modelling another building: `heritage/tools/game/`. `make_model.py` writes `model.py`, and `python3 model.py 103 <folder> 16` builds number 03. A new number also needs its own entries in `make_model.py`, `lane_parts.py` and `settings.py`.
6. Open notes from the last review are in `heritage/ad-review-r4-models.md`. The four run from 28,000 to 124,000 triangles each, over the 25,000 budget.

The six paintings are Gemini paintovers of our own drawing. They keep its outlines, windows and colours, with our real sign art set back in. The drawing has the measurements; the paintings set the finish.

## The idea for each building
Real footprints, heights, shop names and sign art stay. Each building has one feature nothing else in the lane has.

| No. | Building | Its one idea |
|---|---|---|
| 03 | The Clover Point Hotel | Iron balcony on columns, slate roof with dormers |
| 04 | Simcoe Booksellers | Tall red bay window, stepped gable |
| 05 | Blanshard & Sons | Tailors' workroom under three glass gables |
| 06 | Cook St Seed Co. | Glasshouse on the roof |
| 07 | Moss St Clockmaker | Clock in the gable and one over the pavement, both at 11:48 |
| 08 | Chatham Tobacconist | Striped brick |
| 09 | No name | Closed lodge hall: pointed windows, pinnacles, shutters down |
| 10 | Farris' Oyster Bar | White tiled front, stone balustrade |
| | Hall on the square | Honey sandstone, five arches, bell tower |
| 11 | Irish Tides | Cream stone, middle bays forward under a hipped roof, carriage arch |
| 12 | Monroe's Books | Upstairs reading room behind big arched windows |
| 13 | Bard & Broker | Half-timbered with twin gables |
| 14 | Murphie's Tea | Tearoom floor, slate roof |
| 15 | Kayak Brewpub | Warehouse with a kayak on the hoist |
| 16 | Mainsail's Brewpub | Ship's mast on the roof |
| 17 | Gulls Brewpub | Painted boards, roof lantern with a gull vane |
| 18 | Babs' Fish & Chips | Narrow, stepped gable, fryer flue |
| 00 | Hermit's Jazz Club | Nearly blank brick, one dark red doorway |
| 01 | Rodgers' Confections | Rose-pink angled shop bays full of jars |
| 02 | Phipps Brewing | Two malt kilns, copper kettles in the windows |

## Signs
Same names and art. Each neon gets a dark backing board and sits on blank wall instead of across windows. Painted boards get small brass lamps. The blank coloured light boxes (`Her_BladeBox_*`) would go.

## What the camera sees
From the Otter deck only the lane's upper floors show, small and far off, beyond the car park. Rooflines and window rhythm matter more there than shop goods.

## Triangles
Eleven of the mockups are over the 25,000 budget, mostly from bottles, jars and plants. Those become printed cards when a building is modelled.

## Notes for modelling
From the Art Director's second review (pass with fixes, fixes made):
- The drawing decides shape, size, interiors and sign art. The paintings decide surface, wetness and mood. Ignore the painted street lamps, the grass, and the timber look of the square's gateway, which is stone and stays as it is.
- Kayak: red deck and cream hull as painted, with the drawing's 45 degree roll.
- Glaze the glasshouse end walls, as painted.
- Upper shelves in Monroe's and Murphie's use coloured goods, not black stripes. Murphie's also needs tearoom tables.
- Close the light gap on Murphie's side wall under the roof.
- Turn the workroom and glasshouse roof down further in Unreal, and warm Irish Tides' limestone.

## The other two groups
A proposal, not settled yet.
- **Back row** (`CC_B00, 01, 03, 04, 07, 09, 20, 21, 22`): only roofs and top floors show over Wharf St, so only those would be built.
- **Belleville and the far shore**: the same parts in their simplest recipes, three or four types repeated with different colours and roofs.

## Files
`/mnt/project-files/local-buildings/heritage/`: `brief.md`, `mockup/`, `paintover/`, `tools/` (run `bash all.sh`, then `python3 sheets.py`), Art Director reviews.
