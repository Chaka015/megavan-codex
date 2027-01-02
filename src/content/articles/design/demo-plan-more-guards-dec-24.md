---
title: "Demo plan: More guards on the alarm (Dec 24)"
type: "gdd"
canon: "Draft"
summary: "What the docks alarm counts down to: a 45 second clock that only runs while you're seen, then two guards who run in through the gate behind you, search and leave. Carry the alarm through Lu's gate and they cut you off before Gate 2. In the docks and saved since Dec 25, on Jordan's yes."
aliases: ["Reinforcements", "Response clock", "Alarm countdown"]
tags: ["design", "gameplay", "prologue"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 345, "updated": "2026-12-25"}
related: ["Demo plan: Docks stealth and hacking (Dec 23)", "Gameplay design: In-game screens (Dec 24)", "Docks stealth test build", "Docks frame time"]
source: "Proposal by Claude, Dec 24, 2026, from Jordan's Dec 1 decisions on missions, enemies and combat"
decisions: [{"date": "2026-12-25", "text": "The alarm clock and the two extra guards go into the docks: 45 seconds in sight brings two guards through the gate behind you, and going through Lu's gate with the alarm still on brings them ahead of you before Gate 2 after 10 seconds.", "quote": "Yes, put them in"}, {"date": "2026-12-31", "text": "In the security test level the alarm clock counts down to calm: 45 seconds from the first sighting, about 15 of high alert, then 30 of low alert, then normal. Being seen again starts it over.", "quote": "when after they see you, you have 45 seconds until it returns to complete normalcy... maybe 15 seconds of heightened security, and then 30 seconds of low tier alert, and then back to normal / Yeah, from first sighting, that's correct. Or if you're then seen again."}]
gallery: [{"src": "/images/demo-plan-more-guards-dec-24/more-guards.jpg", "caption": "What the alarm counts down to, in the grey test yard.", "kind": "map", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-more-guards/"}, {"src": "/images/demo-plan-more-guards-dec-24/ahead-plan.jpg", "caption": "The cut-off before Gate 2: where the two guards step out, and how to avoid them.", "kind": "map", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-more-guards/morning/"}, {"src": "/images/demo-plan-more-guards-dec-24/lane-both-men.jpg", "caption": "Both guards in the lane before Gate 2, from the player's camera in the docks.", "kind": "capture", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-more-guards/morning/"}, {"src": "/images/demo-plan-more-guards-dec-24/alarm-in-the-docks.jpg", "caption": "The clock on screen in the docks, just after Gabe is reported.", "kind": "capture", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-more-guards/in-the-docks/"}]
---
The alarm strip Jordan approved on Dec 24 counts down to more guards, and this is what sends them. **It is in the docks and saved since Dec 25,** on Jordan's yes to a card that gave the 45 seconds, the cut-off before Gate 2 and the hiding times. The finer numbers are Claude's and nobody has played them by hand, so expect to tune them.

## A clock that counts down to calm (Jordan, Dec 31)
Playing bay 5 of the [[Docks security test area]], Jordan found the countdown wasn't tied to anything that made sense. It should say how long until things are normal again:

| From the first sighting | |
|---|---|
| 0 to 15 s | High alert |
| 15 to 45 s | Low alert |
| 45 s | Normal |

Being seen again starts it over. **It is in bay 5 of the security test level and saved there since Dec 31** (its own test 2 of 2, bay 5 14 of 14), behind a switch, `CalmDown` on `BP_MV_GB_MoreGuards`. **It is on in the real docks too, saved Dec 31** (`docks-stealth/DocksCalmClock_v2.zip`), so the clock described below is the older one. In one short Play there, HIGH ALERT started at 45 s, turned to LOW ALERT at 30 s left and went back to normal 45 s after the sighting. The two extra guards coming after a second sighting hasn't been seen in the real docks yet: Jordan checks by playing.

