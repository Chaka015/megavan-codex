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
decisions: [{"date": "2026-12-25", "text": "Mistakes in the docks should hurt but rarely kill: a careless player reaches the boat badly hurt and a careful one does fine. The three changes on this page may be tried in grey test levels. Nothing goes in the docks until Jordan has played it.", "quote": "Mistakes hurt, rarely kill"}]
gallery: [{"src": "/images/demo-plan-docks-difficulty-dec-25/curve.jpg", "caption": "Health lost in each part, as built and planned and as proposed, and what changes in the last run. Simulated.", "kind": "map", "status": "Exploration", "date": "2026-12-25", "source": "/mnt/project-files/docks-difficulty/"}]
---
The docks were built part by part, and nobody had looked at them as one curve. **On Dec 25 Jordan chose how it should feel: "Mistakes hurt, rarely kill."** The three changes below may now be tried in grey test levels. Their numbers are still proposals, and nothing goes in the docks until Jordan has played it. The approved stealth rules sheet stands as it is.

## What we found
- **Being seen in the yards costs nothing.** A guard who is sure of you only prints "He would shoot", and none of the guards placed in the docks is armed. Jordan's rule since Nov 25 is that guards fire when they see the player.
- **The boss light can't stop a runner.** When it locks on, the goblins run to where you were at that moment. A sprinting player is past them before they arrive. The player sprints at 5.5 m/s and guards run at 3.4.
- **Lu is almost always caught at the box.** A guard is called one second after Lu clips on and arrives 10 to 15 seconds later. The hack takes longer than that.

## The curve we want
| Part | Its job | What a mistake costs |
|---|---|---|
| First guard | Teach: watch, wait, pass or knock out | Nothing. He never raises the alarm or fires |
| First yard | Warn | The alarm, and a hit if you stand in the open |
| Lu's box | Protect somebody | Lu is pulled off, and the pieces caught so far stay |
| Second yard | Hurt | About a tenth to a quarter of your health |
| Last run | Test | Run through the light without reading it and you lose about half your health. Stop in it and you go down |

## The three changes, in this order
1. **When the boss light locks on, the goblins block the way to the ladder instead of chasing.**
   - The beam waits on the quay corner as you come down, at most 4 seconds, then sweeps away. Watch it go and follow it, or walk into it.
   - Goblin Two waits by the dark row nearest the ladder. One more goblin stands out of sight between the stacks.
   - On a lock they run to spots beside the way to the ladder and face you. They must leave a gap to get past.
2. **The guard called to Lu's box arrives about 31 seconds after the first jump into a panel**, and up to 6 seconds sooner after a second wrong press. He never sets off before 6 seconds. This replaces our first idea, setting off after 6 seconds: a guard on his round can be so close that Lu was caught 10 seconds in.
   - **Measured in Unreal on Dec 25**, in the hacking test level with a simulated player. All 4 clean hacks opened the gate, in 13 to 16 seconds. With two wrong presses 3 of 4 opened it, in 16 to 21 seconds, and one was caught at 31. Doing nothing got Lu pulled off at 32.5 seconds, 3 times out of 3.
   - A real player will be slower than the script, so the number stays until Jordan has played it. Details: [[Docks stealth test build]].
3. **Yard guards are armed and fire once they are sure of you, but only together with a limit on sprint.** Bursts of 2 with 2 to 3 seconds between them, after a full second of warning. Tony's guards fire bursts of 3 with 1.5 to 2.5 seconds between, after about 0.3 seconds. Those numbers stay for the last run, so the soldiers feel worse than the yard. The first guard still never fires.

The quay stays open, with no cover added. The chasing soldiers, the alarm clock and the light's own speed and width stay as they are.

## A smaller version of change 1, tried in Unreal
"Build the boat getaway in grey" tried the smallest step on Dec 25, in the grey test level only. When the light locks on, one goblin runs to a spot beside the way to the ladder and the other chases as before. There is no third goblin and no beam waiting at the corner. Keys were simulated.

| Player on the quay | Runs | Health lost |
|---|---|---|
| Sprinter, caught early | 4 | 15 on average, 30 at worst |
| Sprinter, caught near the end | 4 | 0 |
| Jogger, caught | 3 | 0 |

Before this, the light locked on in 6 of 8 sprints and cost nothing. So sending a goblin ahead works, but one is still gentle. The simulator said 21 for the first row and about 25 for the jogger, so it may run high, and the proposed numbers below may too.

### The next two steps, measured in Unreal on Dec 25
Still one goblin by the ladder. 56 runs with simulated keys, nobody went down. Average health lost of 100, worst run in brackets.

| Player on the last run | Beam waits 4 s at the corner | And the goblin fires bursts of 4, 1 to 1.8 s apart |
|---|---|---|
| Sprints, ignores the light | 6 (10) | 18 (30) |
| Jogs, ignores the light | 0 (0) | 1 (10) |
| Sprints, pulls the switch | 8 (10) | 8 (20) |
| Waits for the beam to leave | 0 | 0 |
| Takes the dark rows | 3 (10) | 5 (10) |

- **This is well under the target of about half your health.** The simulator expected 22 to 40 for the players who ignore the light, so the quay and dark row numbers in the simulated table below are too high.
- **Why:** the goblin hit a sprinter coming towards him with 19 of 108 rounds, about 18 in 100. The simulator had counted that nearly like standing still. He also sees only 16 m, so he fires for just the last 3 seconds or so.

