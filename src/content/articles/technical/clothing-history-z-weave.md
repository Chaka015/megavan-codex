---
title: "Clothing history: Z-Weave"
type: "tdd"
canon: "Canon"
summary: "Free tier: FBX export and custom FBX avatars are allowed; OBJ and glTF are locked; FBX+mc and Alembic are PRO.    Export settings used for every garment: avatar excluded, UVs scaled into 0-1 from the 2D layout, split..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing and gear (history)]]", "order": 700, "updated": "2026-12-21"}
related: ["Clothing and gear (history)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
* **Free tier:** FBX export and custom FBX avatars are allowed; OBJ and glTF are locked; FBX+mc and Alembic are PRO.  
* **Export settings used for every garment:** avatar excluded, UVs scaled into 0-1 from the 2D layout, split mesh on, smooth and thickness on, textures baked at 2048 with base colour, normal and roughness. This is what the skin-weight-transfer step expects.  
* **One garment per file.** The 2D pattern view becomes unusable with more than one garment. Always Save As before touching a template (the original template files stay untouched) and, per Jordan, work one garment at a time, start to finish, and don't batch drapes.  
* **Avatars:** Gabe, Lu, Ray and Brannock drape on the stock Man avatar (184.62 cm, chest 99.47, waist 77.76, hip 91.01, thigh 54.43, calf 34.30, shoulder breadth 46.08, arm length 62.85); Wren's shirt and trousers drape on the stock Woman avatar, her coat on the Man avatar (the parka stalled after an avatar swap). Avatar \> Default \> Body parameter exposes 22 editable measurements (tick a checkbox to unlock a field), and Body Presets can save a per-character body. A preset added for Declan came in named "preset item" and the rename did not take.  
* **Colour:** only Gabe's trench and jeans baked black (dark vinyl with Leather and Denim physical presets); everything else exports neutral. Driving colour through the Z-Weave UI is slow and Unreal materials override it, so colour and surface treatment are a UE step. Z-Weave bakes the whole garment into one shared UV atlas per panel, so a baked colour can't be rescued by tinting (black times any tint stays black); get it right in Z-Weave or replace the material.  
* **Sim cost:** about 7 seconds of cloth per 2 to 3 minutes of wall clock for a parka; coats are the slow ones.  
* **Dead end 1: MetaHuman body exports cannot be Z-Weave avatars.** MetaHuman deletes every face hidden under its default garment and bakes that into the body asset. The exported body has forearms, hands, lower legs and feet only, with no torso, pelvis or upper arms (25,328 verts for every cast body, a clean hole from mid-thigh to mid-upper-arm), so a shirt on it has no shoulders to rest on and slides to the knees. There is no uncut body in the project either. Do not export more bodies for Z-Weave.  
* **Dead end 2: re-drafting the pattern.** A new avatar re-drapes a 2D pattern but does not resize it. At 137 cm the shirt still has a correct 99 cm chest and a bodice and sleeves cut for 184 cm, and the hem lands at mid-thigh. A real re-drape is pattern work per garment and is not worth it now that the real fit cause is fixed (section 6). For Declan, a uniform pattern scale of about 0.89 (165/184.62) may be enough because he is lean; that is Jordan's call.
