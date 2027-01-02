---
title: "The Flying Otter build"
type: "build"
canon: "Canon"
summary: "Production state of the Flying Otter pub on the Victoria pier: exterior signed off and interior approved with patrons (Dec 12). Saved in Unreal; the Dec 11-12 work is not yet committed to Diversion."
aliases: ["Otter build", "Otter pub build"]
tags: ["production", "pier", "otter", "prologue"]
fields: {"area": "[[The Flying Otter]]", "level": "LVL_MV_Prologue_Pier", "status": "AAA pass", "lead": "Environment Art Lead, Props Lead; Art Director reviews", "updated": "2027-01-02"}
related: ["The Flying Otter", "Victoria harbourfront", "Hero zone and poly budgets", "Otter forecourt build"]
unreal: {"level": "/Game/Megavan/Levels/LVL_MV_Prologue_Pier", "assets": ["/Game/Megavan/Environment/OtterPubShell", "/Game/Megavan/Props/Otter/Photos"], "actors": ["HB_Otter_Pub_*", "HB_Otter_AAA_*", "HB_Otter_Fence_*", "HB_Otter_Ext_*", "HB_Otter_Patron_*", "HB_Otter_Int_L_Pendant_*", "HB_Declan_KeyLight"], "notes": "Outliner folders Otter_Pub_Shell, Otter_Interior (Patrons, _Retired), Otter_Fence, Otter_Exterior/Props. Pub spans about X -5553..-3732 after the Dec 11 move; deck to X -3050."}
decisions: [{"date": "2027-01-01", "text": "Yes to Tony's smaller Flying Otter, the staging of the pitch and meeting, walking only on the pier (no crouch, no guns), and Gabe's smoke outside.", "quote": "The rest is a yes for Tony."}, {"date": "2026-12-30", "text": "Save the dimmer lamps in the pier: the pub's hanging lamps, so Carrick isn't washed out, and Declan's lamp on the dock. Picked from before and after pictures (card: Save both)."}, {"date": "2026-12-12", "text": "Interior and patrons approved; the pass is paused.", "quote": "the bar is awesome. we're done for now."}, {"date": "2026-12-11", "text": "Patrons: very basic models and animations are fine, the bar about 25% full, nobody at the counter except Gabe."}, {"date": "2026-12-11", "text": "Exterior props approved (casks, boot scraper, rain barrel, bucket, fish boxes, lifebuoy, oilskin, bulkhead lamp).", "quote": "great"}, {"date": "2026-12-11", "text": "Move the whole Otter back along the pier, away from the street (done: +600 cm in X)."}, {"date": "2026-12-11", "text": "One more interior round; copy his hand-placed hung TV (Hung_3) to the other hung TVs; leave the stool tops as he aligned them."}, {"date": "2026-12-10", "text": "Interior look L1 locked (bar on the water wall), with a few more TVs hung from the beams.", "quote": "Really love that. Just want a few more tvs hanging"}, {"date": "2026-12-10", "text": "Exterior signed off.", "quote": "it looks fantastic. we need to work on the interior now"}, {"date": "2026-12-10", "text": "Fence along every water edge of the Otter pier and the Pac checkpoint deck, including edges I and J."}, {"date": "2026-12-10", "text": "The neon otter stands above the ridge (about 6.9 m wide on a braced rail), replacing the sheet's 14.9 m cap."}, {"date": "2026-12-10", "text": "Design sheet v1.1 approved: build the real shell.", "quote": "Build it"}, {"date": "2026-12-10", "text": "Extend the pier about 6 m to keep the 37 m pub."}, {"date": "2026-12-10", "text": "Turn the massing 90 degrees so the front faces the street and the back faces the water."}, {"date": "2026-12-10", "text": "Balcony posts, plain rail, balcony deck and outside stair from the Saloon pack, not new models.", "superseded": true}, {"date": "2026-12-10", "text": "Make the pub 50% larger than the C1c concept (about 37 x 18 m, ridge about 15 m)."}, {"date": "2026-12-10", "text": "Look picked: a big two-storey 1950s shiplap pub on the deck (concept C1c), replacing the stilts pavilion and pro.01.", "quote": "too scrap wood and tin roof... prime real estate, a bit run down, not high end"}, {"date": "2026-12-09", "text": "Move the Otter much closer to Wharf St, near the ramp onto the pier (done: X -2200)."}, {"date": "2026-12-09", "text": "Declan's lamp spot on the pier is dropped: Declan will sit in a park near the seaplane entrance instead."}, {"date": "2026-12-08", "text": "Any dressing of the Otter goes through the leads and the Art Director first (after a random-looking interior pass)."}, {"date": "2026-12-07", "text": "Keep all Otter seating until better assets exist; no stair collision or nav yet; leave the saloon cutaways."}]
---
## Now
The new two-storey pub is built, dressed and approved inside and out (Dec 12). All work is saved in Unreal but the Dec 11-12 changes are **not committed** to Diversion (the last Otter commit is dv.commit.39 on Dec 10). The HANDOFF.md in the project has an entry for Tony.

