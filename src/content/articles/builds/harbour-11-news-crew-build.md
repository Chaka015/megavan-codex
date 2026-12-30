---
title: "HARBOUR 11 news crew build"
type: "build"
canon: "Canon"
summary: "The HARBOUR 11 reporter and camera operator for the live report beside the news van: background people with temporary poses, placed and saved in the pier car park."
aliases: ["News crew", "HARBOUR 11 reporter", "HARBOUR 11 camera operator"]
tags: ["production", "pier", "characters", "prologue"]
fields: {"area": "The pier car park", "level": "LVL_MV_Prologue_Pier", "status": "Placed in the pier, poses temporary", "lead": "Character Art Lead, Art Director", "updated": "2026-12-30"}
related: ["Prologue vehicles build", "HARBOUR 11"]
source: "Thread \"Mock up the HARBOUR 11 news van\" (Dec 24 to 30)"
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
  - src: /images/harbour-11-news-crew-build/lower-hedge-saved.jpg
    caption: "The live report from the plaza over the lower hedge, as saved on Dec 30."
    kind: capture
    status: Working
    date: 2026-12-30
    source: "project-files/vehicles/unreal-captures/dec30-hedge-saved/"
  - src: /images/harbour-11-news-crew-build/placed-near.jpg
    caption: "The live report in the pier car park at night, with the softened work light."
    kind: capture
    status: Working
    date: 2026-12-30
    source: "project-files/vehicles/unreal-captures/dec30-news-crew-cable/"
  - src: /images/harbour-11-news-crew-build/placed-reporter.jpg
    caption: "The reporter from about 3 m, in the car park."
    kind: capture
    status: Working
    date: 2026-12-30
    source: "project-files/vehicles/unreal-captures/dec30-news-crew-cable/"
  - src: /images/harbour-11-news-crew-build/placed-operator.jpg
    caption: "The camera operator from the front, in the car park."
    kind: capture
    status: Working
    date: 2026-12-30
    source: "project-files/vehicles/unreal-captures/dec30-news-crew-cable/"
  - src: /images/harbour-11-news-crew-build/placed-plaza-zoom.jpg
    caption: "Enlarged from the plaza at eye height: the taller hedge, before Dec 30, hid the crew from the chest down."
    kind: capture
    status: Working
    date: 2026-12-30
    source: "project-files/vehicles/unreal-captures/dec30-news-crew-cable/"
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

## State (Dec 30)
- **Placed and saved** in `LVL_MV_Prologue_Pier`: `HB_NewsVan_Reporter`, `HB_NewsVan_Operator`, a hidden block in each so nobody walks through them, and `HB_NewsVan_CrewFill`, a 2 cd light on the operator's front. Tag `NewsVan_Crew`, Outliner folder `Harbour_Waterfront/NewsVan`. On main since Diversion commit 127 (Dec 30).
- **The people:** `BP_News_Reporter_Dressed` and `BP_News_Operator_Dressed` in `/Game/Megavan/Characters/NewsCrew/Job2`.
- **Cost:** about 0.5 ms from the plaza and 1.1 ms from 3 m, on Jordan's PC at medium quality.
- **Art Director, on the placed crew:** operator lock; reporter and scene lock with fixes. The microphone cable has passed. The coat was then made darker and a little dirty, and the hedges got a leafier surface (Dec 30).
- **From the plaza** both show almost head to foot over the lower hedge, saved Dec 30 on Jordan's yes (see [[Otter forecourt build]]). The reporter's back is turned to the plaza.

## Who they are
- **Reporter:** 168 cm, honey-blonde layered hair with darker roots, long belted tan trench coat, cream shirt, and a stick microphone with a navy 11 cube.
- **Camera operator:** heavy-set, in his fifties, 180 cm, greying moustache, cap worn backwards, wired headphones, plaid shirt, and a navy work jacket with a worn 11 on the back.
- **Made from:** MetaHuman presets (Vivian and Bruce), clothes we own, and the free [Women's trench coat by mianmian](https://www.fab.com/listings/40012505-8b6a-4ab1-b0d9-ce81780cffc4) (Fab Standard License), refitted, lightened and repainted. The seller marks it as not for use with AI, so keep it out of Gemini and Meshy.

## Poses are temporary
`A_News_Reporter_Standin` and `A_News_Operator_Standin` are nearly still 4-second loops. Animation is Tony's; Tony can replace or delete them. Both people use their own copy of the MetaHuman Common files, so the cast's animations need a compatible-skeleton link first.

## Where they stand
- The van's equipment is at (-9700, 9040), ground 13, yaw -90. In its own space, in cm: reporter (200, 420) yaw 180, operator (220, 162) yaw 0. In the level that is (-9280, 8840) and (-9538, 8820).
- On `HB_NewsVan_LiveReport` the umbrella is turned -120 degrees, because its pole went through the operator's head, and the case is `SM_LiveReport_Case_Bare`: they hold the microphone and headphones now.
- **Work light:** 14 cd, outer cone 28.5 degrees, reach 450 cm. The van's camera light reaches 620 cm. Longer reaches (700 and 1800) light up the lawn over the low hedge. It was 60 cd and 38 degrees, which burnt out the reporter's coat.
- `place_news_crew.py` places, tunes, checks and undoes all of this. Stop Play first.

## Hair levels: check this on other MetaHumans
- On medium quality (`r.SkeletalMeshLODBias` 1) a body starts at level 1 even at 2 m. With the usual hair mapping in LODSync, (3,5,7), she showed the rough far-away "helmet" hair up close. Pictures that force level 0 hide this.
- Hers is now (3,3,5): good hair to 7 m with a 75-degree lens, 5 m with 90.
- In these hair assets only levels 3, 5 and 7 draw anything. Level 4 leaves her bald.
- **For Tony:** the main cast may have the same problem on medium quality. Nobody has checked, and nothing of the cast was changed.

## Thin parts: keep one mesh level
The microphone cable had a gap at knee height, because Unreal's simpler mesh levels dropped part of the thin tube, and medium quality starts at the second level even close up. `SKM_News_Mic` now has only its full mesh (4,547 vertices). Do the same for any thin cable or strap on a character.

## Known faults
- The reporter's cuff covers part of the microphone hand. Best fixed with the final pose.
- The pale patch under the operator's raised arm wasn't seen again after `M_News_Cloth2` got a specular of 0.1 (Dec 30).
- A thin dark line on his upper sleeve, seen close up.
- Her neck looks older than her face, his moustache droops at the ends.

## Files
`vehicles/news-van/crew/` in the project files. Each `unreal/job*` folder has its README; the newest Blender files and scripts are in `job6-last-fixes/source/` and `job5-cloth/source/`. The newest placing script is in `job8-cable/`. The note for Tony is `note-for-tony-news-crew.md`.
