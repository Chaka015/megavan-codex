---
title: "The docks run: barks"
type: scene
voice: {code: BRK, used: {ANY: 1, CRW: 5, DWA: 8, DWK: 25, GAB: 14, GOB: 7, GRD: 49, HUM: 9, LU: 29, SEC: 5, WRN: 26}}
canon: Proposed
summary: "Writer pass 2 (Dec 24): the short lines for the yard between the first and second gates: the split crew on comms, the guards, the orc dock workers, and the lines for being pinned at the truck."
tags: ["prologue"]
fields:
  mission: "[[Prologue: the docks]]"
  kind: barks
  location: "The Pac docks yard, [[Mega Van]]"
  cast: "[[Gabe]], [[Wren]], [[Lu]], goblin, human and dwarf guards, orc dock workers"
  status: Written
---
## Overview

**Script pass 2 (Dec 24).** Redrafted to the beats Jordan talked through on Dec 23, after Jordan approved the level review's fixes. Every line is proposed; Jordan will fine-tune them. New in this pass: the comms lines for the split, and the orc workers calling it in. The guard and command lines are unchanged.

The guard before the first gate has his own page, [[The truck lot]]. Lu's gate is [[Riding the cameras]]. The fight at the truck and the run are in [[The headlights]].

Beat 9, the main gameplay stretch: through the yard from the first gate to the second. These are the short contextual lines it needs, written to the systems in Gameplay Design sections 9 to 15 (guard tiers Idle, Suspect and Alert; found bodies; bystanders who flee and report; the searchlight; pinned down; Lu's hacks). The Gameplay Lead sets real triggers, cooldowns and priorities. Frequent triggers have three variants.

Guards say "Pacific Crown" or "PCC", never "PAC".

## Guard types (Jordan, Dec 17)

Pacific Crown security at the docks is mostly goblins, with human and dwarf guards as the other types. The shared table below works for all three; each type then gets a voice and a few lines of its own. Who does which job is proposed:

- **Goblins:** the patrols and the gate posts. Quick, jumpy, complain a lot, talk to themselves. Voice: high, fast, a little nasal.
- **Humans:** the shift leads and the voice on the radio. They give the orders in a search and call the reinforcements. Voice: flat, tired, procedural.
- **Dwarves:** the heavies: the searchlight towers and the reinforcement team. Slow to suspect, hard to stop once they do. Voice: low, gravelly, few words.

## Guards (all types, Pacific Crown security)

| Trigger | Variants |
|---|---|
| Idle, chatter | "Wet again. Always wet." # vo: GRD_BRK_001 / "Who parks a can there? Who does that?" # vo: GRD_BRK_002 / "Nine more hours. Nine." # vo: GRD_BRK_003 |
| Suspect, heard something | "Hello?" # vo: GRD_BRK_004 / "Who's there? Come out." # vo: GRD_BRK_005 / "Probably a gull. Probably." # vo: GRD_BRK_006 |
| Suspect, saw something | "Was that... someone?" # vo: GRD_BRK_007 / "Movement by the stacks." # vo: GRD_BRK_008 / "I saw you. I think I saw you." # vo: GRD_BRK_009 |
| Investigating | "Checking it out." # vo: GRD_BRK_010 / "Stay where you are." # vo: GRD_BRK_011 / "If this is a gull, I swear." # vo: GRD_BRK_012 |
| Suspect, back to Idle | "Nothing. It's nothing." # vo: GRD_BRK_013 / "Gull." # vo: GRD_BRK_014 / "I'm getting old for this." # vo: GRD_BRK_015 |
| Alert, sees the crew | "Hey! Stop right there!" # vo: GRD_BRK_016 / "Intruders on the quay!" # vo: GRD_BRK_017 / "Hands where I can see them!" # vo: GRD_BRK_018 |
| Alert, calling it in (radio) | "Control, we have a breach in the yard." # vo: GRD_BRK_019 / "Control, send everybody!" # vo: GRD_BRK_020 / "Control, I need backup, now!" # vo: GRD_BRK_021 |
| Radio call cut off by a takedown | "Control, we have a—" # vo: GRD_BRK_022 / "Control, I've got eyes on—" # vo: GRD_BRK_023 |
| Answering a bystander's report | "Where? Show me." # vo: GRD_BRK_024 / "How many?" # vo: GRD_BRK_025 / "Stay here. Don't move." # vo: GRD_BRK_026 |
| Searchlight catch | "There! In the light!" # vo: GRD_BRK_027 / "Light's got one!" # vo: GRD_BRK_028 / "Hold the light on him!" # vo: GRD_BRK_029 |
| Searching | "Check the stacks." # vo: GRD_BRK_030 / "They're still here somewhere." # vo: GRD_BRK_031 / "Spread out." # vo: GRD_BRK_032 |
| Lost them, alert decays | "Lost them." # vo: GRD_BRK_033 / "They're gone. Or they're hiding." # vo: GRD_BRK_034 / "Keep your eyes open." # vo: GRD_BRK_035 |
| Finds an unconscious guard | "Hey. Hey! Wake up, you're on shift." # vo: GRD_BRK_036 / "Who did this to you?" # vo: GRD_BRK_037 / "Somebody's in the yard." # vo: GRD_BRK_038 |
| Knocked-out guard wakes | "My head..." # vo: GRD_BRK_039 / "Who hit me? Who hit me?" # vo: GRD_BRK_040 / "They went that way. I think." # vo: GRD_BRK_041 |
| Finds a dead guard | "Man down! Man down in the yard!" # vo: GRD_BRK_042 / "Sound the alarm!" # vo: GRD_BRK_043 / "They killed him. They killed him!" # vo: GRD_BRK_044 |
| Reinforcements arrive | "Spread out! Nobody leaves the yard!" # vo: GRD_BRK_045 / "Second team, on me!" # vo: GRD_BRK_046 / "Lock it down!" # vo: GRD_BRK_047 |

## Goblin guards, their own lines

| Trigger | Variants |
|---|---|
| Idle, to another goblin | "You hear about the glow? On the news?" # vo: GOB_BRK_001 / "My cousin says it hums. At night. Hums." # vo: GOB_BRK_002 / "Double shift. Again. Again!" # vo: GOB_BRK_003 |
| Suspect, talking himself out of it | "No. No, that's the wind." # vo: GOB_BRK_004 / "Nobody's that stupid. Nobody." # vo: GOB_BRK_005 |
| Alert | "I knew it! I knew there was someone!" # vo: GOB_BRK_006 / "Got one! Got one! Somebody come!" # vo: GOB_BRK_007 |

## Human guards, their own lines

| Trigger | Variants |
|---|---|
| Idle, on the radio | "Control, north stacks, all quiet." # vo: HUM_BRK_001 / "Copy. Twenty minutes to the turnover." # vo: HUM_BRK_002 |
| Taking a goblin's report | "Slow down. Where?" # vo: HUM_BRK_003 / "You sure? Last time it was a gull." # vo: HUM_BRK_004 |
| Running a search | "Pairs. Nobody goes alone." # vo: HUM_BRK_005 / "Check every row. Every one." # vo: HUM_BRK_006 / "Lights on the water side." # vo: HUM_BRK_007 |
| Calling reinforcements | "Control, I want the heavy team in the yard. Now." # vo: HUM_BRK_008 / "Get the dwarves up here." # vo: HUM_BRK_009 |

## Dwarf guards, their own lines

| Trigger | Variants |
|---|---|
| Idle, searchlight tower | "Light's on. Light's always on." # vo: DWA_BRK_001 / (a long, bored exhale) |
| Suspect | "Hm." # vo: DWA_BRK_002 / "Someone's moving down there." # vo: DWA_BRK_003 |
| Alert, reinforcements | "Move." # vo: DWA_BRK_004 / "Through the stacks. Push them." # vo: DWA_BRK_005 / "Nobody gets past us." # vo: DWA_BRK_006 |
| Hit, still standing | "That all?" # vo: DWA_BRK_007 / "Again. Try again." # vo: DWA_BRK_008 |

## Dock workers (dosed orcs, bystanders)

| Trigger | Variants |
|---|---|
| Sees the crew, just before fleeing | "I didn't see nothing. I didn't—" # vo: DWK_BRK_001 / "Not my business. Not my business!" # vo: DWK_BRK_002 / "Don't. Please. I just work here." # vo: DWK_BRK_003 |
| Flees to report | "Boss! Boss, there's people!" # vo: DWK_BRK_004 / "Security! Over here!" # vo: DWK_BRK_005 / "Somebody's in the yard!" # vo: DWK_BRK_006 |
| Idle, carrying | (strained breathing, no words) / "Lift." # vo: DWK_BRK_007 / "Steady. Steady." # vo: DWK_BRK_008 |
| Idle, to each other | "Another double." # vo: DWK_BRK_009 / "They said two hours. Two." # vo: DWK_BRK_010 / "My kid asked what I do. I said lift." # vo: DWK_BRK_011 |
| Idle, at a break, slow and dosed | "...What were we doing?" # vo: DWK_BRK_012 / "Is it still Tuesday?" # vo: DWK_BRK_013 / (a long stare at nothing) |

## Dock workers, calling it in

New on Dec 24. Three orc workers in the yard aren't fighters. Point a gun at one and he runs to a yard phone and reports you (Jordan approved the rule, Dec 24). Lowering the gun doesn't stop him once he runs.

| Trigger | Variants |
|---|---|
| A gun is pointed at him | "Whoa. Whoa. I just lift." # vo: DWK_BRK_014 / "Don't. I got a shift to finish." # vo: DWK_BRK_015 / "Okay. Okay. Okay." # vo: DWK_BRK_016 |
| Running to the phone | "The phone. Where's the phone?" # vo: DWK_BRK_017 / "Not paid for this. Not paid for this!" # vo: DWK_BRK_018 |
| On the phone | "Security? There's people. In the yard. With guns." # vo: DWK_BRK_019 / "He pointed it at me. Right at me. Come quick." # vo: DWK_BRK_020 / "I don't know who. I don't know! Just come." # vo: DWK_BRK_021 |
| Afterwards, staying by the phone | "I called. I did what they said." # vo: DWK_BRK_022 / "Can I go home now?" # vo: DWK_BRK_023 |

## The call on the intercom

New on Dec 30, for the security test area only. Jordan asked for the worker to call security on an intercom, with both sides heard: a buzz, half a second of ringing, security says hello, he tells them, all in quick succession. These lines take the place of "On the phone" where the intercom is switched on. Security is one bored voice on a small speaker, the same person every time.

| Trigger | Speaker | Variants |
|---|---|---|
| Security answers the intercom | Security desk | "Security. Hello?" # vo: SEC_BRK_001 / "Hello? Security." # vo: SEC_BRK_002 |
| He tells them | Dock workers | "There's people in the yard. With guns!" # vo: DWK_BRK_024 / "Somebody pulled a gun on me! Come quick!" # vo: DWK_BRK_025 |
| The call is through | Security desk | "Stay there. Somebody's coming." # vo: SEC_BRK_003 / "Okay. Sending one over." # vo: SEC_BRK_004 |
| He is stopped partway, and nobody answers | Security desk | "Hello? ...Hello?" # vo: SEC_BRK_005 |

## After a worker's call

| Trigger | Speaker | Variants |
|---|---|---|
| The nearest guard is sent to look | Guards | "Control says one of the lifters saw a gun." # vo: GRD_BRK_048 / "Going to look. Lifters see all sorts." # vo: GRD_BRK_049 |
| Player points a gun at a worker | Wren | "He's not a guard, Gabe." # vo: WRN_BRK_023 |
| Player points a gun at a worker | Lu | "He carries boxes. Put it away." # vo: LU_BRK_027 |
| The worker runs | Wren | "He's going for a phone!" # vo: WRN_BRK_024 / "He's running. He'll call it in." # vo: WRN_BRK_025 |
| The call has gone through | Lu | "He's told them where we were. Let's not be there." # vo: LU_BRK_028 |

## Crew

| Trigger | Speaker | Variants |
|---|---|---|
| Pinned down behind the cab | Gabe | "I'm pinned! Wren, I can't move!" # vo: GAB_BRK_001 / "Can't get up! Somebody take him!" # vo: GAB_BRK_002 / "Wren! The ones in the lane!" # vo: GAB_BRK_003 |
| Player swaps to Wren while Gabe is pinned | Wren | "Got him." # vo: WRN_BRK_001 / "I see him." # vo: WRN_BRK_002 / "Keep your head down." # vo: WRN_BRK_003 |
| Command acknowledged: Move To | Wren / Lu | "Moving." # vo: WRN_BRK_004 / "Going." # vo: WRN_BRK_005 (Wren) · "If I must." # vo: LU_BRK_001 / "On my way." # vo: LU_BRK_002 (Lu) |
| Command acknowledged: Hold | Wren / Lu | "Holding." # vo: WRN_BRK_006 / "I'm set." # vo: WRN_BRK_007 (Wren) · "I'll be here." # vo: LU_BRK_003 / "Staying." # vo: LU_BRK_004 (Lu) |
| Command acknowledged: Follow | Wren / Lu | "With you." # vo: WRN_BRK_008 / "Right behind you." # vo: WRN_BRK_009 (Wren) · "Lead on." # vo: LU_BRK_005 / "Coming." # vo: LU_BRK_006 (Lu) |
| Command acknowledged: Target | Wren / Lu | "On him." # vo: WRN_BRK_010 / "I've got him." # vo: WRN_BRK_011 (Wren) · "That one, then." # vo: LU_BRK_007 / "Very well." # vo: LU_BRK_008 (Lu) |
| Lu starts a hack | Lu | "Give me a moment." # vo: LU_BRK_009 / "Cover me." # vo: LU_BRK_010 / "Quiet, please. I'm working." # vo: LU_BRK_011 |
| Lu's hack interrupted | Lu | "Lost it." # vo: LU_BRK_012 / "Not now. Not with this." # vo: LU_BRK_013 / "I need a quiet minute, Gabriel." # vo: LU_BRK_014 |
| Lu finishes a hack | Lu | "Open." # vo: LU_BRK_015 / "Done." # vo: LU_BRK_016 / "There." # vo: LU_BRK_017 |
| Can't hack this (already in Tony's build) | any | "I can't hack this." # vo: ANY_BRK_001 |
| Near a searchlight | Lu | "That light's on a wire. I can kill it." # vo: LU_BRK_018 / "Give me the light." # vo: LU_BRK_019 |
| Takedown, non-lethal | Gabe | "Stay down." # vo: GAB_BRK_004 / "Easy." # vo: GAB_BRK_005 / "Sorry, pal." # vo: GAB_BRK_006 |
| Takedown, lethal | Gabe | (no line, a breath) / "That's it." # vo: GAB_BRK_007 / "Done." # vo: GAB_BRK_008 |
| Crew objects to a kill | Lu / Wren | "Was that necessary?" # vo: LU_BRK_020 / "He had a family too, probably." # vo: LU_BRK_021 (Lu) · "He didn't have to die." # vo: WRN_BRK_012 / "Jesus, Gabe." # vo: WRN_BRK_013 (Wren) |
| Wren's kill shot | Wren | "Down." # vo: WRN_BRK_014 / "Got him." # vo: WRN_BRK_015 / "Clear." # vo: WRN_BRK_016 |
| A crew member is downed | any of the three | "Gabe's down!" # vo: CRW_BRK_001 / "Wren's down!" # vo: CRW_BRK_002 / "Lu's down! Get to him!" # vo: CRW_BRK_003 |
| Revived | Gabe / Wren / Lu | "I'm good. I'm good." # vo: GAB_BRK_009 (Gabe) · "Thanks." # vo: WRN_BRK_017 (Wren) · "That was unpleasant." # vo: LU_BRK_022 (Lu) |
| Bled out, out for the mission | any of the three | "He's out. Keep moving." # vo: CRW_BRK_004 / "She's out. Go!" # vo: CRW_BRK_005 |

