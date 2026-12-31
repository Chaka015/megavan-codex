---
title: "Demo plan: The generator before Gate 2"
type: "gdd"
canon: "Proposed"
summary: "A distraction for the empty stretch before Gate 2: break a generator, freeze the camera on a still picture, and run past behind the guards' backs. The idea and the generator's spot are Jordan's; the rest of the layout and the numbers are Claude's. Playable in the browser."
aliases: ["Generator scene", "Camera still", "Freeze the camera"]
tags: ["design", "prologue", "docks"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 345, "updated": "2026-12-31"}
related: ["Hacking", "Demo plan: Docks stealth and hacking (Dec 23)", "Moving the docks test work into the docks"]
source: "Jordan's Dec 31, 2026 message after playing the access box page; layout and numbers by Claude"
decisions: [{"date": "2026-12-31", "text": "Lu can snap a picture from a camera and freeze the camera on it. It is a limited-time tool for a camera the crew can't get around, because switching one off is too suspicious. Security picks up on it after about a minute.", "quote": "I like the idea of snapping a picture from the camera and freezing that picture in there, and that being like something that security will pick up on after 1 minute. ... deactivating a camera is too suspicious."}, {"date": "2026-12-31", "text": "Breaking a machine, such as a generator that runs a section's lights, makes a distraction. It can be hacked or sniped. Everybody goes to look at it while the crew runs past behind them, with the camera frozen. Where it fits in the docks is to be proposed.", "quote": "by hacking equipment or sniping the equipment, it stops working, and then everybody starts to try to figure out what the problem with it is ... you're running by the backs of everybody who's trying to figure out why the generator isn't working."}, {"date": "2026-12-31", "text": "The generator scene works. Make it a larger set piece: more space between the camera and the generator, with the generator deeper into the aisle, where Jordan pinned it on the map. The crew is surprised when they come across it, and Lu knows how to solve it and steps up.", "quote": "I think it works really well. ... I think we could visually make this a larger set piece ... have the generator moved further back. So it's deeper into the aisle. ... they should be surprised by it, but Lou knows how to solve it and jumps up."}]
gallery: [{"src": "/images/docks-generator-scene/layout-2.jpg", "caption": "Version 2: the generator deep in the aisle at the crane's foot, on Jordan's pin.", "kind": "concept", "status": "Exploration", "date": "2026-12-31", "source": "/mnt/project-files/docks-stealth/access-box/generator/"}, {"src": "/images/docks-generator-scene/reveal.jpg", "caption": "From the playable page, version 2: what the crew sees round the corner.", "kind": "concept", "status": "Exploration", "date": "2026-12-31", "source": "/mnt/project-files/docks-stealth/access-box/generator/"}, {"src": "/images/docks-generator-scene/layout.jpg", "caption": "Version 1, replaced: the layout Jordan pinned.", "kind": "concept", "status": "Exploration", "date": "2026-12-31", "source": "/mnt/project-files/docks-stealth/access-box/generator/"}, {"src": "/images/docks-generator-scene/past-their-backs.jpg", "caption": "Version 1: running past while the workers look at the dead generator.", "kind": "concept", "status": "Exploration", "date": "2026-12-31", "source": "/mnt/project-files/docks-stealth/access-box/generator/"}]
---
**Jordan's idea (Dec 31).** A section of the docks runs off a generator: extra spotlights, perhaps some construction. Hack it or snipe it, and everybody goes to work out what's wrong. A camera still watches the way through, and switching it off would be too suspicious, so Lu freezes it on a still picture. The crew runs past behind everyone's backs. Security notices the still after about a minute.

**Jordan played it (Dec 31, 3:38 PM Vancouver): "I think it works really well."** Then: the band is too narrow, make it "a larger set piece", with more space between the camera and the generator and the generator "deeper into the aisle" (pinned on the map), and "when our characters come across this, they should be surprised by it, but Lou knows how to solve it and jumps up".

**The details below are our proposal**, and nothing of it is in Unreal. Version 2 is playable: [Lu's access box](https://claude.ai/artifact/TXfPnVVARpJuZhoBjicu9T), the part that opens first (Jordan's own link). Map: `docks-stealth/access-box/generator/before-gate-2-layout-2.jpg`.

## Where it goes
The stretch from the end of the lane to Gate 2, and the whole aisle between the containers and the parked truck, up to the foot of rail crane A. Nothing happens there today ([[Demo plan: Docks size and pacing (Dec 26)]]). It ends before Ray's scene at Gate 2.

The crane is what they are mending, so its lights hang on the generator too. When the generator dies, the crane and every work light go dark together.

| What | Yard position (s, d), cm |
|---|---|
| Generator, Jordan's pin | (3990, 3030), 21 m from Camera Four |
| Its mast of lamps, about 7.6 m high | on the generator |
| Dug-up rail | s 2300 to 3800, d 2820 |
| Access box | (2920, 4400) |
| Where the crew stops, surprised | about (2450, 4510) |

What it needs in the docks, agreed with the docks layout thread (measured on the Dec 24 actor list, so check in the editor):

- **The yard tractor moves.** `MV_YardTractor_02` stands on Jordan's spot. New place: the inland lane between the stacks, yard (4700, 7080), yaw 25, with its grey stand-in parts.
- **The generator that is there already is the one to move** (`DP_Cover_Generator_002`, now at the near end of the repair), so there is only ever one to break. The place it leaves may need another cover piece.
- **The pit starts at about s 2700** in the docks, not 2300 as on the map, so the planned main route at s 2590 stays free and no goal marker or walk has to move.
- **The navigation is stored**, so it has to be rebuilt after the tractor moves and the pit goes in.
- Work lights, one more worker and two guards are new; two of the workers stand there already. Crane lights belong to the cranes thread.
- The dwarf guard's post is about 7 m behind where the crew stops, so he has to be dealt with first, or they whisper.

## How it plays
1. The crew rounds the corner and stops: the whole lane is lit, right up the crane. Lu sees that it all hangs on one generator and steps up. The player takes over as Lu. The three lines on the page are placeholders.
2. Lu plugs into the access box and sees the board.
3. From Camera Four he snaps a still. Security now watches that picture.
4. He finds the generator through the camera and overloads it, or Wren shoots the lamps on its mast. She can see those over the truck from the corner; the generator itself is hidden.
5. The crane and the work lights die. Three workers and two guards walk about 15 metres in to look at it.
6. The crew runs across the camera's view, behind their backs, to Gate 2.

| Number to tune | On the page |
|---|---|
| The still lasts | 60 s, then security looks at that camera |
| The generator stays down, once overloaded | 40 s |
| The generator stays down, once shot | 20 s |

In scripted runs of version 2, walking straight through is caught by the camera, and so is breaking the generator without the still. Doing both gets through with about 26 seconds left on the generator, or 7 after Wren's shot.

## Open
Whether version 2 is big enough. Jordan has been asked.
