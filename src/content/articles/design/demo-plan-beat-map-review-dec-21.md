---
title: "Demo plan: Beat map review (Dec 21)"
type: "gdd"
canon: "Proposed"
summary: "The Lead Writer's read of the full prologue beat map for Jordan to react to: pacing, where talk and action bunch up, the choices and what they lead to, story gaps, and what the beats still need built. Nothing here is decided."
tags: ["design", "prologue"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 310, "updated": "2026-12-21"}
related: ["Demo plan: Beat map", "Prologue demo plan", "Prologue: the pier", "Prologue: the docks"]
source: "Lead Writer review, Dec 21, 2026, for Jordan (he asked to review the beat map for conversations, dialogue, action moments and story beats across the full prologue)"
---
Jordan asked on Dec 21 to review the beat map for the whole prologue experience. The map is [[Demo plan: Beat map]]. This page is the read on it: things to react to, not decisions. Every script is an unreviewed draft he'll rewrite. Times are estimates (see the map).

## The shape in one line

About 32 minutes. **12 minutes of talk in Victoria, then 4 minutes of walking and talking in the docks, then 10 minutes of action, then 3 minutes of cutscenes to end.** The first guard the player deals with comes at about **16:40**.

| Stretch | Clock | What the player does |
| :-- | :-- | :-- |
| Cold open | 0:00 to 0:40 | Watches |
| The bar | 0:40 to 7:40 | Walks the bar, then picks questions |
| Outside to the landing | 7:40 to 13:05 | Watches for 5:25, or 4:10 if the walk to the checkpoint is playable |
| The walk in and the first gate | 13:05 to 16:40 | Walks, talks, then picks loud or quiet |
| The docks run | 16:40 to about 24:40 | Plays: guards, takedowns, the forced swap to Wren |
| The secondary gate | 24:40 to 27:10 | Watches |
| The dash | 27:10 to 28:40 | Runs, with Ray |
| The container to the end card | 28:40 to 31:55 | Watches |

Watched time is about 10:35 to 11:50 of the 32 minutes (a third). That's normal for a story prologue. The issue is where it falls.

## Pacing flags

1. **The long talk opening.** Everything up to 16:40 is talk or walking: the TV, the bar wander, the pitch, outside, the walk, the checkpoint, the flight, the walk in, the first gate. The best-written stretch of the demo is also its least playable.
2. **The hands-off run from 7:40 to 13:05.** Five cutscenes back to back (outside, the walk, the checkpoint, takeoff, the landing) is the longest stretch without control. Making the walk to the checkpoint playable breaks it into 2:10 watched, 1:15 played and then 2:40 watched. The TDD only plans control in the bar, so this is Jordan's call.
3. **The checkpoint is the place to give the player something to do.** It's written as tension with no incident. A small playable moment (hand over the cards, put the case on the rollers, hold still under the guard's stare at Lu) would keep the tension and break up the watched run. Tony's guards can already confront at a checkpoint.
4. **The same banter three times.** Gabe and Lu needle each other in Outside the Otter, the walk to the checkpoint and the walk in. Gabe probes Wren in all three. Suggested split: Outside plants the lie, the walk to the checkpoint briefs the checkpoint and Wren, and the walk in holds Gabe and Lu's history and the plan. That would also shorten the pier.
5. **The dash is squeezed.** It sits between the 2:30 secondary gate and 3:15 of closing cutscenes, plays in 54 s against a 1:30 target, and has no script. It's the only playable stretch with Ray in it. It needs the searchlight and alarm guards (approved Dec 18) and a few lines for Ray.
6. **The end is three cutscenes in a row** (the container, the getaway, the montage). That's fine for a finale. The Wardens' arrival in the getaway could be seen from the dash, so the player feels the chase before watching the escape.

## Choices, and what they lead to

Jordan wants BioWare-style conversations with choices that matter later. Today the prologue has:

| Where | Choice | What it changes |
| :-- | :-- | :-- |
| The bar, before Declan | Which spots Gabe visits | Flavour only |
| Declan's pitch | Which questions, in what order | Nothing later (the flags aren't read) |
| The first gate | Loud or quiet, made in play | The route through the run, and the klaxon's pitch at the secondary gate |
| The docks run | Lethal or not, per takedown | Crew barks only |

Only loud or quiet changes play, and nothing carries out of the prologue. Places a choice could pay off later (proposed, every one is Jordan's call):

- **Pitch:** pressing Declan on the window ("Went out, or got put out?") sets a doubt flag. Gabe's "Neural jacks, he said." in the container lands harder, or gets a sharper line.
- **Outside the Otter:** Gabe either calls out Wren's hesitation or lets it go. That changes her "No. He didn't." at the secondary gate, and how open she is in act two.
- **The secondary gate:** what Gabe or Lu promise Ray. It sets how Ray feels about the crew later.
- **The docks run:** the body count. One line in the getaway (Wren or Lu) reacts. Found bodies already raise the alarm (Gameplay Design, section 15).
- **The container:** take a case, or Gabe pockets one injector as well. That's a hook for act two.

## Story gaps

- **The dead decker.** Declan's story is that the job lost its decker, but Lu is a decker, and "best decker on the coast" says so out loud in the walk in. Either it's a tell, or the dead man was something else.
- **The planned way out.** Before the boat, how was the crew meant to leave? Gabe says "get gone" and the script never says how.
- **The island's name** on the manifest is still {island_name}.
- **Ray's boss:** race and look are open.
- **The dosed orcs:** Pac staff or contract labour.
- **The montage** has no shot list (the crew, the city, the dragon and Open Source marks, a troll).

## Teaching

The walk in teaches walking and the camera, and the first gate teaches the scope and the choice. The crew commands (move, hold, follow, target), hacking and takedowns all first appear mid-fight in the docks run. E2's pinned lane teaches the swap by forcing it. One short, safe moment before E1 (for example Gabe telling Wren where to stand at the end of the walk in) would introduce commands without a prompt screen.

## What the beats still need built

- **Talk in the engine:** the Ink plugin went in on Dec 21. No scene is wired in yet. Every talk beat needs triggers or a conversation start.
- **Guard systems the barks expect:** Suspect and Alert tiers, search, searchlights, cameras, reinforcements, the radio call and wake-ups. Tony's build covers noticing, confronting and shooting.
- **Cutscenes:** none are staged yet. The pro.01 cameras and the Shot05 and Shot08 sets exist.
- **Props and characters:** Ray's rig, a gate that falls, the work launch, the injector and case, a canal mouth, and the bar's regulars and jukebox.
