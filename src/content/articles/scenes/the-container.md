---
title: "The container"
type: scene
voice: {code: CTN, used: {GAB: 15, LU: 9, RAY: 8, WRN: 9}}
canon: Proposed
summary: "Writer pass 2 (Dec 24): Ray was never their man, and the tape on one truck is cut. They open it: glowing injectors with the dragon mark. They argue, the player picks what Gabe says, and Lu keeps a case that 'fell off the truck'."
tags: ["prologue"]
fields:
  mission: "[[Prologue: the docks]]"
  kind: dialogue tree
  location: "The Pac docks, the loading dock, [[Mega Van]]"
  cast: "[[Gabe]], [[Wren]], [[Lu]], [[Ray Drake]]"
  status: Written
---
## Overview

**Script pass 2 (Dec 24).** Redrafted to the beats Jordan talked through on Dec 23, after Jordan approved the level review's fixes. Every line is proposed; Jordan will fine-tune them.

Beat 14 (concept pro.08), the hook out of the prologue. The crew comes up on the trucks from behind. Ray doesn't know which truck is theirs or what they are talking about, and they realise he was never their man. The tape across one pair of doors has been sliced, so they open it to be sure. **Nothing rushes them.** The case holds glowing injectors with the dragon syndicate's claw, in a Pacific Crown container. They argue, the player picks what Gabe says, and either way they take the truck ([[Prologue story]], section 8). The alarm comes afterwards, at the headlights.

## Dialogue tree

```ink
VAR truck_for_the_money = false
VAR truck_away_from_people = false
-> which_truck

== which_truck ==
Trailers backed up to the loading dock. The crew comes up on them from behind, along the platform. Nobody is there. # shot: CTN_010
GABE: So which one's ours? # vo: GAB_CTN_006
RAY: Which one's your what? # vo: RAY_CTN_004
GABE: The truck. The one you loaded. # vo: GAB_CTN_007
RAY: I didn't load a truck. I was on the phone. # vo: RAY_CTN_005
Nobody says anything for a second.
LU: He isn't our man. # vo: LU_CTN_005
WREN: Then who is? # vo: WRN_CTN_002
Nobody has an answer. Gabe walks along the doors and stops. The security tape across one pair has been sliced, clean, top to bottom. # shot: CTN_020
GABE: Oh. This is the one. # vo: GAB_CTN_008
WREN: Declan said to stay out of the back. # vo: WRN_CTN_003
GABE: Declan said somebody would meet us. I want to know it's the right truck. # vo: GAB_CTN_009
Ray leans on the locking bars and the doors swing open. # shot: CTN_030
The trailer floor lines up with the platform. They walk straight in. Cases stacked to the roof, plain and heavy, strapped down.
Gabe pulls one down and snaps the latches. Lifts the lid.
Pearl-white and jade light spills up out of the case and across their faces. We see the glow on them before we see what makes it. # shot: CTN_040
GABE: Neural jacks, he said. # vo: GAB_CTN_001
LU: No. # vo: LU_CTN_001
Rows of injectors in foam, each one glowing faintly from inside. On every one, the claw mark: two crossed slashes. # shot: CTN_050
WREN (barely): That's the dragons' mark. # vo: WRN_CTN_001
Ray stares into the case. He knows these.
RAY: That's what they've been feeding us. # vo: RAY_CTN_001
RAY: So we can work longer, harder hours. # vo: RAY_CTN_002
He says a few quiet words over the open case, too low to follow. Nobody asks what they mean.
Lu pulls a clipboard from a pocket on the door and tilts the manifest to the glow.
LU: Pacific Crown container. Shipped out of \{island_name\}. # vo: LU_CTN_002
GABE: Dragon product in a Pac can. # vo: GAB_CTN_002
LU: Or Pac product with a dragon on it. Either way, they're working together. # vo: LU_CTN_003
-> argument

== argument ==
WREN: We should go. Leave it. Leave all of it. # vo: WRN_CTN_004
GABE: Why? # vo: GAB_CTN_010
WREN: Because we should. # vo: WRN_CTN_005
She won't look at the case, and she won't look at him.
LU: We were paid to drive a truck. Here is the truck. # vo: LU_CTN_006
RAY: My friends are on this. Every shift. You take it. You take it and you burn it. # vo: RAY_CTN_006
They are all looking at Gabe.
* [We're here for the money.]
  ~ truck_for_the_money = true
  GABE: We said we'd drive it, so we drive it. We get paid, we go home. # vo: GAB_CTN_011
  RAY: And who gets it at the other end? # vo: RAY_CTN_007
  GABE: I don't know. # vo: GAB_CTN_003
* [Nobody else gets fed this.]
  ~ truck_away_from_people = true
  GABE: It's not staying here. Nobody else gets fed this. Not tonight. # vo: GAB_CTN_012
  LU: That wasn't the job. # vo: LU_CTN_007
  GABE: I know what the job was. # vo: GAB_CTN_004
- WREN: So we're taking it. # vo: WRN_CTN_006
GABE: We're taking it. Close it up. # vo: GAB_CTN_005
-> close_up

== close_up ==
They file out onto the platform. Lu is the last one near the open case. # shot: CTN_060
He looks at it. He snaps it shut, picks it up, and walks out with it held against his side.
WREN: You can't take that. # vo: WRN_CTN_007
LU: Take what? # vo: LU_CTN_008
WREN: Lu. Put it back. I mean it. # vo: WRN_CTN_008
LU: It fell off the truck. # vo: LU_CTN_004
Gabe looks at Wren a moment longer than he needs to. She doesn't explain.
Ray swings the doors shut.
-> END
```

