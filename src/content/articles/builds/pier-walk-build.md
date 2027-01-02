---
title: "Pier walk build"
type: "build"
canon: "Draft"
summary: "The grey playable walk from the Flying Otter's door to boarding Slack Tide: the walk with Declan, Wren and Lu, Declan's goodbye, the security checkpoint, the orc on the float and the plane. In the pier level on its own layer. It plays from start to finish in 3 to 4 minutes."
aliases: ["Pier walk", "Playable pier walk", "Grey pier walk"]
tags: ["production", "prologue", "pier", "gameplay"]
fields: {"area": "The pier, from the Flying Otter to the seaplane float", "level": "LVL_MV_Prologue_Pier", "status": "Tony's version of the walk chart (commit 133, Jan 2) is the one to use, on Jordan's decision. In the level since Jan 2, and played from the pub door through boarding to the docks. Our version 9 is set aside", "lead": "Gameplay Lead", "updated": "2027-01-02"}
related: ["Pier stalls, ramp and steps build", "Prologue story", "Pac checkpoint build", "Prologue vehicles build", "The Flying Otter build", "Conversation player build"]
gallery: [{"src": "/images/pier-walk-build/second-review-dec-30.jpg", "caption": "The six findings of the second pier review, from Play: test figures, Gabe's hair, the coffee cart's back, the Otter's benches, the cafe tables and a lamp in the grass.", "kind": "capture", "status": "Working", "date": "2026-12-30", "source": "/mnt/project-files/level-review/round2/board/"}, {"src": "/images/pier-walk-build/review-fixes-saved-dec-30.jpg", "caption": "The saved pier in Play: people by the coffee tables and in the market, the coffee cart's sign, and the new terrace tables.", "kind": "capture", "status": "Working", "date": "2026-12-30", "source": "/mnt/project-files/level-review/round2/"}]
decisions: [{"date": "2027-01-02", "text": "Tony's `MC_PW_Walk` from commit 133 is kept, not our version 9 (\"We want to take his work on that one\")."}, {"date": "2026-12-30", "text": "Eight finished townspeople go on the pier in place of the nearest black test figures, and Tony is told (\"Put them in, tell Tony\")."}, {"date": "2026-12-30", "text": "The second review's four small fixes stay: the Black Seam sign on the coffee cart, clean bench seats, new terrace tables and the sunk lamp (\"Keep all four\")."}]
source: "Thread \"Make the pier walk playable\" (Dec 23)"
---

A rough version for judging pace and layout. The beats are Jordan's (see Prologue story). The route, triggers and grey pieces are Claude's working choices, and every spoken line is an unreviewed draft shown as text.

## Tony's version, from commit 133 (Jan 2)
Jordan decided to keep Tony's `MC_PW_Walk`. It is our version 8 with two edits of Tony's, as the handoff describes them: the chart waits 29.27 seconds and then skips its own nine goodbye lines, because the goodbye film now plays them itself with voice, lip sync and subtitles. Boarding goes on into the takeoff film and the docks. No pier walk package of ours may run over this chart.

- **Played on Jan 2, after the sync.** The run started at the pub door, with Tony's pitch stopped. All 17 talk lines played with words and voice, then the goodbye film, security, boarding, the takeoff film once, the landing film once, and Gabe could walk on the float. The chart said none of the nine goodbye lines, so nothing plays twice from there. Two pictures show one subtitle each, with the real characters. Nobody has listened to the goodbye yet, and the log can't see inside that film.
- **Not played with commit 133:** the pitch with the new ashtray shot, the meeting, the linked prologue from its start map (key 2), skipping the goodbye film, and Gate 1's subtitles.
- **What Tony's chart brought back** (compared box by box; wires weren't compared): "Still alive, then." (`GAB_OUT_001`), and the old words of `LU_OUT_002`, `GAB_OUT_002` and `GAB_FOB_005`. The recordings in the project are of Jordan's new words for those three, so the screen and the voice disagree. Jordan decides.
- **The line lengths are safe.** All six new recordings are shorter than the time Tony's chart gives them, so none is cut off. Two leave a longer pause than planned: about 1.8 s after "..never better." (`GAB_FOB_006`) and after Wren's "So - back to the movie..." (`WRN_WTC_005`).
- The wording and the lengths are ready as single settings in `/mnt/project-files/pier-walk/held-on-133/`, tested outside Unreal only.
- **The cast has to match the chart.** The volume `PW_Chart_Walk` finds its roles by an id, and version 9 gave every role a new one. Never commit the version 9 actor with Tony's chart, or the walk most likely won't start.
- **The barricade** (commit 132) closes the boardwalk between the Otter and security. The normal walk goes through the market anyway. Two walks aim along the deck and may double back: the crew's hurry when Gabe runs ahead, and Declan's way home. In the Jan 2 run Declan got home (132 s after setting off), with nobody reported stuck. The hurry when Gabe runs ahead hasn't been watched for it.

