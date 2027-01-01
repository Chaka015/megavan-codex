---
title: "Docks greybox build"
type: "build"
canon: "Canon"
summary: "The approved docks gameplay route (Dec 18) and its greybox sublevel: gates, checkpoints, guard pockets, the getaway boat, timings and what's still open."
aliases: ["Docks route", "Docks blockout", "Docks route survey"]
tags: ["production", "docks", "prologue", "gameplay"]
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks (+ LVL_MV_Prologue_Docks_Gameplay)", "status": "Blockout", "lead": "Gameplay Lead, Environment Art Lead", "updated": "2027-01-01"}
related: ["Prologue demo blockout", "Container liveries build", "Container paint build", "Docks kit build", "SEA SEC boat build"]
source: "Route written into TDD: Environment and GDD: Gameplay Design section 16 (Dec 18)"
source_url: "https://docs.google.com/document/d/1CKhwt20tsQaDL0g99PBu49N7Sho7AffYSxnxfpbo3a0/edit"
unreal: {"level": "LVL_MV_Prologue_Docks", "assets": ["/Game/Megavan/Greybox"], "actors": ["GB_*", "GB_Light_*", "Docks_Gate_Barrier"], "notes": "Everything gameplay is in the sublevel LVL_MV_Prologue_Docks_Gameplay. The docks map is NOT World Partition or One File Per Actor (one .umap)."}
gallery:
  - src: /images/docks-greybox-build/train-track-moved.jpg
    caption: "The walk in from the landing before and after the train track moved inland, from the view Jordan marked. Unreal."
    kind: capture
    date: 2026-12-26
    source: "/mnt/project-files/docks-kit/track-move/results-fix1/train_track_finished.jpg"
decisions: [{"date": "2027-01-01", "text": "The docks review's four looks go in: two low lamps by the Gate 1 footpath, steel light posts with a caged lamp, dimmer headlights aimed at the gunner in the last run, and a cooler made from our own container.", "quote": "Do all four"}, {"date": "2026-12-26", "text": "On the walk in from the landing, the train track beside the water moves inland, past the other track, so the crew walks on open quay.", "quote": "pleaes move the green traintracks to the red line - when we get from the dock and walk along the tracks, there shouldn't be a track SO CLOSE to the edge."}, {"date": "2026-12-24", "text": "The nine tall docks floodlights are three times brighter, so the run to the boat can be read.", "quote": "Three times brighter"}, {"date": "2026-12-24", "text": "The docks yard is lit by nine tall floodlights and two low ones, at the drawn spots.", "quote": "Yes, use these spots"}, {"date": "2026-12-24", "text": "The docks level review's six fixes are approved.", "quote": "Approved fixes to both"}, {"date": "2026-12-21", "text": "Yes to uploading the docks greybox screenshots to Miro, and yes to renaming the PACIFICA containers (full PACIFIC CROWN logo)."}, {"date": "2026-12-18", "text": "All 13 route recommendations approved.", "quote": "1-13 yes"}]
---
## Now
Greybox passes 1-3 built Dec 18 and play-tested. Pass 4 (Dec 21): climb markup (Tony's method: LevelBlock_Traversable plus NavLinkProxies about 110 cm each side) and the crew-follow fix (invisible walls round the float, a ramp over the float steps, nav on Wren's perch); the docks map was saved with the nav rebuild. Still open for Tony: the crew sometimes stall coming down the perch stairs. The containers were repainted on Dec 22 with the approved, lived-in brand paint: see Container paint build. Local work is uncommitted.