## Finding the way

New on Jan 1, 2027, for the clearer route Jordan chose ("Build all of it"). Each plays once, in this order.

| Trigger | Speaker | Variants |
|---|---|---|
| Just inside Gate 1, with the orcs at work ahead | Gabe | "Don't cut across them. We go behind the truck." # vo: GAB_BRK_013 |
| The first green lamps come into view | Wren | "See the green lamps? That's the way the workers walk." # vo: WRN_BRK_026 |
| The corner, looking along the fence | Lu | "There's a box at the end of this fence. It opens the next gate." # vo: LU_BRK_029 |
| Through Lu's gate | Gabe | "Next one's ours. Our guy should be there." # vo: GAB_BRK_014 |

## The split, on comms

Wren is up on the containers and the others are on the ground. These follow the five beats in [[Prologue story]], section 6, in order. Each plays once.

| Trigger | Speaker | Variants |
|---|---|---|
| They split up | Gabe | "Stay up there. Stay on the radio." # vo: GAB_BRK_010 |
| They split up, answering | Wren | "I can see everything from here. You two look tiny." # vo: WRN_BRK_018 |
| Gabe and Lu reach a guard they can't get around | Lu | "He isn't moving, and there is no way round him." # vo: LU_BRK_023 |
| Gabe calls for the shot | Gabe | "Wren. The one in the light. Can you see him?" # vo: GAB_BRK_011 |
| Player is Wren, looking for the angle | Wren | "Not from here. Let me move." # vo: WRN_BRK_019 |
| After Wren's shot | Wren | "He's down. Go." # vo: WRN_BRK_020 |
| Gabe and Lu pass the guard, and see her jump between containers | Lu | "Was that her?" # vo: LU_BRK_024 |
| Gabe, seeing her too | Gabe | "I didn't see anything. That's the idea." # vo: GAB_BRK_012 |
| Wren is stuck behind the searchlight | Wren | "There's a light on my way across. I could put it out." # vo: WRN_BRK_021 |
| Lu, answering | Lu | "And everyone would wonder why. Give me a moment." # vo: LU_BRK_025 |
| Lu has slowed the light | Lu | "It will drag its feet on the left. Go when it does." # vo: LU_BRK_026 |
| Wren is across | Wren | "I'm over. Lu, that was beautiful." # vo: WRN_BRK_022 |

