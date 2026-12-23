---
title: "Dose injectors"
type: "item"
canon: "Canon"
summary: "The glowing injectors the crew finds in the Pacific Crown container, each marked with the dragon syndicate's claw. Their look and their case were approved by Jordan on Dec 22."
aliases: ["Dose injector", "Injector case"]
tags: ["prologue", "props", "dragons"]
fields: {"kind": "Drug injector and its shipping case", "size": "Injector 20 cm long; case 70 x 45 x 21 cm, 24 injectors"}
related: ["The container", "The injector container", "Prologue: the docks", "Ray Drake"]
source: "Prologue Story section 7 (what they are); Jordan, Dec 22 2026 (the design)."
decisions: [{"date": "2026-12-22", "text": "The injector case and injector model (Blender) approved. Imported into Unreal later that day.", "quote": "case injectors are approved."}, {"date": "2026-12-22", "text": "Injector and injector case design approved from the mockup sheet. They can be modelled.", "quote": "love the containers. these are approved."}]
gallery:
  - src: /images/dose-injectors/injector-case-sheet.jpg
    caption: "Design sheet: the open case at night, the injector close up, in a hand for scale, and the case from the front and side"
    kind: sheet
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/injector-case/ (drawn by Claude's own renderer)"
  - src: /images/dose-injectors/case-open-night.jpg
    caption: "What Gabe sees when the lid comes up"
    kind: concept
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/injector-case/night.png"
  - src: /images/dose-injectors/injectors-close.jpg
    caption: "Every injector carries the claw mark on white enamel"
    kind: concept
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/injector-case/close.png"
  - src: /images/dose-injectors/injector-in-hand.jpg
    caption: "In a hand, for scale"
    kind: concept
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/injector-case/hand-scale.png"
---
## What they are
Cases of these fill the Pacific Crown container at the end of the prologue. Ray says they are what the dock workers have been fed so they can work longer, harder hours. A dragon mark inside a Pacific Crown box is how the crew learns the two are working together. See [[The container]].

## The design (approved Dec 22)
- **Injector:** 20 cm long and built thick, so it works in heavy gloves. Hi-vis orange pull-ring needle cap, glass dose chamber, a white enamel band with the claw mark in black, a dose lever, a coarse grip and a plunger.
- **Glow:** the dose is the only light. Pearl-white core with a jade edge, matching the locked container painting (pro.08).
- **Case:** worn black moulded shell with an aluminium rim, snap latches and grey foam, holding two rows of twelve.
- **Outside label:** plain cargo wording, MEDICAL SUPPLIES. The claw is only on the injectors inside, so opening the lid is the reveal.

## Files
The approved model (FBX, 2K textures, Blender file and a README) is in the project files under prologue-props/injector-case/model/. In Unreal it is in /Game/Megavan/Props/Prologue/InjectorCase. The 24 injectors in the opened container use a dose with more jade in it (`MI_Injector_Dose_Reveal`), because the plain pearl turned flat white at night.

Full-size pictures are in the project files under prologue-props/injector-case/, and the drawing code is in prologue-props/tools/.
