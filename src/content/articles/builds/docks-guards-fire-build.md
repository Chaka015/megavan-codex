---
title: "Docks guards fire test build"
type: "build"
canon: "Proposed"
summary: "A grey test level where a yard guard who is sure of you draws, waits a second and fires. He can be wounded, killed or knocked out. Written and rehearsed, not run in Unreal yet."
aliases: ["Guards that shoot", "Guard fire test"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Grey test level only", "level": "LVL_MV_GB_GuardFire", "status": "Sent to the Unreal queue, not run", "lead": "Gameplay Lead", "updated": "2026-12-25"}
related: ["Docks stealth test build", "Demo plan: The docks as one difficulty curve (Dec 25)", "Demo plan: More guards on the alarm (Dec 24)"]
source: "Proposal by Claude, Dec 25, 2026"
unreal: {"assets": ["/Game/Megavan/Greybox/Stealth/BP_MV_GB_GuardFire", "/Game/Megavan/Greybox/Stealth/LVL_MV_GB_GuardFire"]}
---
In the yards, a guard who is sure of you stops and prints "He would shoot", so being caught costs nothing. This test level lets Jordan feel it when he does shoot. **It is a proposal in a test level. Nothing in the docks changes, and nothing has run in Unreal yet.**

## What he does

| Moment | What happens |
|---|---|
| He is sure of you | His pistol comes up at once. The first round is a full second later. |
| He keeps seeing you | Bursts of 2, with 2 to 3 seconds between them |
| You break his line of sight | He stops, and keeps his gun on the place. Step out again and he waits 0.6 s. |
| You stay hidden 6 seconds | He puts the gun away and walks to where you were |
| You crouch in a dark place | He loses you and puts the gun away, unless you are within 2 m |
| You wound him | He turns on you, and the other guard hears it if the gun is loud |
| You kill him | He stops at once |
| You come up behind him | He can be knocked out, or killed by holding on, as before. Not while his gun is out. |
| You go down | He stops. With nobody left standing, the level restarts. |

The gentle first guard never fires. Guards fire only at the character you are playing.

In the rehearsal, standing in the open at 10 m puts you down after about 13 seconds with one guard. How often he hits someone who is moving is still a guess.

## How it is built
`BP_MV_GB_GuardFire` is one placed Blueprint per yard, beside the Caller. It reads each patrol's `State` and `Counts`, and tells Tony's Brain on that guard when to go hostile and when to stand down. The patrol still decides where he walks. The patrol, the Caller and Tony's assets are not edited; a few values on each guard's Brain are set during Play only.

The numbers sit on the placed `GB_GuardFire`. `FireLimit` is how many guns can be out at once. Guards on `TakeTurns` have one gun out between them, meant for the two extra alarm guards. Once the fact named in `EndFact` is true, every gun goes away for good.

## Gotchas
- **Tony's guards don't react to being hit** unless `SelfDefence` is on, and then they don't know where you are. Ours are turned by `BP_MV_GB_GuardFire`.
- **A hostile guard can't be knocked out.** That is a rule of Tony's Brain.
- **His Brain aims at the nearest crew member it sees.** With `CrewLooked` on and `CrewCache` empty, it looks for the played character alone. Read in its text, not tested.
- **A knocked-out body blocks fire.** The Brain holds fire for any living person near the line, so ours takes bodies off its list.
- **A Get from an array is read again each time it is used.** Save the old value first, or change the array last.

## Open
- Does a second of warning feel fair, and can quick peeks dodge every round? Only playing it will tell.
- Whether guards may shoot Wren and Lu is Jordan's call. The Dec 1 decision says guards can spot them; the docks today notice only the played character.
- In the docks this should come only together with a limit on sprint, as the difficulty page proposes.
- **For Tony:** no stand-in animations are used, only Tony's own pistol draw, aim, flinch and fall. Guard_02 also has a rifle on his back and stretched hands, so the pistol may look wrong on him.

## Files
`/mnt/project-files/docks-guards-fire/`: `GBGuardFire_test.zip` is the package. `dev/fire.src` is the logic in short form, `dev/checks_fire.py` plays 25 situations outside Unreal, and `dev/build.py` makes the ZIP again.