Proposed with it, not Jordan's:
- The two extra guards no longer come at zero. They come when you're seen again while the alert is on, or when a guard still has you as the high alert ends. They leave once it's normal.
- Take the guard down before his call is through and the clock clears.
- Run on through Lu's gate with more than 20 seconds left and the two still cut you off by the quay after 10 seconds, as below. Nobody saw you, so the clock isn't restarted.
- On screen in the docks: HIGH ALERT or LOW ALERT, with "Normal in 0:38" under it, instead of "More guards in".
- For the mission chart nothing changes: once the alarm is reported, the docks stay loud for the story, also after the clock says normal.
- A dead man found counts as a sighting. A worker's intercom call on its own starts the low alert.

**Proposed on Jan 1, in the real docks since that night:** the first time you're seen again in the low alert only starts the clock over, and the two extra guards come the second time. A body no longer brings them by itself. See "Calmer guards" in [[Demo plan: Docks stealth and hacking (Dec 23)]].

**It makes careless play cost more.** Simulated from Gate 1 to Gate 2 with 20 seconds at Lu's box, 8 starts each, nobody firing. How often the two came:

| Way of playing | Old clock | New clock |
|---|---|---|
| Jog, never hide | 1 of 8 | 8 of 8 |
| Sprint, never hide | 2 of 8 | 7 of 8 |
| Walk, hide when seen | 0 of 8 | 0 of 8 |

The simulated hiding player never got past the yard in the time allowed, with either clock, so that row says only that hiding keeps them away. It fits "mistakes hurt, rarely kill", but nobody has played it by hand.

## Already decided
From Jordan's answers of Dec 1 ([[Gameplay design: Changes]], section 15), unless dated otherwise:
- Reinforcements really arrive when the response clock runs out.
- A guard found dead starts the clock. One found knocked out only raises suspicion.
- Killing shortens the clock and brings tougher guards.
- A guard taken down while he is calling never reports.
- Being spotted is trouble you can get out of. It never restarts the mission (Dec 24).

## The clock
| What happens | What the clock does |
|---|---|
| A camera or the searchlight has you | It starts at once, from 45 seconds |
| A guard is sure of you | It starts after 2 seconds on his radio. Take him down first and nobody hears |
| You're out of sight for 3 seconds | It stops, and the strip says SEARCHING |
| You're seen again | It carries on from where it stopped |
| You stay hidden about 20 seconds more, and nobody is still looking | Quiet. It is full again |
| A guard is found dead | 30 seconds at most, and hiding doesn't stop it |
| A guard is found knocked out | Nothing. His friend wakes him and they look, as now |
| An orc worker gets through on the phone | The nearest guard comes, as now. If the clock has already started, it loses 15 seconds |

## The two guards
- Two, never more. They come in through Gate 1, behind you, the way the crew came. In the second half of the yard they would come through Lu's gate, which is open by then. Gate 2 and the lane where the soldiers wait stay out of it.
- They never step into view. If you're watching the gate or within 12 m of it, they wait until you aren't.
- One runs to where you were last seen, the other to the open spot nearest to it. Then they walk between open spots nearby.
- They don't search the dark hiding places, or climb the containers. If you were seen there, or ducking in, they go to the open spot beside it.
- After 40 seconds without seeing you they walk out. Be seen again and the same two can come back.
- Beat both and nobody else comes. The strip then says ALARM with no countdown.
- The scene at Gate 2 has no alarm in the story, so reaching Gate 2 should end one. Not in the test.
- A death restarts at the last gate, with a full clock and both guards back outside.

## What the rehearsal showed
The logic ran outside Unreal with the real text of our patrol and caller Blueprints, and stand-ins for eyes, ears and walking. All 22 checks pass. Six ways of playing the first yard, 12 starts each:

| Way of playing | Time seen | The two guards came |
|---|---|---|
| Walk, and hide when seen | 5 to 8 s | 0 of 24 |
| Jog or sprint through, never hide | 3 to 15 s | 0 of 36 |
| Stop where you're seen | 43 s | 10 of 12, after about 56 s |

- Once they are in, hiding got back to quiet in about 90 seconds, and running on reached Lu's box in 26. At most two guards were on the player at once. That is one starting situation, tried 8 times for each.
- **It doesn't stop rushing.** A 30 second clock gave the same result, because the first yard takes 35 to 50 seconds to run through. If rushing is too cheap, the fix is in the yard, not in this clock.

