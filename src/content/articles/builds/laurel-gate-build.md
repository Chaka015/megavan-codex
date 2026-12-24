---
title: "Laurel Gate build"
type: "build"
canon: "Canon"
summary: "The elven gate tower on the James Bay side: pale stone legs, a full ring with a glass vault, iron crests, no skytrain station. Grey model built in Unreal Dec 9."
aliases: ["Harbour Gate build", "Elven gate build"]
tags: ["production", "victoria", "skyline", "elves"]
fields: {"area": "[[The Laurel Gate]]", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead; Art Director reviews", "updated": "2026-12-23"}
related: ["Victoria skyline build", "The Laurel Gate", "The elven houses"]
unreal: {"assets": ["/Game/Megavan/Environment/Victoria/Skyline/Gate"], "actors": ["HB_VSK_JB_Gate*"], "location": {"x": 65200, "y": -30500, "z": 0}}
decisions: [{"date": "2026-12-23", "text": "No vines on the Gate, less ornament, and one clear flow from the lower tower top up to the higher one.", "quote": "so i don't think the vines work. remove those - and it's a bit overly ornate. I like there being a distinct flow from the lower top to the higher top...."}, {"date": "2026-12-23", "text": "Final target paintings (Gemini, over our own drawing) come before any modelling.", "quote": "Let’s have Gemini do a paint over - we need target concept finals before taking these smaller steps forward."}, {"date": "2026-12-23", "text": "New shape: two curved towers of different heights holding the open ring. Shape only; no model is built before Jordan approves the detail drawing. Picked on a decision card."}, {"date": "2026-12-23", "text": "Smooth cream limestone for the Gate, and another pass on the shape so it is magnificent from afar.", "quote": "i Like A - but lets do another pass of an elven tower. i think this is a good step in the direction but it needs a revision for magnificance from afar"}, {"date": "2026-12-23", "text": "Gets the same night light and window setup as the Fairfield, Dunsmore Exchange and Block 7: light and windows only. Picked on a decision card."}, {"date": "2026-12-09", "text": "Gate grey model approved for the level.", "quote": "approved"}, {"date": "2026-12-09", "text": "Gate r3b approved: full ring, stone keel with gallery windows, iron crests, no station, the nine-arch plinth kept.", "quote": "Love them both"}, {"date": "2026-12-09", "text": "No skytrain station in the Gate (the elves wouldn't allow it); the Harbour Line ends at the pod towers. Replace the human-looking mid bridge with an elven connector, perhaps completing a circle; a subtle crowning finish at the top of the legs."}, {"date": "2026-12-09", "text": "The Gate is elven: option B revised, pale stone legs and vault, rounded arches, dark iron plant-stem mullions."}]
---
## Next: the two-tower Gate (Dec 23)
Jordan picked the cream limestone and the two-tower shape. The repainted target art without vines (Proposed) is with Jordan; nothing is modelled and today's Gate is still in the level.
- **Shape:** two curved stems of different heights hold the ring. About 240 m to the mast tip, under the 300 m Dunsmore clock, and about 205 m wide. It turns 27.8 degrees to face the pier.
- **Details (Proposed):** bare smooth stone with no vines or iron. One pale edge leaves the lower lantern, rolls over the ring and climbs to the higher lantern. Plain amber glass lanterns, a few small rounded windows, a plain arched door and one stair at each root.
- **Height (open):** the painting from the Otter deck came out about 310 m tall. The plan is still 240 m until Jordan picks.
- **Avoid:** level balconies (read as a minaret), crosses in window bars, and a blade or point centred on a ring with paired curves (reads as the Sikh Khanda).
- **Neighbours:** three low mid-layer blocks (20 to 30 m tall) sit under the new roots, near x 643 y -428, x 735 y -248 and x 593 y -375 in metres. Hide them, don't delete. Worked out from the layout file, so confirm the actors in Unreal.
- **Files:** project files skyline-light/target-art/ (laurel-gate-hero-r7.png, laurel-gate-deck-r7.png, and README.md with what not to build from). The older drawing with vines is in skyline-light/gate-r4/detail/.

## Now
Grey model in the level since Dec 9 (about 34k triangles, six meshes). Open for the materials pass: near-black stone at night; rib ends stacking at the soffit crown.

## Night light and windows (Dec 23)
In the pier level, saved, shown to Jordan, waiting on a look. The ring glows first (4600 K, from small lamps on its inner lip), the legs get a calm wash that fades by 50 m, and the 15 gallery windows glow. Same method as the [[Fairfield build]]; no measurable frame cost. The glow grows up to 3 times between 350 and 800 m, for the pier.
- The two bright lines where the ring's pieces join were toned down in the Dec 23 v7 run: 1.24 times the wall's brightness, was 1.73.
- The stone is still tan. Light can't make it pale; the cream limestone comes with the new Gate.
- To change it: skyline_light.py, paint_light.py, make_lamps.py and look.json in project files skyline-light/for-unreal/. Import with a **blank level open**. `g.undo("GT")` puts the old look back.

## Target
gate-r2/r3/front-elevation-r3b.png plus AD notes in gate-r2/ad-lock-r2.md: one 3.6 m storey height (28 storeys south, 22 plus parapet north), one round-headed opening per facet with an iron fan mullion, crown storeys lit about 10%, blank stone on the legs' inner faces, ring collars, dark crest base. Vault glass MI_VSK_Gate_VaultGlass (window cells 0.55 lit); gallery emissive 0.35.

## Files
skyline-plan/centrepieces/gate-r2/ and gate-model/ (brief, AD reviews, build_gate.py, preview_gate.py, fbx/, in-level/ captures). Record Saved/HarbourBlockin/gate_model_touched.json.

## Gotchas
The Gate was built unmirrored in Blender so the FBX Y-flip matches the approved image from Jordan's viewport; that swaps the legs against the old blockout (the tall leg is at world y -265, on the right from his view). Interchange creates loose MIs named after slots: delete them after assigning.

## Open
The elven house behind the Gate's trust is not named yet.
