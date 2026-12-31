---
title: "Docks security test area"
type: "build"
canon: "Proposed"
summary: "A grey level with ten bays, one per security device: what it does, why, a key to set it off, a key to start over, and its numbers to tune while playing."
aliases: ["Security test area", "Security tour", "LVL_MV_GB_Security", "Security test level"]
tags: ["production", "gameplay", "docks", "debug"]
fields: {"area": "Grey test level only", "level": "LVL_MV_GB_Security", "status": "Saved, tests pass. Jordan played it on Dec 29 and again on Dec 30 and 31. Bay 4's intercom and bay 5's new clock are saved since; Jordan hasn't played the new clock yet", "lead": "Gameplay Lead", "updated": "2026-12-31"}
related: ["Text above enemies in the docks", "Docks stealth test build", "Docks guards fire test build", "Docks boss light build"]
decisions: [{"date": "2026-12-28", "text": "Build all ten bays of the security test area.", "by": "Jordan"}, {"date": "2026-12-29", "text": "When a guard sees you he first shouts at you, investigates for a moment, then radios it in. If other guards are near he quickly shouts to them instead.", "by": "Jordan"}, {"date": "2026-12-29", "text": "The boss light needs to be a lot bigger and move a lot slower.", "by": "Jordan"}, {"date": "2026-12-29", "text": "A guard or camera that sees you leaves a shadow at your last known location. Being seen by a searchlight alone doesn't.", "by": "Jordan"}, {"date": "2026-12-30", "text": "The worker in bay 4 calls security on an intercom, not a phone: buzz, half a second of ringing, security answers, he tells them, quick, and we hear both sides.", "by": "Jordan"}, {"date": "2026-12-31", "text": "Bay 5's clock counts down to calm: 45 seconds from the first sighting until everything is normal again, 15 of heightened security, then 30 of low alert. If you're seen again it starts over.", "by": "Jordan"}]
gallery: [{"src": "/images/docks-security-test-area/bay-3-dark-and-bodies.jpg", "caption": "Bay 3: the finder sees Gabe, the other man is knocked out. The lines on the floor show how far and how wide each guard sees.", "kind": "capture", "status": "Working", "date": "2026-12-28", "source": "/mnt/project-files/docks-security/tour/results/"}, {"src": "/images/docks-security-test-area/bay-10-boss-light.jpg", "caption": "Bay 10: the boss light has Gabe, and both guards run in.", "kind": "capture", "status": "Working", "date": "2026-12-28", "source": "/mnt/project-files/docks-security/tour/results/"}, {"src": "/images/docks-security-test-area/bay-4-worker-list.jpg", "caption": "Bay 4: the worker is on the phone, and the list on the left shows which step is on.", "kind": "capture", "status": "Working", "date": "2026-12-29", "source": "/mnt/project-files/docks-security/tour/results/security_play_results.zip"}, {"src": "/images/docks-security-test-area/bay-5-alarm-clock.jpg", "caption": "Bay 5: the alarm clock runs in red while the guard sees Gabe.", "kind": "capture", "status": "Superseded", "date": "2026-12-29", "source": "/mnt/project-files/docks-security/tour/results/security_play_results.zip"}, {"src": "/images/docks-security-test-area/bay-5-calm-clock.jpg", "caption": "Bay 5: the clock counts down to calm. Low alert, 29 seconds until everything is normal.", "kind": "capture", "status": "Working", "date": "2026-12-31", "source": "/mnt/project-files/docks-stealth/calm-clock-results/"}]
unreal: {"assets": ["/Game/Megavan/Greybox/Stealth/Security"]}
---
Jordan, Dec 28: "set up an area that have a test area that shows how all of the security apparatuses work, so we can fine tune them. Because right now I'm not 100% sure the what and why of that." They saw the layout and chose all ten bays. The rules on the boards, the keys and which numbers can be changed are Claude's.

## Jordan's play notes, Dec 29

| Bay | Note | Changed, saved Dec 29 |
|---|---|---|
| 4, worker | "a little bit confusing" | The five steps listed on screen with the current one lit, a hint, a marked phone, a clearer board |
| 5, alarm | "if there's a clock running, I should be able to see it"; needs an alarm sound, "even just a temp one" | A big clock at the top (red running, yellow stopped), its six steps listed. The sound: [[Docks security sound cues build]] |
| 6, camera | "I like the camera as well" | The last known location shadow is in |
| 7, 8 and 9 | Work well | Bay 8 gets the new hack, "Grab the code" ("works for now") |
| 10, boss light | "a lot bigger and move a lot slower" | 24 degrees wide instead of 11, a sweep in 24 s instead of 8, follows at 3 m/s instead of 7.5, locks after 3 s instead of 1. These values are proposals |
| All | "We're missing a lot of sound effects cues" | [[Docks security sound cues build]] |