Nobody has judged how it feels.

## Cost
The two guards stand asleep outside the gate until they're needed, with their bodies and brains switched off, because a figure that is only hidden still costs time ([[Docks frame time]]). The test measures them asleep, waking and hunting.

## Still open
- **Tougher guards after a kill.** Decided on Dec 1, but it needs dwarf guards from Tony. For now the same two come sooner.
- **Shooting.** Guards in our tests only say they would shoot. Once they do, a limit on how many shoot at once belongs in Tony's guard brain.

## The test level
`LVL_MV_GB_MoreGuards`, a copy of the grey yard, with `BP_MV_GB_MoreGuards`. Tony's guards are placed copies, unchanged, and none of our other Blueprints is edited. Every number is on the placed `GB_MoreGuards`.

**Passed in Unreal on Dec 24**, 8 of 8 and 2 of 2, then played with simulated keys. Nobody has played it by hand yet.

| Played | What happened |
|---|---|
| Stay in sight | ALARM after 1.5 s, two guards 46.6 s later. One saw Gabe about 3 s after that |
| Hide crouched in the dark | They ran up, looked round for 40 s, came within 5 m and didn't find him. Asleep again after 56 s |
| Point a gun at the worker | He phones after 7.1 s. SEARCHING, and the clock doesn't start |
| Shoot the guard 0.8 s after he is sure | Not reported. His friend found the body 4.7 s later: 30 s on the clock |
| Stand by the opening | Nobody appears. They step in as soon as Gabe leaves |

Frame time: 9.27 ms in the plain yard, 9.48 with the two asleep and the worker added, 10.0 on average as they come in, 13.4 at worst as they wake.

**To play it:** open the level and press Play. Let the camera by the gate or a guard see you and stay in sight, or hide with C in a dark corner and wait.

## In the real docks
It was tried in the docks three times without saving, then saved on Dec 25.

- **One clock for both halves.** In the first half the two come through Gate 1. Once you're past Lu's gate they come through that one, from behind the containers by Guard One's round.
- Asleep they wait under the ground, so nobody passes them in the truck lot.
- **With the mission chart.** The chart goes loud on one reported alarm, `GB.Docks.AlarmReported`, instead of each guard's own. Take a guard down on his radio and the docks stay quiet. `GB.Docks.MoreGuardsCame` is set when the two step in. A full restart clears both.
- **Gate 2 ends the alarm.** When it opens, the clock stops for good and the two walk out.

**First run in Unreal, Dec 25: 12 of 12,** with DocksLuGate's chart in, and the docks' older tests still pass. No measurable frame cost with the two asleep; about 1 ms more on average while they come in. Played with simulated keys, not by hand:

| Played | What happened |
|---|---|
| Jog from Gate 1 to Gate 2, never hide | 75 s. The clock ran 18 of its 45 s, so nobody came |
| Stay in sight in the first yard, then hide on the quay | They came at 45 s, never got closer than 23 m and gave up after about 40 s |
| Stay in sight past Lu's gate | They stopped 4 m short of the gate while they could see Gabe |
| Shoot Guard One within a second of him being sure | Not reported. The docks stayed quiet for the 150 s watched |
| All three down | After the restart both facts are clear and the clock is full |

The yard guards don't fire yet. One who is sure of you stops and prints "He would shoot". Whether they should fire is part of [[Demo plan: The docks as one difficulty curve (Dec 25)]].

## Two fixes, passed in Unreal on Dec 25
**1. Run on with the alarm still going, and they cut you off.** Go through Lu's gate while the screen says ALARM or SEARCHING, and the clock drops to 10 seconds. Then the same two guards step out by the quay and walk the lane before Gate 2.
- **This is an exception to the rule above:** hiding doesn't stop those 10 seconds.
- To avoid it, stay out of sight for about 23 seconds before the gate, so the alarm dies down.
- If they're already there, crouch in a dark place. They leave after 40 seconds of seeing nobody.
- They go ahead of you because a guard runs slower than a sprinting player and would never catch up from behind.