## Version 9, set aside on Jan 2
Tony's commit 131 puts the pitch, a walk outside and a blocked-out meeting with Lu and Wren into the pier, with the walk's own Declan, Wren and Lu. Version 8 already follows on from it: in a full Play on Jan 1 the walk started the moment the meeting's last film ended, and nobody got two orders. So version 9 is small. It is saved in the level and nothing was missing after reopening. It is not in Diversion.

- **The words.** "Still alive, then." is out, and `LU_OUT_002`, `GAB_OUT_002` and `GAB_FOB_005` have Jordan's new words of Jan 1. Those three show without a voice until they are recorded again.
- **Missing subtitles.** Tony's new subtitles hide a line in a film if its speaker isn't near the camera, and in play if the speaker is more than 30 m away. By those rules Gabe's three lines in the goodbye film would be missing, and so would the hints at security, including what the orc and the goblins do. The points they are spoken from move closer.

**Why it starts at the right moment.** The walk's first box waits until Gabe is within 3 m of `PW_Door`, a point by the pub door. During Tony's scene that point is 50 m under the pier, so nothing of the walk can begin, and it starts as the exit film `LS_PRO_OUT030_Exit` ends. Nothing of the walk's own moves the point. Two of Tony's films have it in them: `LS_PRO_OTR090_Exit` most likely sends it down as the pitch ends, and `LS_PRO_OUT030_Exit` brings it back. Their key values weren't read. If Tony's scene is stopped early, the point stays down and the walk never begins, unless it is put back to (-5750, 7827, 188). The prologue link is to do that.

> [!warning] **Don't rename, replace or delete `PW_Door`, `PW_Declan`, `PW_Lu` or `PW_Wren`.** Tony's films hold on to these four actors. Without `PW_Door` the walk could start during the meeting. `undo()` in `pw_build.py` deletes all four, so it can't be used any more. Switch the walk's layer off instead, and check Tony's scene after that.

Don't run `PierWalk_v9_jan1.zip`: it would replace Tony's chart. The three speaker points it moved stay.

## Version 6, the current script, in the level since Dec 29
Jordan opened the pier on Dec 29: "i believe pier is totally available so make all the updates needed there tonight". Everything here is Proposed. The words are the script's, as Jordan edited it on Dec 28 ([[The walk to the checkpoint]]).

- **The start.** Declan, Wren and Lu wait in front of the pub door until Gabe comes over. The old goodbye there is gone.
- **The walk.** Three of them, Declan first, by the same market route. Ten lines of sniping with 5 seconds of silence before the last, then eight about the film. The talk takes about 53 seconds.
- **Gabe drops behind.** All three stop and the next line waits. Declan calls Gabe with `DEC_WTC_001`, then `DEC_WTC_002`, once each.
- **Gabe runs ahead.** They cut the talk short and run. Security stays shut until Declan has said goodbye.
- **The security entrance.** The camera takes over for `LS_PRO_Goodbye_Master` (34 s, held poses). The mission chart plays it and says its nine lines. One switch, `WATCHED` in `pw_charts.py`, plays the same talk with the player in control instead.
- **Free time.** If Gabe stays, the last nine film lines play, then the talk at the gate. If Gabe goes more than 9 m away, the film talk stops for good, and coming back starts the talk at the gate.
- **Two Declans.** The one on the Otter's deck (`HB_Declan_Watching`) is unseen until the walking one has gone in at the pub door. A small Blueprint, `BP_PW_Swap`, does this during Play only.
- **Silent lines.** `LU_FOB_002`, `GAB_FOB_006` and `WRN_WTC_005` were reworded after they were recorded. The screen shows the new words and no voice plays until they are redone.

