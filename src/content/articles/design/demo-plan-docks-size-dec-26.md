---
title: "Demo plan: Docks size and pacing (Dec 26)"
type: "gdd"
canon: "Proposed"
summary: "Is the docks level too big? Measured stretch by stretch from plane to boat: about half the route has nothing on it, nearly all of it on two walks. The proposal shortens one, fills the other, and moves no walls, containers or guards."
aliases: ["Docks size", "Docks pacing"]
tags: ["design", "gameplay", "prologue"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 351, "updated": "2026-12-26"}
related: ["Demo plan: Docks port layout (Dec 24)", "Demo plan: Docks stealth and hacking (Dec 23)", "The quiet walk", "Docks last run: truck to boat"]
source: "Proposal by Claude, Dec 26, 2026, after Jordan played the linked prologue"
gallery: [{"src": "/images/demo-plan-docks-size-dec-26/docks-size.jpg", "caption": "The route today and as proposed, coloured by what happens on it.", "kind": "map", "status": "Working", "date": "2026-12-26", "source": "/mnt/project-files/docks-size/"}]
---
Jordan, Dec 26, after playing the whole linked prologue: "the docks could be too big right now - but the gameplay isn't there yet and we need to hone that in." This page answers the size question. **Nothing here is decided, and nothing in the docks changes until Jordan says yes.**

## The answer
The port isn't too big where you play. It is empty on the walks between. The direct route is about 770 m, and nothing happens on about 380 m of it.

## Stretch by stretch
Seconds are for walking (1.7 m/s) and jogging (3.4 m/s) without stopping. They leave out hiding, hacking and scenes.

**Plan by the walking column.** On Dec 26 Jordan chose, in the thread "Fix the walk so it walks", that Gabe walks by default on the keyboard everywhere but the last run, with a key each for the jog and the sprint. It isn't built yet, and 1.7 m/s isn't measured in Unreal. At that speed everything before the last run is about 6 minutes of plain walking, so empty stretches will feel twice as long as they do at the jog.

| Stretch | Metres | Walk | Jog | Today | Proposal |
|---|---|---|---|---|---|
| Landing to the first guard | 90 | 53 s | 26 s | Nothing | Keep the length. The crew talks at a walking pace |
| Truck lot, first guard | 76 | 45 s | 22 s | One guard | Leave |
| Truck lot, through Gate 1, to the first patrol | 76 | 45 s | 22 s | Nothing. Gate 1 opens by itself | Fill: loud or quiet, chosen in play |
| First yard to Lu's gate | about 60, or 120 by the quay | 35 s | 18 s | A patrol, or the searchlight | Keep the size. Lu's full hack is the main job |
| Lu's gate to the last guard's reach | about 75 | 44 s | 22 s | Guards, cameras, a second light | Keep the size. Wren's shot becomes a job |
| Up to Gate 2 | 34 | 20 s | 10 s | Nothing | Talk: Gabe's line when the gate comes into view |
| Gate 2 to the back of the shed | 151 | 89 s | 44 s | Nothing | Shorten to about 75 m |
| In and out of the truck | about 65 | | | A job, then the fight | Leave |
| Shed to the boat | about 132 | | 39 s | Soldiers behind you, the boss light or two goblins | Leave. The quay stays open |

## How the walk after Gate 2 gets shorter
Ray's scene ends further along. After they step through the gate there is one cut, and control comes back at yard (-3262, 4700). "I hit my boss" to "He's gonna be so mad" moves into the scene. No wall, container or camera moves.

- **It makes a long scene a little longer.** The scene is 149 seconds today, so a real walk after it still matters. That is why half stays.
- **To build:** marks for Gabe, Wren, Lu and Ray at the new spot, inside the sequence, so that skipping also lands everybody there. The ground there is clear of containers in the Dec 24 placing plan, not checked in Unreal.
- **Not tested:** the cut with a loud alarm still running.
- The truck lane can't be seen from the walk until the last steps by the shed, so "Not that way" has nothing to point at. The line may need to change.

## What the yards still need
- **Nothing between Gate 1 and Gate 2 needs Wren today.** The guard at yard (48, 54) can be avoided.
- **Her climb over the containers has never been walked in Play.** Test it before making her shot a job.

## How this was measured
- From the placing plan of Dec 24 and the guard, camera and light positions in the docks, outside Unreal. Along the direct way through each yard, one point every metre.
- "Danger" means a guard on his round could have you in view within 16 m, or a camera or searchlight can reach you. Gaps of up to 6 m between dangers count as danger.
- The last run counts as danger all the way, because the soldiers follow you. That part wasn't measured point by point.
- "Nothing" means no danger, no job and no talk in the game today. Drafted talk isn't in yet.
- Nobody has timed a real player along the route.

## Who does what after a yes
- "Make every docks goal clear" owns the talk, the goals and the Gate 1 choice.
- "Design docks stealth and hacking" owns Lu's hack. "Play the docks story moments" and "Storyboard the docks cutscenes" own the end of Ray's scene.

On Miro: [Docks size: today and proposed](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694334221315). Files: `/mnt/project-files/docks-size/`.