Also in since then: in bays 1 to 8 a guard who sees you shouts, comes closer, then radios. Bay 2 has a second, walking guard, so the post guard shouts to him instead. The clock, the lists and all numbers are Claude's proposals. The sounds and the last known location shadow are in the level too, and labels above heads stay clear of the lists on screen.

The worker in bay 4 can be stopped with a shot, or with F from behind, before or during his call. F on a worker is Claude's proposal: the switch `CanTakeDown` on `BP_MV_GB_Worker` is on in bay 4 only, and stays off in the docks until Jordan has tried it. Nobody finds a worker who is down, because guards only look for other guards.

## Jordan's replay notes, Dec 30 and 31

| Bay | Note | State |
|---|---|---|
| 4, worker | A real intercom call instead of a phone | Saved Dec 30, 88 of 88 checks pass. The list and the labels follow the call, and security's words show at the intercom |
| 5, alarm | "I don't understand exactly what the countdown is for" | Saved Dec 31, 14 of 14 checks pass: red high alert, yellow low alert, white normal |
| 10, boss light | "I really like the design of it"; wants to review it by itself | A page in the browser, see [[Docks boss light build]] |

In bay 5, Claude's proposals: if a guard still sees you when the 15 seconds end, that counts as being seen again; being seen again also brings the two extra guards, who used to come when the clock ran out; they leave when the alert is over; and if you stop the guard before his call is through, there is no alert. The switch `CalmDown` on `BP_MV_GB_MoreGuards` is on in bay 5. The docks have their own actor with its own switch, off when bay 5 was saved.

## The bays

| Bay | Device | Enter does this |
|---|---|---|
| 1 | Guard on a round | A loud shot where you stand |
| 2 | Guard at a post | A loud shot where you stand |
| 3 | Dark places and bodies | Knocks a man out, first in the light, then in the dark |
| 4 | Worker with an intercom | He acts as if you had aimed at him |
| 5 | Alarm and extra guards | Starts the alert; a second press brings the two extra guards |
| 6 | Camera | The camera has you |
| 7 | Searchlight | The light has you, alarm on |
| 8 | Lu's box and gate | A guard is sent to the box |
| 9 | Guards that shoot (not in the docks) | Both guards come for you |
| 10 | Boss light (not in the docks) | The light locks on to you |

## Keys
- **Enter** sets the device off, **Backspace** starts the bay over. Leaving for 4 seconds also resets it.
- **Page Up, Page Down** choose one of the bay's numbers, **[** and **]** change it, **Delete** puts it back.
- **=** is the text above enemies.
- While Lu looks through a camera in bay 8 these keys are off, because the hack uses some of them.
- Changed numbers are remembered between Plays on that computer. They never reach the docks by themselves.

## How it's built
- `LVL_MV_GB_Security` holds the walls, boards, crew and navigation. Each bay is its own level, `LVL_MV_GB_Security_01` to `_10`, which `BP_MV_GB_SecurityTour` loads when you walk in and throws away when you leave. That is what makes every start fresh.
- It uses the same device Blueprints as the docks and changes none of them. Nothing of Tony's is changed.
- **Gotchas:** `LoadLevelInstance` gives success first, then the level. People, guns and controllers made in Play don't leave with a level: destroy them by hand, and keep the guard in a variable before his driver goes. The navigation came out empty on the first build and right on the second. A number added to or taken from the list moves the ones after it, so every Apply function in the Blueprint has to be replaced, not only the bay's own. A local variable can't share a name with one of the Blueprint's own variables.

## Known limits
- A shot that hits nobody makes no noise in the game today, so Enter plays one.
- Plain guards stand in for the dwarf and the goblins.
- How wide a guard sees (`cone` on `MCSensesComponent`, 120 degrees), walking speed and damage per hit aren't on the list of numbers.
- At the start Lu says a line about a light that isn't there.

## State
Saved on Dec 28, made brighter the same day, updated on Dec 29 from Jordan's notes, on Dec 30 with the intercom, and on Dec 31 with the calm clock. On Dec 29 its test passed 86 of 86 over all ten bays. The hack in bay 8 was played to the end and stopped in the middle in four ways with simulated keys, and nothing stayed behind. In bays 5, 8 and 10 a frame took about 17 ms. Not in Diversion.

`BP_MV_GB_Voices` is in the level, so guards speak and their words show above their heads. It makes one subtitle actor that stays when a bay is cleared; the test allows one and fails on a second.
