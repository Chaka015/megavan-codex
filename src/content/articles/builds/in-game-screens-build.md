---
title: "In-game screens build"
type: "build"
canon: "Draft"
summary: "The on-screen display in Unreal: health, guard awareness, alarm, goals, prompts, orders and restarting at the last gate. In the docks and saved since Dec 25, after Jordan's yes, and in two grey test levels."
aliases: ["HUD build", "On-screen display build"]
tags: ["production", "gameplay", "ui", "prologue"]
fields: {"area": "Docks, and grey test levels", "level": "LVL_MV_Prologue_Docks_Stealth, LVL_MV_GB_Screens, LVL_MV_GB_ScreensMission", "status": "In the docks, saved", "lead": "Gameplay Lead", "updated": "2026-12-31"}
related: ["Gameplay design: In-game screens (Dec 24)", "Docks stealth test build"]
unreal: {"assets": ["/Game/Megavan/Greybox/Screens"]}
gallery:
  - src: /images/in-game-screens-build/alert-strip.jpg
    caption: "The real docks: the strip during high alert, then low alert, counting down to normal."
    kind: "capture"
    status: "Working"
    date: 2026-12-31
    source: "project-files/docks-stealth/results/"
  - src: /images/in-game-screens-build/small-aim-ring.jpg
    caption: "The docks goals test copy: Gabe aiming at the goal, whose marker hides while he does. Right, the ring close up on a guard about 20 m away. The red meter stays above the subtitle."
    kind: "capture"
    status: "Working"
    date: 2026-12-27
    source: "project-files/ingame-screens/unreal-results/"
  - src: /images/in-game-screens-build/clear-of-subtitles.jpg
    caption: "The docks goals test copy: a guard behind Gabe is noticing, and his meter stays above the subtitles. Right, the prompt at Gate 1's reader."
    kind: "capture"
    status: "Working"
    date: 2026-12-27
    source: "project-files/ingame-screens/unreal-results/"
  - src: /images/in-game-screens-build/docks-trial.jpg
    caption: "The trial in the docks: a goal behind you, a guard noticing, Lu's gate as Gabe and as Lu, the alarm, giving orders."
    kind: "capture"
    status: "Working"
    date: 2026-12-25
    source: "project-files/ingame-screens/docks-pictures/"
  - src: /images/in-game-screens-build/seen.jpg
    caption: "First run in Unreal: one guard has you, another is noticing out of view, and the alarm counts down. The loose text is the editor's own."
    kind: "capture"
    status: "Working"
    date: 2026-12-25
    source: "project-files/ingame-screens/unreal-results/"
  - src: /images/in-game-screens-build/pinned.jpg
    caption: "First run in Unreal: pinned down, with the way out. The gap beside TAB has been widened since."
    kind: "capture"
    status: "Working"
    date: 2026-12-25
    source: "project-files/ingame-screens/unreal-results/"
---
The approved look from [[Gameplay design: In-game screens (Dec 24)]], working in the game. Jordan approved it for a test level on Dec 24 and for the docks on Dec 25.

