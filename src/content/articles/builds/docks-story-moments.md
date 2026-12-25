---
title: "Docks story moments: Ray's gate and the truck"
type: "build"
canon: "Proposed"
summary: "How Ray's scene at Gate 2 and opening the truck in bay 4 could play, and the grey test level for them. A proposal; the grey test runs in Unreal, and a mission chart version is written."
aliases: ["Docks moments test", "Ray's scene in play", "Opening bay 4"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Docks, and a grey test level", "level": "LVL_MV_GB_Moments", "status": "Grey test passed in Unreal, Dec 24; chart version not run yet", "lead": "Gameplay Lead", "updated": "2026-12-25"}
related: ["The secondary gate", "The container", "Docks last run: truck to boat", "Docks greybox build"]
unreal: {"assets": ["/Game/Megavan/Greybox/Moments"]}
gallery: [{"src": "/images/docks-story-moments/plan.jpg", "caption": "Plan of the two moments: yellow is where you play, grey-blue is where you watch.", "kind": "map", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-moments/story-moments-plan.jpg"}, {"src": "/images/docks-story-moments/play-gate.jpg", "caption": "The grey test in play: trying Gate 2.", "kind": "capture", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-moments/results/pictures/"}, {"src": "/images/docks-story-moments/play-choice.jpg", "caption": "The grey test in play: the player's answer over the open case.", "kind": "capture", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-moments/results/pictures/"}]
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

## Try it
Open `LVL_MV_GB_Moments` and press Play. O jumps to the gate and P to the truck. Hold E to act, 1 and 2 answer, Space skips a line.

## How the test works
- Cameras, lenses and marks come from the docks storyboards, lines from the scene pages by voice ID. A changed line or camera means running one script, not editing a Blueprint.
- The two answers set `Story.truck_for_the_money` or `Story.truck_away_from_people`. Keys 1 and 2 stand in for the conversation wheel.
- Duff wears a borrowed body. Nobody sits, punches, kicks or holds the phone yet, because there are no animations for it.
- This test runs on a step player of our own, `BP_MV_GB_Moment`, which gets no new features.

## What the test showed (Dec 24)
- Both scenes, both answers, skipping and all the keys work, and the crew follows.
- A few people stand 25 to 45 cm off their marks in four shots.
- As the trailer doors open (CTN_030), the shot is nearly black. In GT2_060 Ray's head is out of frame, because he stands on the crate instead of sitting.
- **Hold E is also the crew command wheel**, which slows time to a fifth. Any spot that uses hold E must shut the wheel (`CloseCmd` on Gabe's crew command component), or the game stays slow.
- Teleporting somebody in cinematic mode breaks the hold and can leave them crouched. Let go, teleport, then hold again.
- The body can keep its old facing when only the actor turns. Measure facing by the shoulders.
- Ray has to be moved past Gate 2 before the player gets control back, or he blocks it.

## The chart version (not run in Unreal yet)
Jordan wants missions and conversations on Tony's system (Dec 24), so both scenes are rebuilt as charts, `MC_GB_RayGate2` and `MC_GB_Truck`, in the test level `LVL_MV_GB_RayScene`. They follow Declan's pitch: one sequence per beat, and the conversation wheel for the answer. They keep the same cameras, marks, lines and story facts.

## Before it goes in the real docks
- Jordan's yes to the plan.
- The docks gates run on a mission chart since Dec 24, so the old Gate 2 trigger is already quiet. That chart still drops the gate as the player walks up: when Ray's chart joins it, Ray's chart sets `Docks.Gate2.Open` at the kick and the docks chart waits for it. The stealth Play tests walk Gabe up to that gate, so tell that work first.
- Bay 4 swaps by actor tag: `DocksPort_Bay4Open` and `DocksPort_Bay4Shut`. One tag covers both the doors and the case, so split them by mesh: the case, injectors, middle strap and case glow come second.
- The upturned crate by the phone isn't solid during Ray's scene, because his stand-in can't sit.

## Files
`/mnt/project-files/docks-moments/`: the plan, `DocksMoments_v2.zip` with its README, `results/`, and `source/`. The chart version is in `/mnt/project-files/mission-charts/ray-scene/`. Nothing goes in the docks level.
