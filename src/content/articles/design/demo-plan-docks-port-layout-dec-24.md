---
title: "Demo plan: Docks port layout (Dec 24)"
type: "gdd"
canon: "Canon"
summary: "The docks laid out as a working port: a five-bay freight shed with our truck in bay 4, an inner fence with a gate only Lu can open, moving searchlights, patrols and cameras. Approved by Jordan, and placed in the level on Dec 24."
tags: ["design", "prologue", "docks"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 345, "updated": "2026-12-24"}
related: ["Prologue story", "Demo plan: Beat map", "Demo plan: Docks stealth and hacking (Dec 23)", "Demo plan: Docks cranes (Dec 23)", "Docks kit build"]
source: "Jordan's notes of Dec 23, 2026 and approval of Dec 24, 2026 in the thread \"Redesign the docks as a real port\""
decisions:
  - date: 2026-12-24
    text: "Place the new docks layout in the level, with Claude's three additions: the quiet walk in from the seaplane to Gate 1, orc workers in the yard who run to a phone and report you if you point a gun at them, and our truck's doors starting shut with the seal tape already cut."
    quote: "Place it, with my additions (picked on a card)"
  - date: 2026-12-24
    text: "Approved the docks layout as shown in the four pictures: the port plan, the security plan, the freight shed and the approach behind the truck. The freight shed, trailers and truck gate get built in Blender. Nothing goes in the level without asking Jordan again."
    quote: "Yes (to \"Is this the docks layout you want?\")"
  - date: 2026-12-23
    text: "The docks should be modelled on a real working port, and a truck loading area should be at least four bays wide."
    quote: "this should be modeled after a typical operational docks setup to an extent. any truck docking area should be 4 wide at least i'd figure... a solo one feels very strange."
  - date: 2026-12-23
    text: "The truck pulls one trailer, tight behind the cab."
    quote: "the truck should have only one trailer on it and it should be pressed up against the cab - like a normal truck."
  - date: 2026-12-23
    text: "The docks need moving spotlights with corners to hide in, gates only Lu can get the crew past, patrol guards who can be killed or knocked out, and cameras Lu can zap or anyone can shoot, which is loud without a silencer. Nobody climbs the cranes."
    quote: "i'd like spotlights searching/moving. we need to find corners to hide in."
gallery:
  - src: /images/demo-plan-docks-port-layout-dec-24/port-plan-2.jpg
    caption: "The port plan with the trailers' doors shut. Replaces the first one."
    kind: "map"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-kit/port-layout/"
  - src: /images/demo-plan-docks-port-layout-dec-24/security-plan-2.jpg
    caption: "The security plan with the orc workers. Replaces the first one."
    kind: "map"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-kit/port-layout/"
  - src: /images/demo-plan-docks-port-layout-dec-24/walk-in.jpg
    caption: "The walk in, from the seaplane to Gate 1."
    kind: "map"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-kit/port-layout/"
  - src: /images/demo-plan-docks-port-layout-dec-24/port-plan.jpg
    caption: "The docks as a working port. Play runs right to left."
    kind: "map"
    status: "Superseded"
    date: 2026-12-24
    source: "project-files/docks-kit/port-layout/"
  - src: /images/demo-plan-docks-port-layout-dec-24/security-plan.jpg
    caption: "Searchlights, cameras, patrols and Lu's gate between Gate 1 and Gate 2."
    kind: "map"
    status: "Superseded"
    date: 2026-12-24
    source: "project-files/docks-kit/port-layout/"
  - src: /images/demo-plan-docks-port-layout-dec-24/freight-shed.jpg
    caption: "The freight shed: five bays, our truck in bay 4, bay 3 empty."
    kind: "concept"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-kit/port-layout/"
  - src: /images/demo-plan-docks-port-layout-dec-24/coming-up-behind-the-truck.jpg
    caption: "What the crew sees first: the back of the truck, from behind the shed."
    kind: "concept"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-kit/port-layout/"
---
This is where things stand in the yard. How stealth and hacking play is on [[Demo plan: Docks stealth and hacking (Dec 23)]]. The story is on [[Prologue story]]. This layout replaces the maps on the Dec 22 and Dec 23 route pages.

## The truck area

- An open-sided shed with a roof and a raised dock, five bays wide. Our truck is in bay 4. Bay 3 is empty, with a chain across.
- The crew comes up on the **back** of the truck, by the steps behind bay 4. They never walk the lane in front of it, because that is where the soldiers will be standing.
- The dock floor is level with the trailer floor, so they walk straight in.
- A sliding truck gate closes the lane about 60 m in front of the cab.

## Security between the gates

| What | Where (metres: along the quay, inland) | What the player does |
|---|---|---|
| Two searchlights on the first crane | (56, 28) and (65, 11) | Moves when they swing away, hides in the dark corners |
| Third searchlight on the far crane | On crane C, at -114 along the quay | Wakes after the alarm |
| Lu's gate, in a new inner fence | (67 to 77, 52) | Lu hacks from camera to camera to the motor while the others cover him |
| Four cameras | (77, 48) (64, 52) (19, 57) (19, 30) | Lu freezes them, or someone shoots them |
| Two patrols | (80 to 100, 30 to 36) and (22 to 35, 54 to 62) | Slips past, knocks out or kills |
| The guard Wren shoots | (48, 54), shot from (78, 40) | Plays as Wren |
| A dwarf guard | (25, 52), facing east | Goes round behind |

Exact positions, paths and hiding corners are in `project-files/docks-kit/port-layout/scripts/plan7.json`, with small corrections in `project-files/docks-kit/placement/port-dec24/` (the shed stands 1 m nearer the water). They pass an offline check of paths and sight lines against the Dec 24 level export. The layout is placed in Unreal; the guards, cameras and spotlights are not in yet, so none of the stealth has been played there.

## The walk in

From the seaplane landing, west along the road, through the truck lot to Gate 1. It is about 190 m, or two quiet minutes. One lit Pac post is on the way, across the road, and Gabe cuts into the truck lot before it. A second Pac post is taken out, because its guard would see the crew.

## Orc workers

Three work in the yard. They are not fighters. If you point a gun at one, they run to a phone and report you.

## Our truck

All the trailers start with their doors shut. Bay 4's seal tape is already cut, so the crew can tell which one it is without seeing the cargo.

## Vehicles

Jordan agreed on Dec 23 that the patrol rover, a Salish Star van and both finished trucks belong at the docks. They were placed with the layout on Dec 24.

## Added since, not approved

These came after the pictures Jordan approved. They are Claude's proposals:

- Orc dock workers inside the yard who run to a phone and report you if you point a gun.
- Bay 4's doors start shut with the tape sliced, so the cargo stays a surprise.
- The walk from the seaplane: through the truck lot to Gate 1, about 190 m and two minutes.
- Clearing the truck at the exit is what opens the gate that lets the soldiers in.
