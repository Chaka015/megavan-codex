---
title: "Victoria skyline build"
type: "build"
canon: "Canon"
summary: "Victoria's skyline: seven centrepiece megabuildings and the hanging Harbour Line, a mid-poly city-fill kit, a 5-8-storey mid-layer and a night lighting rig, all modelled and in the level by Dec 10. Saved, not committed."
aliases: ["Skyline", "Victoria skyline", "Megabuildings", "Overnight art buildup, Dec 10"]
tags: ["production", "victoria", "skyline"]
fields: {"area": "[[Victoria]]", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead, Props Lead; Art Director reviews", "updated": "2026-12-23"}
related: ["Dunsmore Exchange build", "Laurel Gate build", "Fairfield build", "Standard Building build", "Block 7 build", "Harbour Line build", "Ogden Towers build", "Signs and names register"]
unreal: {"level": "/Game/Megavan/Levels/LVL_MV_Prologue_Pier", "assets": ["/Game/Megavan/Environment/Victoria/Skyline"], "actors": ["HB_VSK_*"], "notes": "Data layer DL_HB_Skyline; night floods on DL_HB_SkylineNightRig. Outliner Harbour_Skyline/<building>."}
decisions: [{"date": "2026-12-23", "text": "Dim the neon towers around the signature buildings so those stand out. Replaces the part of the Dec 10 city fill call that kept the magenta domes and cyan rings in view 2 as they were. A survey that day found no such towers left in the level, so nothing was dimmed."}, {"date": "2026-12-10", "text": "Skyline polish saved as is.", "quote": "Looks much better"}, {"date": "2026-12-10", "text": "Skyline mid-layer: more, shorter buildings. Bimodal rule: 5-8 storeys or 100 m and over, nothing between; the giants stay dominant.", "quote": "this is a good plan"}, {"date": "2026-12-10", "text": "Brighter moon, AD-tuned to moon 1.2 lux and sky 0.6 (from 0.3 / 0.3).", "quote": "broadly I dig this"}, {"date": "2026-12-10", "text": "City fill: S2_T03 stays 200 m; magenta domes and cyan rings in view 2 stay; 62 night lights OK; delete the retired skyline boxes (done)."}, {"date": "2026-12-10", "text": "Overnight buildup in five buckets: Pac checkpoint kit, sky-bridge, the Wedge, Block 7 and the skytrain, night materials and city fill. Budgets per mesh; skyline buildings 30-80k each; an AD lock stands in for Jordan overnight."}, {"date": "2026-12-09", "text": "Not every building needs a skytrain station, only where it fits; the beam is steel."}, {"date": "2026-12-08", "text": "Build things taller than in real life (overrides the 240 m cap and the old no-taller-than-the-wheel rule)."}, {"date": "2026-12-08", "text": "Victoria is much taller than the real city but not as big as Mega Van. Centrepiece megabuildings, AAA, leaning into cyber fantasy, with a skytrain through the background and stations inside megabuildings.", "quote": "make sure it pops"}, {"date": "2026-12-08", "text": "Production route: blockout, Gemini concept sheet of four per centrepiece from grey bases, Jordan picks, AD-locked design sheet, distance check, Blender grey model, Nanite, materials and window glow."}]
---
## Now
Every centrepiece is modelled and in the level, with the city fill, mid-layer and night rig. All saved, none committed to Diversion. Edits to existing actors on Dec 10 may have reverted (One File Per Actor); check after a reload.

## Art review, Dec 23 (proposed, waiting on Jordan)
Jordan asked for an art review of the signature buildings and proposals to bring them to the next level. The seven covered are the Fairfield, Block 7, the Dunsmore Exchange, the Laurel Gate, Ogden Towers with HARBOUR 11, the Standard Building and [[The Flying Otter build|the Flying Otter]]. Review: Miro board, frames [Signature buildings 1 to 9](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694189020565).

Checked in the level on Dec 23:
- Base colour on the Fairfield, Block 7 and Ogden is right (pale stone, grey concrete, green copper). The night floods are the fault: orange pools at the base, dark walls above. The Laurel Gate is the exception and needs new stone.
- Lit windows are flat panels, and the three big screens are blank.
- 16 of the 27 values in mi-changes.csv match the level. The other 11 are lamp brightness and colour from a later tuning pass that the file missed, not lost work.

Jordan picked the Fairfield as the first light and window test (Dec 23); the method and result are on [[Fairfield build]]. The [[Dunsmore Exchange build|Dunsmore Exchange]] and [[Block 7 build|Block 7]] followed the same day. Jordan then approved light and windows for the Laurel Gate, Ogden Towers and the Standard Building; all six are now lit in the pier level. A survey of the level on Dec 23 found no neon towers near them, so nothing was dimmed; the strongest coloured glow is the Ferris wheel, 323 m from the Laurel Gate. Settings and scripts: project files skyline-light/. Don't light the skyline with many real floods: paint the light into the wall material.

Proposed, not approved: a brightness order for the skyline, wall and crown floods, one light colour per owner, one shared window with depth, art on the three screens, and dressing along the train route. Pictures and mockups are in project files building-review/.

## What the player can see (measured Dec 23)
Measured from 16 eye-height spots on the Otter deck, the forecourt, the market and the walk to the checkpoint. Height is the share of the screen's height. Don't add detail that can't be seen from where the player walks.

| Building | Seen from | Height on screen |
|---|---|---|
| Dunsmore Exchange | all 16 | 43-53% |
| Standard Building | all 16 | 12-26%, and 18-21% from the Otter |
| Block 7 | 15 | 9-20% |
| Laurel Gate | kiosk, car park, north market, rail and early checkpoint walk; hidden or a sliver from the Otter | 17-19% |
| Fairfield | south end of the upper deck, forecourt and market; hidden from the deck's north end | 13-16% |
| Ogden Towers | 4, barely | 7-8% |

The new Ogden Towers model waits until after the demo. Of the eight trailer shots only one is at Ogden, and it shows the station mouth and a strip of plain wall.

## Layout
District centres in world metres: S3 downtown core with [[Dunsmore Exchange build|the Dunsmore Exchange]] at (-340, 20); S2 [[Block 7 build|Block 7]] at (-430, -485); T [[Standard Building build|the Wedge]] around (-480..-674, 251..629); S4 around (-400, 820); S1 around (-450, -1120); [[Fairfield build|the Fairfield]] sky-bridge cluster at (414, -980); [[Ogden Towers build|Ogden Towers]] at (780, -830); [[Laurel Gate build|the Laurel Gate]] at (652, -305). Keep the Otter-to-fair corridor clear.

Review cameras (cm): view 1 (-3000, 8000, 1200) aimed at the Wedge, hFOV 41.4; view 2 (-2000, 8000, 3000) aimed at Block 7; the Otter-deck view (-5680, 6910, 705) yaw 291.6.

## Pieces
| Piece | Page | State |
|---|---|---|
| Central station tower | [[Dunsmore Exchange build]] | Built Dec 9 |
| Elven gate | [[Laurel Gate build]] | Built Dec 9 |
| Sky-bridge cluster | [[Fairfield build]] | Built Dec 10 |
| The Wedge | [[Standard Building build]] | Built Dec 10 |
| Pac megablock | [[Block 7 build]] | Built Dec 10 |
| Hanging skytrain | [[Harbour Line build]] | Two-track line placed Dec 22; it replaced the Dec 10 one |
| Pod towers | [[Ogden Towers build]] | Built Dec 10 |

## City fill (mid-poly kit)
Our own tower kit replaced the 25 leftover boxes: A brick (170 m at most), B stone (flat two-step crown), C bronze glass, E modern (blank sign frame), D and DH slabs; 87k triangles. Window material M_VSK_CF_WindowCells_v3 (tenant floors 30%, runs 2-8, CPD0 seed, CPD1 dim). Lighting channel 0 only. Files skyline-plan/cityfill-kit/. Open: no Gemini round; S3_T03 at 230 m; fill hides part of the Wedge's lowest tier in one view.

## Mid-layer
A 5-8-storey carpet of 242 blocks plus three towers of about 110 m (Centre, East, NorthEast; the third sits between the pod towers and the Gate), on a GroundRise mesh. Voronoi districts, row offsets, set-back jitter, an 8 m clearance and a pit rule. Window MIs MI_VSK_ML_Windows 3.5, TowerWindows 2.6. Fog: the low second layer (0.17) does the work. Files skyline-plan/midlayer/ (build/layout2.py, polish/).

## Night rig
62 spot lights HB_VSK_NL_* on lighting channel 1 only, on their own data layer DL_HB_SkylineNightRig (turn it off and the rig is gone), so they never light the hero zone. Level key: moon 1.2 lux at 9500 K, sky light 0.6, fog 0.026 (revert to 0.3 / 0.3). Files skyline-plan/night-pass/ (mi-changes.csv for reverts). Sunset doesn't work yet (the sky stays black); it needs its own pass.

## Files
Project files skyline-plan/ (plan v2, round-2 paintovers and r2-tools, blockout captures, centrepieces/, each model folder, cityfill-kit/, midlayer/, night-pass/, moon-pass/). Drive plan doc 1OvTB3KcgpTjj9H-ZbCbSZuOXPDwKuYXQSNK12moD8oM. On Jordan's PC: Saved/HarbourBlockin/*_touched.json per piece and skyline_retired_deleted_manifest_2026-12-10.json.

## Gotchas
- Gemini concept images from centrepieces/tools/bases.py are mirror images of the in-game view; paint3.py paintovers are game-correct. Check the handedness before modelling.
- Gemini makes every building read 40-100 m tall (human-size doors and windows): the storey table on the locked sheet governs, not the paint.
- Offscreen SceneCapture renders the Nanite fallback mesh: set fallback to 100% triangles. Capture twice after a Nanite rebuild. SceneCapture auto-exposes per shot (bright screens black out windows; emissive over about 10 clips white): use a fixed-exposure volume and delete it after.
- Nanite quantises UVs per cluster, so keep window UV tiles local, not fully random.
- New Outliner folders in this level are dirty __ExternalObjects__ packages: save them with the actor packages.
- Big Nanite imports time out the MCP: three or four per call. /mnt/project-files lags: wait about 10 s after writing.
- Gemini in Chrome without downloads: build the grey base on an in-page canvas and paste it as a File via ClipboardEvent (typing base64 corrupts it); overlay the result at 1:1 and save with a zoom capture.
- Jordan's Otter-deck camera now sits inside the Otter shell: hide those folders for captures (pcap.py setup2()).