## Version 8, in the level since Dec 30
The words, the film and the order are version 6's. Version 7 ran in Unreal on Dec 29 and failed one play. Gabe stood just short of the crew's places at security, Declan stopped beside him, and Wren and Lu wedged themselves between the two, so the goodbye never started. Version 8 is version 7 with that fixed:

- Wren and Lu no longer try to go round Gabe on a side where one of the others stands.
- **A last way out.** If Gabe waits at security and one of them has been within 6 m of their place for 8 seconds, that counts as arrived. After 45 seconds of waiting it counts wherever they are. A walk that fails can't hold up the goodbye any more.
- When they run after him, stopping within 4 m of their place counts as arrived.

In Unreal, all eight automatic plays reached the seaplane, and the prologue link's test passed (63 of 63). Times are from the moment they set off:

| Automatic play | Goodbye starts | Boards the plane |
|---|---|---|
| Straight to security | 31 s | 205 s |
| Leaving them partway and running ahead | 43 s | 216 s |
| Wandering first | 53 s | 226 s |
| Walking with them | 57 s | 230 s |
| Standing just short of their places at security | 58 s | 231 s |
| Exploring the stalls after the goodbye | 58 s | 237 s |
| Walking slowly behind | 72 s | 245 s |
| Standing at the top of the café steps | 74 s | 237 s |

Nobody needed the last way out when Gabe walked with them, walked slowly or stood on the steps. In the other five plays it counted in one or two of them. Nobody pushed against Gabe for longer than 1.8 seconds.

### What version 7 brought
Two faults the version 6 test found, and one found while fixing them. The words, the film and the order don't change.

- **The display during the goodbye.** Health, crew and the key list stayed on screen over the film. `BP_PW_FilmScreen` hides them while the fact `PW.FilmOn` is on.
- **Standing in their way.** Wren and Lu pushed against Gabe for as long as he stood at the top of the café steps. `BP_PW_Way`, one for each of the three, reports when Gabe stands still within 1.5 m in front. The chart then sends them round him, or stops them short until he moves. It also covers Declan's walk home, but not security or the gangway.
- **Waiting for each other.** If Gabe waited at the top of the steps while they were still in the market, they could stop for him as if he were behind. They now have a point at the top of the steps, and being ahead is judged for each stretch.

**Subtitles.** Tony asked that the walk use the project subtitles. The walk still has its own, larger and on a dark box. Version 2 of the change was tried in Unreal on Dec 30 and taken out again: every line showed, but the text is small and thin with no box, it lay on the tuning bar in Lu's hack, and a line covered by a story line never came back. Version 3 fixes the last one and relies on the room made in the hack ([[Docks stealth test build]]). It waits for that room to be saved, and for Tony to make the project's look easier to read or Jordan to say it's fine. The change also reaches the docks, because `BP_MV_GB_Voices` places the same Blueprint there.

## Version 5, waiting for Gabe, in the level since Dec 29
Jordan, Dec 29, after playing the linked prologue: "hwo do i get wrens scene at the start to trigger". Claude reads this as the talk outside the Otter; Jordan hasn't confirmed it. The log shows the argument started by itself at the door and ran for 42 seconds, with Gabe never near them.

- Nobody sets off or talks until Gabe is within 3 m of Wren. A hint repeats until then.
- If Gabe drops 8 m behind, they stop and turn to him, and the next line waits. They go on when he is within 4.5 m.
- If Gabe reaches security first, they cut the talk short and run.

## How it plays

1. Open `LVL_MV_PT_Start`, press Play, then press 2 to start at the pier walk. To play the pier alone, open `LVL_MV_Prologue_Pier`, press Play and leave the bar by the front door.
2. Walk over to Declan, Wren and Lu. They set off through the market, talking.
3. Stay with them, or run ahead to security. There the camera takes over for Declan's goodbye.
4. Look round the stalls or stay with Wren and Lu. Walking up to them starts security.
5. Follow the goblins through the scanner arch, go down the gangway, wait for the orc, and walk to the plane.

## What's in the level