## Writer notes

- **Reworked Jan 1, 2027** after Jordan played the docks. Old and new lines side by side, with the reasons: [[Docks dialogue review (Jan 1)]]. Jordan is editing from here.
- **Finding the way:** Lu says what the box does here and again at the gate in [[Riding the cameras]]. If both feel like too much in play, cut one. Ray already has lines for a player who stops or wanders in [[The quiet walk]].
- **Built on:** Gameplay Design sections 9 to 15 (guard tiers, a found unconscious guard raises suspicion, a found dead one raises the alarm, bystander orcs flee and report, pinned down forces a swap to Wren, Lu hacks gates, cameras and spotlights, takedowns are lethal or not).
- **From Jordan, Dec 23:** the five beats of the split; Wren's silenced shot; Lu slowing the light instead of shooting it out, so nobody notices.
- **Every line is proposed.** Placeholder numbers in the systems, such as the 4-second hack, are not mentioned in any line, so tuning them won't break the script.
- **Guard types (Jordan, Dec 17):** goblin Pac guards, plus human and dwarf types, plus a few more orc workers. The jobs given to each type (goblin patrols, human shift leads on the radio, dwarf heavies) are proposed.
- **The workers' "Another double"** echoes Ray's phone call at the secondary gate, so the player hears it from the yard before they meet him.
- **The guards run on Tony's NPC brain** (Jordan, Dec 17). The Idle and Suspect lines can be tested first, when his brain slice 1 (noticing, confronting, restricted areas) lands. The Alert and combat lines wait for his later slices.
- **"Lifters"** is what the guards call the orc workers. It is a proposed bit of slang, not settled lore.
- **Open:** whether the orc workers are Pac staff or contract labour.
- **Not every trigger exists yet.** Searchlights, cameras, reinforcements, the radio call and wake-up are designed but not built. Their lines wait until the systems do.

## Production

Status: Written (pass 2, Dec 24). The Gameplay Lead takes this table as the bark brief once Jordan has signed it off.
