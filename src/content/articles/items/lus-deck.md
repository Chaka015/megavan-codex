---
title: "Lu's deck and goggles"
type: "item"
canon: "Canon"
summary: "Lu's bent deck, rebuilt from a Chordling CL-7 kids' music toy, and the home-made hyperjack goggles that plug into it. Design approved by Jordan on Dec 22."
aliases: ["Lu's deck", "Lu's cyberdeck", "Lu's goggles", "Hyperjack goggles"]
tags: ["prologue", "props", "hacking", "tech"]
fields: {"kind": "Bent deck and hyperjack goggles", "size": "Deck 18 x 34 x 4 cm, plus the aerial", "owner": "Lu"}
related: ["Lu", "Bent decks", "Hyperjacking", "Hacking", "Prologue: the docks"]
source: "Jordan, Dec 22 2026 (the design)."
decisions: [{"date": "2026-12-22", "text": "The clean deck and its goggles approved, with the other props waiting that evening.", "quote": "all approved"}, {"date": "2026-12-22", "text": "The deck has to be cleaner, and it needs its glasses.", "quote": "Lush deck is overtly dirty and is missing glasses no?"}, {"date": "2026-12-22", "text": "Lu's deck takes the form of the Chordling, our own toy, with real wear on it.", "quote": "model the cyberdeck off our chordling device"}]
gallery:
  - src: /images/lus-deck/lus-deck-sheet.jpg
    caption: "Design sheet: the deck and goggles on a bench, the deck's face and side, both sides of the goggles, the keys, the BEND jack and the goggles' plug"
    kind: sheet
    status: Approved
    date: 2026-12-22
    source: "Project files, prologue-props/lu-deck/lu-deck-and-goggles-sheet.jpg (drawn by Claude's own renderer)"
  - src: /images/lus-deck/lus-deck-model.jpg
    caption: "The Blender game models: the deck, its moving parts, and the goggles with their cord and plug"
    kind: model
    status: Working
    date: 2026-12-23
    source: "Project files, prologue-props/lu-deck/lu-deck-model-sheet.jpg"
---
## What it is
A Chordling CL-7, a kids' music toy, that Lu has rebuilt into a deck. The screen, four knobs, keys, joystick and Lumarite cell are the toy's own. Lu added the BEND jack, the clip leads that come out by the carry handle, and the aerial. It is used but looked after: slightly yellowed plastic, rubbed keys, a few scratches.

## The goggles
The hacker goggles approved on Dec 13: black welding goggles with cut prism lenses, a beige project box on one side, ribbon cable, tape and hot glue. A blue wireframe in the lenses means Lu is [[Hyperjacking]]. The lenses are dark the rest of the time.

The coiled cord runs from the project box to a plug that fits the slot in the deck's side.

## The game models
Built in Blender from the approved sheet: about 88,000 triangles for the deck and 49,000 for the goggles. The four knobs, joystick, keys and screen are separate parts, so they can move or change. The screen has its own picture, which can be swapped.

**Performance:** deck 88,374 triangles, goggles 48,910, cord 22,908, clip leads 7,872, plug 3,492. Nanite is on. All 31 textures are 2K or smaller in play. Seen close up with everything loaded, the deck measured 51.3 MB and the goggles 36.6 MB, about 88 MB together (Unreal, Dec 22). The 4K versions stay in the files for cinematic close-ups.

**In Unreal (Dec 22):** 59 assets in `/Game/Megavan/Props/Prologue/LuDeck`. The Art Director passed both. Nothing is placed in a level. How the goggles sit on Lu, and how Lu uses the deck, come later.

**Files:** project files, prologue-props/lu-deck/ (Blender file, and the Unreal import package with a README). How the goggles sit on Lu, and the deck in Lu's hands, are character work, so those are Tony's.