## While the player looks around

Playable. New on Dec 24. The player finds the cut tape and opens the case. Nothing rushes them, so these are spaced well apart.

| Trigger | Speaker | Variants |
|---|---|---|
| Looks at another trailer's doors | Gabe | "Sealed up tight." # vo: GAB_CTN_013 / "Still sealed. Next." # vo: GAB_CTN_014 |
| Looks at a second one | Ray | "What are we looking for?" # vo: RAY_CTN_008 |
| Takes a long time on the platform | Wren | "One of these has to be ours. Look closer." # vo: WRN_CTN_009 |
| Inside the trailer, before opening a case | Lu | "All the same case. Pick one." # vo: LU_CTN_009 |
| Takes a long time in the trailer | Gabe | "One look. Then we shut it." # vo: GAB_CTN_015 |

## Writer notes

- **Built on:** Prologue Story section 7 (cases of glowing injectors with the dragon logo in a megacorp container, Ray's line, the island manifest, the dragons and the megacorp working together, the crew reluctantly has to learn more), the Dec 5 Otter beats (Declan named the job as prototype cyberware, next-generation neural jacks), the pro.08 lock (the glow on the crew from below, the case lid between us and the injectors), World Bible section 6 (the claw mark).
- **Jordan's line used:** "That's what they've been feeding us so we can work longer, harder hours", split in two for breath.
- **The callback:** "Neural jacks, he said." pays off Declan's cover story from the bar. It is the first crack in the lie for Gabe, and Wren's silent look sharpens it. Nobody says Declan lied.
- **From Jordan, Dec 23:** Ray was never their man; the sliced tape; nothing rushes them; Wren wants to walk away and won't say why; Lu says they were paid to drive a truck; Ray wants it gone; the player picks the money or keeping it from people; "it fell off the truck".
- **Threads planted here:** [[Wren's debt]] (she is the one who tells Lu to put it back), [[Ray's faith]] (the quiet words, never explained), [[The island on the manifest]] and [[Who loaded the truck]].
- **The choice** sets one of two flags, `truck_for_the_money` or `truck_away_from_people`. Nothing reads them yet.
- **Proposed, needs Jordan's yes:** every line that isn't Jordan's above. Wren's "That's the dragons' mark" is quiet because she owes them; the player doesn't know that yet.
- **Placeholder:** {island_name}. Which island the manifest points to is still open.

## Production

Status: Written (pass 2, Dec 24). Shot08 exists in LVL_MV_Prologue_Docks (camera, open container copy, greybox cases, glow light). Needs the injector, the case and the manifest as props (Props and Vehicles Lead), and the claw mark decal on each injector.
