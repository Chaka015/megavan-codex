---
title: "The injector container"
type: "item"
canon: "Canon"
summary: "The one Pacific Crown box in the yard the crew is looking for. The tell is a security sticker across the doors that has been slit. Inside are the dose injectors and the island manifest. Look approved by Jordan on Dec 22."
aliases: ["Security sticker", "Slit security sticker", "The tell", "Island manifest", "Pacific Crown container"]
tags: ["prologue", "props", "dragons", "docks"]
fields: {"kind": "Shipping container, 20 ft", "location": "North quay, the Pac docks", "number": "PCCU 318452 7 (proposed)"}
related: ["The container", "Prologue: the docks", "Dose injectors", "Pacific Crown", "Ray Drake"]
source: "Jordan, Dec 22 2026 (the design and the tell); Prologue Story section 7 (the scene)."
decisions: [{"date": "2026-12-22", "text": "The slit security sticker is the tell: it marks the container the crew is looking for.", "quote": "make a story note for this slit security sticker. For it is a tell that is the case that our team is looking for. That's the tell."}, {"date": "2026-12-22", "text": "The open case is the top one on the middle stack, never on the ground.", "quote": "it should just be like they open the case in the middle on top. It shouldn't be on the ground."}, {"date": "2026-12-22", "text": "Container dressing and manifest approved from the mockup sheet.", "quote": "I love the the manifest inside the door is great. Approved on everything"}, {"date": "2026-12-22", "text": "One vertical strap per stack holds the cases tight. The crew cuts one strap and pulls out one case.", "quote": "it should go vertically, one per row, to tightly hold all in place. once our guys get to this and open it, they'll cut one strap and pull out one of the cases."}, {"date": "2026-12-22", "text": "Every stack is the same height: seven cases, 42 in all. The case labels are each damaged differently. Container model and straps approved with those changes.", "quote": "it doesn't make any logical sense for the middle row to be a different height than the two on the side ... all of them will have the same amount ... we're going to need a variety of textures over that sticker to make it look messed up in a variety ... with that, I approve"}]
gallery:
  - src: /images/injector-container/container-model-sheet.jpg
    caption: "The game model: straps on, strap cut and case open, the injectors, and the damaged labels"
    kind: model
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/story-container/ (Blender previews)"
  - src: /images/injector-container/open-case-model.jpg
    caption: "The open case on top of the middle stack"
    kind: model
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/story-container/ (Blender previews)"
  - src: /images/injector-container/container-sheet.jpg
    caption: "Design sheet (before the stacks were evened up and strapped one by one): the open container, the manifest, the slit sticker and the doors shut"
    kind: sheet
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/container-manifest/ (drawn by Claude's own renderer)"
  - src: /images/injector-container/container-open-night.jpg
    caption: "What the crew sees. Earlier version with uneven stacks and one strap; the model pictures are current"
    kind: concept
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/container-manifest/ (drawn by Claude's own renderer)"
  - src: /images/injector-container/slit-security-sticker.jpg
    caption: "The tell: the security sticker, already slit"
    kind: concept
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/container-manifest/ (drawn by Claude's own renderer)"
  - src: /images/injector-container/doors-shut.jpg
    caption: "Doors shut, as the crew finds it"
    kind: concept
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/container-manifest/ (drawn by Claude's own renderer)"
  - src: /images/injector-container/island-manifest.jpg
    caption: "The manifest Lu pulls off the door. The island name is a placeholder"
    kind: concept
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/container-manifest/ (drawn by Claude's own renderer)"
---
## The tell
A yellow security sticker is stuck across the gap between the doors, and it has already been slit when the crew arrives. That is how they know this is their container out of a yard full of Pacific Crown boxes. The player should be able to spot it too.

**Who slit it (Jordan, Dec 23):** [[Duff]], the inside man, to check the shipment was in there. The crew never finds that out. The container is now on a truck at an open-air loading dock, and the cut tape is why they look inside. See [[Prologue story]].

## The design (approved Dec 22)
- **Outside:** the approved charcoal Pacific Crown paint, the same box as the rest of the yard. Only the sticker is different.
- **Doors:** the locking bar is straight when the crew finds it and bowed outward once [[Ray Drake]] has wrenched it open.
- **Cargo:** 42 plain cases of "medical supplies" in three stacks, all seven high and two rows deep. Each stack is held tight by its own vertical orange strap from floor to floor, and the crew cuts the middle one to get a case out. The case they open is the top one on the middle stack, at about chest height. It is the only thing glowing. See [[Dose injectors]].
- **Labels:** every case has its own numbered label, 01 to 42, torn, stained, scuffed or half gone in its own way. The older mockup pictures below show uneven stacks and one strap across; the model pictures are current.
- **Manifest:** a yellow carbon copy on a clipboard, inside the right door. Lu's blue pen circles where the box came from. The seal number on it matches the sticker.

## Placeholders
"Lantern Island", the container number and the seal number are Claude's proposals. The real island is still to be named.

## Size code
The size code on a 20 ft box is 2210, on the doors and the sides. The box numbers made for the yard, the ship and this container already use it. Only the first door art (T_LiveryDoor_*) said 22G1, a newer style of code; the door pictures on this page were corrected on Dec 23. Don't use the T_LiveryDoor_* files; the T_LiveryDoorNN_* and T_LiveryDoorCrop_* files, with numbers from T_ContainerNumbers_*, replace them.

## Files
Full-size pictures are in the project files under prologue-props/container-manifest/. The container model, with doors that open and whole and cut straps, is in prologue-props/story-container/. The sticker, cases and manifest are in Unreal under /Game/Megavan/Props/Prologue. The container itself is in /Game/Megavan/Props/Prologue/StoryContainer and stands in the docks level (LVL_MV_Prologue_Docks) at (17474, 16652, 0), yaw 25, in place of the hidden stand-in.

**Lights (saved Dec 22):** a jade glow from the open case (3 cd) and one quay lamp nearby (30 cd). The case labels and the injectors' textures are set to stay loaded in full, about 26 MB, because Unreal was showing blurred copies.