### Where the last run stands now
The next version is saved in the grey test level. The beam waits 7 seconds at the corner, the goblin starts closer to the ladder, and he sees 40 m while the light is locked on you, then 16 m again. Still one goblin. 56 runs in Unreal with simulated keys, nobody went down.

| Player on the last run | Saved version | A harder step, not saved |
|---|---|---|
| Sprints, ignores the light | 26 (40) | 15 (40) |
| Jogs, ignores the light | 35 (50) | 39 (80) |
| Sprints, pulls the switch | 20 (40) | 18 (40) |
| Waits for the beam to leave | 0 | 0 |
| Takes the dark rows | 8 (10) | 3 (10) |

Ignoring the light now costs about a quarter to a third of your health, a little under the target of half, and waiting for it costs nothing. The harder step wasn't clearly harder, so it stays here until Jordan has played it. Not tested in Unreal: how fast the goblin loses sight of you after you step out of the light.

## Still open for Jordan
- **How the harsher light plays.** Trying it in the test level is approved. The approved sheet covers the normal lights. This light calls every goblin at once, adds one more, and puts them in front of the ladder.
- **How sprint is limited.** Jordan's Nov 28 rule says it is limited, but not how. Without a limit, change 3 would hurt a careful player more than a sprinter, because a sprinter is out of sight sooner.
- **Whether guards shoot at Wren and Lu.** Jordan decided on Dec 1 that guards can spot the crew you aren't controlling. The docks have a rule of Claude's that they can't. One way to keep both: they can spot Wren and Lu and raise the alarm, but in the yards they fire only at the character you play. Lu can't move at the box, so the guard called there should never fire.

## What it does to each player
Health lost out of 100, simulated with the hit rates measured in Unreal on Dec 25. In brackets: if all running counted as running across the guard's view, up to all of it counting as standing still.

| Part | Player | Now | Proposed |
|---|---|---|---|
| First yard | Rushing | 0 | 4 (4 to 5) |
| | Average | 0 | 1 (0 to 1) |
| | Careful | 0 | 0 |
| Second yard | Rushing | 0 | 10 (2 to 11) |
| | Average | 0 | 13 (2 to 14) |
| | Careful | 0 | 16 (5 to 24) |
| Quay, ignoring the light | Rushing | 0 | 47 (9 to 51) |
| | Average | 0 | 56 (36 to 66) |
| Quay, waiting for the beam to leave | Average | 0 | 0 |
| | Careful, pulls the switch too | 13 | 0 |
| Dark rows | Rushing | 5 (2 to 14) | 22 (5 to 26) |
| | Average | 39 | 26 |
| | Careful | 25 | 20 |

- These are averages. In the first yard most rushing runs lose nothing, and about 1 in 5 loses a fifth, mostly from standing at Lu's box in the open.
- Ignoring the light hurts but doesn't put a player down who starts at full health. Added up over all of the docks, a rushing or average player who ignores the light loses about 60 to 70, and a careful one about 16. If that plays too soft, let the goblins by the ladder fire bursts of 4 with 1 to 1.8 seconds between. A rushing player then loses about 67, and an average one goes down in about 1 run in 4. Stopping in the beam to shoot back put our careful player down every time.
- The careful player in the second yard loses the most and may be clumsier than a person. That is a guess.

## Weak spots
- **Reading the light may make the quay too easy.** One short wait at the corner brings the loss to nothing. If it plays that way, make the sweep faster before adding anything.
- **The dark rows get easier for a player who stops to fight**, because the two goblins no longer stand close together. They become the middle choice: safer than ignoring the light, worse than reading it.
- **Wren and Lu soak up bullets.** Guards fire at the nearest crew member, and the crew run behind you. If they could only hit the played character, a rushing player on the quay would lose about 72 instead of 47, and the dark rows would be worse than they are today.
- **Hurt from the yard carries into the last run.** Health doesn't come back by itself: 25 seconds after being hit it hadn't moved. Whether the last run starts at full health is open.

## How sure we are
- **Read from our Blueprints and Tony's notes:** speeds, sight, timers, bursts, who gets called and where they go.
- **Measured in Unreal, Dec 24:** a scripted sprinter reached the ladder unhurt on both ways, with the nearest soldier about 20 m behind. The gunner's rounds took about 2.5 health each at 26 m.
- **Measured in Unreal, Dec 25**, on a firing range with one of Tony's guards. Every hit costs 10 health. The 10 m row has only 40 to 80 rounds, so it is rough.

| Distance | Standing | Crouching | Running across |
|---|---|---|---|
| 10 m | 78% hit | 20% | 14% |
| 20 m | 41% | 29% | 28% |
| 28 m | 30% | 14% | 24% |

Jogging and sprinting were hit about equally, so speed itself doesn't protect. Sprinting straight away from the guard was hit 40% of the time, like standing still. A second test, "Make the docks guards fight back", had few moving rounds and hit more of them at 8 to 10 m: 8 of 13.

- **Simulated:** everything in the table. The yards are our guard logic replayed outside Unreal, 12 runs for each kind of player, with firing added afterwards. So guards don't yet move differently once they fire. The last run is a simpler model, 60 runs each, set so the nearest soldier comes about 20 m close, as measured. Bodies don't bump into each other in it, so the goblins' block is only gunfire so far.
- **Guesses:** how the three players behave, how long a fight takes, how often they're hit closer than 10 m, and how long it takes to find Lu's panel (3 to 7 seconds).

## What happens next
Each change goes in its own test level first, by the thread that owns the part, and into the docks only after Jordan has played it. Files: `/mnt/project-files/docks-difficulty/`.

A separate review went over this page on Dec 25 before it was shown. Its ten findings are worked in above.