- Everything is named `PW_*`, in the folder `PierWalk_Gameplay` and on the layer `DL_PierWalk_Gameplay`. Assets are in `/Game/Megavan/Gameplay/PierWalk/`.
- The draft lines show as large text at the bottom of the screen (`BP_PW_Subtitles`). It steps aside if the game sets its own subtitle display.
- Mission charts run it: the walk, the wait at the gate, the checkpoint and four groups of passing remarks. Each speaking box is named after its line's voice ID.
- The finished market steps and gangway have replaced the grey ones: see [[Pier stalls, ramp and steps build]].
- The turnstiles, the scanner arch and one invisible wall stop being solid only during Play. Two hidden posts stand in for the arch's sides, 134 cm apart since the wider arch went in on Dec 24. If the arch moves, move `PW_ArchPostW` and `PW_ArchPostE` with it. Nothing of Tony's was changed.
- Invisible blocks make the three benches by the Otter's door solid. If a bench moves, its `PW_BenchBlock_*` has to move too. When Wren and Lu hurry, they run round them by two markers each.
- "At the gate" counts only within 220 cm of their gate point. If a walk fails, they are sent again.
- An invisible floor holds up `HB_Declan_Watching`, because the deck under that figure has no collision.

## Measured in version 2

| What | Result |
|---|---|
| Wren and Lu's walking speed | 171 cm/s, about 165 with corners (from version 1) |
| Setting off to the gate | Wren 50 s, Lu 51 s |
| The film argument, at the rough voice tracks' lengths | ends at 48.6 s when Gabe walks with them, 42 s when he doesn't |
| Otter's door to the gate, straight | 58 m, 17 s at Gabe's running speed |
| Frame time added by the walk | about 0.8 ms on Jordan's PC |

## Measured in version 4

| Automatic play | Boards the plane after |
|---|---|
| Straight to the gate | 129 s (158 s in version 2) |
| Leaving them partway and running ahead | 148 s |
| Walking with them | 157 s |
| Wandering first | 167 s |

Nobody can get into the water from the walk: 21 rails, edges and benches were tried, and jumping doesn't clear the rails tried. Each Otter deck fence has a blocking part and a part with no collision, so a list of parts without collision misleads.

## Known problems

- During the takeoff, Declan's hat and collar look very bright at the pub's rail.
- In version 4, when Gabe ran straight to the gate, Wren and Lu are already 8 m along the forecourt when they started to hurry. They turned back for about 2 seconds before running round the benches. Not looked at again since.
- Before the scanner arch was widened on Dec 24, Gabe's arm passed through one side of it when he walked through off centre. Not checked again with the wider arch.

## Gotchas

- The prologue link puts Gabe down within 3 m of where Wren and Lu stood in version 4, so a "wait until he is near" there starts at once.
- Through the link Gabe walks at 170 cm/s, the same as Wren and Lu, so a player who falls behind can't catch up unless they wait.
- The link waits for an on-screen line that starts with "(Walk with". Keep that beginning when the hint changes.

- The Warden car is parked at (-8880, 10640), beside Wren and Lu's route. Check it before moving their market point.
- The checkpoint's turnstiles have separate solid arms (`HB_PCK_V2_RotorS_Arms_Hero` and `HB_PCK_V2_RotorN_Arms_Hero`). Both parts must open.
- Remaking a chart gives its roles new IDs, so clear the volume's old cast before filling it again.
- Python must let go of saved packages before the level is reloaded, or those actors show at 0,0,0 in memory.
- The nav mesh needed `RebuildNavigation` twice before it gave any paths.
- A mission chart's Move To that fails can count as finished. Check the distance before treating it as an arrival.
- The nav mesh doesn't know about people either: a free spot on it can have somebody standing on the way.
- The nav mesh doesn't know about blocks added after it was built, so routes run straight into them.
- Every Play marks Tony's 23 charts as changed. Don't save them; reload them from disk. Tony fixed this on Dec 24, but it needs the MissionCharts plugin rebuilt first.

## Level review, Dec 24

The full team review of the pier, from 20 game-camera pictures in Play. Everything here is a proposal. Pictures and ranked list: Miro frame "Level review 1: the pier, Dec 24".

1. The market crowd uses the unlit `M_Crowd_Silhouette`, made for distance, and the walk passes a few metres from it.
2. The level is silent: seven sound players, no sound in any. A placeholder package is ready: see [[Pier placeholder sound build]].
3. A player who runs to security waits about 65 seconds for the turnstile, then stands inside for about 40. Version 3 shortened the first wait.
4. The seaplane neon reads ARBOUR AIR. That is the right name: see [[Arbour Air]], which Jordan picked on Dec 5. No letter is missing.
5. The float is the darkest spot on the walk, with a blank concrete wall behind the plane.
6. The security room is bare for the time spent in it.

