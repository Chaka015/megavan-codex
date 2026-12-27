---
title: "Environment tech: Open"
type: "tdd"
canon: "Canon"
summary: "Confirm the Nov 16 material assignments were saved with the level.    Fence alpha, decals, emissives, glass, rubber, rims and water.    Exact light and fog values and per-actor rotations (some parts like the fuselage..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Levels and materials", "part_of": "[[Environment tech]]", "order": 700, "updated": "2026-12-21"}
related: ["Environment tech"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1CKhwt20tsQaDL0g99PBu49N7Sho7AffYSxnxfpbo3a0/edit"
---
* Confirm the Nov 16 material assignments were saved with the level.  
* Fence alpha, decals, emissives, glass, rubber, rims and water.  
* Exact light and fog values and per-actor rotations (some parts like the fuselage are rotated, so bounds overstate their size); mesh UV density and slot counts were not inspected.  
* Final texture resolution and the performance budget.  
* Make the eight camera transforms permanent and save.  
* Docks backdrop (LVL\_MV\_Prologue\_Docks), as of Nov 29, 2026  
*   
* Status: backdrop passed independent AD review at the pre-production bar, with caveats. Dec 5: merged from the Nov 21 to 29 docks, skyline and early pier logs, now archived in Drive (04 Claude Logs \> 99 Archive, titled "Megavan (old log): ...").  
*   
* Rules that stand  
* \- Playable area is the container pier (about x 20-41k, y 11-25k). Only place what can be seen from it; cull by line traces from pier eye points, ignoring the feeder ship's collision hull.  
* \- Nothing of the near district past the highway line (Highway\_Road east end, x 65000).  
* \- Colour is a gradient, not a zone: Pacific Crown colours denser in the core but Pac presence everywhere (booths with a couple of cops, occasional precinct, occasional rooftop searchlights). Street neon kept wide: tungsten, gold, coral, mint, sodium; avoid relying on pink and cyan.  
* \- Weather: overcast and recently wet. Pier is dark and moody, lit by patrol searchlights and low practicals.  
* \- Strait bridge is Pac-owned: red deck band is the one accent; dark steel pylon, dark grey-green cables, warm deck lamps. Must not read as Christmas.  
* \- Containers: 10 companies (Pacific Crown, Orca Line, Salish Star, Kuroshio, Coldwater, Driftwood, Hemlock, Meridian, Raven, Sunward); Pacific Crown in signal red, about 40%. Cascadia is reserved for the free zone, not a company.  
* \- North Shore mountains are built from real elevation data (AWS Terrain Tiles z11, sources in SourceArt/Mountains/DEM). The Lions are twin spires at their surveyed summits; the far range is compressed in depth (not raised) so peaks stay under the cloud deck. Keep the magenta North Shore spire (Jordan's keep).  
* \- Two sentry towers loom as watchers; the others stay faint.  
*   
* Technical notes  
* \- Pack decal neon materials do not render on standalone meshes; use M\_MV\_BridgeNeon (unlit, param Color) for neon on our own meshes.  
* \- Nanite flattened the high-res terrain mesh; keep SM\_MV\_NorthShoreDEM with Nanite off.  
* \- MI\_Emissive\_Amber was cut from 25 to 6 project-wide; check other levels.  
* \- Replaced actors are hidden in \_Overnight\_Hidden/\* folders, not deleted.  
* \- Good SKY V3 takes its time of day from its assigned directional light: night means tilting that light below the horizon, with a separate MoonFill light for the moonlight. MoonFill is the only atmosphere sun (ForwardShadingPriority 1).  
* \- Height fog cannot make a cloud band in the sky (it is thickest below its offset). Use cloud cards instead (Atmos\_CloudBand\_\*, Atmos\_SlopeCloud\_\*, M\_MV\_RainCloud), with collision off so they don't catch traces.  
* \- The Fab aurora needs MI\_Aurora\_1 emissive\_power about 600 under the pinned exposure (aurora is now off). Its BP\_AuroraDemoActor stole the camera with SetViewTargetWithBlend; that node was deleted and must be deleted again if the pack is re-imported.  
* \- Yard containers are ISMs of SM\_Megavan\_Container\_Closed\_Low (4k tris) at scale 0.8, which reads as a true 20 ft box; the 49k hero mesh is only on the refiner target. Logos and plates are generated from the ISM transforms, so regenerate them if the stacks are re-laid.  
* \- Highway traffic is WPO-scrolled ISM boxes (SM\_TrafficLP\_Car 38 tris, SM\_TrafficLP\_Truck 54\) with per-instance speed and direction in custom data, so nothing ticks. The trams run on LS\_Docks\_Trams and move only in Play, one every 649 m on each track at 20 m/s. Since Dec 24 BP\_MV\_GB\_TramHold (in Greybox/Docks) makes them stop short of the crossing while the player is by the tracks on the walk in, and set off again once the player is in the yard. It also turns their collision off in Play, because one had carried Gabe 58 m. Since Dec 26 the two tracks lie at y 34400 and 35100: the placed Tram\_Sequence shifts its trams 7 m with a transform origin, so LS\_Docks\_Trams itself is unchanged, and the hold's MidY is 34750. The placed Tram\_Sequence has a start time, so Play begins with no tram at the crossing; if the trams' timing in LS\_Docks\_Trams changes, measure that time again. The sleepers and gravel by the walk in are our own SM\_MV\_TramTrack\_100m piece since Dec 24, in Props/TramTrack: the old sleepers' faces pointed inwards and showed as black squares.  
* \- Culls and large moves keep JSON backups in the project's Saved folder (cull\_pier\_\<actor\>.json, city\_backup\_before\_cascade.json, cascade2\_backup.json). Culled actors sit in \_Culled; restore from there.  
*   
* Key setups  
* \- Non-World-Partition level, started Nov 23 from a satellite map of the Centerm terminal at 1 map pixel \= 40 cm. PlayerStart is on the landing float at (57600, 32800, \-190).  
* \- Skyline scale: the Pacific Crown HQ is 2,000 m; four PAC sentries (SM\_PAC\_SentryTower) are 1,200 m; the cloud deck (Atmos\_CloudDeck) sits at 1,750 m and the cloud band at 1,000 to 1,180 m, so the sentries sit in it and the HQ rises above. Downtown is built from Cyberpunk City and Synthwave copies, cascaded so the tallest stand nearest the HQ.  
* \- Windows use the world-space M\_MV\_WindowsWS (3.8 m floors, 3 m bays), City about 27% lit and Apartments 30%, on dark facades (MI\_MV\_DarkFacade). Neon past 1.5 km uses MI\_MV\_StreetFar\_\* at 4x so it reads through fog.  
* \- Red aircraft blinkers on every tall building. Truck rows stay dark for stealth. The lot-gate laser is a gameplay barrier.  
* \- Pac presence kit: SM\_PAC\_Precinct, BlockPost\_01..05 and rooftop searchlight beams. Backdrop street level is almost never visible from the pier, so presence reads through the beams and precincts.  
*   
* Open  
* \- Water speckle under the bridge band (check in PIE first), ochre ship deck bars, searchlight sweep/hack/shoot gameplay, re-run pier culls with the ship ignored, Lions read small.  
* Docks gameplay route (approved Dec 18, 2026\)  
* \- From the Dec 18 route survey; Jordan approved all 13 recommendations on Dec 18, 9:49 AM PT. Design side (encounters, guards, checkpoints, walk speed) is in Megavan GDD: Gameplay Design, section 16\. Survey files on Jordan's PC: Saved/PrologueDemo/route\_survey (route\_plan.md, open\_questions.md, an ortho unlit top-down capture where World X \= 14000 \+ 15.625 x px and World Y \= 8000 \+ 15.625 x py). Miro: "Docks route survey: approved route, Dec 18" on the main board.  
* \- LVL\_MV\_Prologue\_Docks is not World Partition and not One File Per Actor: it is one .umap with 2,579 actors. All greybox and gameplay actors go in a streaming sublevel, LVL\_MV\_Prologue\_Docks\_Gameplay, so greybox saves never touch the backdrop.  
* \- Where the player could leave the route (Dec 18): the tram bed's north edge (480 m, no fence, 3 m drop; a quay edge and kerb since Dec 26); the sea itself (Docks\_Water blocks pawns at z \-300 and has nav mesh, so it is a walkable floor); the north quay (296 m, no edge); a \~1 m fence gap at the yard's NE corner and 0.7 to 1.1 m gaps at the SW and NW corners; a 1.1 m barrier pole at the first gate; the tram bed and shore running on west, the road running on east, and the open south shore band.  
* \- Fixes: the water stops blocking pawns and a kill volume under the surface respawns the player at the last checkpoint (no swimming for Jan 1). Quay and tram-bed edges are invisible blocking volumes plus kit kerb and bollards, not fences, so the ship and water stay in view; railing only at the landing float. The walk-in is closed at x \~42000 and x \~59000 with an in-world Pac barrier or parked trucks; the rail yard and test area sit behind a dev toggle.  
* \- Secondary gate: a 92 m fence, 3.4 m high, across the yard halfway down (u \+18 m in the yard frame, from (33375, 18992\) to (29487, 27330)), clear of dock crane 02; an 8 m quay gate at (33122, 19535); a shack with a wall phone at (33019, 20701). Yard frame: World X \= 29800 \+ 90.63u \- 42.26v, World Y \= 22400 \+ 42.26u \+ 90.63v (u, v in metres).  
* \- First gate: Wren's perch is a 2-high container stack with stairs at (45000, 27600); Lu's panel on a pedestal at (43650, 28250). Low cover: the route has none today; the greybox adds 26 pieces at 120 cm and 2 at 250 cm.  
* \- Getaway: a ladder down the quay edge at (19781, 12652\) (a gap in the edge volume) to a grey launch stand-in, about 8 m, moored at (19950, 12290, \-300). The canal mouth is on the south shore across the inlet, west of the yard; the camera follows the launch round the tip. Concept pro.09 needs redoing for the quay and canal.
