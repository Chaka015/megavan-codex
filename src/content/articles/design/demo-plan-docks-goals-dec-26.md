---
title: "Demo plan: Docks goals (Dec 26)"
type: "gdd"
canon: "Proposed"
summary: "What the player knows, wants and sees at each beat from the landing to the boat, where that breaks today, and a proposed fix for each: goal words, lines and one light. Jordan chose to test the walk and the quiet way first."
tags: ["design", "prologue", "docks"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 347, "updated": "2026-12-26"}
related: ["Prologue: the docks", "The walk in", "The truck lot", "The first gate", "Demo plan: Docks stealth and hacking (Dec 23)", "Gameplay design: In-game screens (Dec 24)", "Gate 1 build"]
decisions:
  - date: 2027-01-01
    text: "Build the clearer route through the docks: the orcs' truck between the orcs and the crew, a small green lamp at every turn, a goal marker that goes from turn to turn, and Ray leading the walk to the trucks. New crew lines wait until Jordan has settled the words."
    quote: "Build all of it (picked on a card)"
  - date: 2026-12-28
    text: "Put four fixes in the real docks: walkable ground on the Gate 1 stairs so the crew don't get stranded, goals that stay on screen until done instead of 6 seconds, one swap per press, and the guard meter off the subtitles. The rest of the docks goals wait for the redrawn front."
    quote: "Put all four in (picked on a card)"
  - date: 2026-12-26
    text: "Build a grey test of the walk from the plane and the quiet way through Gate 1 first. The loud way follows. The real docks wait for another yes."
    quote: "Walk and quiet way first (picked on a card)"
source: "Jordan's play notes of Dec 26, 2026, in the thread \"Make every docks goal clear\""
gallery:
  - src: /images/demo-plan-docks-goals-dec-26/walk-in-stops.jpg
    caption: "The four stops on the walk from the plane. The water-side track has since been asked to move inland."
    kind: "map"
    status: "Working"
    date: 2026-12-26
    source: "project-files/docks-goals/"
  - src: /images/demo-plan-docks-goals-dec-26/gate-1-first-view.jpg
    caption: "The first view of Gate 1 from the truck lot, a level capture with labels: the gate, Lu's green light, the yellow stairs."
    kind: "concept"
    status: "Working"
    date: 2026-12-26
    source: "project-files/docks-goals/"
---
## Overview

Everything here is Claude's proposal. On Dec 26 Jordan chose to test the walk and the quiet way first; nothing is built yet.

Jordan played the whole linked prologue on Dec 26 and was bored or lost only where art was missing or it wasn't clear what to do: "the walk from the plane - needs dialogue and purpose. setup", and "as we get to the front gates - we need to understand the staging of getting through that design better - and that applies to most interactions."

The rule behind every fix: somebody says why, the screen says what, and one light shows where.

The plan is drawn on the Megavan Miro board: [the walk](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694334241679), [Gate 1](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694334241719) and [the whole run](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694334241795).

## The walk from the plane

| Stop | Goal on screen | What happens |
|---|---|---|
| 1. Landing | Follow the road to the docks | The crew say the truck is the job and the way home. The lit crane over Gate 1 is the landmark. |
| 2. Road | the same | The banter from [[The walk in]], trimmed to about 46 seconds. It ends on "Walk faster." |
| 3. Truck lot | Get past the guard | [[The truck lot]] as drafted. |
| 4. The plan | Get through Gate 1 | "Listen up", with the gate, the green light and the stairs in one view. |

The stretch from the landing to the lot is about 107 m, which is about 63 seconds at 1.7 m/s (worked out, not measured in Unreal). A player who jogs past cuts the talk short, and the plan at stop 4 still plays in full.

**New draft lines.** They are in the scenes as unreviewed drafts, for the test.

- Landing, after the pilot's "I don't do pickups.": Wren "So how do we get home?" Gabe "We drive. That's the job. One truck, loaded and waiting." Lu "And if it isn't waiting?" Gabe "Then it's a long swim." The last line sets up the boat.
- Top of the steps: Wren "See the crane, all lit up? The gate's right under it."
- The plan, before "Somebody's meeting us", with "There's a truck in there" marked [trim]: Gabe "That's the gate. The truck's a long way behind it."
- Marked [trim]: "So what happened?" to "if you'd been sober long enough to notice."

## Gate 1

Today the gate opens by itself when Gabe reaches it, so the card reader and the stairs do nothing.

1. **A look first.** Goal: "Look over the yard from the stairs". The scope talk in [[The first gate]] plays there and ends on the choice.
2. **The choice, by doing.** Goal: "Open Gate 1: Lu quiet, or Wren loud". One marker carries Lu's name at the reader, one carries Wren's at the stairs.
3. **Quiet.** Lu opens the gate at the green light. Two goblins stand inside with their backs turned: slip past, or knock them out.
4. **Loud.** Lu jams the radios and Wren shoots from the stairs. The second goblin opens the gate himself and comes out shooting, because the gate is solid and nothing else explained how a loud crew gets in.
5. **If the player stands still for 20 seconds:** Lu "That green light isn't going to open itself." Wren "I could be up those stairs by now."

**Open since Dec 27:** Jordan said "wrens rifle has a silencer", so her rifle can't be what makes this way loud. In the test copy she fires a pistol. What could still start the fight (Claude's proposal): the second goblin sees the first one fall beside him.

The two goblins, and one of them opening the gate, are Claude's additions.

## The rest of the run

| Beat | What breaks today | Proposed goal | Fix |
|---|---|---|---|
| First yard | Nobody says the moving light is the danger | Cross the yard, stay out of the light | Start in the dark and watch one sweep. New line, Wren: "Wait for it to pass. Then move." |
| Lu's gate | Nothing ties the blue box to the gate | Get Lu to the blue box, then Swap to Lu and open the gate | Lu's drafted "That box runs the cameras and the gate." |
| Crossing | A guard blocks the way with no answer given | Swap to Wren and take the shot | Drafted lines point to Wren. Needs her climb, which isn't in the docks. |
| Gate 2 | The goal doesn't say why | Meet our guy at the second gate | Gabe's drafted line. The shut gate starts Ray's scene. |
| Walk with Ray | The player outruns Ray | Follow Ray to the loading dock | Ray stays ahead and waits. About 150 m, so the talk needs a few more lines. |
| Truck | The hint left after ten seconds | Find the truck with the cut tape | Goals that stay and hold prompts: see [[Docks story moments: Ray's gate and the truck]]. |
| Pinned, then the run | A hint names keys; the boss light isn't explained | Wren has a shot. Free Gabe | Ray's drafted "Quay's quicker, but it's lit up." |
| Boat | "Get to the boat" spoils it | Follow Ray to the end of the quay | The boat stays a surprise. |

## Build order

The walk and the quiet way first, in a grey test copy with the lines as subtitles. The loud way second, because guards who shoot have only run in their own test level. The real docks change only after Jordan has played it and said yes.