**Lu falls behind along the quay edge (cause confirmed in Unreal, Dec 25).** In a test walk from the landing, Gabe hugged the quay edge, about 40 cm from it, and Lu stood still for about 30 seconds. Each companion aims for a spot 3.2 m from Gabe on their own side: Wren 80 cm to Gabe's left, Lu 80 cm to the right. With the water on Gabe's right, Lu's spot was over the water, off the navigation, so no path was found. He set off when Gabe turned inland. Repeating the walk, Lu stood still for 28 seconds and ended up 93 m behind; with Gabe 2.5 m from the edge, both kept within about 8 m. The rule is in the shared `BPC_Megavan_Companion`, and nothing in the level can fix it. **Proposed fix, not tried:** when the spot is off the navigation, leave out the 80 cm to the side, and if that fails too, head for Gabe. A note asking Tony who should make it is ready for Jordan to pass on: `note-for-tony.txt`. Files: `/mnt/project-files/docks-kit/lu-falls-behind/`.

The route is being reworked: on Dec 22 Jordan asked for more exploration and variety. The proposal is [[Demo plan: Docks route options (Dec 22)]]. Until it's settled, the finished cover, shack, fence and door from [[Docks kit build]] stay unplaced.

**Train track moved off the water's edge (Dec 26, saved).** Both tracks on the walk in now lie inland, at y 34400 and y 35100; the one by the water was at y 33700. The crew walks about 6.5 m of clear quay (y 33590 to 34240) from the landing to the truck lot without crossing a track. That strip has the yard's own quay edge, kerb, bollards and tyres, and its three lamps stand at the edge with their arms over the walk. The trams, both talk triggers and the crossing check moved with it. Tram, docks, crew hide and first guard tests all pass, and Gabe, Wren and Lu can still walk over both tracks. A straight seam in the concrete between the tracks and old slab showing through the new quay wall were fixed on Dec 27. Thin light lines remain in that wall's joints, faint from the landing and out of sight from the walk; lamp shadows only dimmed them, so they stay off. Files: `/mnt/project-files/docks-kit/track-move/`.

## Route (approved Dec 18)
Second gate fence (33375, 18992)-(29487, 27330); quay gate (33122, 19535); shack (33019, 20701); Wren's perch (45000, 27600); Lu's panel (43650, 28250). Guard pockets E1 gate (3 guards), E2 pinned lane (a dwarf heavy and a goblin), E3 (2 goblins); 11 guards in all. Checkpoints CP1 (41824, 28559), CP2 (35540, 26180), CP3 (32759, 19366). Ladder (19781, 12652); getaway boat, now the moored [[SEA SEC boat build|SEA SEC boat]], at (19711, 12388, -300); the canal mouth on the south shore across the inlet. Walk speed 150 cm/s. Estimated docks play 11-14 minutes.

