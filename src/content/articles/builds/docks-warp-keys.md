---
title: "Docks test keys: skip, safe, fast and warp"
type: "build"
canon: "Proposed"
summary: "Test keys for getting through the docks fast: X skips to the next part, 4 is safe, 5 is fast, 6 to 0 warp the crew."
aliases: ["Docks warp keys", "Warp keys", "Skip key", "Debug keys", "God mode", "Debug teleport", "Test keys"]
tags: ["production", "gameplay", "docks", "debug"]
fields: {"area": "Docks, alone and in the linked prologue", "level": "LVL_MV_Prologue_Docks", "status": "Saved and working in the docks, the test copy and the linked prologue", "lead": "Gameplay Lead", "updated": "2027-01-01"}
related: ["Prologue link: pier to boat in one Play", "Text above enemies in the docks"]
unreal: {"assets": ["/Game/Megavan/Greybox/Tools"]}
---
Jordan asked for warps on Dec 26, while testing Lu's hack, and on Dec 27 for a button "to skip to the next part of sequences" and ways to get through faster. The choice of keys and points is Claude's.

| Key | What it does | Where |
|---|---|---|
| **X**, or Options on a pad | On to the next part: a film, a card, talk, a walk, a goal or Lu's hack | Docks, test copy, linked prologue |
| **4** | Safe: the crew can't be hurt, and guards don't notice them. Shots are still heard | Same |
| **5** | Fast: the crew moves at twice the speed. The level doesn't | Same |
| **=** | Text above enemies: off, people only, everything. See [[Text above enemies in the docks]] | Docks, test copy |

Press 4 or 5 again to turn it off. Both are off when a level opens. Options on a real pad hasn't been tried yet.

- From the landing to the boat takes 21 presses of X, the test copy about nine.
- In Safe a camera still turns amber and a searchlight still follows you, but the alarm never comes.
- At the truck, X picks the first answer, "For the money".
- A line cut off by a skip loses its words and its voice straight away. A voice with about a second left finishes its last word.
- In the test copy X also works during the Gate 1 cutscene and right after it, as Gabe, Wren or Lu.
- Pressing 4 in the middle of that cutscene can leave god mode on or off afterwards. Press it twice to set it right.

## Warp keys
Only in the real docks, alone or in the linked prologue.

| Key | Goes to |
|---|---|
| 6 | The landing |
| 7 | Just before Gate 1 |
| 8 | Lu's box, playing Lu |
| 9 | Just before Gate 2 |
| 0 | Restarts the level at the last of these |
| - | Hides or shows the lists, bottom right |

- All three crew move. The gates, goals and checkpoints are set as if you had walked.
- Going back to a place you are already past opens the level again, about 10 seconds. That gives a clean hack each time.
- The warp keys do nothing during films, cards and Lu's camera view. While Lu is plugged in they say "Unplug Lu first".
- On the start card of the linked prologue, keys 1 to 6 still pick a piece. That is separate.

## How the skip is built
- `BP_MV_GB_Skip`, editor-only, one actor called `GB_Skip` in our sublevels `LVL_MV_GB_DocksMission` and `LVL_MV_GB_DocksGoals_Stealth`. In every other level of the linked prologue its game mode spawns one, so nothing is placed in the pier. Nothing of Tony's is changed.
- It reads which boxes of the mission chart are active and looks up what to do in a list of rows (`parts.py`). The player really passes through the chart's zones, so the chart opens gates and ticks off goals itself. Lu's lock opens as the hack opens it. Talk passes on black at twelve times the speed, with Tony's own skip request.
- **When a docks chart changes its box names, goals or facts, change the rows and run `make_skip.fill()`, then check the placed actors.** If one of those sublevels is rebuilt, run `make_skip.place()` again.
- Safe is Tony's own god mode switch on all three, and it holds our guards', cameras' and lights' meters at zero. Fast is each character's own time dilation.
- To end a cut-off line it sets `EndsAt` on `BP_PW_Subtitles`. `BP_MV_GB_Voices` stops the voice of any line that has one.

