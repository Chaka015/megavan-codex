---
title: "Docks security test area"
type: "build"
canon: "Proposed"
summary: "A grey level with ten bays, one per security device: what it does, why, a key to set it off, a key to start over, and its numbers to tune while playing."
aliases: ["Security test area", "Security tour", "LVL_MV_GB_Security", "Security test level"]
tags: ["production", "gameplay", "docks", "debug"]
fields: {"area": "Grey test level only", "level": "LVL_MV_GB_Security", "status": "Saved, tests pass. Jordan played it on Dec 29; an update from those notes is packed and hasn't run in Unreal yet", "lead": "Gameplay Lead", "updated": "2026-12-29"}
related: ["Text above enemies in the docks", "Docks stealth test build", "Docks guards fire test build", "Docks boss light build"]
decisions: [{"date": "2026-12-28", "text": "Build all ten bays of the security test area.", "by": "Jordan"}, {"date": "2026-12-29", "text": "When a guard sees you he first shouts at you, investigates for a moment, then radios it in. If other guards are near he quickly shouts to them instead.", "by": "Jordan"}, {"date": "2026-12-29", "text": "The boss light needs to be a lot bigger and move a lot slower.", "by": "Jordan"}, {"date": "2026-12-29", "text": "A guard or camera that sees you leaves a shadow at your last known location. Being seen by a searchlight alone doesn't.", "by": "Jordan"}]
gallery: [{"src": "/images/docks-security-test-area/bay-3-dark-and-bodies.jpg", "caption": "Bay 3: the finder sees Gabe, the other man is knocked out. The lines on the floor show how far and how wide each guard sees.", "kind": "capture", "status": "Working", "date": "2026-12-28", "source": "/mnt/project-files/docks-security/tour/results/"}, {"src": "/images/docks-security-test-area/bay-10-boss-light.jpg", "caption": "Bay 10: the boss light has Gabe, and both guards run in.", "kind": "capture", "status": "Working", "date": "2026-12-28", "source": "/mnt/project-files/docks-security/tour/results/"}]
unreal: {"assets": ["/Game/Megavan/Greybox/Stealth/Security"]}
---
Jordan, Dec 28: "set up an area that have a test area that shows how all of the security apparatuses work, so we can fine tune them. Because right now I'm not 100% sure the what and why of that." They saw the layout and chose all ten bays. The rules on the boards, the keys and which numbers can be changed are Claude's.

## Jordan's play notes, Dec 29

| Bay | Note | In the update |
|---|---|---|
| 4, worker | "a little bit confusing" | The five steps listed on screen with the current one lit, a hint, a marked phone, a clearer board |
| 5, alarm | "if there's a clock running, I should be able to see it"; needs an alarm sound, "even just a temp one" | A big clock at the top (red running, yellow stopped), its six steps listed. The sound comes in a package of its own: [[Docks security sound cues build]] |
| 6, camera | "I like the camera as well" | The last known location shadow comes separately |
| 7, 8 and 9 | Work well | Bay 8 gets the new hack, "Grab the code" ("works for now") |
| 10, boss light | "a lot bigger and move a lot slower" | 24 degrees wide instead of 11, a sweep in 24 s instead of 8, follows at 3 m/s instead of 7.5, locks after 3 s instead of 1. These values are proposals |
| All | "We're missing a lot of sound effects cues" | [[Docks security sound cues build]] |

The update also shows the new guard steps in bays 1 to 8, with a second guard in bay 2 to shout to. **None of it has run in Unreal yet**, so the rest of this page describes what is saved today.

## The bays

| Bay | Device | Enter does this |
|---|---|---|
| 1 | Guard on a round | A loud shot where you stand |
| 2 | Guard at a post | A loud shot where you stand |
| 3 | Dark places and bodies | Knocks a man out, first in the light, then in the dark |
| 4 | Worker with a phone | He acts as if you had aimed at him |
| 5 | Alarm and extra guards | The alarm is on, with 5 seconds on its clock |
| 6 | Camera | The camera has you |
| 7 | Searchlight | The light has you, alarm on |
| 8 | Lu's box and gate | A guard is sent to the box |
| 9 | Guards that shoot (not in the docks) | Both guards come for you |
| 10 | Boss light (not in the docks) | The light locks on to you |

## Keys
- **Enter** sets the device off, **Backspace** starts the bay over. Leaving for 4 seconds also resets it.
- **Page Up, Page Down** choose one of the bay's numbers, **[** and **]** change it, **Delete** puts it back.
- **=** is the text above enemies.
- Changed numbers are remembered between Plays on that computer. They never reach the docks by themselves.

## How it's built
- `LVL_MV_GB_Security` holds the walls, boards, crew and navigation. Each bay is its own level, `LVL_MV_GB_Security_01` to `_10`, which `BP_MV_GB_SecurityTour` loads when you walk in and throws away when you leave. That is what makes every start fresh.
- It uses the same device Blueprints as the docks and changes none of them. Nothing of Tony's is changed.
- **Gotchas:** `LoadLevelInstance` gives success first, then the level. People, guns and controllers made in Play don't leave with a level: destroy them by hand, and keep the guard in a variable before his driver goes. The navigation came out empty on the first build and right on the second.

## Known limits
- A shot that hits nobody makes no noise in the game today, so Enter plays one.
- Plain guards stand in for the dwarf and the goblins.
- How wide a guard sees (`cone` on `MCSensesComponent`, 120 degrees), walking speed and damage per hit aren't on the list of numbers.
- Bay 8 has the old hold L. The new hack is in the waiting update.
- At the start Lu says a line about a light that isn't there.

## State
Saved on Dec 28, then made brighter the same day, with bigger words on the boards. Its test passes 73 of 73 over all ten bays, run again after that change. The keys were tried with simulated input. In bays 5 and 10 a frame took about 13.5 ms, measured before the change. Not in Diversion.

`BP_MV_GB_Voices` is in the level, so guards speak and their words show above their heads. It makes one subtitle actor that stays when a bay is cleared; the test allows one and fails on a second.