**Approved by Jordan, Dec 24** ("Approved fixes to both"). Where each fix stands: 1 is Tony's, with the list below. 2 is approved and being saved. 3 was shortened in version 3. 4 is withdrawn. 5 and 6 are approved as drawn and being built with the rest of the close-up art pass. Six old chairs buried inside the Otter's benches are hidden and saved in the level (`ReviewFixes_pier_dec24.zip`). The small tables there still cut through the bench seats.

### Crowd figures near the walk, for Tony

All 39 are `BP_CrowdStander` with `SKM_Manny_Simple`. 20 stand within 6 m of one of the review's camera stops on the walk, and those matter most; the rest can stay as they are for now. Distances are to the nearest stop, so the path itself can pass closer.

| Where | Actors | How many | Within 6 m | Nearest | X range, Y range (cm) |
|---|---|---|---|---|---|
| Market stalls | `HB_WF_FA_Crowd_Mkt_*` | 8 | 7 | 2 m | -9890 to -9450, 10480 to 13110 |
| Coffee cart queue and tables | `HB_WF_FA_Crowd_Coffee_*` | 7 | 4 | 2 m | -7990 to -7430, 10170 to 11060 |
| Planters | `HB_WF_FA_Crowd_Bed_*` | 4 | 3 | 2 m | -8130 to -7270, 11380 to 12250 |
| Fountain | `HB_WF_FA_Crowd_Fountain_*` | 7 | 3 | 3 m | -8302 to -7611, 8978 to 9679 |
| Rail by the security gate | `HB_WF_FA_Crowd_View_*` | 3 | 3 | 5 m | -6960 to -6960, 12950 to 13500 |
| Busker's audience | `HB_WF_FA_Crowd_Busk_*` | 6 | 0 | 7 m | -10054 to -9802, 11874 to 12464 |
| Noodle cart | `HB_WF_FA_Crowd_Noodle_*` | 4 | 0 | 11 m | -8170 to -8020, 12560 to 12800 |

The busker, `HB_WF_FA_Busker`, is a plain mannequin 11 m away and has an audience, so it counts as close too. The Otter's 16 patrons are also mannequins (`HB_Otter_Patron_01` to `16`).

Measured: 17 to 20 ms a frame in the editor, graphics card 5 to 6 ms, textures 342 to 370 MB of 600. Shadow memory overflowed three times: see the lamp test below. Three benches by the Otter's door and some deck rails have no collision of their own; version 4 made the benches solid, and the rails hold.

### Leftovers, Dec 24

- **Now solid, saved in the level, not in Diversion:** the noticeboard, both gate piers, the hedge at Y 14950 and its two end piers, the lamp post `HB_WF_PG_Lamp_01` and `HB_Pac_CameraPole_1`. The automatic walk still boards the plane.
- **Lamp shadows stay on.** Nine groups of lamps were tried in Play without shadows. Taking them off the Otter's 14 window pendants saved nothing (-0.03 ms from the hall, 0.17 ms from the bar stool, middle of three readings each). The groups by the front, end wall, fountain and kiosk showed no gain either. The booth lamps leak bright spots onto the deck outside without their shadows. Shadow memory still overflows now and then by 28 to 49 pages, so some shadows can go missing.
- **Time frame rates more than once.** The first reading after Play starts can be about 3 ms too slow.
- **The old park draft is gone (Dec 30).** 97 pieces of a first draft from Dec 10 stood inside the finished park (`HB_WF_PG_*`), so each change had to be made twice. Jordan approved removing them on Dec 24. They are out of the level and saved, not in Diversion. Every finished piece is untouched, there is ground everywhere there was before, and the automatic walk still boards the plane. The lower lawn is 5 to 8 cm lower at six measured points, where the draft lay on top. Copies are in `Saved/Backups/ParkDraft_before`; `undo()` in `job4/park_draft.py` puts them back.

Files for these: `/mnt/project-files/pier-leftovers/`.

Files: `/mnt/project-files/pier-walk/` (`build/` for the scripts, `build-results/` to `build-results-v8/` for the test runs).

## Second level review, Dec 30