Parked for later: the bartender's own look (he is a copy of Ray's model), Gabe's stool sitting pose, re-staging the hidden story cast for Cinematics.

## Target
- Exterior: design sheet v1.1 (Locked) and the R90 street front, in [[The Flying Otter]] Pictures.
- Interior: look L1 (Locked): long counter on the water wall facing the street door, low back bar under the harbour windows, red booths on the street wall, glass-float pendants, the main CRT high above Gabe's stool plus four CRTs hung on the back-bar wall piers.
- Hero zone: AAA, prop budget up to 120k per mesh ([[Hero zone and poly budgets]]).
- Logo rule: the canon logo on [[The Flying Otter]] (river otter with stubby wings and a tiny nose propeller, warm yellow). It appears only on menus, coasters and mugs inside. No tap tower, no diner dressing.

## Key sizes
Ground floor 37 x 18 m; upper floor 34.4 x 15.5 m set back for the balcony; storeys 5.0 and 4.5 m; balcony floor 5.25 m; eaves 9.5 m; ridge 15.0 m. The neon otter is 6.9 m wide (scale 2.864), feet at 13.71 m, top at 16.46 m. Upper floor top z 625 with beams every 2.4 m; stairwell 4.5 x 1.2 m at the balcony-end water corner. Outside stair: 30 risers of 17.5 cm with a 1.2 m landing. Fence A-J: SM_HB_IronBalustrade_1m, 102 cm, 15 cm inboard, 166 m route plus I and J.

Call the ends "stair end" (faces the Pac checkpoint, high Y) and "balcony end"; Unreal compass directions are ambiguous.

## History
1. Dec 9: Otter moved X -2200 towards Wharf St; pier cut to X -7420..-3050 with a staging island beyond.
2. Dec 10: review found three borrowed periods (glass pavilion on stilts, Old West saloon joinery, diner booths). Concept round picked C1c; massing, rotation, pier extension (Ext_S and Ext_N slabs), design sheet, shell build in Blender (stages s1-s7), fence, upper floor, interior concept L1, blockout and dressing (s9-s10). Diversion dv.commit.39.
3. Dec 11: AAA detail pass (stages s2-s10 of the interior), editor hang and crash recovery, move +600 cm X, exterior props, patrons (16 mannequins idle on seats, Otter_Interior/Patrons).
4. Dec 12: patrons verified in Simulate, story cast hidden inside the pub, approval.

## Files
- Project files: otter-review/ (review, concept-r1, sheet, shell s1-s7, interior concept and blockout, aaa/s2-s10, move, exterior-props r1-r3, patrons, fence).
- On Jordan's PC: Saved/OtterReview/ (pub_shell_backup.json holds every stage's undo record, Blender scripts pub_shell/blender/, captures).
- Drive: captures folder 1HQTy2eL3FdUnsf1j7p14hB7zpaFitRfP; sheet PNG 1lXs73tWDDK9OXMEF5cBxP9hO_FbguW2u; locked interior L1 1a-EGnTGVG7C41zRa5iSR7rS9khCHZzM-; old bar bible (99 Archive) 1J84HJdxCCIYxHYAJKgfYcfKnWuxTQVIMZfXCDBB1F4E.