## How the warps are built
- `BP_MV_GB_Warps`, one actor called `GB_Warps` in our sublevel `LVL_MV_GB_DocksMission`. Nothing of Tony's is changed. It is set to editor-only, so a build for players should leave it out. No build has been made to prove that.
- On black, the player passes through the docks mission chart's own zones and waits for the chart to answer. The tool never sets the gates' open facts itself; for Gate 2 it sets `Docks.LuGate.Hacked`, as Lu's hack does.
- If the chart changes what opens a gate, the tool's data must follow (`HOPS` and the facts in `STOPS`, in `stops.py`). If that sublevel is rebuilt, run `make_warps.place()` again.
- **Gotcha:** Unreal takes one `elif` per `if` in Blueprint text. Put further ones inside the one before.

## State
**Skip, safe and fast:** saved on Dec 27, tested with simulated keys. The skip test passes 5 of 5 in the docks and in the test copy, and the linked prologue's own test 63 of 63. With Fast, the landing to Gate 1 takes 22.8 s instead of 45.6 s, and Wren and Lu keep up. Not in Diversion.

**Cut-off lines and the Gate 1 cutscene:** saved on Dec 28. With simulated keys, voices with 2.4 to 4.1 s left were gone 0.2 s after the skip, in the test copy and on the pier walk. That was read from the voice tool's list, not listened to. `test_hush` only met voices that were nearly over, so on its own it doesn't prove that a long voice stops.

**Warps:** saved in the docks on Dec 26. It works there and in the linked prologue. Drawing the list every frame cost about 0.8 ms, so since Dec 27 it draws only when something changes. Its Play test passes, 45 of 45. In that run some simulated key taps didn't register; the key code hadn't changed, and the cause isn't proven.

**The whole docks:** saved in the real docks on the night of Dec 31. X now goes from the landing to the boat in 21 presses: the new front, Ray's scene, the truck and the last run, checked in Unreal. One press ends the generator scene ([[Demo plan: The generator before Gate 2]]), puts the crew just before Gate 2 and unplugs Lu if needed. 9 skips that scene too. 0 in the last run starts the last run again. When everybody goes down behind the cab, the last run starts again there by itself, behind a black screen (played by Claude in the night to Jan 1). Not tried yet: pressing 0 after that. Jordan hasn't played this version yet.

**Held keys:** fixed and saved on Jan 1 (`docks-warps/DocksHeldKey.zip`). A 6 held on the start card until the docks were open was read there as the docks' own 6, and the last run turned into the landing. Seen once with a simulated key; a real one hasn't been tried. With the fix, the test keys count only once they have all been up for a moment after a level opens.

**In the generator cutscene, saved Jan 1** ([[Demo plan: The generator before Gate 2]]). X in the cutscene ends it, with Lu at the access box. The next X goes on to just before Gate 2. X before the guard is down, and 9, still pass the whole scene, so the cutscene doesn't play.

**After the ladder, saved Jan 1:** each of the three boat films takes one press of X ([[Docks rough films]]). The same job put in the two rows for the generator cutscene. `prologue-chain/DocksKeysFix.zip` waits for an Unreal turn, right after the clearer route: it should take away the ten second freeze after such a press, and it moves the spot past Gate 1 to behind the orcs' truck, yard (12050, 4150), because the truck will stand on the old one. Newest source of both tools: `prologue-chain/source-boat/`.

Files: `docks-warps/` in the project's files, source in `source/` (warps), `source-skip/` (the skip's rows and scripts) and `source-hush/` (the skip Blueprint as saved Dec 28), `source-gen/` (both as in Unreal since Dec 31), `source-held/` (with the held key fix, as in Unreal since Jan 1), `source-film/` (newest, with the cutscene's rows), pictures and logs in `results/`.