## Now
- **In the docks and saved (Dec 25):** its own docks checks 8 of 8, docks 7 of 7, crew hide 7 of 7, first guard 9 of 9, and the prologue link 63 of 63. It adds about 0.25 ms a frame.
- **Films:** it shows nothing over the flight or the black cards. The first goal waits, then shows until it is done (6 seconds before Dec 28).
- **All three down:** YOU DIED, then back on the landing with the goal up again.
- **Alert strip (in the real docks since Dec 31):** HIGH ALERT in red, then LOW ALERT in amber, with "Normal in 0:38" under it. It follows the guards' own clock, which Jordan changed on Dec 31: see [[Demo plan: More guards on the alarm (Dec 24)]]. Where `CalmDown` is off on `BP_MV_GB_MoreGuards`, it still says ALARM with "More guards in", then SEARCHING.
- **No comment from Jordan yet** on how the display itself feels.
- **Clear of the subtitles (Dec 27; in the real docks since Dec 28):** the meter for a guard behind you used to cover the subtitles. With the switch `RoomForWords` on, the bottom of its ring sits higher, above a two-line subtitle. The switch is on in the docks and in `LVL_MV_GB_DocksGoals`, and off everywhere else. The red meter has since been seen clear of a one-line subtitle.
- **Smaller aim ring (Dec 27), test copy only:** Jordan found the ring too wide at full focus. It was never drawn under 26 pixels, about three times the pistol's real spread. `RingLeast` on the display sets that smallest size: 26 everywhere, 6 in `LVL_MV_GB_DocksGoals`, set during Play. While the ring is small, the goal's marker hides when Gabe aims right at it.
- **One press, one swap (Dec 27; in the real docks since Dec 28):** swapping to somebody who stands at Lu's box used to go straight on to Lu with the same press. The switch `FreshOffer` stops that: the first press stops at Wren, the next goes to Lu. It is on in the docks and in `LVL_MV_GB_DocksGoals`, on Jordan's yes of Dec 28, and off everywhere else.
- **Lu's box counts only from its own height (Dec 27):** Wren on the container roof 4.9 m above the box was offered "Swap to Lu". The prompt now needs the player within 2.5 m of the panel's height. Saved in the shared display, so it covers the real docks too, where nothing on the ground changed.
- **Hold prompts (Dec 27):** when a goal points at a spot to hold a button at (`BP_MV_GB_UsePoint`), its marker stays until the prompt takes over, with E or Square and a ring. In use in Ray's scene, `LVL_MV_GB_RayScene`, where Jordan had got stuck on Dec 26. See [[Docks story moments: Ray's gate and the truck]].
- **Meter height:** each guard has his own (`HeadUp` on `BP_MV_GB_Patrol`), so the dwarf's sits just over his cap. Saved in the docks on Dec 26.
- **Works in Unreal (Dec 24 night):** 5 of 5 of its own checks and 4 of 4 with goals from one of Tony's mission charts. Everything else was tried with simulated keys and worked: noticing, alarm, searching, last seen, pinned, swap, orders, reviving, and restarting at the last gate. Nobody has played it by hand.
- **Cost:** about 0.55 ms a frame, measured once in the editor.
- **Art Director review:** right look, lock after fixes. The rings had cracks between their pieces, the crew panel was missing when somebody is down, and some parts sat too close together.
- **The fixes are in** and saved in the test levels, where all checks pass again.
- **Docks trial (Dec 25), nothing saved: 8 of 8.** The docks' own tests still pass with it: docks 7 of 7, crew hide 7 of 7, first guard 9 of 9. It cost 0.2 to 0.3 ms a frame there.
- **Added after the trial:** a marker at the side of the screen for a goal out of view, and soft dark behind prompts, which got lost over the floodlit gate. Claude's additions; Jordan hasn't commented on them.

Saved in Unreal, not in Diversion.

## Try it
In the docks: open `LVL_MV_Prologue_Docks` and press Play. Or in the test level, which also has the red lane where Gabe gets pinned:

Open `LVL_MV_GB_Screens` and press Play. Walk until a guard notices you, go to Lu's box, stand in the red lane, hold right mouse to aim. O brings the goal back.

## How it's built
| Piece | What it does |
|---|---|
| `BP_MV_GB_Display` | Decides what shows. Reads our guards, cameras, light and gates, and changes none of them |
| `WBP_MV_GB_Screen` | Draws it. Lu's camera view and gate game draw with it too, so its functions must keep their names and pins |
| `BP_MV_GB_Save` | Remembers the last gate through a restart |

- **Goals come from Tony's charts.** The display is the chart's Instruction Presenter. A card's Title is the goal. Its marker points at the actor tagged `Goal.` plus the card's Number.
- The old display stays, because reviving runs through it. The display holds it at opacity 0.001. At 0.01 it still showed as faint words on dark ground. 0 is kept for the prologue link, which uses it to say "no display now".

## Gotchas
- **Goals in the docks stay up until they are done** (`GoalSeconds` 100000 on `GB_Display`, Dec 28). Levels that still use 6 seconds need the goal read within that time.
- **From Python during Play,** set the display's own variables with `SetDoublePropertyByName`. `set_editor_property` is refused.
- **Frame cost:** don't search the level every frame. Looking for the pinned area did, for 0.34 ms, and now stops when no lane guard is set. Play in its own window reads about 3 ms slower than in the level view, so compare like with like.
- **Line thickness doesn't shrink with the Play view.** Positions and sizes do. In a small view the small ring filled in until its lines were thinned to match.
- **Testing the prompt at Lu's box:** at the start of Play the display watches Gate 1's post. Open Gate 1 first, or nobody is offered at the box.
- **Rings and curves:** draw one joined line. Many short lines leave cracks when Unreal smooths their ends.
- A pure node wired to several places is read again each time it is used. Remove an item from a list last, or the later reads get the wrong one.
- "No Instruction Presenter is set" appears once at the start, because the chart shows its first card before the display is ready. The card still shows.

- **In the docks it must sit in `LVL_MV_Prologue_Docks_Stealth`**, with the guards and callers. In the main level its links point at the editor's copies during Play, and ALARM never shows.

## Open
- In the docks a death still restarts from the start. Restarting at a gate while a mission chart runs waits for Tony's answer.
- "Pinned" is only a marked area in the test level.
- The display must hide while the player is in Lu's camera view, once both are in one level.

## Files
Project files ingame-screens/: `build/` (packages and source) and `unreal-results/`.
