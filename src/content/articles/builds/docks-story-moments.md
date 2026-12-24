---
title: "Docks story moments: Ray's gate and the truck"
type: "build"
canon: "Proposed"
summary: "How Ray's scene at Gate 2 and opening the truck in bay 4 could play, and the grey test level for them. A proposal, not run in Unreal yet."
aliases: ["Docks moments test", "Ray's scene in play", "Opening bay 4"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Docks, and a grey test level", "level": "LVL_MV_GB_Moments", "status": "Written, not run in Unreal yet", "lead": "Gameplay Lead", "updated": "2026-12-24"}
related: ["The secondary gate", "The container", "Docks last run: truck to boat", "Docks greybox build"]
unreal: {"assets": ["/Game/Megavan/Greybox/Moments"]}
gallery: [{"src": "/images/docks-story-moments/plan.jpg", "caption": "Plan of the two moments: yellow is where you play, grey-blue is where you watch.", "kind": "map", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-moments/story-moments-plan.jpg"}]
---
The docks play from the landing to Gate 2, but these two moments were missing. Where the player acts is Claude's proposal, shown to Jordan on Dec 24 and not answered yet. The lines are the unreviewed drafts on [[The secondary gate]] and [[The container]].

## What is playable
| Part | Playable or scene |
|---|---|
| Trying Gate 2, as Gabe | Playable: hold E |
| Lu and Ray, Duff, the punch, the kick | Scene, about two and a half minutes |
| Through the gate and round to the back of the freight shed, with Ray | Playable, about 140 m |
| "Which one's your what?" on the platform | Scene |
| Finding the cut tape on bay 4 | Playable. The other trucks' tape is whole |
| Ray opens the doors | Scene |
| Walking in and opening a case | Playable |
| The glow and the argument | Scene, with the player's answer in the middle |
| Lu takes a case, Ray shuts the doors | Scene. The headlights scene follows |

## How the test works
- Cameras, lenses and marks come from the docks storyboards, lines from the scene pages by voice ID. A changed line or camera means running one script, not editing a Blueprint.
- The two answers set `Story.truck_for_the_money` or `Story.truck_away_from_people`. Keys 1 and 2 stand in for the conversation wheel.
- Space skips a line.
- Duff wears a borrowed body. Nobody sits, punches, kicks or holds the phone yet, because there are no animations for it.
- It is a grey stand-in. The final version should be a mission chart with sequences, once charts can play a conversation with choices: see [[Conversation player build]].

## Before it goes in the real docks
- Jordan's yes to the plan.
- Take the tag `GB_Gate2Trigger` off `GB_Gate2_CutsceneTrigger`, or the gate falls as the player walks up. The scene calls `OpenGate2` in `BP_MV_GB_Logic` instead. The stealth Play tests walk Gabe into that trigger, so tell that work first.
- Bay 4 swaps by actor tag: `DocksPort_Bay4Open` and `DocksPort_Bay4Shut`. One tag covers both the doors and the case, so split them by mesh: the case, injectors, middle strap and case glow come second.
- The open right-hand door reaches the spot where the storyboards put Ray in CTN_060 and CTN_065. The test moves him about 55 cm.
- The upturned crate by the phone isn't solid during Ray's scene, because his stand-in can't sit.

## Files
`/mnt/project-files/docks-moments/`: the plan, `DocksMoments.zip` with its README, and `source/`. Nothing goes in the docks level.
