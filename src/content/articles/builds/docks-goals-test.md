---
title: "Docks goals test: the walk and Gate 1"
type: "build"
canon: "Proposed"
summary: "A test copy of the docks where the walk from the plane and both ways through Gate 1, quiet and loud, up to Lu's own gate, have goals, markers and draft talk. It runs in Unreal, and Jordan played it on Dec 28."
aliases: ["Docks goals test level", "LVL_MV_GB_DocksGoals"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Docks, test copy", "level": "LVL_MV_GB_DocksGoals", "status": "Played by Jordan, Dec 28; the front is being redrawn, and four fixes are on their way into the real docks", "lead": "Gameplay Lead", "updated": "2026-12-28"}
related: ["Demo plan: Docks goals (Dec 26)", "The walk in", "The first gate", "Docks greybox build"]
unreal: {"assets": ["/Game/Megavan/Greybox/Mission/LVL_MV_GB_DocksGoals", "/Game/Megavan/Greybox/Mission/LVL_MV_GB_DocksGoals_Stealth", "/Game/Megavan/Greybox/Mission/MC_GB_DocksGoals", "/Game/Megavan/Greybox/Stealth/BP_MV_GB_GateGuards"]}
gallery: [{"src": "/images/docks-goals-test/landing.jpg", "caption": "The landing: the goal, its marker and the first talk.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results/pictures/"}, {"src": "/images/docks-goals-test/plan.jpg", "caption": "Gabe's plan with Gate 1 in view, before the fix: the amber arc covers the subtitle.", "kind": "capture", "status": "Superseded", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results/pictures/"}, {"src": "/images/docks-goals-test/plan-fixed.jpg", "caption": "Gabe's plan after the fix: the arc for a guard behind the player sits above the subtitle.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results-fix1/plan_after.jpg"}, {"src": "/images/docks-goals-test/green-light.jpg", "caption": "Lu at the green light, with the prompt.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results/pictures/"}, {"src": "/images/docks-goals-test/gate-open.jpg", "caption": "Through the gate: get past the two guards.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results/pictures/"}, {"src": "/images/docks-goals-test/aim.jpg", "caption": "The loud way: Wren at the top of the stairs, with the two guards behind Gate 1.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results-loud/docksgoals_loud3_results.zip"}, {"src": "/images/docks-goals-test/loud-out.jpg", "caption": "The loud way: the other guard has opened the gate and comes out shooting.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results-loud/docksgoals_loud3_results.zip"}, {"src": "/images/docks-goals-test/yard-goal.jpg", "caption": "The first yard, with the goal and marker for Lu's box. A test run: the player was put here, so Gabe is still telling the plan.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results-lugate/docksgoals_lugate_results.zip"}, {"src": "/images/docks-goals-test/lus-box.jpg", "caption": "Lu at the box of the second gate, with the prompt for the camera hack.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results-lugate/docksgoals_lugate_results.zip"}]
---
A test copy of the docks for the first half of [[Demo plan: Docks goals (Dec 26)]]. The real docks are unchanged, and change only when Jordan says yes on a card. The lines are the unreviewed drafts on [[The walk in]] and [[The first gate]], as subtitles with no voices.

## Jordan played it (Dec 28)
What they said about this part of the docks:

- **The entrance** "doesn't really have a logic to it": lines for parked trucks, other parking lines, and a clear road in and out of the security gate.
- **The orcs with the container:** "We're lacking clarity in this moment of breaking it down. It really feels like it's more of a cutscene moment." More orcs moving around, with stand-ins for now.
- **The stairs, as Wren:** "Lou and Gabe stayed at the foot of the stairs... are they supposed to be up here with me, looking over?"
- **The guards:** what state they are in isn't clear. Jordan wants it as text above their heads, with their lines.
- **Voices:** none are heard, and Jordan expected them.

What follows from it:

- The truck entrance and the orc moment are being redrawn, so the goals, markers and draft lines there stay as they are until the new plans are settled.
- Jordan said yes to four fixes in the real docks that don't depend on the new front (card, Dec 28). They are built and not in yet: ground on the Gate 1 stairs, goals that stay up until done, one swap per press near Lu's box, and the guard meter off the subtitles.
- Wren's rifle has a silencer, but goal 7 and two draft lines call the shot loud. New words wait for the redrawn moment.

## Try it
Open `LVL_MV_GB_DocksGoals` and press Play. W walks, Left Alt jogs, Shift sprints. To get through faster, X skips to the next goal, 4 is safe and 5 is fast ([[Docks test keys: skip, safe, fast and warp]]). Climb the yellow stairs at Gate 1 for the look over it, then choose.

- **Quiet:** Tab to Lu, go to the green light and hold L. Slip past the two goblins on the water side, or knock them out with F.
- **Loud:** Tab to Wren, go up the stairs and shoot one of the two guards behind the gate (two hits). The other opens the gate after about 6 seconds and comes out shooting. Shoot both quickly and the gate stays shut, so Lu has to open it.
- **Then:** cross the yard to the blue box, Tab to Lu and press L to start the camera hack. The test ends when that gate opens. Gate 2 stays shut here.

## How it works
- The mission chart `MC_GB_DocksGoals` runs the goals and the talk. Tony's assets and our shared Blueprints aren't changed.
- The level has its own copy of the stealth sublevel, so nothing here reaches the docks.
- Goals and markers stay up until they are done. The docks' approved rule is 6 seconds.
- Gate 1's lock is the same `BP_MV_GB_Caller` as at Lu's own gate.
- When a draft line changes here, run `make_lines.py` and then `sim_goals.py`, and rebuild the chart.

## What the run showed (Dec 27)
Simulated keys only: the test passes 15 of 15, and 11 of 11 at a fast pace. Five playthroughs reached the end.

| Measured | Result |
|---|---|
| Landing to the lot | 57 to 58 s walking, 30 s jogging |
| Passing the goblins on the water side | Not noticed, at 5.3 and 7.6 m |
| Knocking out the goblins at a walk | The right one hears at 3 m, but F still works. The left one then hears it and wakes him about 4 s later |
| Jogging up to the goblins | Both notice from 6 m |

Nobody has tried the knockout crouched.

## The loud way (third try, saved Dec 27)
Simulated keys only: 15 of 15, 11 of 11, 22 of 22 and 20 of 20, and seven runs up and down the stairs without Wren getting stuck on anybody.

- `BP_MV_GB_GateGuards` runs the two guards and reports facts; the chart decides what they mean.
- The gate opens 5.5 to 7 s after the first shot. The guard stops 12 m from Wren and shoots. Standing still for 26 s cost Wren 10 to 60 of 100 health.
- If the guards see Lu on the quiet way, both notice but nobody shoots.
- No guard in the yard reacts to the shots.
- `GB_Gate1_Block`, the invisible wall over Gate 1, stops bullets. This copy lets them through in Play only. The docks still stop them, and need Jordan's yes to change.
- Near the stairs the crew can walk through each other, because they blocked Wren there in the second try.

## On to Lu's own gate (saved Dec 27)
Simulated keys only: 17 of 17, 13 of 13, 24 of 24 and 22 of 22, and one quiet and one loud run through the whole hack, with the player unable to die from the yard on.

- Until this fix the gate never opened in this copy. The docks' lock only reports `Docks.LuGate.Hacked`; the chart that answers it sits in the docks' mission sublevel, which this copy leaves out. Now `MC_GB_DocksGoals` answers it.
- Goal 31, "Get Lu to the gate box", is up from the first yard until the gate opens.
- Once Gate 1 is open, `BP_MV_GB_GateGuards` points the display's prompt at Lu's lock. Gabe and Wren see "Swap to Lu", Lu sees "Hack the gate".
- With the gate open there is a way on foot from the box to Gate 2, 94 m. With it shut there is none, which is meant.

## Known faults
- **Marker gap at Lu's box:** as Lu the marker stops at 2.3 m and the hack's prompt starts at 1.7 m. A fix is built and is queued for this copy.
- **Closing note too early:** it starts while the player still looks through the camera. Same fix.
- **Two sleeping guards can fall out of the level** after the hack, with errors in `BP_MV_GB_MoreGuards`. Seen in one run; it comes from the hack as saved, and its fix isn't saved yet.
- **Crew left on the stairs:** swap away from somebody on the stairs or at the top, or walk off while they are on the steps, and they can stay there. The navigation has no ground on the steps, only one link from bottom to top (`GB_Perch_NavLink_Stairs`), so from a step they find no path. The docks have the same fault. **The fix works, but waits for the docks:** an unseen slope gives all 20 steps ground, and nobody was left behind in 6 of 6 swaps (Dec 27, one session). It is lost on a reload, because the navigation is stored inside `LVL_MV_Prologue_Docks_Gameplay`, which has to be rebuilt and saved. That needs Jordan's yes. The slope itself is saved in this copy and does nothing until then. As saved now, this copy passes every test (15, 11, 22 and 20) and both ways reach the yard. On the loud way Gabe and Lu are left on the stairs every time, 49 m behind; on the quiet way Wren and Gabe keep up, 6 m behind.
- **Wren waits at the foot** when Gabe goes up for the look, about 13 m away, but the draft lines have Wren describe what is in the scope.
- **Gabe and Lu don't shoot** at the guard who comes out. Tony's crew only shoot for about 2 s after the player's own shot hits somebody. Whether they should do more is Jordan's call.
- **Nothing on screen says how to swap to Wren.**
- **Crew late on the stairs:** Wren and Lu start up late, so Lu is about 21 m behind at the green light when walking. Not fixed, cause not measured.
- **Sprint after a swap:** a crew member who was sprinting to catch up keeps sprinting until Shift is pressed and let go. It also happens in `LVL_MV_GB_Buttons`, so this test didn't cause it.
- The view from the stairs is dark, and Wren's lines there describe goblins the player can't make out.

## Fixed in the test copy (Dec 27)
- **Gap at the green light:** a marker or a prompt now shows at every distance checked from 3 to 5 m, as Gabe and as Lu, from the stairs and from the lot.
- **Meter on the subtitles:** the arc for a guard behind the player now stays above them, as long as subtitles are two lines or fewer. It is a switch on the display, `RoomForWords`, on only in this copy's stealth sublevel. If that sublevel is ever rebuilt from the docks, set it again. The docks need Jordan's yes for it.
- **Lu's reminder at the green light** should no longer play once the player has left the stairs. The tests pass, but nobody has checked this one by itself.

## Files
`/mnt/project-files/docks-goals/`: `DocksGoals.zip` (as run), `DocksGoals_fix1.zip` (the fixes, in), `results/` (film, pictures, readings from before the fixes), `results-fix1/`, `DocksGoals_loud3.zip` (the loud way, in), `results-loud/`, `stairs/StairsGround/` (the stairs fix, as it ran), `results-stairs/`, `DocksGoals_lugate.zip` (Lu's gate, in), `results-lugate/`, `after-play/` (the two small fixes and goal 31's new words, sent to Unreal Dec 28 as `DocksGoals_afterplay.zip`, not run yet).
