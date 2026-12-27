---
title: "HARBOUR 11 news crew build"
type: "build"
canon: "Canon"
summary: "The HARBOUR 11 reporter and camera operator for the live report beside the news van: finished background people in Unreal with temporary poses, in no level yet. They wait for the pier to be free."
aliases: ["News crew", "HARBOUR 11 reporter", "HARBOUR 11 camera operator"]
tags: ["production", "pier", "characters", "prologue"]
fields: {"area": "The pier car park", "level": "None yet", "status": "In Unreal, not placed", "lead": "Character Art Lead, Art Director", "updated": "2026-12-27"}
related: ["Prologue vehicles build", "HARBOUR 11"]
source: "Thread \"Mock up the HARBOUR 11 news van\" (Dec 24 to 27)"
decisions:
  - date: 2026-12-24
    text: "The live report needs its reporter and camera operator. Made as background people; the main cast stays with Tony."
    quote: "We need those characters"
  - date: 2026-12-24
    text: "Use the free trench coat from Fab for the reporter, not the paid one. Picked on a decision card."
    quote: "Download the free coat"
  - date: 2026-12-26
    text: "Download the reporter's new face textures from Epic's MetaHuman service, this once. Any other use of that service is asked first. Picked on a decision card."
    quote: "Download the new face"
gallery:
  - src: /images/harbour-11-news-crew-build/pair.jpg
    caption: "The reporter and camera operator with the live-report equipment, in a plain test scene."
    kind: capture
    status: Working
    date: 2026-12-27
    source: "project-files/vehicles/news-van/crew/unreal/job6-results/"
  - src: /images/harbour-11-news-crew-build/reporter.jpg
    caption: "The reporter up close: trench coat, clean shirt collar and layered hair."
    kind: capture
    status: Working
    date: 2026-12-27
    source: "project-files/vehicles/news-van/crew/unreal/job6-results/"
  - src: /images/harbour-11-news-crew-build/operator.jpg
    caption: "The camera operator at the TV camera."
    kind: capture
    status: Working
    date: 2026-12-27
    source: "project-files/vehicles/news-van/crew/unreal/job6-results/"
  - src: /images/harbour-11-news-crew-build/pair-night.jpg
    caption: "Both under rough night lights in the test scene. The operator is too dark; that gets fixed in the car park."
    kind: capture
    status: Working
    date: 2026-12-27
    source: "project-files/vehicles/news-van/crew/unreal/job6-results/"
---
Two background people for the live report in the pier car park. The player normally passes 5 to 15 m away. The approved mockup is on [[Prologue vehicles build]].

## State (Dec 27)
- **In Unreal:** `/Game/Megavan/Characters/NewsCrew`. Use `BP_News_Reporter_Dressed` and `BP_News_Operator_Dressed` in `NewsCrew/Job2`. In no level, and not in Diversion.
- **Art Director:** lock with fixes for both, for background use. The fixes were made after that review and haven't been reviewed again.
- **Waiting on:** Tony finishing with the pier level.

## Who they are
- **Reporter:** 168 cm, honey-blonde layered hair with darker roots, long belted tan trench coat, cream shirt, and a stick microphone with a navy 11 cube.
- **Camera operator:** heavy-set, in his fifties, 180 cm, greying moustache, cap worn backwards, wired headphones, plaid shirt, and a navy work jacket with a worn 11 on the back.
- **Made from:** MetaHuman presets (Vivian and Bruce), clothes we own, and the free [Women's trench coat by mianmian](https://www.fab.com/listings/40012505-8b6a-4ab1-b0d9-ce81780cffc4) (Fab Standard License), refitted, lightened and repainted. The seller marks it as not for use with AI, so keep it out of Gemini and Meshy.

## Poses are temporary
`A_News_Reporter_Standin` and `A_News_Operator_Standin` are nearly still 4-second loops. Animation is Tony's; Tony can replace or delete them. Both people use their own copy of the MetaHuman Common files, so the cast's animations need a compatible-skeleton link first.

## Placing them
- The news van is at (-9700, 9040), ground 13, yaw -90. In the van's own space, in cm: reporter (200, 420) yaw 180, operator (220, 162) yaw 0.
- Turn the umbrella -120 degrees about its own pivot, because its pole goes through the operator's head. Swap the case for `SM_LiveReport_Case_Bare`: they hold the microphone and headphones now.
- At 60 cd the work light burns out her coat. Start at about 20 cd.
- The operator is nearly a silhouette at night from 2 m. Give him some light from the side or behind.

## Hair levels: check this on other MetaHumans
- On medium quality (`r.SkeletalMeshLODBias` 1) a body starts at level 1 even at 2 m. With the usual hair mapping in LODSync, (3,5,7), she showed the rough far-away "helmet" hair up close. Pictures that force level 0 hide this.
- Hers is now (3,3,5): good hair to 7 m with a 75-degree lens, 5 m with 90.
- In these hair assets only levels 3, 5 and 7 draw anything. Level 4 leaves her bald.
- **For Tony:** the main cast may have the same problem on medium quality. Nobody has checked, and nothing of the cast was changed.

## Known faults
- A small pale patch under the operator's raised arm. It isn't the normal map, and it stays grey whatever the jacket's material is. The guess is broken corner data on a few armpit triangles. Fix it together with the placing, not on its own.
- A thin dark line on his upper sleeve, seen close up.
- Her neck looks older than her face, his moustache droops at the ends, and the coat is a bit clean.

## Files
`vehicles/news-van/crew/` in the project files. Each `unreal/job*` folder has its README; the newest Blender files and scripts are in `job6-last-fixes/source/` and `job5-cloth/source/`. The note for Tony is `note-for-tony-news-crew.md`.