**2. A guard who sees you in a gateway keeps running until he is through it,** then stops.

**Second run in Unreal, Dec 25: 15 of 15,** nothing saved, and the docks' older tests still pass. Played with simulated keys:

| | Jog | Sprint | Hide by Gate 2 |
|---|---|---|---|
| They step out | 58 s | 51 s | 58 s |
| Reaches Gate 2 | 75 s | 59 s | 121 s |
| Nearest guard | 0.7 m | 5.7 m | 10 m |
| Longest one was sure of Gabe | 8.4 s | 3.1 s | never |

- Hidden by Gate 2, Gabe wasn't found. They left after 41 seconds and the way was clear.
- At Lu's gate both ran through with Gabe in plain view and Wren and Lu standing in it.
- **When Gate 2 opens in plain view of a guard,** he used to flip between going home and being sure about five times a second. Fixed, and passed in Unreal on Dec 25 (4 of 4 in the test level, 3 of 3 in the docks).
- **They also walked home towards Gabe.** Now they leave through Lu's gate, away from him, also when one was already on his way to look for him. Passed in the docks twice (4 of 4) before the save.
- **A guard already sure of Gabe when Gate 2 opens stands and watches him,** and goes home once Gabe is out of sight. Played with keys he stood 5 m away for the whole 16 seconds. Kept on purpose (Claude's call): turning his back on somebody he can see would look odder. Look at it again when the yard guards fire.

Simulated from Gate 1 to Gate 2, 8 starts each, with nobody firing:

| Way of playing | They came | How long either was sure of you |
|---|---|---|
| Jog, never hide | 15 of 16 | 2 to 3 s |
| Sprint, never hide | 11 of 16 | about 1 s |
| Wait out the alarm near Lu's box | 8 of 24 | about 1 s |
| Hide by Gate 2 until they leave | 7 of 8, not found once | 2 s |

The waiting players who still met them were seen again on the way back to the gate. "Balance the docks difficulty" agrees with the 10 seconds, two men, and 45 seconds unchanged. If yard guards ever fire, it asks that only one of these two fires at a time. "Make the docks guards fight back" has that in its design, and puts all guns away once Gate 2 is open.

## Saved in the docks, Dec 25
`DocksMoreGuardsSwitch_v2.zip` ran at 10:32 AM (Vancouver). The first version was undone, because one guard still came 4 m towards Gabe after Gate 2 opened.

- **Saved together:** `BP_MV_GB_MoreGuards`, `LVL_MV_Prologue_Docks_Stealth` and the chart `MC_GB_Docks`, which now goes loud on `GB.Docks.AlarmReported` alone. They belong together: without the guards, nothing would make the docks loud.
- **Checked:** the docks 15 of 15, Gate 2 in plain view 3 of 3, Lu's gate 17 of 17, all older docks tests, and the linked prologue 63 of 63 afterwards.
- **On screen:** the display reads this clock, so the strip shows ALARM with "More guards in 0:43".
- **To take it out:** `more_docks.back()`, then `chart_alarm.alarms()` and `chart_alarm.save()`. Do this before undoing the switch of Lu's gate.
- Nobody has played it by hand yet.

## Files
Project files `docks-more-guards/`: `GBMoreGuards_test.zip` (scripts, logic as text, README), `unreal-results/`, `docks-trial/DocksMoreGuards_trial.zip` (the docks, first run), `docks-trial/DocksMoreGuards_trial2.zip` (with the two fixes), `docks-trial/DocksMoreGuards_trial3.zip` (the fault at Gate 2), `docks-switch/DocksMoreGuardsSwitch_v2.zip` (the version that is saved, results in `docks-switch/results/`), `morning/ahead-plan.jpg` (a map of the first fix) and `dev/` (the logic's source, `sim_docks.py` and `checks_docks.py` for the docks, `sim.py`, `checks.py`, `table.py`, `after.py`, and `build_docks.py`, which writes the docks ZIP).