## Greybox
- Sublevel LVL_MV_Prologue_Docks_Gameplay, 289 actors; BP_MV_GB_Logic (checkpoints and sea respawn by triggers, a ToggleTestArea console command; since Dec 24 the gates open from a mission chart, see [[Moving our missions onto Tony's architecture]]).
- The sea is a floor (Docks_Water blocks pawns at z -300 and had nav mesh): fixed inside the sublevel with a kill volume over the water band and a NavArea_Null modifier; Docks_Water untouched.
- Docks_Gate_Barrier hidden, not deleted, and nav rebuilt in one main-map save.
- 59 GB_Light_* guide lights (cyan turns, magenta cover, green goals), a 9 m glowing ladder pole, walk-in route posts.
- Times: walk-in 2:13; gate to CP3 1:53 walking; the dash 54 s (needs pressure); getaway 12 s.
- Level facts: 2,579 actors; the 296 m north quay has no edge (the tram-bed edge on the walk in got a finished quay edge on Dec 26); no low cover on the route.

## Files
On Jordan's PC: Saved/PrologueDemo/route_survey/ (route_plan.md, open_questions.md, annotated plan, ortho capture: World X = 14000 + 15.625 x px, Y = 8000 + 15.625 x py) and Saved/PrologueDemo/greybox/ (greybox_report.md, actor list, captures, backups backup_20261218 and _pass2). Container survey Saved/PrologueDemo/containers/survey.md (530 yard and 321 ship boxes). Miro frames "Docks route survey: approved route, Dec 18" and "Docks greybox: built and play-tested, Dec 18".

## Open
AD notes: light the gate 1 opening, tighter magenta, brighter cover at the second gate.

## Level review, Dec 24

The full team review of the docks, from 19 usable game-camera pictures in Play, plus the new port layout on paper. Everything here is a proposal. Pictures and ranked list: Miro frame "Level review 2: the docks, Dec 24".

1. The yard's guards and orc workers are cylinders that don't move.
2. Ground between lamps is black, and much of the light is the temporary `GB_Light_*` guide lights.
3. `PacPost_01` to `03` line the walk in from the landing. One guard is under 10 m from the first talk trigger.
4. The new layout teaches spotlights, patrols, hacking, swapping and sniping in about 200 m.
5. Old story is still in place: `Shot05_Seaplane` is a Pacific Crown plane, not Slack Tide, and `Shot08_Wren`, `Shot08_Lu` and `Shot08_Ray` show in Play. Five docks scenes date from Dec 17.
6. 33 of 34 sound players are empty.

**Approved by Jordan, Dec 24.** Where each fix stands:

- 1 and 4: with the stealth and hacking work ([[Demo plan: Docks stealth and hacking (Dec 23)]]). Moving guards go in once the containers are where the new layout has them.
- 2: **saved in the level Dec 24.** Jordan approved the drawn spots. See Floodlights below.
- 3 and 5, in the level: `ReviewFixes_docks_dec24.zip` hides `PacPost_03_*`, the three `Shot08` doubles and `Shot05_Seaplane`, and moors `BP_SlackTide` at the landing as `Docks_SlackTide`. **Saved in the level Dec 24** and right after a reload; nothing is deleted. The plane is at (57557, 31726, -300), yaw 180, 40 cm off the float. Navigation was left as it was, so guards walk around the old booth until the next rebuild. Not in Diversion.
- 5, the scripts: all five scenes redrafted, unreviewed.
- 6: with the placeholder sound work, after the pier.

Still to do, found while fixing: Slack Tide is nearly black from the float. Textures wanted 547 of 600 MB there.

Measured: 16 to 18 ms a frame in the editor, graphics card about 5 ms, textures at most 403 MB of 600.

## Second level review, Dec 24

A fresh review of the docks at noon on Dec 24, from 32 pictures in Play along the current route. The findings are Claude's proposals, in order of what a player would notice. Pictures and actor names: `level-review/round2/` in the project files.

1. Five old searchlights (`Docks_Searchlight_02`, `_03`, `_04`, `_05`, `_07`) shine like the ones that catch you but do nothing. Hiding them was tried and undone the same day: the boat end stays readable, and the container wall past Gate 2 goes nearly black. **Fixed Dec 24 with Jordan's yes:** they are hidden, and a new floodlight lights that wall. Details on [[Docks stealth test build]].
2. Gate 1 was still test blocks, and two glowing test posts stand on the walk in. The finished gate is approved: [[Gate 1 build]].
3. Block-built machines stood beside finished ones: eight trailers, `Veh_ReachStacker_01` and `Veh_StraddleCarrier_01`. **Trailers fixed Dec 24 with Jordan's yes** and saved: see [[Freight shed build]]. **The two machines are fixed too**, with Jordan's yes the same day: a finished crane truck and a parked trailer, saved: [[Yard and harbour vehicles build]].
4. The yard floor is one plain surface. The finished floor is approved: [[Docks yard floor build]].
5. The freight shed was dark when you arrive. **Partly fixed Dec 24 with Jordan's yes:** the roof tubes light the dock now, on the side the player arrives from. The truck side stays dark, which suits the soldiers' reveal. The lit signs come next; judge the way in with them in.

Measured: 18 to 24 ms a frame standing and 20 to 21 moving, in the editor; graphics card under 5 ms; textures 527 of 600 MB at most. 116 lights stand within 25 m of the review spots and 51 cast shadows. The first review's light counts missed plain point lights, so they are too low. What takes the time: [[Docks frame time]].

## Third level review, Jan 1

The first review of the whole docks as one level, from the landing to the boat, from 24 pictures in Play. The findings are Claude's, in order of what a player would notice. Jordan said yes to 2 to 5 ("Do all four"). Pictures and actor names: `level-review/round3/` in the project files. Board: "Level review 5" on Miro.

1. The container the orcs carry has the asset pack's orange "H" logo, in the Gate 1 film and in the yard. The approved board says Kelvane. **Fixed and saved Jan 1:** Kelvane's older grey paint on `OL_Can_1` to `4` and the five copies inside `LS_GB_Gate1_Look`.
2. The painted footpath across the truck lot is almost black: 55% of the picture from it is near black. **Fixed and saved Jan 1:** two low caged lamps beside the path, 32 candela each. The path reads and the gap between the trucks stays dark.
3. The cooler in the [[Demo plan: The generator before Gate 2]] was a plain box, and no owned or free refrigerated container was found. **Replaced and saved Jan 1:** our own container in older Salish Star paint with a cooling unit we modelled in its fan end (`/Game/Megavan/Props/Cooler`). Keep it dark, or the dwarf guard becomes a silhouette.
4. Pinned down behind the truck, the player sees mostly black, and the gunner is tiny beside a container burnt white by the headlights. **Changed and saved Jan 1:** the two headlights at 4500 candela instead of 9000, narrower, aimed at the gunner. The empty containers no longer outshine the soldiers, but from Gabe the gunner still looks small.
5. The short light posts (`Practical_Bollard_*`) were plain cylinders, in view at 17 of the 24 stops. **Replaced and saved Jan 1:** galvanised steel, a foot plate and our own caged lamp (`SM_MV_SignKit_CageLamp`) in place of the white cap.
6. The level runs slower: 24 to 29 ms a frame at seven places that took 18 to 21 ms on Dec 24. The walk in and the truck lot take 32 to 36. What the new pieces cost hasn't been measured yet. Background: [[Docks frame time]].

Not judged: the headlights film. Pictures after saving: `level-review/round3/look-save/` and `cooler-model/`. For Tony: Lu's pale hair burns out to white under the work lights.

## Floodlights, Dec 24

- Eleven lamps light the yard: nine 14 m masts and two low ones, `Floodlight_01` to `_11`, in the main docks map. The poles are ours, `/Game/Megavan/Props/DockMasts`, with dock crane materials and `SM_MV_DockCrane_Flood` heads. Nothing owned or free on Fab fitted.
- One warm spotlight per mast, casting shadows: 1200 candela on the tall ones (Jordan chose three times the first brightness), 130 and 75 on the low ones. Saved in the level and right after a reload. They added at most 0.1 ms on the graphics card at Medium.
- `Floodlight_WrenRoof`, a small dim lamp on the first roof Wren jumps to, is Claude's addition (Proposed). It wasn't in the drawing Jordan approved.
- Lu's slot and the box past the second gate stay dark in Unreal at this brightness, and so do the near boxes just past Gate 2. New lamps must keep off those, and off the gaps between the parked trucks before Gate 1.
- Fifteen of the grey build's guide lights in the yard are hidden, not deleted. The cool white pools are the older `Practical_Bollard_*` lights.
- The invisible walls round the landing float (`GB_FloatEdge_*`) now ignore the camera and still stop Gabe.
- The middle of the run to the boat is still the darkest stretch. Judge it by playing.
- Package, undo and pictures: `level-review/lights/` in the project files (`DocksFloodlights_fix2.zip`).
- Gotcha: a box with faces pointing inwards looks right in Blender and vanishes in Unreal. `box()` in the crane kit's `gk.py` makes them when the bevel is 0.8 mm or less.
