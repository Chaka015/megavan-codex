---
title: "Container liveries build"
type: "build"
canon: "Canon"
summary: "Logos, lettering and box colours for the five container lines on the docks, built brand by brand. All five were approved on Dec 21, 2026 and are in the docks level."
aliases: ["Container logos", "Container liveries", "Shipping container brands"]
tags: ["production", "docks", "graphic design", "brands"]
fields: {"area": "The docks (yard and ships)", "level": "LVL_MV_Prologue_Docks", "status": "Approved", "lead": "Graphic Designer, Art Director", "updated": "2026-12-22"}
related: ["Container paint build", "Docks greybox build", "Prologue demo blockout", "Gravik", "Kelvane", "Lumarite", "Pacific Crown"]
source: "Thread \"Design logos for container companies\" (Dec 21)"
unreal: {"level": "LVL_MV_Prologue_Docks", "assets": ["SourceArt/Liveries/T_Livery_<Brand>", "T_PCC_Patch"], "notes": "530 yard and 321 ship boxes; colour-only body MIs plus separate logo textures. Approved textures are 2048x512 RGBA overlays that cover the whole 40 ft side (UV 0-1), not small decals. T_PCC_Patch replaces T_PAC_Patch."}
decisions: [{"date": "2026-12-21", "text": "All five redrawn brands approved for the docks: Pacific Crown, Gravik Metals, Kelvane (name only, no symbol), Lumarite and Salish Star.", "quote": "great. ship it. these are all appoved now"}, {"date": "2026-12-21", "text": "Kelvane colours: gloss black #17181B with silver #C8CDD2. Kelvane approved.", "quote": "Black and silver"}, {"date": "2026-12-21", "text": "Kelvane lettering: the chrome caps direction, redrawn as our own caps (away from Kelvinator), lighter than Gravik, fewer thicker stripes."}, {"date": "2026-12-21", "text": "Gravik colours: ore gold #A27C2A with ink #1F1B16; stragglers are pre-merger GRAVIK in sun-bleached ochre #C2A766. Gravik approved."}, {"date": "2026-12-21", "text": "Gravik container layout: freight. Plumb-bob stamp big at the door end, GRAVIK METALS long down the side, CONSOLIDATED with a rule beneath."}, {"date": "2026-12-21", "text": "The first-pass logos (one shared font and template) are placeholders only. Each company gets its story first, then its own logo and lettering, one brand at a time, each shown to Jordan before the next.", "quote": "very temp looking ... not acceptable for good design"}, {"date": "2026-12-21", "text": "Only the five real lines on the docks: Pacific Crown, Gravik, Kelvane, Lumarite, Salish Star. The other eight invented lines come off."}, {"date": "2026-12-21", "text": "Brand need not equal box colour: broadly consistent per brand, with a few older-looking stragglers.", "quote": "brand doesn't have to equal container colour"}, {"date": "2026-12-21", "text": "Docks containers carry the full PACIFIC CROWN logo (the Dec 6 red crown of vertical blades, #FE0014), replacing PACIFICA. Short mark PCC, not PAC."}]
---
## Now
All five brands are approved and in the level. How they are painted onto the boxes is on [Container paint build](/wiki/container-paint-build/). The logos and brand sheets are in each brand's own gallery.
- **Pacific Crown**: red crown of vertical blades (#FE0014) on gunmetal #3A3E43, tall straight-cut white capitals. Short mark PCC. Older boxes in oxide #5E2C22.
- **Gravik Metals Consolidated**: ore gold #A27C2A with ink #1F1B16. Older boxes say GRAVIK in ochre #C2A766.
- **Kelvane**: name only, no symbol. Silver #C8CDD2 on black #17181B. Older boxes are second-hand grey #6F7A80 with the name on a painted-out patch.
- **Lumarite**: name over the five clan hallmarks, ink on pale lilac-grey #BDB7C8. Older boxes #A39C9A.
- **Salish Star**: house flag in cream on harbour green #2E4A3F. Older boxes #56625B with a gold star and name.

## Yard mix
Pacific Crown 45%, Salish Star 20%, Gravik 15%, Kelvane 12%, Lumarite 8%; about one box in seven is a straggler (older logo and body colour). Owner codes PCCU, SSLU, GRVU, KLVU, LMRU with valid ISO 6346 check digits (not yet checked against the BIC register).

## Art Director rules learned
- Rejected lookalikes: star in a ring (NATO), star between stripes (Israeli flag, Zim), chevrons in a ring (Citroën), hex double-D (Dolby), pentagon gem (Chrysler), Triforce triangles, UI home icon, no-entry disc.
- Lumarite must not read as a leaf (that's elven).
- Weathering may never remove a whole stroke or spell new words.
- Kelvane stays out of deep blue (Kelvinator) and ice blue (Maersk).
- No Indigenous art styles for Salish Star; its star is a sailor's guiding star.

## Files
/mnt/project-files/container-logos/ (logos-final-dec21/ vector logos, textures-final-dec21/, pass2/ sheets and tools).

## Open
Owner codes still need checking against the BIC register. Salish Star's story questions (independent or in the Pac's pocket, human or mixed crew) stay open.