A fresh look at the pier with version 8 and Tony's new characters in, from 26 pictures in Play. The news crew went in just afterwards. The findings are Claude's. Jordan approved the fixes for 1 and 3 to 6 on Dec 30, and they are saved in the level. Miro: [Level review 4](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694496599061).

![The six findings in Play](/images/pier-walk-build/second-review-dec-30.jpg)

| # | What the player notices | First idea | Who |
|---|---|---|---|
| 1 | Black test figures stand all along the walk. In the market one's arm crosses Gabe's back. | Try the finished people from [[Guards, dock workers and townsfolk (Dec 29)]] in the nearest spots, 3 m or more from the camera | Environment and Gameplay; Tony checks the skeletons |
| 2 | Gabe's hair breaks into gold and white chips under every lamp. It was smooth on Dec 24, so it probably came with the new Gabe. Seen at Medium quality only. | Check the hair under the pier's lamps | Tony |
| 3 | The coffee cart shows the Otter's steps a blank beige back. | Dress it: painted name, vents, gas bottle, menu. Picture first | Props, Graphic Designer |
| 4 | The Otter's red benches (`SM_OTP_Settle2`) look strewn with splinters, and a small table cuts into one. | Clean seats, moved tables | Environment |
| 5 | The tables and chairs by the promenade are bare and boxy. | A free Fab set, or a small set of our own | Props |
| 6 | A grey floodlight (`HB_WF_FA_L_BedTree_Fix`) sits in stretched grass under the trees. | Paint it, hide it by the hedge, fix the grass scale | Environment |

### In the level since Dec 30

Saved, and in Diversion as commit 127. The checks pass after a reload and the pictures in Play look right. Three of the pier walk's eight test plays ran afterwards and passed (`in_the_way`, `explore`, `with_them`); Jordan had the other five cut. The pier is Tony's now, so nothing more of ours is saved there until Tony says which parts are being changed.

![The saved pier in Play](/images/pier-walk-build/review-fixes-saved-dec-30.jpg)

- **1, eight people** (`HB_PierPeople_*`): PromOffice, TownDwarfMan, PromSteward and TownElfMan by the coffee cart and tables, TownElfWoman by the fountain, PromDeckhand by the trees, TownOrcFishmonger and TownDwarfWoman in the market. They stand still, 3 m or more from the walk, with no cost in frame time (about 25 ms before and after). 22 of the 39 `HB_WF_FA_Crowd_*` figures are hidden in the game, not deleted. The eight under the new people still block Gabe. 17 further off and the walkers are unchanged. Temporary: arms hang off the body, and Tony still has to check the skeletons.
- **2, Gabe's hair:** open, for Tony.
- **3, coffee cart:** the approved Black Seam advert as an old enamel sign on the back door, and two milk crates.
- **4, Otter benches:** the pads used a chipped vehicle paint. They now have a plain worn leather, `M_PierBench_Leather`. `MI_OTP_StoolPadOxblood` has the same chips, so don't use it for this. Three tables and a chair moved clear of the benches.
- **5, terrace tables:** five folding sets from Poly Haven (free, CC0), with mugs and ashtrays, replace the nine plain pieces, which are hidden.
- **6, lamp:** a sunk fitting like the fountain's replaces the bare floodlight, which is hidden.

New pieces carry the tag `PierLooks` or `PierPeople`. Copies of the old actor files are in `Saved/Backups/PierLooks_before` and `PierPeople_before`. Scripts and pictures: `/mnt/project-files/level-review/round2/trial/` and `people-trial/`.

### Also from this review

- **Where Gabe stopped, not faults:** the review walks him in straight lines, and three of them run into things meant to be solid: the border hedge at (-8554, 9991), the parked hatchback at (-9346, 11676), and the corner between the foot rail and the waiting orc at (-4661, 15817). Confirmed in Unreal.
- **Two bottles** in the security room (`HB_PierWalk2_Bottle0` and `_Bottle11`) showed the engine's grid in one slot. Fixed and saved.
- **Speed:** 20 to 24 ms a frame, up from 17 to 20 in the first review. The processor sets the pace. Worst single frame 71 ms, near the orc. 236 lights near the route, 72 with shadows. The first review's light counts were too low, because its script left out plain point lights.
- **On purpose:** the pale square panel on Slack Tide's side is Jordan's mismatched panel.

