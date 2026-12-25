---
title: "Demo plan: The docks as one difficulty curve (Dec 25)"
type: "gdd"
canon: "Proposed"
summary: "How hard each part of the docks is for a rushing, an average and a careful player, from the first guard to the boat, and three changes, in order, that would make the first guard teach and the last run test. Simulated, not played."
aliases: ["Docks difficulty", "Docks balance"]
tags: ["design", "gameplay", "prologue"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 350, "updated": "2026-12-25"}
related: ["Demo plan: Docks stealth and hacking (Dec 23)", "Demo plan: More guards on the alarm (Dec 24)", "Docks stealth test build", "Docks last run"]
source: "Proposal by Claude, Dec 25, 2026, from the docks Blueprints, their Unreal results and a simulation"
gallery: [{"src": "/images/demo-plan-docks-difficulty-dec-25/curve.jpg", "caption": "Health lost in each part, as built and planned and as proposed, and what changes in the last run. Simulated.", "kind": "map", "status": "Exploration", "date": "2026-12-25", "source": "/mnt/project-files/docks-difficulty/"}]
---
The docks were built part by part, and nobody had looked at them as one curve. **Everything here is a proposal, and nothing has been changed in Unreal.** The approved stealth rules sheet stands as it is.

## What we found
- **Being seen in the yards costs nothing.** A guard who is sure of you only prints "He would shoot". Jordan's rule since Nov 25 is that guards fire when they see the player.
- **The boss light can't stop a runner.** When it locks on, the goblins run to where you were at that moment. A sprinting player is past them before they arrive. The player sprints at 5.5 m/s and guards run at 3.4.
- **Lu is almost always caught at the box.** A guard is called one second after Lu clips on and arrives 10 to 15 seconds later. The hack takes longer than that.

## The curve we want
| Part | Its job | What a mistake costs |
|---|---|---|
| First guard | Teach: watch, wait, pass or knock out | Nothing. He never raises the alarm or fires |
| First yard | Warn | The alarm, and a hit if you stand in the open |
| Lu's box | Protect somebody | Lu is pulled off, and the pieces caught so far stay |
| Second yard | Hurt | About a third of your health |
| Last run | Test | Run through the light without reading it and you lose half your health or go down |

## The three changes, in this order
1. **When the boss light locks on, the goblins block the way to the ladder instead of chasing.**
   - The beam waits on the quay corner as you come down, at most 4 seconds, then sweeps away. Watch it go and follow it, or walk into it.
   - Goblin Two waits by the dark row nearest the ladder. One more goblin stands out of sight between the stacks.
   - On a lock they run to spots beside the way to the ladder and face you. They must leave a gap to get past.
2. **The guard called to Lu's box starts about 6 seconds after the jump into the panel**, not 1 second after clipping on. In our estimate Lu is caught in about 3 of 10 tries, against nearly always today.
3. **Yard guards fire once they are sure of you, but only together with a limit on sprint.** Bursts of 2 with 2 to 3 seconds between them, after a full second of warning. Tony's guards fire bursts of 3 with 1.5 to 2.5 seconds between, after about 0.3 seconds. Those numbers stay for the last run, so the soldiers feel worse than the yard. The first guard still never fires.

The quay stays open, with no cover added. The chasing soldiers, the alarm clock and the light's own speed and width stay as they are.

## What Jordan would be deciding
- **A harsher light at the end.** The approved sheet covers the normal lights. This light calls every goblin at once, adds one more, and puts them in front of the ladder.
- **How sprint is limited.** Jordan's Nov 28 rule says it is limited, but not how. Without a limit, change 3 would hurt a careful player more than a sprinter, because a sprinter is out of sight sooner.
- **Whether guards shoot at Wren and Lu.** Jordan decided on Dec 1 that guards can spot the crew you aren't controlling. The docks have a rule of Claude's that they can't. One way to keep both: they can spot Wren and Lu and raise the alarm, but in the yards they fire only at the character you play. Lu can't move at the box, so the guard called there should never fire.

## What it does to each player
Health lost out of 100, simulated. The range is for a moving player being hit a fifth as often as a still one, up to just as often. That number is a guess, and it matters most.

| Part | Player | Now | Proposed |
|---|---|---|---|
| First yard | Rushing | 0 | 6 to 9 |
| | Average | 0 | 0 to 1 |
| | Careful | 0 | 0 |
| Second yard | Rushing | 0 | 4 to 28 |
| | Average | 0 | 5 to 34 |
| | Careful | 0 | 8 to 52 |
| Quay, ignoring the light | Rushing | 0 | 17 to 76 |
| | Average | 0 | 48 to 90 |
| Quay, waiting for the beam to leave | Average | 0 | 0 |
| | Careful, pulls the switch too | 13 | 0 |
| Dark rows | Rushing | 7 to 39 | 7 to 45 |
| | Average | 84 | 36 |
| | Careful | 52 | 24 |

- These are averages. In the first yard most rushing runs lose nothing, and about 1 in 4 or 5 loses a third, mostly from standing at Lu's box in the open.
- Ignoring the light, a rushing player goes down in 0 to 28% of runs and an average one in 12 to 62%. Stopping in the beam to shoot back put our careful player down every time.
- The careful player in the second yard may be clumsier than a person. That is a guess.

## Weak spots
- **Reading the light may make the quay too easy.** One short wait at the corner brings the loss to nothing. If it plays that way, make the sweep faster before adding anything.
- **The dark rows get easier for a player who stops to fight**, because the two goblins no longer stand close together. They become the middle choice: safer than ignoring the light, worse than reading it.
- **Wren and Lu soak up bullets.** Guards fire at the nearest crew member, and the crew run behind you. If they could only hit the played character, a rushing player on the quay would lose about 75 instead of 41, and the dark rows would be worse than they are today.
- **Hurt from the yard may carry into the last run.** We found nothing that gives health back except a revive. The last run should probably start at full health.

## How sure we are
- **Read from our Blueprints and Tony's notes:** speeds, sight, timers, bursts, who gets called and where they go. Damage per hit is worked out from those notes. Whether the docks guards are armed is not confirmed.
- **Measured in Unreal, Dec 24:** a scripted sprinter reached the ladder unhurt on both ways, with the nearest soldier about 20 m behind. The gunner's rounds took about 2.5 health each at 26 m, against 3.3 in our model.
- **Simulated:** everything in the table. The yards are our guard logic replayed outside Unreal, 12 runs for each kind of player, with firing added afterwards. So guards don't yet move differently once they fire. The last run is a simpler model, 60 runs each, set so the nearest soldier comes about 20 m close, as measured. Bodies don't bump into each other in it, so the goblins' block is only gunfire so far.
- **Guesses:** how the three players behave, how long a fight takes, how often a moving player is hit, and how long it takes to find Lu's panel (3 to 7 seconds).

A small firing range for Unreal, `DocksRange.zip`, measures how often guards hit somebody standing, crouching, jogging, sprinting and running away. It hasn't run. It makes its own test level and touches nothing else.

## If Jordan says yes
Each change goes in its own test level first, by the thread that owns the part, and into the docks only after Jordan has played it. Files: `/mnt/project-files/docks-difficulty/`.

A separate review went over this page on Dec 25 before it was shown. Its ten findings are worked in above.