## Tony's smaller Otter is the one in the pier (Jan 1)
Commit 131 put Tony's new, smaller Flying Otter into `LVL_MV_Prologue_Pier`, and Jordan said yes to it. The bar described on the rest of this page is kept on a switched-off layer, `DL_Pier_OtterOld`. About 655 actors of the old saloon set were moved out of sight, not deleted.

- **Runs by itself.** `OtterPitch_Volume` starts the chart `MC_OtterPitch` as soon as Play begins: opening film, pitch, choice wheel, the walk outside, and the meeting with Lu and Wren.
- **Commit 132:** townspeople in the bar and the opening, and a barricade that sends players through the market.
- **Commit 133:** Gabe smokes in the pitch and stubs it out in a new ashtray shot, `LS_PRO_Opening_SH0065`.
- **Still to come from Tony:** the opening from a distant building, and Carrick's welcome (`CAR_NWS_001`).
- **New lines for these films:** Tony asks for the line and its Wwise recording. Don't edit the films.

## Lamps (Dec 30)
Tony put Carrick behind the bar, and he looked yellow and washed out. Our lamps were the cause, not Tony's materials: they were too strong and too orange. Jordan chose the dimmer set from test pictures. It is saved in the pier level and in Diversion (commit 127, Dec 30). Pictures taken after saving match the test pictures.

| Lamps | Before | Now |
|---|---|---|
| Glass globes over the bar, `HB_Otter_Int_L_Pendant_01` to `_06` | 45 cd, 2700 K | 9 cd, 3200 K |
| Shades at the windows, `HB_Otter_Pub_L_Pendant_B01` to `_B07` | 25 cd, 2750 K | 5 cd, 3200 K |
| Globes over the tables, `HB_Otter_Int_L_Pendant_07` to `_18` | 38 cd, 2700 K | 14 cd, 3200 K |
| Declan's lamp on the dock, `HB_Declan_KeyLight` | 9,000 cd | 400 cd |

- Globes 02 and 03 give about 89% of the light on Carrick's face (calculated).
- Exposure doesn't adapt on the pier, so a lamp twice as strong looks twice as bright.
- Under warm bulbs green skin turns yellow. At these settings Carrick reads olive, not fresh green, and his white shirt stays pale.
- Declan's lamp made his hat and collar glow white in the takeoff film. At 180 cd the hat is lost in the dark.
- The level's PostProcessVolume, Tony's characters and the materials were not changed.
- Undo: `undo()` in `otter_bar_lights.py` (project files, `otter-bar-lights/OtterBarLightsSave/`), or the copies in `Saved/Backups/OtterBarLights_before`.
- Still open: Gabe keeps a bright spot in the pitch film. The Art Director suggests trying the lamp `GabeKey` on its own; not tested. Save nothing more in the pier until Tony says which parts are being changed (Dec 30).

## Gotchas
- One File Per Actor: edits to existing actors don't dirty their package. Save each one explicitly (see [[Unreal working rules]]).
- Batches of material-instance changes crashed the editor (GPU timeout while primitives re-register, memory past 100 GB). One MI change per call, with pauses. Creating new MIs of M_OTP_Wear costs about 100 GB temporarily; edit existing ones instead.
- A double slash in an asset path (".../Materials//MI_...") hits a fatal assert and kills the editor. Normalise paths first.
- Capture exposure: the TMP_Claude_FixedExposure volumes must stay disabled except during a capture (cap_aaa.py does this), or the viewport looks like day.
- The rain mask M_MV_RainStreaks_PubMask has PubMin and PubMax parameters for the pub footprint; update them if the pub moves.
- Nanite is off on thin kit meshes (it broke bars). The capture tool hides characters by default.
- Reports from a remote session claimed changes the captures didn't show: always verify against captures.

## Open
- Commit the Dec 11-12 work to Diversion when Jordan asks.
- Bartender's own look; Gabe's sit animation; re-stage the hidden cast; Gabe_Player and PlayerStart are about 6 m off the bar since the move.
- Add a dated line to the Art Bible that the "one TV" rule changed (Dec 10).
- Rename the house beer in the level to Brunhold (named Dec 21; Gravik is metals now; see [[Brunhold]]).
