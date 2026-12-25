---
title: "Docks guards fire test build"
type: "build"
canon: "Proposed"
summary: "A grey test level where a yard guard who is sure of you draws, waits a second and fires. He can be wounded, killed or knocked out. It runs in Unreal and its checks pass; Jordan hasn't played it."
aliases: ["Guards that shoot", "Guard fire test"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Grey test level only", "level": "LVL_MV_GB_GuardFire", "status": "Version 2 runs in Unreal and is saved", "lead": "Gameplay Lead", "updated": "2026-12-25"}
related: ["Docks stealth test build", "Demo plan: The docks as one difficulty curve (Dec 25)", "Demo plan: More guards on the alarm (Dec 24)"]
source: "Proposal by Claude, Dec 25, 2026"
gallery: [{"src": "/images/docks-guards-fire-build/he-fires.jpg", "caption": "Guard One fires at Gabe in the test level.", "kind": "capture", "status": "Exploration", "date": "2026-12-25", "source": "/mnt/project-files/docks-guards-fire/unreal-results/"}, {"src": "/images/docks-guards-fire-build/guard-hands.jpg", "caption": "For Tony: a strip of mesh hangs from the guard's hands to the ground. Brightened.", "kind": "capture", "status": "Exploration", "date": "2026-12-25", "source": "/mnt/project-files/docks-guards-fire/unreal-results/"}]
unreal: {"assets": ["/Game/Megavan/Greybox/Stealth/BP_MV_GB_GuardFire", "/Game/Megavan/Greybox/Stealth/LVL_MV_GB_GuardFire"]}
---
In the yards, a guard who is sure of you stops and prints "He would shoot", so being caught costs nothing. This test level lets Jordan feel it when he does shoot. **It is in a test level only. Nothing in the docks changes.** On Dec 25 Jordan chose "Mistakes hurt, rarely kill" for the docks, on the card for [[Demo plan: The docks as one difficulty curve (Dec 25)]]. That plan has yard guards who shoot, in grey test levels first; the docks need Jordan to play it and a separate yes. The numbers here are still proposals. It ran and was saved on Dec 25.

## What he does

| Moment | What happens |
|---|---|
| He is sure of you | His pistol comes up at once. The first round is a full second later. |
| He keeps seeing you | Bursts of 2, with 2 to 3 seconds between them |
| You break his line of sight | He stops, and keeps his gun on the place. Step out again and he waits 0.6 s, or 0.2 s if you were gone less than 1.5 s. |
| You stay hidden 6 seconds | He puts the gun away and walks to where you were |
| You crouch in a dark place | He loses you and puts the gun away, unless you are within 2 m |
| You wound him | He turns on you, and the other guard hears it if the gun is loud |
| You kill him | He stops at once |
| You come up behind him | He can be knocked out, or killed by holding on, as before. Not while his gun is out. |
| You go down | He stops. With nobody left standing, the level restarts. |

The gentle first guard never fires. Guards fire only at the character you are playing.

## What ran in Unreal (Dec 25)
Version 2 is saved: eleven checks pass, none fail. One was skipped because the script couldn't wound him; in version 1 the same thing passed when played with simulated keys. Nobody has played it by hand.

| Measured | Result |
|---|---|
| Damage | **Every hit costs 10**, 63 of 63 hits. |
| Standing still, 12 m, one guard | About half the rounds hit. You go down after 28 seconds in one run and 18 in another, where 10 of 11 rounds hit. |
| Crossing at a jog, 9 to 10 m | 2 of 6 hit |
| Crossing at a sprint, 7.5 to 10 m | 9 of 11 hit, but only 4 of those rounds came at full speed (3 hit). The rest came as the player slowed or turned. Too few to go by: use the firing range below. |
| Quick peeks, 0.4 s in view | 7 rounds in 18 seconds, none hit. In version 1 a quick peek never drew fire. |
| Longer peeks, 0.8 s and 1.2 s in view | 13 rounds with 3 hits, and 10 rounds with 4 hits, in 18 seconds each |
| Crouching and standing in a dark place | 19 rounds in 30 seconds, 6 hit. It doesn't dodge everything. |

The [[Demo plan: The docks as one difficulty curve (Dec 25)]] assumed 50, 25 or 10 for each hit, by body part. At 10 a hit, guards cost much less than it says.

The firing range in the difficulty plan fired 1,060 rounds, so trust it over the few moving rounds above. At 10 m it hit a standing player with 78% of rounds, a crouching one with 20% and one running across with 14%. Sprinting straight away from him is no safer than standing.

## How it is built
`BP_MV_GB_GuardFire` is one placed Blueprint per yard, beside the Caller. It reads each patrol's `State` and `Counts`, and tells Tony's Brain on that guard when to go hostile and when to stand down. The patrol still decides where he walks. The patrol, the Caller and Tony's assets are not edited; a few values on each guard's Brain are set during Play only.

The numbers sit on the placed `GB_GuardFire`. `FireLimit` is how many guns can be out at once. Guards on `TakeTurns` have one gun out between them, meant for the two extra alarm guards. Once the fact named in `EndFact` is true, every gun goes away for good.

## Gotchas
- **Tony's guards don't react to being hit** unless `SelfDefence` is on, and then they don't know where you are. Ours are turned by `BP_MV_GB_GuardFire`.
- **A hostile guard can't be knocked out.** That is a rule of Tony's Brain.
- **His Brain aims at the nearest crew member it sees.** With `CrewLooked` on and `CrewCache` empty, it looks for the played character alone. Setting them works; it hasn't been tried with the crew in the level.
- **A knocked-out body blocks fire.** The Brain holds fire for any living person near the line, so ours takes bodies off its list.
- **A Get from an array is read again each time it is used.** Save the old value first, or change the array last.
- **Before guards fire in the docks,** the zones there must ignore the Weapon channel, or shots stop inside them (found by the difficulty thread). Guards placed there also have `Armed` off; this Blueprint turns it on during Play.

## Open
- **For the next version, not built (proposed by the difficulty thread):** a guard sent to Lu's box, or brought to the gate by a second wrong press, never fires while he is on that errand. He only pulls Lu off, because Lu can't move there.
- Does a second of warning feel fair, and does one guard feel dangerous enough at 18 to 28 seconds to go down? Only playing it will tell.
- Whether guards may shoot Wren and Lu is Jordan's call. The Dec 1 decision says guards can spot them; the docks today notice only the played character.
- In the docks this should come only together with a limit on sprint, as the difficulty page proposes.
- **For Tony:** no stand-in animations are used, only Tony's own pistol draw, aim, flinch and fall. A strip of mesh hangs from Guard_02's hands to the ground, easy to see with the pistol out (picture above). The Unreal thread reports it on Guard_01 too. The note is `note-for-tony.md`.

## Files
`/mnt/project-files/docks-guards-fire/`: `GBGuardFire_v2.zip` is the package with the peeking fix. `unreal-results/` holds the first run, `unreal-results-v2/` the second, and `guard-shoots-film.mp4` is 11 seconds of it. `dev/fire.src` is the logic in short form, `dev/checks_fire.py` plays 25 situations outside Unreal, and `dev/build.py` makes the ZIP again.
